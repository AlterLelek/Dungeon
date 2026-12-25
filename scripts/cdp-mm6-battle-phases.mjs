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
      b.enemies[0].cellCol=Math.max(0,(g.party[0].cellCol||1)-1); b.enemies[0].cellRow=g.party[0].cellRow||0;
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
      b.enemies[0].cellCol=Math.max(0,(g.party[0].cellCol||1)-1); b.enemies[0].cellRow=g.party[0].cellRow||0;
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
          // Каждый живой юнит — на своей клетке: остальных героев уводим в дальний ряд,
          // а активного ставим вплотную к врагу для удара в grid.
          g.party.forEach((p,j)=>{ if(p){ p.cellCol=12+j; p.cellRow=5; } });
          const cols=d.battleFieldReport().grid.cols;
          const ec=Number.isInteger(e.cellCol)?e.cellCol:2, er=Number.isInteger(e.cellRow)?e.cellRow:2;
          h.cellCol=ec+1<cols?ec+1:ec-1; h.cellRow=er;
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
  check('обычный враг: каждый удар героя и ответ врага наносит не меньше 1 урона',
    n.heroHits.length >= 1 && n.heroHits.every(h => h.d >= 1) &&
    n.enemyHits.length >= 1 && n.enemyHits.every(h => h.d >= 1),
    JSON.stringify({hero: n.heroHits, enemy: n.enemyHits}));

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
  check('быстрый враг: каждый удар героя и оба ответа врага наносят не меньше 1 урона',
    f.heroHits.length >= 1 && f.heroHits.every(h => h.d >= 1) &&
    f.enemyHits.length >= 1 && f.enemyHits.every(h => h.d >= 1),
    JSON.stringify({hero: f.heroHits, enemy: f.enemyHits}));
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

  // 7. Коллизии на базовой сетке 20×10: у каждого живого героя и врага уникальная клетка,
  // герой не встаёт на клетку врага, враг подходит и останавливается на соседней,
  // подкрепление из зрителей получает свободную клетку (в том числе через BFS).
  const collisionReport = `(()=>{
    const g=window.__mm6State(), b=g.battle, f=window.__mm6Debug.battleFieldReport();
    if(!b) return null;
    const cols=f.grid.cols, rows=f.grid.rows, list=[];
    g.party.forEach((h,i)=>{ if(h&&h.hp>0)
      list.push({side:'hero',idx:i,name:h.def&&h.def.name,col:h.cellCol,row:h.cellRow}); });
    b.enemies.forEach((e,i)=>{ if(e&&e.alive)
      list.push({side:'enemy',idx:i,name:e.name,col:e.cellCol,row:e.cellRow}); });
    const seen={}, duplicates=[];
    list.forEach(u=>{
      const key=u.col+','+u.row;
      if(seen[key]) duplicates.push({cell:key,a:seen[key],b:{side:u.side,idx:u.idx}});
      else seen[key]={side:u.side,idx:u.idx};
    });
    const valid=list.every(u=>Number.isInteger(u.col)&&Number.isInteger(u.row)&&
      u.col>=0&&u.col<cols&&u.row>=0&&u.row<rows);
    return {mode:b.battleMode,turn:b.turn,heroIdx:b.heroIdx,phase:b.phase,
      cols,rows,units:list,unique:duplicates.length===0,duplicates,valid};
  })()`;
  const samplerStart = `(()=>{
    window.__collSamples=[]; window.__collMaxDup=0;
    if(window.__collSampler) clearInterval(window.__collSampler);
    window.__collSampler=setInterval(()=>{
      const g=window.__mm6State(), b=g.battle; if(!b) return;
      const seen=new Set(); let dup=0;
      g.party.forEach(h=>{ if(!h||h.hp<=0) return;
        const k=h.cellCol+','+h.cellRow; if(seen.has(k)) dup++; else seen.add(k); });
      b.enemies.forEach(e=>{ if(!e||!e.alive) return;
        const k=e.cellCol+','+e.cellRow; if(seen.has(k)) dup++; else seen.add(k); });
      if(dup>window.__collMaxDup) window.__collMaxDup=dup;
      window.__collSamples.push(dup);
    },25);
    return true;
  })()`;
  const samplerStop = `(()=>{
    if(window.__collSampler) clearInterval(window.__collSampler);
    window.__collSampler=null;
    const count=window.__collSamples.length, maxDup=window.__collMaxDup;
    window.__collSamples=[];
    return {count,maxDup};
  })()`;
  async function startCollisionBattle(enemyCount) {
    const setup = await ev(`(()=>{
      const d=window.__mm6Debug, g=window.__mm6State();
      if(g.battle) d.closeBattle();
      const specs=Array.from({length:${enemyCount}},(_,i)=>({name:'Враг '+(i+1),alive:true,
        hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,acts:1,def:{},gold:[0,0]}));
      const b=d.startBattle(specs);
      if(!b) return {ok:false};
      g.party.forEach(h=>{h.hp=h.maxHp=100000;h.mp=h.maxMp=999;});
      return {ok:true,party:g.party.length,enemies:b.enemies.length,active:b.enemies.length,
        spectators:b.spectators.length};
    })()`);
    if(!setup.ok) return setup;
    await waitFor(`(()=>{const b=window.__mm6State().battle;
      return !!b&&b.turn==='hero'&&b.phase==='idle'&&!b.busy&&!b.attacking;})()`, 10000);
    return setup;
  }

  const collStart = await startCollisionBattle(2);
  const collStartRep = await ev(collisionReport);
  check('коллизии: старт боя 3 героя + 2 врага — все пятеро на разных клетках базовой сетки 20×10',
    collStart.ok && collStart.party === 3 && collStart.enemies === 2 && collStartRep &&
    collStartRep.unique && collStartRep.valid && collStartRep.units.length === 5 &&
    collStartRep.units.filter(u => u.side === 'hero').length === 3 &&
    collStartRep.units.filter(u => u.side === 'enemy').length === 2,
    JSON.stringify(collStartRep));

  // Герой пытается войти на клетку живого врага: не двигается, начинается дуэль.
  const hitSetup = await ev(`(()=>{
    const g=window.__mm6State(), b=g.battle;
    g.party.forEach((h,i)=>{ h.cellCol=[7,14,13][i]; h.cellRow=[4,3,5][i]; });
    b.enemies[0].cellCol=8; b.enemies[0].cellRow=4;
    b.enemies[1].cellCol=2; b.enemies[1].cellRow=2;
    b.battleMode='grid'; b.duel=null; b.turn='hero'; b.heroIdx=0;
    b.phase='idle'; b.busy=false; b.attacking=false; b.targetIdx=0;
    return {ok:true};
  })()`);
  const hit = await ev(`(()=>{
    const g=window.__mm6State(), b=g.battle, h=g.party[0], e=b.enemies[0];
    const ok=window.__mm6Debug.gridMove(0,8,4);
    return {ok,mode:b.battleMode,hero:{col:h.cellCol,row:h.cellRow},
      enemy:{col:e.cellCol,row:e.cellRow},
      duel:b.duel?{heroIdx:b.duel.heroIdx,enemyIdx:b.duel.enemyIdx}:null};
  })()`);
  const hitRep = await ev(collisionReport);
  check('коллизии: герой не встаёт на клетку врага — остаётся на месте, начинается дуэль',
    hitSetup.ok && hit.ok && hit.mode === 'duel' && !!hit.duel &&
    hit.hero.col === 7 && hit.hero.row === 4 && hit.enemy.col === 8 && hit.enemy.row === 4 &&
    hitRep.unique && hitRep.valid && hitRep.duplicates.length === 0,
    JSON.stringify({hit, hitRep}));

  // Враг подходит к герою и останавливается на соседней клетке, не на клетке героя.
  const collSecond = await startCollisionBattle(2);
  const approach = await ev(`(async()=>{
    const g=window.__mm6State(), b=g.battle;
    g.party.forEach((h,i)=>{ h.cellCol=[7,14,13][i]; h.cellRow=[4,3,5][i]; });
    b.enemies[0].cellCol=9; b.enemies[0].cellRow=4;
    b.enemies[1].cellCol=2; b.enemies[1].cellRow=2;
    b.battleMode='grid'; b.duel=null; b.turn='hero'; b.heroIdx=0;
    b.phase='idle'; b.busy=false; b.attacking=false; b.targetIdx=0;
    // Вражеский ход — сразу после шага героя, но следующий ход снова у героя.
    b.units.forEach(u=>{
      if(u.side==='enemy') u.next=u.idx===0?0:40;
      else u.next=10+u.idx*10;
    });
    ${samplerStart};
    const ok=window.__mm6Debug.gridMove(0,7,3);
    // Ход героя пошаговый: ждём, пока шаг завершится и ход перейдёт врагу.
    const t0=performance.now();
    while(performance.now()-t0<3000){
      const bb=window.__mm6State().battle;
      if(!bb||bb.end) break;
      if(g.party[0].cellCol===7&&g.party[0].cellRow===3&&bb.turn==='enemy') break;
      await new Promise(r=>setTimeout(r,20));
    }
    return {ok,mode:b.battleMode,turn:b.turn,hero0:{col:g.party[0].cellCol,row:g.party[0].cellRow},
      enemy0:{col:b.enemies[0].cellCol,row:b.enemies[0].cellRow}};
  })()`);
  check('коллизии: подготовка подхода врага — герой сдвинулся в 7,3, ход перешёл врагу, вид grid',
    collSecond.ok && approach.ok && approach.mode === 'grid' && approach.turn === 'enemy' &&
    approach.hero0.col === 7 && approach.hero0.row === 3 &&
    approach.enemy0.col === 9 && approach.enemy0.row === 4,
    JSON.stringify({collSecond, approach}));

  let moved = null;
  for (let i = 0; i < 180; i++) {
    const s = await ev(`(()=>{
      const g=window.__mm6State(), b=g.battle; if(!b) return null;
      const e=b.enemies[0], h=g.party[0];
      return {enemy:{col:e.cellCol,row:e.cellRow},hero:{col:h.cellCol,row:h.cellRow},
        mode:b.battleMode,turn:b.turn,phase:b.phase,busy:!!b.busy,attacking:!!b.attacking};
    })()`);
    if(s && (s.enemy.col !== approach.enemy0.col || s.enemy.row !== approach.enemy0.row)) {
      moved = s;
      break;
    }
    await sleep(25);
  }
  const adjacency = moved ? Math.max(
    Math.abs(moved.enemy.col - moved.hero.col),
    Math.abs(moved.enemy.row - moved.hero.row)) : -1;
  const sameCell = moved ?
    (moved.enemy.col === moved.hero.col && moved.enemy.row === moved.hero.row) : true;
  const movedRep = await ev(collisionReport);
  check('коллизии: враг подошёл к герою и остановился на соседней клетке, а не на клетке героя',
    !!moved && moved.enemy.col === 8 && moved.enemy.row === 3 &&
    moved.hero.col === 7 && moved.hero.row === 3 &&
    !sameCell && adjacency === 1 && movedRep.unique && movedRep.valid,
    JSON.stringify({moved, adjacency, sameCell, movedRep}));

  await waitFor(`(()=>{const g=window.__mm6State(), b=g.battle;
    return !!b&&!b.end&&b.turn==='hero'&&b.phase==='idle'&&!b.busy&&!b.attacking;})()`, 9000);
  const approachAfter = await ev(`(()=>{
    const g=window.__mm6State(), b=g.battle, e=b.enemies[0], h=g.party[0];
    const sampler=${samplerStop};
    return {enemy:{col:e.cellCol,row:e.cellRow},hero:{col:h.cellCol,row:h.cellRow},
      mode:b.battleMode,duel:b.duel,heroIdx:b.heroIdx,turn:b.turn,sampler,
      log:b.log.map(x=>x.text)};
  })()`);
  const approachRep = await ev(collisionReport);
  const stillAdjacent = Math.max(
    Math.abs(approachAfter.enemy.col - approachAfter.hero.col),
    Math.abs(approachAfter.enemy.row - approachAfter.hero.row));
  check('коллизии: после хода врага ход у героя, вид grid, клетки разные, враг по-прежнему рядом',
    approachAfter.mode === 'grid' && approachAfter.duel === null &&
    approachAfter.turn === 'hero' && approachAfter.heroIdx === 0 &&
    !(approachAfter.enemy.col === approachAfter.hero.col &&
      approachAfter.enemy.row === approachAfter.hero.row) &&
    stillAdjacent === 1 && approachAfter.sampler.maxDup === 0 &&
    approachAfter.sampler.count >= 20 && approachRep.unique && approachRep.valid,
    JSON.stringify({approachAfter, stillAdjacent, approachRep}));

  // Несколько ходов подряд с 3 героями и 2 врагами: выборка каждые 25 мс не видит наложений.
  await ev(`window.__mm6Debug.closeBattle(); true`);
  const collThird = await startCollisionBattle(2);
  await ev(samplerStart);
  let collMoves = 0;
  let collLastTurn = null;
  for (let turn = 0; turn < 8; turn++) {
    await waitFor(`(()=>{const g=window.__mm6State(), b=g.battle;
      return !!b&&!b.end&&b.turn==='hero'&&b.phase==='idle'&&!b.busy&&!b.attacking;})()`, 9000);
    const step = await ev(`(()=>{
      const g=window.__mm6State(), b=g.battle, hi=b.heroIdx, h=g.party[hi];
      if(!h||h.hp<=0) return {moved:false,reason:'герой мёртв'};
      const occ=new Set(), enemies=[];
      g.party.forEach(x=>{ if(x&&x.hp>0) occ.add(x.cellCol+','+x.cellRow); });
      b.enemies.forEach(e=>{ if(e&&e.alive){ occ.add(e.cellCol+','+e.cellRow); enemies.push(e); } });
      const grid=window.__mm6Debug.battleFieldReport().grid;
      const dirs=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,1],[1,-1],[-1,-1],
        [2,0],[-2,0],[0,2],[0,-2]];
      for(const d of dirs){
        const c=h.cellCol+d[0], r=h.cellRow+d[1];
        if(c<0||r<0||c>=grid.cols||r>=grid.rows||occ.has(c+','+r)) continue;
        if(enemies.some(e=>Math.max(Math.abs(e.cellCol-c),Math.abs(e.cellRow-r))<=1)) continue;
        const heroIdx=hi, from={col:h.cellCol,row:h.cellRow};
        const ok=window.__mm6Debug.gridMove(hi,c,r);
        if(ok) return {moved:true,heroIdx,from,to:{col:c,row:r},ok,mode:b.battleMode,turn:b.turn};
      }
      return {moved:false,reason:'нет свободной безопасной клетки рядом',heroIdx:hi,
        cell:{col:h.cellCol,row:h.cellRow}};
    })()`);
    if(step.moved) { collMoves++; collLastTurn = step; }
    else break;
    await sleep(60);
    const ended = await ev(`(()=>{const b=window.__mm6State().battle;return !b||!!b.end;})()`);
    if(ended) break;
  }
  const collSampler = await ev(samplerStop);
  const collThirdRep = await ev(collisionReport);
  check('коллизии: 3 героя + 2 врага за серию ходов и ответов врага не занимают чужие клетки',
    collThird.ok && collMoves >= 3 && collSampler.count >= 20 && collSampler.maxDup === 0 &&
    collThirdRep && collThirdRep.unique && collThirdRep.valid,
    JSON.stringify({collMoves, collLastTurn, collSampler, collThirdRep}));

  // Девять активных врагов + подкрепление: поле расширяется до 30×20, клетки
  // уникальны, включая BFS-подбор для индекса, чья штатная клетка занята героем.
  await ev(`window.__mm6Debug.closeBattle(); true`);
  const collMany = await startCollisionBattle(24);
  const manyRep = await ev(collisionReport);
  check('коллизии: 9 активных врагов + 3 героя на сетке 30×20 — все двенадцать клеток уникальны',
    collMany.ok && collMany.active === 9 && collMany.spectators === 15 &&
    manyRep.cols === 30 && manyRep.rows === 20 &&
    manyRep.unique && manyRep.valid && manyRep.units.length === 12,
    JSON.stringify({collMany, manyRep}));
  // Ставим героя 1 ровно на штатную клетку подкрепления №23 (13,10 в сетке 30×20),
  // чтобы BFS увёл подкрепление на соседнюю свободную клетку (13,9).
  await ev(`(()=>{const g=window.__mm6State(); g.party[1].cellCol=13; g.party[1].cellRow=10; return true;})()`);
  const reinforce = await ev(`(()=>{
    const d=window.__mm6Debug, steps=[];
    for(let i=0;i<15;i++){
      const r=d.forceReinforcement();
      steps.push({ok:!!(r&&r.ok),active:r&&r.active,spectators:r&&r.spectators});
    }
    return {steps,last:steps[steps.length-1]};
  })()`);
  const manyAfterRep = await ev(collisionReport);
  // forceReinforcement оставляет живыми первых трёх врагов и последнего подкреплённого
  // (индекс 23: его штатная клетка 13,10 занята героем 1 — BFS уводит его на 13,9).
  const lastEnemy = manyAfterRep && manyAfterRep.units.find(u => u.side === 'enemy' && u.idx === 23);
  check('коллизии: подкрепление с конфликтной штатной клеткой получает свободную клетку по BFS',
    reinforce.steps.every((s, i) => s.ok && s.active === 10 + i) &&
    reinforce.last.active === 24 && reinforce.last.spectators === 0 &&
    manyAfterRep.unique && manyAfterRep.valid && manyAfterRep.units.length === 7 &&
    manyAfterRep.units.filter(u => u.side === 'enemy').length === 4 &&
    !!lastEnemy && !(lastEnemy.col === 13 && lastEnemy.row === 10) &&
    lastEnemy.col === 13 && lastEnemy.row === 9,
    JSON.stringify({last: reinforce.last, manyAfterRep}));

  // Дистанция атаки зависит от оружия/магии: таблица attackRange.
  await ev(`window.__mm6Debug.closeBattle(); true`);
  const rangeTable = await ev(`(()=>{
    const d=window.__mm6Debug;
    const w=(wkind,quality,qualityId,name)=>({type:'weapon',wkind,quality,qualityId,name});
    return {
      sword:d.attackRange(w('sword',1,'sharp','Острый меч')),
      axe:d.attackRange(w('axe',1,'sharp','Острый топор')),
      mace:d.attackRange(w('mace',2,'gold','Золотой молот')),
      dagger:d.attackRange(w('dagger',0,'rusty','Ржавый кинжал')),
      fist:d.attackRange(null),
      twoHanded:d.attackRange(w('sword',3,'magic','Волшебный двуручный меч')),
      spear:d.attackRange(w('spear',1,'sharp','Острое копьё')),
      staff:d.attackRange(w('staff',0,'rusty','Ржавый посох')),
      bowRusty:d.attackRange(w('bow',0,'rusty','Ржавый лук')),
      bowSharp:d.attackRange(w('bow',1,'sharp','Острый лук')),
      bowGold:d.attackRange(w('bow',2,'gold','Золотой лук')),
      bowMagic:d.attackRange(w('bow',3,'magic','Волшебный лук')),
      grenade:d.attackRange({type:'grenade',element:'frost'}),
      magicWeak:d.attackRange('magic_arrow'),
      magicMedium:d.attackRange('fire'),
      magicStrong:d.attackRange('lightning_strong'),
      magicWeakObj:d.attackRange({type:'spell',tier:'weak'}),
      magicMediumObj:d.attackRange({type:'spell',tier:'medium'}),
      magicStrongObj:d.attackRange({type:'spell',tier:'strong'})
    };
  })()`);
  check('attackRange: ближний бой (меч/топор/молот/кинжал/кулаки/двуручное) — 1',
    rangeTable.sword === 1 && rangeTable.axe === 1 && rangeTable.mace === 1 &&
    rangeTable.dagger === 1 && rangeTable.fist === 1 && rangeTable.twoHanded === 1,
    JSON.stringify(rangeTable));
  check('attackRange: копьё — 2, посох — 2, гранаты — 3',
    rangeTable.spear === 2 && rangeTable.staff === 2 && rangeTable.grenade === 3,
    JSON.stringify(rangeTable));
  check('attackRange: лук слабый (rusty/sharp) — 2, сильный (gold/magic) — 3',
    rangeTable.bowRusty === 2 && rangeTable.bowSharp === 2 &&
    rangeTable.bowGold === 3 && rangeTable.bowMagic === 3, JSON.stringify(rangeTable));
  check('attackRange: магия weak — 2, medium — 3, strong — 3–4',
    rangeTable.magicWeak === 2 && rangeTable.magicWeakObj === 2 &&
    rangeTable.magicMedium === 3 && rangeTable.magicMediumObj === 3 &&
    rangeTable.magicStrong >= 3 && rangeTable.magicStrong <= 4 &&
    rangeTable.magicStrongObj >= 3 && rangeTable.magicStrongObj <= 4,
    JSON.stringify(rangeTable));

  // Сетка: удар с 13 клеток — «Слишком далеко», вплотную — «Дистанция 1 (оружие)» и урон;
  // в дуэли дистанция не важна.
  const weaponRange = await ev(`(async()=>{
    const d=window.__mm6Debug, wait=ms=>new Promise(r=>setTimeout(r,ms));
    const state=()=>window.__mm6State();
    if(state().battle) d.closeBattle();
    const b=d.startBattle([{name:'Мишень',alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,def:{},gold:[0,0]}]);
    if(!b) return {error:'бой не начался'};
    const g=state();
    g.party.forEach((h,i)=>{ h.hp=i===0?9999:0; h.maxHp=9999; h.mp=999; h.maxMp=999; });
    g.party.forEach((h,i)=>{ h.cellCol=[19,12,12][i]; h.cellRow=[5,0,1][i]; });
    b.enemies[0].cellCol=6; b.enemies[0].cellRow=5;
    b.battleMode='grid'; b.duel=null; b.turn='hero'; b.heroIdx=0; b.targetIdx=0;
    b.phase='idle'; b.busy=false; b.attacking=false; b.move=null;
    for(let r=0;r<10;r++) for(let c=0;c<20;c++) if(b.terrain&&b.terrain[r]) b.terrain[r][c]='grass';
    const cap=[], orig=b.log.push.bind(b.log);
    b.log.push=(e)=>{cap.push(e.text); return orig(e);};
    // В дуэли та же дальняя цель не считается «слишком далёкой».
    b.battleMode='duel'; b.duel={heroIdx:0,enemyIdx:0,initiator:'hero'};
    const duelRep=d.attackRangeReport();
    b.battleMode='grid'; b.duel=null;
    const rep=d.attackRangeReport();
    const farMark=cap.length, farHp=b.enemies[0].hp;
    const farOk=d.heroAttack();
    const farLogs=cap.slice(farMark);
    const farHpAfter=b.enemies[0].hp;
    b.enemies[0].cellCol=18; b.enemies[0].cellRow=5;
    b.turn='hero'; b.heroIdx=0; b.busy=false; b.attacking=false; b.phase='idle';
    const nearMark=cap.length;
    const nearOk=d.heroAttack();
    const nearLogs=cap.slice(nearMark);
    const nearHp=b.enemies[0].hp;
    const nearMode=b.battleMode;
    await wait(60);
    return {error:null,rep,duelRep,farOk,farLogs,farUnchanged:farHp===farHpAfter,
      nearOk,nearLogs,nearMode,nearDamage:farHp-nearHp};
  })()`);
  check('сетка: в дуэли дистанция не важна, в сетке с 13 клеток tooFar и текст «Слишком далеко»',
    !weaponRange.error && weaponRange.rep.dist === 13 && weaponRange.rep.range < 13 &&
    weaponRange.rep.tooFar && /^Слишком далеко: дистанция 13, у вас \d+$/.test(weaponRange.rep.text) &&
    !weaponRange.duelRep.tooFar && weaponRange.duelRep.text === '',
    JSON.stringify(weaponRange));
  check('сетка: удар с 13 клеток отклонён с логом «Слишком далеко», враг не ранен',
    weaponRange.farOk === false && weaponRange.farUnchanged &&
    weaponRange.farLogs.some(t => /^Слишком далеко: дистанция 13, у вас \d+$/.test(t)),
    JSON.stringify(weaponRange));
  check('сетка: удар вплотную проходит, в логе «Дистанция 1 (оружие)», урон и дуэль',
    weaponRange.nearOk === true && weaponRange.nearDamage > 0 && weaponRange.nearMode === 'duel' &&
    weaponRange.nearLogs.some(t => /^Дистанция 1 \([^)]+\)\.$/.test(t)),
    JSON.stringify(weaponRange));

  // Магия в сетке: weak — 2, medium — 3, strong — 3–4; вне дальности отказ без траты маны.
  await ev(`window.__mm6Debug.closeBattle(); true`);
  const magicRange = await ev(`(async()=>{
    const d=window.__mm6Debug, wait=ms=>new Promise(r=>setTimeout(r,ms));
    const state=()=>window.__mm6State();
    const b=d.startBattle([{name:'Цель магии',alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,def:{},gold:[0,0]}]);
    if(!b) return {error:'бой не начался'};
    const g=state();
    g.party.forEach((h,i)=>{ h.hp=i===0?9999:0; h.maxHp=9999; h.mp=999; h.maxMp=999;
      h.spells=['magic_arrow','fire','lightning_strong']; });
    g.party.forEach((h,i)=>{ h.cellCol=[19,12,12][i]; h.cellRow=[5,0,1][i]; });
    b.battleMode='grid'; b.duel=null; b.turn='hero'; b.heroIdx=0; b.targetIdx=0;
    b.phase='idle'; b.busy=false; b.attacking=false; b.move=null;
    for(let r=0;r<10;r++) for(let c=0;c<20;c++) if(b.terrain&&b.terrain[r]) b.terrain[r][c]='grass';
    const cap=[], orig=b.log.push.bind(b.log);
    b.log.push=(e)=>{cap.push(e.text); return orig(e);};
    const idle=async()=>{
      const end=Date.now()+9000;
      while(Date.now()<end){
        const bb=state().battle;
        if(bb&&!bb.end&&bb.turn==='hero'&&bb.phase==='idle'&&!bb.busy&&!bb.attacking&&bb.heroIdx===0) return bb;
        await wait(20);
      }
      return state().battle;
    };
    await idle();
    const tryCast=async(spellId,dist)=>{
      const bb=state().battle;
      bb.enemies[0].cellCol=19-dist; bb.enemies[0].cellRow=5;
      bb.turn='hero'; bb.heroIdx=0; bb.targetIdx=0; bb.busy=false; bb.attacking=false; bb.phase='idle';
      const mark=cap.length, hpBefore=bb.enemies[0].hp, mpBefore=g.party[0].mp;
      const ok=d.castSpell(spellId,0);
      const logs=cap.slice(mark);
      const res={ok,logs,damage:hpBefore-bb.enemies[0].hp,mpSpent:mpBefore-g.party[0].mp};
      await wait(50);
      return res;
    };
    const farWeak=await tryCast('magic_arrow',5); await idle();
    const nearWeak=await tryCast('magic_arrow',2); await idle();
    const farMedium=await tryCast('fire',4); await idle();
    const nearMedium=await tryCast('fire',3); await idle();
    const farStrong=await tryCast('lightning_strong',5); await idle();
    const nearStrong=await tryCast('lightning_strong',3); await idle();
    return {error:null,farWeak,nearWeak,farMedium,nearMedium,farStrong,nearStrong};
  })()`);
  check('магия weak (дальность 2): с 5 клеток отказ «Слишком далеко» без маны, с 2 клеток урон и лог дистанции',
    !magicRange.error && magicRange.farWeak.ok === false && magicRange.farWeak.damage === 0 &&
    magicRange.farWeak.mpSpent === 0 &&
    magicRange.farWeak.logs.some(t => /^Слишком далеко: дистанция 5, у вас 2$/.test(t)) &&
    magicRange.nearWeak.ok === true && magicRange.nearWeak.damage > 0 &&
    magicRange.nearWeak.logs.some(t => t === 'Дистанция 2 (магия «Магическая стрела»).'),
    JSON.stringify(magicRange));
  check('магия medium (дальность 3): с 4 клеток отказ «Слишком далеко» без маны, с 3 клеток урон и лог дистанции',
    !magicRange.error && magicRange.farMedium.ok === false && magicRange.farMedium.damage === 0 &&
    magicRange.farMedium.mpSpent === 0 &&
    magicRange.farMedium.logs.some(t => /^Слишком далеко: дистанция 4, у вас 3$/.test(t)) &&
    magicRange.nearMedium.ok === true && magicRange.nearMedium.damage > 0 &&
    magicRange.nearMedium.logs.some(t => t === 'Дистанция 3 (магия «Огненный шар»).'),
    JSON.stringify(magicRange));
  check('магия strong (дальность 3–4): с 5 клеток отказ «Слишком далеко» без маны, с 3 клеток урон и лог дистанции',
    !magicRange.error && magicRange.farStrong.ok === false && magicRange.farStrong.damage === 0 &&
    magicRange.farStrong.mpSpent === 0 &&
    magicRange.farStrong.logs.some(t => /^Слишком далеко: дистанция 5, у вас [34]$/.test(t)) &&
    magicRange.nearStrong.ok === true && magicRange.nearStrong.damage > 0 &&
    magicRange.nearStrong.logs.some(t => /^Дистанция 3 \(магия «Молния сильная»\)\.$/.test(t)),
    JSON.stringify(magicRange));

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
