// CDP-проверка фаз боя MM6: один удар героя → один ответ врага → возврат хода,
// быстрый враг бьёт дважды, повторные вызовы атаки во время фазы игнорируются.
// Запуск: node scripts/cdp-mm6-battle-phases.mjs
// Нужен Chrome; путь можно задать через CHROME_PATH.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile, mkdtemp } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, extname, normalize } from 'node:path';

const root = process.cwd();
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8', '.json': 'application/json', '.css': 'text/css',
  '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };
const server = createServer(async (req, res) => {
  try {
    const rel = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).replace(/^\/+/, '') || 'index.html';
    const file = normalize(join(root, rel));
    if (!file.startsWith(root)) { res.writeHead(403).end(); return; }
    const body = await readFile(file);
    res.writeHead(200, { 'Content-Type': mime[extname(file)] || 'application/octet-stream' });
    res.end(body);
  } catch { res.writeHead(404).end('not found'); }
});
await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
const base = `http://127.0.0.1:${server.address().port}`;
const chromePath = process.env.CHROME_PATH ||
  ['C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', '/usr/bin/google-chrome', '/usr/bin/chromium'].find(existsSync);
if (!chromePath) { console.error('Chrome не найден; задайте CHROME_PATH'); server.close(); process.exit(1); }
const debugPort = 9200 + Math.floor(Math.random() * 600);
const profile = await mkdtemp(join(tmpdir(), 'mm6-phases-'));
const chrome = spawn(chromePath, ['--headless=new', '--no-sandbox', '--disable-gpu',
  '--remote-debugging-port=' + debugPort, '--user-data-dir=' + profile, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
let ws, seq = 0, failures = 0;
const pending = new Map();
function send(method, params = {}) {
  return new Promise((res, rej) => {
    const id = ++seq; pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function connect() {
  for (let i = 0; i < 80; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
      const page = list.find(x => x.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(150);
  }
  throw new Error('CDP не подключился');
}
function check(name, ok, info = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'} · ${name}${info ? ' · ' + info : ''}`);
  if (!ok) failures++;
}
try {
  ws = new WebSocket(await connect());
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id); pending.delete(m.id);
      m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result);
    }
  };
  await send('Runtime.enable'); await send('Page.enable');
  async function ev(expr) {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + (r.exceptionDetails.exception?.description || ''));
    return r.result.value;
  }
  async function waitFor(expr, timeout = 8000) {
    const end = Date.now() + timeout;
    while (Date.now() < end) { if (await ev(expr)) return true; await sleep(60); }
    throw new Error('таймаут: ' + expr);
  }
  await send('Page.navigate', { url: base + '/games/mm6/index.html' });
  await waitFor('!!window.__mm6Debug && !!window.__mm6State');
  await ev(`window.__mm6Debug.startGame('normal',[0,1,2])`);

  async function run(speed, acts) {
    return ev(`(async()=>{
      const d=window.__mm6Debug, wait=ms=>new Promise(r=>setTimeout(r,ms));
      const state=()=>window.__mm6State();
      if(state().battle) d.closeBattle();
      const mk=()=>({name:'Враг',alive:true,hp:100000,maxHp:100000,atk:30,defVal:0,
        speed:${speed},acts:${acts},def:{},gold:[0,0]});
      const b=d.startBattle([mk()]);
      if(!b) return {error:'бой не начался'};
      const g=state();
      g.party.forEach((h,i)=>{h.hp=i===0?9999:0;h.maxHp=9999;h.mp=999;h.maxMp=999;});
      // Только первый герой жив и активен: так в логе ровно один атакующий герой.
      b.battleMode='duel'; b.duel={heroIdx:0,enemyIdx:0,initiator:'hero'};
      b.heroIdx=0; b.turn='hero'; b.busy=false; b.attacking=false; b.phase='idle'; b.targetIdx=0;
      const cap=[], orig=b.log.push.bind(b.log);
      b.log.push=(e)=>{cap.push(e.text);return orig(e);};
      const samples=[], t0=performance.now();
      const sample=()=>{
        const s=state(), bb=s.battle; if(!bb) return;
        samples.push({t:Math.round(performance.now()-t0),phase:bb.phase,turn:bb.turn,
          busy:!!bb.busy,attacking:!!bb.attacking,timerSet:bb.phaseTimer!=null,
          ehp:bb.enemies[0].hp,hhp:s.party[0].hp});
      };
      sample();
      // Игрок спамит атаку каждые 25 мс; лишние вызовы должны игнорироваться фазами.
      const iv=setInterval(()=>{
        sample();
        const bb=state().battle;
        if(bb && !bb.end && bb.phase==='idle' && bb.turn==='hero' && !bb.busy && !bb.attacking) d.heroAttack();
      },25);
      await wait(2000);
      clearInterval(iv);
      const end=Date.now()+6000;
      while(Date.now()<end){
        sample();
        const bb=state().battle;
        if(!bb || (bb.phase==='idle' && bb.turn==='hero' && !bb.busy && !bb.attacking)) break;
        await wait(20);
      }
      sample();
      const s=state(), bb=s.battle;
      return {samples,cap,heroName:s.party[0].def.name,enemyName:bb.enemies[0].name,
        finalPhase:bb.phase,finalTurn:bb.turn,finalBusy:!!bb.busy,finalAttacking:!!bb.attacking,
        finalTimerSet:bb.phaseTimer!=null,finalHeroIdx:bb.heroIdx};
    })()`);
  }

  function analyze(result) {
    const heroHits = [], enemyHits = [];
    for (let i = 1; i < result.samples.length; i++) {
      const prev = result.samples[i - 1], cur = result.samples[i];
      if (cur.ehp < prev.ehp) heroHits.push({t: cur.t, d: prev.ehp - cur.ehp});
      if (cur.hhp < prev.hhp) enemyHits.push({t: cur.t, d: prev.hhp - cur.hhp});
    }
    const heroLogHits = result.cap.filter(t =>
      t.includes(result.heroName + ' ') && t.includes(result.enemyName + ' получил') && t.includes('урона.')).length;
    const enemyLogHits = result.cap.filter(t =>
      t.includes(result.enemyName + ' ') && t.includes(result.heroName + ' получил') && t.includes('урона.')).length;
    const fastLogs = result.cap.filter(t => t.includes('Быстрый враг бьёт дважды.')).length;
    const events = [
      ...heroHits.map(h => ({t: h.t, side: 'H'})),
      ...enemyHits.map(h => ({t: h.t, side: 'E'}))
    ].sort((a, c) => a.t - c.t).map(e => e.side).join('');
    const phases = result.samples.map(s => s.phase);
    return {heroHits, enemyHits, heroLogHits, enemyLogHits, fastLogs, events,
      phases: [...new Set(phases)],
      timers: {heroAttack: result.samples.some(s => s.phase === 'hero_attack' && s.timerSet),
        enemyReply: result.samples.some(s => s.phase === 'enemy_reply' && s.timerSet),
        enemyBonus: result.samples.some(s => s.phase === 'enemy_bonus' && s.timerSet)}};
  }

  // 1. Обычный враг: на каждый удар героя ровно один ответ, затем ход возвращается герою.
  const normal = await run(1, 1);
  const n = analyze(normal);
  check('обычный враг: удары героя и ответы чередуются строго 1 к 1',
    !normal.error && n.heroHits.length >= 1 && n.enemyHits.length === n.heroHits.length &&
    n.events === 'HE'.repeat(n.heroHits.length) && n.fastLogs === 0,
    JSON.stringify({events: n.events, hero: n.heroHits, enemy: n.enemyHits, fastLogs: n.fastLogs}));
  check('обычный враг: в логе ровно один удар героя и один ответ на цикл',
    n.heroLogHits === n.heroHits.length && n.enemyLogHits === n.enemyHits.length,
    JSON.stringify({heroLog: n.heroLogHits, enemyLog: n.enemyLogHits, heroHits: n.heroHits.length}));
  check('обычный враг: фазы hero_attack и enemy_reply пройдены, ход не застрял',
    n.phases.includes('hero_attack') && n.phases.includes('enemy_reply') &&
    !n.phases.includes('enemy_bonus') && normal.finalPhase === 'idle' &&
    normal.finalTurn === 'hero' && !normal.finalBusy && !normal.finalAttacking &&
    normal.finalHeroIdx === 0 && !normal.finalTimerSet,
    JSON.stringify({phases: n.phases, final: {phase: normal.finalPhase, turn: normal.finalTurn,
      busy: normal.finalBusy, timerSet: normal.finalTimerSet}}));

  // 2. Быстрый враг: после ответа дополнительный удар, в логе предупреждение.
  const fast = await run(99, 1);
  const f = analyze(fast);
  check('быстрый враг: бьёт дважды за один удар героя',
    !fast.error && f.heroHits.length >= 1 && f.enemyHits.length === f.heroHits.length * 2 &&
    f.events === 'HEE'.repeat(f.heroHits.length) && f.fastLogs === f.heroHits.length,
    JSON.stringify({events: f.events, hero: f.heroHits, enemy: f.enemyHits, fastLogs: f.fastLogs}));
  check('быстрый враг: в логе один удар героя и два ответа на цикл',
    f.heroLogHits === f.heroHits.length && f.enemyLogHits === f.enemyHits.length,
    JSON.stringify({heroLog: f.heroLogHits, enemyLog: f.enemyLogHits, heroHits: f.heroHits.length}));
  // У быстрого врага переход enemy_reply → enemy_bonus происходит в том же тике
  // после первого удара, поэтому снаружи наблюдаем уже enemy_bonus с его таймером.
  check('быстрый враг: фаза enemy_bonus и таймеры фаз работают, ход не застрял',
    f.phases.includes('hero_attack') && f.phases.includes('enemy_bonus') &&
    f.timers.heroAttack && f.timers.enemyBonus && fast.finalPhase === 'idle' &&
    fast.finalTurn === 'hero' && !fast.finalBusy && !fast.finalAttacking && !fast.finalTimerSet,
    JSON.stringify({phases: f.phases, timers: f.timers, final: {phase: fast.finalPhase,
      turn: fast.finalTurn, busy: fast.finalBusy, timerSet: fast.finalTimerSet}}));

  await ev(`window.__mm6Debug.closeBattle(); true`);
  console.log(failures ? `BATTLE PHASES CHECKS FAILED (${failures})` : 'BATTLE PHASES CHECKS PASSED');
  process.exitCode = failures ? 1 : 0;
} catch (e) {
  console.error('CDP TEST ERROR', e);
  process.exitCode = 1;
} finally {
  try { ws && ws.close(); } catch {}
  chrome.kill('SIGKILL');
  server.close();
}
