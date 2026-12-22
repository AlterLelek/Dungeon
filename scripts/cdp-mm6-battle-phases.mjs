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
      // Враг стоит в соседней клетке: после возврата в grid повторные удары доступны.
      b.enemies[0].cellCol=13; b.enemies[0].cellRow=3;
      const cap=[], orig=b.log.push.bind(b.log);
      b.log.push=(e)=>{cap.push(e.text);return orig(e);};
      const t0=performance.now(), phaseLog=[];
      let trackedPhase=b.phase;
      Object.defineProperty(b,'phase',{configurable:true,
        get(){return trackedPhase;},
        set(v){ if(v!==trackedPhase){ trackedPhase=v; phaseLog.push({t:Math.round(performance.now()-t0),phase:v}); } }});
      const samples=[];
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
      return {samples,cap,phaseLog,heroName:s.party[0].def.name,enemyName:bb.enemies[0].name,
        finalPhase:bb.phase,finalTurn:bb.turn,finalBusy:!!bb.busy,finalAttacking:!!bb.attacking,
        finalTimerSet:bb.phaseTimer!=null,finalHeroIdx:bb.heroIdx};
    })()`);
  }

  // Один удар героя без спама: после возврата хода ждём тишину и проверяем,
  // что удары не продолжаются, а фазы сброшены в grid → idle.
  async function runOnce(speed, acts, quietMs = 1400) {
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
      b.battleMode='duel'; b.duel={heroIdx:0,enemyIdx:0,initiator:'hero'};
      b.heroIdx=0; b.turn='hero'; b.busy=false; b.attacking=false; b.phase='idle'; b.targetIdx=0;
      // Враг стоит в соседней клетке: после возврата в grid повторные удары доступны.
      b.enemies[0].cellCol=13; b.enemies[0].cellRow=3;
      const cap=[], orig=b.log.push.bind(b.log);
      b.log.push=(e)=>{cap.push(e.text);return orig(e);};
      const t0=performance.now(), phaseLog=[];
      let trackedPhase=b.phase;
      Object.defineProperty(b,'phase',{configurable:true,
        get(){return trackedPhase;},
        set(v){ if(v!==trackedPhase){ trackedPhase=v; phaseLog.push({t:Math.round(performance.now()-t0),phase:v}); } }});
      const hits=[];
      let prevE=b.enemies[0].hp, prevH=g.party[0].hp;
      const sampler=setInterval(()=>{
        const s=state(), bb=s.battle; if(!bb) return;
        const e=bb.enemies[0].hp, h=s.party[0].hp, phase=bb.phase;
        if(e<prevE) hits.push({t:Math.round(performance.now()-t0),side:'H',phase});
        if(h<prevH) hits.push({t:Math.round(performance.now()-t0),side:'E',phase});
        prevE=e; prevH=h;
      },15);
      d.heroAttack();
      await wait(700);
      const end=Date.now()+6000;
      while(Date.now()<end){
        const s=state(), bb=s.battle;
        if(!bb||(bb.phase==='idle'&&bb.turn==='hero'&&!bb.busy&&!bb.attacking)) break;
        await wait(20);
      }
      const beforeQuiet={hits:hits.length,cap:cap.length,
        phase:b.phase,turn:b.turn,busy:!!b.busy,attacking:!!b.attacking,
        timerSet:b.phaseTimer!=null,ehp:b.enemies[0].hp,hhp:g.party[0].hp};
      await wait(${quietMs});
      const afterQuiet={hits:hits.length,cap:cap.length,
        phase:b.phase,turn:b.turn,busy:!!b.busy,attacking:!!b.attacking,
        timerSet:b.phaseTimer!=null,ehp:b.enemies[0].hp,hhp:g.party[0].hp};
      clearInterval(sampler);
      return {phaseLog,hits,cap,beforeQuiet,afterQuiet,
        heroName:g.party[0].def.name,enemyName:b.enemies[0].name,
        finalPhase:b.phase,finalTurn:b.turn};
    })()`);
  }

  // Бой трёх героев с одним врагом: после каждого ответа врага ход обязан
  // перейти следующему герою, а вид вернуться на сетку grid.
  async function runRotation(speed, acts, turns = 6) {
    return ev(`(async()=>{
      const d=window.__mm6Debug, wait=ms=>new Promise(r=>setTimeout(r,ms));
      const state=()=>window.__mm6State();
      const isIdleHero=bb=>!!bb&&!bb.end&&bb.turn==='hero'&&bb.phase==='idle'&&!bb.busy&&!bb.attacking;
      if(state().battle) d.closeBattle();
      const mk=()=>({name:'Мышь',alive:true,hp:100000,maxHp:100000,atk:10,defVal:0,
        speed:${speed},acts:${acts},def:{},gold:[0,0]});
      const b=d.startBattle([mk()]);
      if(!b) return {error:'бой не начался'};
      const g=state();
      g.party.forEach(h=>{h.hp=9999;h.maxHp=9999;h.mp=999;h.maxMp=999;});
      const hero0=b.units.find(u=>u.side==='hero'&&u.idx===0);
      b.turn='hero'; b.heroIdx=0; b.turnIndex=hero0?b.units.indexOf(hero0):0;
      b.busy=false; b.attacking=false; b.phase='idle'; b.targetIdx=0;
      b.battleMode='grid'; b.duel=null;
      const cap=[], orig=b.log.push.bind(b.log);
      b.log.push=(e)=>{cap.push(e.text);return orig(e);};
      const t0=performance.now(), phaseLog=[];
      let trackedPhase=b.phase;
      Object.defineProperty(b,'phase',{configurable:true,
        get(){return trackedPhase;},
        set(v){ if(v!==trackedPhase){ trackedPhase=v; phaseLog.push({t:Math.round(performance.now()-t0),phase:v,mode:b.battleMode}); } }});
      const waitHero=async()=>{
        const end=Date.now()+8000;
        while(Date.now()<end){
          const bb=state().battle;
          if(isIdleHero(bb)) return bb;
          await wait(20);
        }
        return state().battle;
      };
      const list=[];
      for(let t=0;t<${turns};t++){
        const bb=await waitHero();
        if(!bb||bb.end) break;
        const beforeIdx=bb.heroIdx;
        const h=g.party[beforeIdx]||null;
        const e=bb.enemies[0];
        if(h&&e){
          const ec=Number.isInteger(e.cellCol)?e.cellCol:2, er=Number.isInteger(e.cellRow)?e.cellRow:2;
          h.cellCol=ec+1<15?ec+1:ec-1; h.cellRow=er;
        }
        const modeBefore=bb.battleMode, phaseBefore=bb.phase;
        const logStart=cap.length, phaseStart=phaseLog.length;
        const qBefore=d.turnQueueReport();
        const ok=d.heroAttack();
        const startState={mode:bb.battleMode,phase:bb.phase};
        const after=await waitHero();
        const afterIdx=after?after.heroIdx:-1;
        const newLogs=cap.slice(logStart);
        const phaseSlice=phaseLog.slice(phaseStart);
        const phases=phaseSlice.map(p=>p.phase);
        const gridModes=phaseSlice.filter(p=>p.phase==='grid').map(p=>p.mode);
        const qAfter=d.turnQueueReport();
        list.push({t,beforeIdx,afterIdx,ok,modeBefore,phaseBefore,startState,
          modeAfter:after?after.battleMode:null,phaseAfter:after?after.phase:null,
          turnAfter:after?after.turn:null,busyAfter:!!(after&&after.busy),
          attackingAfter:!!(after&&after.attacking),
          heroName:h?h.def.name:null,
          afterHeroName:after&&g.party[afterIdx]?g.party[afterIdx].def.name:null,
          queueBefore:qBefore?qBefore.rows.slice(0,3).map(r=>({hero:r.hero,enemy:r.enemy,active:r.active,name:r.name})):[],
          queueAfter:qAfter?qAfter.rows.slice(0,3).map(r=>({hero:r.hero,enemy:r.enemy,active:r.active,name:r.name})):[],
          phases,gridModes,heroHits:newLogs.filter(x=>x.includes('Мышь получила')&&x.includes('урона.')).length,
          enemyHits:newLogs.filter(x=>x.includes('Мышь ')&&x.includes(' нанесла ')&&x.includes('урона.')).length,
          fastLogs:newLogs.filter(x=>x.includes('Быстрый враг бьёт дважды.')).length,
          logs:newLogs});
        if(!after||after.end) break;
      }
      return {turns:list,names:g.party.map(h=>h.def.name)};
    })()`);
  }

  // Залипшая фаза дольше 1000 мс должна принудительно сбрасываться watchdog'ом.
  async function runStall() {
    return ev(`(async()=>{
      const d=window.__mm6Debug, wait=ms=>new Promise(r=>setTimeout(r,ms));
      const state=()=>window.__mm6State();
      const isIdleHero=bb=>!!bb&&!bb.end&&bb.turn==='hero'&&bb.phase==='idle'&&!bb.busy&&!bb.attacking;
      if(state().battle) d.closeBattle();
      const mk=()=>({name:'Мышь',alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,
        speed:1,acts:1,def:{},gold:[0,0]});
      const b=d.startBattle([mk()]);
      if(!b) return {error:'бой не начался'};
      const g=state();
      g.party.forEach(h=>{h.hp=9999;h.maxHp=9999;});
      let guard=Date.now()+4000, bb=state().battle;
      while(Date.now()<guard&&!isIdleHero(bb)){ await wait(20); bb=state().battle; }
      const before=b.heroIdx;
      if(b.phaseTimer!=null) clearTimeout(b.phaseTimer);
      if(b.attackTimer!=null) clearTimeout(b.attackTimer);
      b.phaseTimer=null; b.attackTimer=null;
      b.phase='hero_attack'; b.attacking=true; b.busy=true;
      const t0=performance.now();
      let resetAt=null;
      guard=Date.now()+3200;
      while(Date.now()<guard){
        const s=state().battle;
        if(s&&isIdleHero(s)&&s.heroIdx!==before){ resetAt=Math.round(performance.now()-t0); break; }
        await wait(25);
      }
      const s=state().battle;
      return {before,after:s?s.heroIdx:-1,mode:s?s.battleMode:null,phase:s?s.phase:null,
        turn:s?s.turn:null,busy:!!(s&&s.busy),attacking:!!(s&&s.attacking),resetAt};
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
    const phaseTrace = (result.phaseLog || []).map(p => p.phase);
    const phases = phaseTrace.length ? phaseTrace : result.samples.map(s => s.phase);
    return {heroHits, enemyHits, heroLogHits, enemyLogHits, fastLogs, events,
      phases: [...new Set(phases)], phaseTrace,
      timers: {heroAttack: result.samples.some(s => s.phase === 'hero_attack' && s.timerSet),
        enemyReply: result.samples.some(s => s.phase === 'enemy_reply' && s.timerSet),
        enemyBonus: result.samples.some(s => s.phase === 'enemy_bonus' && s.timerSet)}};
  }

  function analyzeOnce(result) {
    const cap = result.cap || [];
    const heroLogHits = cap.filter(t =>
      t.includes(result.heroName + ' ') && t.includes(result.enemyName + ' получил') && t.includes('урона.')).length;
    const enemyLogHits = cap.filter(t =>
      t.includes(result.enemyName + ' ') && t.includes(result.heroName + ' получил') && t.includes('урона.')).length;
    const fastLogs = cap.filter(t => t.includes('Быстрый враг бьёт дважды.')).length;
    return {heroLogHits, enemyLogHits, fastLogs,
      hitSides: (result.hits || []).map(h => h.side).join(''),
      trace: (result.phaseLog || []).map(p => p.phase)};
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

  // 3. Один удар без спама + пауза тишины: после ответа/парного удара ход
  // возвращается герою, фаза сбрасывается в grid → idle, удары не продолжаются.
  const normalOnce = await runOnce(1, 1);
  const no = analyzeOnce(normalOnce);
  const nTrace = no.trace;
  const nHero = nTrace.indexOf('hero_attack'), nReply = nTrace.indexOf('enemy_reply');
  const nGrid = nReply >= 0 ? nTrace.indexOf('grid', nReply) : -1;
  const nIdle = nGrid >= 0 ? nTrace.indexOf('idle', nGrid) : -1;
  check('обычный враг: 1 удар героя → 1 ответ → ход у героя, удары не продолжаются',
    !normalOnce.error && no.heroLogHits === 1 && no.enemyLogHits === 1 && no.fastLogs === 0 &&
    no.hitSides === 'HE' && normalOnce.beforeQuiet.hits === 2 && normalOnce.afterQuiet.hits === 2 &&
    normalOnce.afterQuiet.cap === normalOnce.beforeQuiet.cap &&
    normalOnce.afterQuiet.ehp === normalOnce.beforeQuiet.ehp &&
    normalOnce.afterQuiet.hhp === normalOnce.beforeQuiet.hhp &&
    normalOnce.afterQuiet.phase === 'idle' && normalOnce.afterQuiet.turn === 'hero' &&
    !normalOnce.afterQuiet.busy && !normalOnce.afterQuiet.attacking && !normalOnce.afterQuiet.timerSet,
    JSON.stringify({hits: no.hitSides, heroLog: no.heroLogHits, enemyLog: no.enemyLogHits,
      beforeQuiet: normalOnce.beforeQuiet, afterQuiet: normalOnce.afterQuiet}));
  check('обычный враг: фазы hero_attack → enemy_reply → grid → idle',
    nHero >= 0 && nReply > nHero && nGrid > nReply && nIdle > nGrid && !nTrace.includes('enemy_bonus'),
    JSON.stringify({trace: nTrace}));

  const fastOnce = await runOnce(99, 1);
  const fo = analyzeOnce(fastOnce);
  const fTrace = fo.trace;
  const fHero = fTrace.indexOf('hero_attack'), fReply = fTrace.indexOf('enemy_reply');
  const fBonusIdx = fTrace.indexOf('enemy_bonus');
  const fAfterBonus = fBonusIdx >= 0 ? fTrace.slice(fBonusIdx + 1) : [];
  const fIdle = fBonusIdx >= 0 ? fTrace.indexOf('idle', fBonusIdx) : -1;
  check('быстрый враг: 1 удар героя → 2 удара врага → ход у героя, удары не продолжаются',
    !fastOnce.error && fo.heroLogHits === 1 && fo.enemyLogHits === 2 && fo.fastLogs === 1 &&
    fo.hitSides === 'HEE' && fastOnce.beforeQuiet.hits === 3 && fastOnce.afterQuiet.hits === 3 &&
    fastOnce.afterQuiet.cap === fastOnce.beforeQuiet.cap &&
    fastOnce.afterQuiet.ehp === fastOnce.beforeQuiet.ehp &&
    fastOnce.afterQuiet.hhp === fastOnce.beforeQuiet.hhp &&
    fastOnce.afterQuiet.phase === 'idle' && fastOnce.afterQuiet.turn === 'hero' &&
    !fastOnce.afterQuiet.busy && !fastOnce.afterQuiet.attacking && !fastOnce.afterQuiet.timerSet,
    JSON.stringify({hits: fo.hitSides, heroLog: fo.heroLogHits, enemyLog: fo.enemyLogHits,
      beforeQuiet: fastOnce.beforeQuiet, afterQuiet: fastOnce.afterQuiet}));
  check('быстрый враг: после enemy_bonus фаза = grid',
    fHero >= 0 && fReply > fHero && fBonusIdx > fReply && fAfterBonus[0] === 'grid' &&
    fTrace.filter(p => p === 'enemy_bonus').length === 1 && fIdle > fBonusIdx,
    JSON.stringify({trace: fTrace}));

  // 4. Три героя + обычный враг: строгая смена heroIdx после каждого ответа,
  // возврат в grid, активная строка очереди совпадает с новым героем.
  const rotNormal = await runRotation(1, 1, 6);
  const nt = rotNormal.turns || [];
  const nSeq = nt.map(t => t.beforeIdx);
  const normalRotOk = !rotNormal.error && nt.length === 6 &&
    nt.every(t => t.ok && t.modeAfter === 'grid' && t.phaseAfter === 'idle' &&
      t.turnAfter === 'hero' && !t.busyAfter && !t.attackingAfter &&
      t.afterIdx !== t.beforeIdx && t.afterIdx >= 0 &&
      t.heroHits === 1 && t.enemyHits === 1 && t.fastLogs === 0 &&
      t.phases.join('>') === 'hero_attack>enemy_reply>grid>idle' &&
      t.gridModes.length === 1 && t.gridModes[0] === 'grid' &&
      t.queueAfter[0] && t.queueAfter[0].active && t.queueAfter[0].hero === t.afterIdx) &&
    nt.every((t, i) => i === 0 || t.beforeIdx === nt[i - 1].afterIdx) &&
    new Set(nSeq.slice(0, 3)).size === 3;
  check('3 героя + обычный враг: после ответа ход у следующего героя, вид grid',
    normalRotOk,
    JSON.stringify({names: rotNormal.names, seq: nSeq, next: nt.map(t => t.afterIdx),
      turns: nt.map(t => ({hero: t.heroName, next: t.afterHeroName, mode: t.modeAfter,
        phase: t.phaseAfter, phases: t.phases, gridModes: t.gridModes,
        heroHits: t.heroHits, enemyHits: t.enemyHits, q: t.queueAfter[0]}))}));
  const sameHeroCycle = nt.some((t, i) => i > 0 && t.beforeIdx === nt[i - 1].beforeIdx);
  check('3 героя + обычный враг: нет цикла Паладин↔Мышь без смены heroIdx',
    nt.length === 6 && !sameHeroCycle && nt.every(t => t.afterIdx !== t.beforeIdx),
    JSON.stringify({seq: nSeq, sameHeroCycle}));

  // 5. Три героя + быстрый враг: два ответа, затем следующий герой и grid.
  const rotFast = await runRotation(99, 1, 6);
  const ft = rotFast.turns || [];
  const fSeq = ft.map(t => t.beforeIdx);
  const fastRotOk = !rotFast.error && ft.length === 6 &&
    ft.every(t => t.ok && t.modeAfter === 'grid' && t.phaseAfter === 'idle' &&
      t.turnAfter === 'hero' && !t.busyAfter && !t.attackingAfter &&
      t.afterIdx !== t.beforeIdx && t.afterIdx >= 0 &&
      t.heroHits === 1 && t.enemyHits === 2 && t.fastLogs === 1 &&
      t.phases.join('>') === 'hero_attack>enemy_reply>enemy_bonus>grid>idle' &&
      t.gridModes.length === 1 && t.gridModes[0] === 'grid' &&
      t.queueAfter[0] && t.queueAfter[0].active && t.queueAfter[0].hero === t.afterIdx) &&
    ft.every((t, i) => i === 0 || t.beforeIdx === ft[i - 1].afterIdx) &&
    new Set(fSeq.slice(0, 3)).size === 3;
  check('3 героя + быстрый враг: 2 ответа → следующий герой → grid, удары не продолжаются',
    fastRotOk,
    JSON.stringify({names: rotFast.names, seq: fSeq, next: ft.map(t => t.afterIdx),
      turns: ft.map(t => ({hero: t.heroName, next: t.afterHeroName, mode: t.modeAfter,
        phase: t.phaseAfter, phases: t.phases, gridModes: t.gridModes,
        heroHits: t.heroHits, enemyHits: t.enemyHits,
        fastLogs: t.fastLogs, q: t.queueAfter[0]}))}));

  // 6. Залипшая фаза hero_attack без таймера: watchdog сбрасывает в grid + idle.
  const stall = await runStall();
  check('залипшая фаза hero_attack сбрасывается watchdog за ~1000 мс в grid + idle',
    !stall.error && stall.before !== stall.after && stall.mode === 'grid' &&
    stall.phase === 'idle' && stall.turn === 'hero' && !stall.busy && !stall.attacking &&
    stall.resetAt != null && stall.resetAt >= 900 && stall.resetAt <= 2400,
    JSON.stringify(stall));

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
