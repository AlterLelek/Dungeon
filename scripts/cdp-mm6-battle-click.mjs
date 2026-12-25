// CDP-проверка реального ввода в бою MM6: клик/тап по «фишке» действия и по врагу.
// Запуск: node scripts/cdp-mm6-battle-click.mjs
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
const profile = await mkdtemp(join(tmpdir(), 'mm6-click-'));
const chrome = spawn(chromePath, ['--headless=new', '--no-sandbox', '--disable-gpu',
  '--remote-debugging-port=' + debugPort, '--user-data-dir=' + profile, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const apiSleep = sleep;
let ws, seq = 0;
const pending = new Map();
const consoleErrors = [], badResponses = [];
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
let failures = 0;
function check(name, ok, info = '') {
  console.log(`${ok ? 'PASS' : 'FAIL'} · ${name}${info ? ' · ' + info : ''}`);
  if (!ok) failures++;
}
try {
  ws = new WebSocket(await connect());
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  ws.onmessage = ev => {
    const m = JSON.parse(ev.data);
    if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error')
      consoleErrors.push(m.params.args.map(a => a.value || a.description || '').join(' '));
    if (m.method === 'Runtime.exceptionThrown') consoleErrors.push(m.params.exceptionDetails.text);
    if (m.method === 'Network.responseReceived' && m.params.response.status >= 400)
      badResponses.push(m.params.response.status + ' ' + m.params.response.url);
    if (m.id && pending.has(m.id)) {
      const p = pending.get(m.id); pending.delete(m.id);
      m.error ? p.rej(new Error(JSON.stringify(m.error))) : p.res(m.result);
    }
  };
  await send('Runtime.enable'); await send('Page.enable'); await send('Network.enable');
  async function ev(expr) {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + (r.exceptionDetails.exception?.description || ''));
    return r.result.value;
  }
  async function waitFor(expr, timeout = 6000) {
    const end = Date.now() + timeout;
    while (Date.now() < end) {
      if (await ev(expr)) return true;
      await sleep(60);
    }
    throw new Error('таймаут: ' + expr);
  }
  async function click(x, y) {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  }
  async function tap(x, y) {
    await send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    await send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
  async function clientOf(point) {
    const r = await ev(`(()=>{const r=document.getElementById('cv').getBoundingClientRect();return {left:r.left,top:r.top,width:r.width,height:r.height};})()`);
    const scale = Math.min(r.width / 640, r.height / 360);
    return { x: r.left + (r.width - 640 * scale) / 2 + point.x * scale,
      y: r.top + (r.height - 360 * scale) / 2 + point.y * scale };
  }
  const CHIP_BUTTON={attack:'btnAttack',spell:'btnSpell',flee:'btnFlee',inv:'btnInv'};
  const chipPoint = async id => ev(`(()=>{const e=document.getElementById('${CHIP_BUTTON[id]}');
    const r=e.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};})()`);
  const enemyPoint = async i => clientOf(await ev(`window.__mm6Debug.battleEnemyCanvasPoint(${i})`));
  const clickEnemy = async i => { const p = await enemyPoint(i); await click(p.x, p.y); };
  const clickChip = async id => { const p = await chipPoint(id); await click(p.x, p.y); };
  const tapChip = async id => { const p = await chipPoint(id); await tap(p.x, p.y); };
  const tapEnemy = async i => { const p = await enemyPoint(i); await tap(p.x, p.y); };
  const state = () => ev(`(()=>{const g=window.__mm6State(),b=g&&g.battle;if(!b)return null;
    return {hp:b.enemies.map(e=>Math.round(e.hp)),targetIdx:b.targetIdx,busy:b.busy,turn:b.turn,heroIdx:b.heroIdx,
      anim:b.anim?{who:b.anim.who,idx:b.anim.idx,lunge:b.anim.lunge,dx:b.anim.dx}:null,
      armed:window.__mm6Debug.battleInputReport().armed,mp:g.party.map(h=>Math.round(h.mp)),
      log:b.log.map(e=>e.text),toast:document.getElementById('toast').textContent};})()`);
  async function waitHero(heroIdx = null) {
    await waitFor(`(()=>{const b=window.__mm6State().battle;return !!b&&!b.end&&b.turn==='hero'&&!b.busy&&` +
      (heroIdx === null ? 'true' : `b.heroIdx===${heroIdx}`) + `;})()`);
  }
  // Ставит врага на свободную соседнюю клетку активного героя (в радиусе любой атаки).
  const placeEnemyNearHero = async (enemyIdx) => ev(`(()=>{
    const g=window.__mm6State(),b=g.battle,hi=b.heroIdx,h=g.party[hi],e=b.enemies[${enemyIdx}];
    const grid=window.__mm6Debug.battleFieldReport().grid;
    const occ=new Set();
    g.party.forEach((x,i)=>{ if(i!==hi&&x&&x.hp>0) occ.add(x.cellCol+','+x.cellRow); });
    b.enemies.forEach((x,i)=>{ if(i!==${enemyIdx}&&x&&x.alive) occ.add(x.cellCol+','+x.cellRow); });
    const dirs=[[1,0],[-1,0],[0,1],[0,-1]];
    for(const d of dirs){
      const c=h.cellCol+d[0], r=h.cellRow+d[1];
      if(c<0||r<0||c>=grid.cols||r>=grid.rows||occ.has(c+','+r)) continue;
      e.cellCol=c; e.cellRow=r;
      if(b.terrain&&b.terrain[r]) b.terrain[r][c]='grass';
      return {ok:true,col:c,row:r,heroIdx:hi};
    }
    return {ok:false};
  })()`);
  async function setupBattle() {
    await ev(`(()=>{window.__mm6Debug.startGame('normal',[0,1,2]);
      const g=window.__mm6State();g.party.forEach(h=>{h.spells=['fire','shield'];h.mp=999;h.maxMp=999;h.hp=999;h.maxHp=999;});
      const mk=(name)=>({name,alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,def:{},gold:[0,0]});
      window.__mm6Debug.startBattle([mk('Враг A'),mk('Враг B')]);
      const b=window.__mm6State().battle;
      if(b){b.battleMode='duel';b.duel={heroIdx:b.heroIdx||0,enemyIdx:0,initiator:'hero'};}
      return true;})()`);
    await waitHero();
  }
  async function playWith(input) {
    await send('Page.navigate', { url: base + '/games/mm6/index.html' });
    await waitFor('!!window.__mm6Debug', 8000);
    const play = await ev(`(()=>{const r=document.getElementById('ul-play').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};})()`);
    await input(play.x, play.y);
    await waitFor('!!window.__mm6State() && document.getElementById("unified-launch").classList.contains("ul-hidden")', 8000);
  }

  // --- PC: реальные клики мышью ---
  await playWith(click);
  await setupBattle();
  const field = await ev('window.__mm6Debug.battleFieldReport()');
  const grid = field.grid;
  const inCell = p => p.x === grid.x0 + p.col * grid.cellW + grid.cellW / 2 &&
    p.y === grid.y0 + p.row * grid.cellH + grid.cellH / 2;
  const enemyRow0 = Math.floor(grid.rows / 2) - 2;
  const fieldOk = grid.cols === 20 && grid.rows === 10 && grid.cellW === 21 && grid.cellH === 22 &&
    grid.x0 >= 640 / 3 && grid.x0 + grid.cols * grid.cellW <= 634 &&
    grid.y0 + grid.rows * grid.cellH <= 260 &&
    field.heroes.length === 3 &&
    field.heroes.every((p, i) => p.col === grid.cols - 1 - i &&
      p.row === Math.floor(grid.rows / 2) - 2 + i && inCell(p)) &&
    field.enemies.length === 2 &&
    field.enemies.every((p, i) => p.col === 2 + Math.floor(i / 2) &&
      p.row === (i % 2 ? enemyRow0 + 2 : enemyRow0) && inCell(p));
  check('герои и враги стоят в центрах клеток базовой сетки 20×10', fieldOk,
    JSON.stringify({ grid, heroes: field.heroes, enemies: field.enemies }));
  const layers = await ev(`(()=>{const p=(id)=>getComputedStyle(document.getElementById(id)).pointerEvents;
    return {overlay:getComputedStyle(document.getElementById('unified-launch')).display,
      controls:p('controls'),party:p('party'),toast:p('toast')};})()`);
  check('оверлей старта скрыт, слои не перехватывают клик',
    layers.overlay === 'none' && layers.controls === 'none' && layers.party === 'none' && layers.toast === 'none', JSON.stringify(layers));

  const s0 = await state();
  const atkChip = await chipPoint('attack');
  const elAtChip = await ev(`(()=>{const n=document.elementFromPoint(${atkChip.x},${atkChip.y});return n?(n.id||n.tagName):null;})()`);
  const textChips = await ev(`window.__mm6Debug.battleInputReport().chips.length`);
  check('кнопка «Атака» живёт в правом доке, а текстовое окно свободно от кнопок',
    elAtChip === 'btnAttack' && textChips === 0, JSON.stringify({ el: elAtChip, chips: textChips }));

  // В начале боя цель уже выбрана — первый враг.
  check('в начале боя целью выбран первый враг', s0.targetIdx === 0, JSON.stringify(s0.targetIdx));
  await clickChip('attack');
  const s1 = await state();
  check('атака сразу бьёт по первому врагу без выбора',
    !s1.armed && s1.hp[0] < s0.hp[0],
    JSON.stringify({ target: s1.targetIdx, hp: s1.hp, armed: s1.armed }));
  check('ударивший герой делает выпад вверх-влево',
    !!s1.anim && s1.anim.who === 'hero' && s1.anim.idx === s0.heroIdx &&
    s1.anim.lunge > 0 && s1.anim.dx < 0,
    JSON.stringify(s1.anim));

  // Выбор цели сам по себе не наносит урона и не тратит ману.
  // Врага ставим в радиусе атаки: клик в упор только выбирает цель и не двигает героя.
  await waitHero();
  await placeEnemyNearHero(1);
  await clickEnemy(1);
  const s2 = await state();
  check('клик по врагу в радиусе атаки выбирает цель, но не атакует',
    s2.targetIdx === 1 && !s2.armed && !s2.busy && s2.hp[1] === s1.hp[1] && s2.mp[s2.heroIdx] === s1.mp[s1.heroIdx] &&
    s2.log.some(t => /^Дистанция 1 \(/.test(t)),
    JSON.stringify({ target: s2.targetIdx, hp: s2.hp, mp: s2.mp, busy: s2.busy }));

  // После ответа врага бой возвращается на сетку и ход переходит следующему герою:
  // ставим выбранного врага в соседнюю клетку, чтобы удар в сетке был в пределах дальности.
  await ev(`(()=>{const g=window.__mm6State(),b=g.battle,h=g.party[b.heroIdx],e=b.enemies[1];
    const cols=window.__mm6Debug.battleFieldReport().grid.cols;
    e.cellCol=h.cellCol+1<cols?h.cellCol+1:h.cellCol-1; e.cellRow=h.cellRow;
    return {heroIdx:b.heroIdx,mode:b.battleMode,phase:b.phase};})()`);

  // Ключевой сценарий: атака по уже выбранной цели бьёт без второго клика по врагу.
  await clickChip('attack');
  const s3 = await state();
  check('атака по выбранной цели бьёт без повторного клика',
    s3.targetIdx === 1 && !s3.armed && s3.hp[1] < s2.hp[1] && s3.log.some(t => /ударил|ударила/.test(t)) &&
    s3.log.some(t => /^Дистанция 1 \(/.test(t)),
    JSON.stringify({ target: s3.targetIdx, hp: s3.hp, armed: s3.armed }));

  await waitHero();
  await placeEnemyNearHero(0);
  const beforeSwitch = await state();
  await clickEnemy(0);
  const afterSwitch = await state();
  check('клик по другому врагу только переключает цель',
    afterSwitch.targetIdx === 0 && afterSwitch.hp.every((hp, i) => hp === beforeSwitch.hp[i]) &&
    afterSwitch.mp[afterSwitch.heroIdx] === beforeSwitch.mp[beforeSwitch.heroIdx],
    JSON.stringify({ target: afterSwitch.targetIdx, hp: afterSwitch.hp, mp: afterSwitch.mp }));

  await waitHero();
  await clickChip('spell');
  check('фишка «Магия» открывает меню', await ev(`!document.getElementById('spellMenu').classList.contains('hidden')`));
  const spellBtn = await ev(`(()=>{const b=document.querySelector('#spellList button[data-spell="fire"]');if(!b)return null;const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};})()`);
  check('кнопка огненного шара доступна', !!spellBtn, JSON.stringify(spellBtn));
  const beforeSpell = await state();
  await click(spellBtn.x, spellBtn.y);
  const cast = await state();
  check('целевая магия по выбранной цели срабатывает сразу',
    !cast.armed && cast.hp[0] < beforeSpell.hp[0] && cast.mp[cast.heroIdx] < beforeSpell.mp[beforeSpell.heroIdx] &&
    cast.log.some(t => /применяет/.test(t)) &&
    await ev(`document.getElementById('spellMenu').classList.contains('hidden')`),
    JSON.stringify({ hp: cast.hp, mp: cast.mp }));

  await waitHero();
  await placeEnemyNearHero(1);
  const beforeMpSwitch = await state();
  await clickEnemy(1);
  const mpSwitch = await state();
  check('смена цели кликом не расходует ману',
    mpSwitch.targetIdx === 1 && mpSwitch.mp[mpSwitch.heroIdx] === beforeMpSwitch.mp[beforeMpSwitch.heroIdx] &&
    mpSwitch.hp.every((hp, i) => hp === beforeMpSwitch.hp[i]),
    JSON.stringify({ target: mpSwitch.targetIdx, mp: mpSwitch.mp }));

  await clickChip('spell');
  const shieldBtn = await ev(`(()=>{const b=document.querySelector('#spellList button[data-spell="shield"]');const r=b.getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};})()`);
  await click(shieldBtn.x, shieldBtn.y);
  const selfSpell = await state();
  check('заклинание на себя применяется без выбора цели',
    !selfSpell.armed && selfSpell.log.some(t => /щит/.test(t)), JSON.stringify({ armed: selfSpell.armed }));

  await waitHero();
  const beforeArrows = await state();
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39, nativeVirtualKeyCode: 39 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: 'ArrowRight', code: 'ArrowRight', windowsVirtualKeyCode: 39, nativeVirtualKeyCode: 39 });
  const afterArrows = await state();
  check('стрелки переключают цель и сохраняют её между ходами',
    afterArrows.targetIdx !== beforeArrows.targetIdx && !afterArrows.armed,
    JSON.stringify({ from: beforeArrows.targetIdx, to: afterArrows.targetIdx }));

  // На сетке удар в упор доступен только по цели рядом с активным героем:
  // ставим выбранного стрелками врага в соседнюю клетку перед пробелом.
  await ev(`(()=>{const g=window.__mm6State(),b=g.battle,h=g.party[b.heroIdx],e=b.enemies[${afterArrows.targetIdx}];
    const cols=window.__mm6Debug.battleFieldReport().grid.cols;
    e.cellCol=h.cellCol+1<cols?h.cellCol+1:h.cellCol-1; e.cellRow=h.cellRow; return true;})()`);
  const beforeSpace = await state();
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: ' ', code: 'Space', windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: ' ', code: 'Space', windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
  const afterSpace = await state();
  check('пробел бьёт по выбранной цели без клика по ней',
    afterSpace.hp[afterArrows.targetIdx] < beforeSpace.hp[afterArrows.targetIdx],
    JSON.stringify({ target: afterArrows.targetIdx, hp: afterSpace.hp }));

  // --- Мобильный тап: выбор цели и удар по ней отдельными действиями ---
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 1 });
  await playWith(tap);
  await setupBattle();
  const m0 = await state();
  check('на тач-экране цель тоже выбрана автоматически', m0.targetIdx === 0, JSON.stringify(m0.targetIdx));
  await tapChip('attack');
  const m1 = await state();
  check('тап по «Атаке» сразу бьёт по первому врагу',
    !m1.armed && m1.hp[0] < m0.hp[0], JSON.stringify({ target: m1.targetIdx, hp: m1.hp, armed: m1.armed }));
  await waitHero();
  await placeEnemyNearHero(1);
  await tapEnemy(1);
  const m2 = await state();
  check('тап по другому врагу только переключает цель',
    m2.targetIdx === 1 && m2.hp[1] === m1.hp[1],
    JSON.stringify({ target: m2.targetIdx, hp: m2.hp, armed: m2.armed }));

  // --- Режимы боя: сетка, движение, столкновение → дуэль → возврат на сетку ---
  await send('Emulation.clearDeviceMetricsOverride');
  await send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await ev(`(()=>{const d=window.__mm6Debug;d.closeBattle();
    const mk=(name,hp)=>({name,alive:true,hp,maxHp:hp,atk:1,defVal:0,speed:1,def:{},gold:[0,0]});
    d.startBattle([mk('Сетка A',10),mk('Сетка B',10)]);return true;})()`);
  await waitFor(`(()=>{const b=window.__mm6State().battle;return !!b&&b.turn==='hero'&&!b.busy&&b.phase==='idle'&&!b.attacking;})()`, 8000);
  const rangeCheck = await ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), b=g.battle, hi=b.heroIdx, h=g.party[hi];
    const before=d.mechanicsReport();
    const oldSpeed=before.settings.heroSpeed;
    const cur=before.party[hi].speed;
    d.setSettings({heroSpeed:oldSpeed*8.5/cur});
    // Для проверки формулы ставим под героем сушу, затем отдельно проверяем штраф воды.
    const oldKind=b.terrain&&b.terrain[h.cellRow]?b.terrain[h.cellRow][h.cellCol]:null;
    if(b.terrain&&b.terrain[h.cellRow]) b.terrain[h.cellRow][h.cellCol]='grass';
    const rep=d.mechanicsReport();
    const p=rep.party[hi];
    const dryRange=d.heroMoveRange(hi);
    if(b.terrain&&b.terrain[h.cellRow]) b.terrain[h.cellRow][h.cellCol]='water';
    const waterRange=d.heroMoveRange(hi);
    if(b.terrain&&b.terrain[h.cellRow]) b.terrain[h.cellRow][h.cellCol]='grass';
    const range=d.heroMoveRange(hi);
    return {oldSpeed,speed:p.speed,load:p.loadLevel,range,dryRange,waterRange,oldKind,heroIdx:hi};
  })()`);
  check('heroMoveRange: скорость 8.5 и нагрузка normal дают радиус 4 (не 10), вода даёт −1',
    Math.abs(rangeCheck.speed - 8.5) < 0.001 && rangeCheck.load === 'normal' &&
    rangeCheck.dryRange === 4 && rangeCheck.range === 4 && rangeCheck.waterRange === 3,
    JSON.stringify(rangeCheck));

  const blink1 = await ev(`(()=>{
    const d=window.__mm6Debug,g=window.__mm6State(),b=g.battle,hi=b.heroIdx;
    const h=g.party[hi],from={col:h.cellCol,row:h.cellRow};
    const occ=new Set();
    g.party.forEach(x=>{ if(x&&x.hp>0) occ.add(x.cellCol+','+x.cellRow); });
    b.enemies.forEach(e=>{ if(e&&e.alive) occ.add(e.cellCol+','+e.cellRow); });
    const g0=d.battleFieldReport().grid;
    const expected=[];
    for(let r=0;r<g0.rows;r++) for(let c=0;c<g0.cols;c++){
      const dist=Math.abs(c-from.col)+Math.abs(r-from.row);
      if(dist>=1&&dist<=4&&!occ.has(c+','+r)) expected.push(c+','+r);
    }
    const rep=d.battleMoveReport();
    const got=rep.cells.map(x=>x.col+','+x.row);
    return {from,range:rep.range,alpha:rep.alpha,got,expected,sorted:got.slice().sort(),
      turn:rep.turn,busy:rep.busy,expectedSorted:expected.slice().sort()};
  })()`);
  const blinkAlphas = [blink1.alpha];
  for (let i = 0; i < 4; i++) {
    await apiSleep(180);
    blinkAlphas.push(await ev(`window.__mm6Debug.battleMoveReport().alpha`));
  }
  const blinkMin = Math.min(...blinkAlphas), blinkMax = Math.max(...blinkAlphas);
  check('поле хода в ход героя подсвечивает клетки радиуса без занятых и пульсирует alpha 0.2–0.4',
    blink1.range === 4 && blink1.turn === 'hero' && !blink1.busy &&
    blink1.got.length > 0 && JSON.stringify(blink1.sorted) === JSON.stringify(blink1.expectedSorted) &&
    blinkAlphas.every(a => a >= 0.2 && a <= 0.4) && blinkMax - blinkMin > 0.01,
    JSON.stringify({blink1:{range:blink1.range,count:blink1.got.length,alpha:blink1.alpha,
      from:blink1.from,expected:blink1.expected.length},alphas:blinkAlphas}));

  const farClick = await ev(`(()=>{
    const d=window.__mm6Debug,g=window.__mm6State(),b=g.battle,hi=b.heroIdx,h=g.party[hi];
    const from={col:h.cellCol,row:h.cellRow};
    const target={col:Math.max(0,from.col-10),row:from.row};
    const dist=Math.abs(target.col-from.col)+Math.abs(target.row-from.row);
    const beforeToast=document.getElementById('toast').textContent;
    const ok=d.gridMove(hi,target.col,target.row);
    return {ok,from,dist,to:{col:h.cellCol,row:h.cellRow},range:d.heroMoveRange(hi),
      toast:document.getElementById('toast').textContent,beforeToast,busy:!!b.busy,
      moving:!!b.move,changed:from.col!==h.cellCol||from.row!==h.cellRow};
  })()`);
  check('клик дальше радиуса: toast «Слишком далеко: N клеток, у вас M», герой не двигается',
    farClick.ok === false && farClick.dist === 10 && farClick.range === 4 &&
    !farClick.changed && !farClick.busy && !farClick.moving &&
    /^Слишком далеко: 10 клеток, у вас 4$/.test(farClick.toast),
    JSON.stringify(farClick));

  const stepMove = await ev(`(async()=>{
    const d=window.__mm6Debug,g=window.__mm6State(),b=g.battle,hi=b.heroIdx,h=g.party[hi];
    const from={col:h.cellCol,row:h.cellRow};
    const to={col:from.col-3,row:from.row};
    const ok=d.gridMove(hi,to.col,to.row);
    const initial={col:h.cellCol,row:h.cellRow};
    const seen=[];
    const t0=performance.now();
    let sawEnemyTurn=false, nextHeroIdx=-1;
    const push=()=>{const c={col:h.cellCol,row:h.cellRow,t:Math.round(performance.now()-t0)};
      if(!seen.length||seen[seen.length-1].col!==c.col||seen[seen.length-1].row!==c.row) seen.push(c);};
    push();
    while(performance.now()-t0<4000){
      push();
      const bb=window.__mm6State().battle;
      if(!bb||bb.end) break;
      if(bb.turn==='enemy') sawEnemyTurn=true;
      if(!bb.busy&&!bb.move&&bb.turn==='hero'&&bb.phase==='idle'&&!bb.attacking){ nextHeroIdx=bb.heroIdx; break; }
      await new Promise(r=>setTimeout(r,15));
    }
    return {ok,from,to,initial,seen,mode:b.battleMode,heroIdx:hi,sawEnemyTurn,nextHeroIdx,
      steps:seen.map((c,i)=>i===0?0:Math.abs(c.col-seen[i-1].col)+Math.abs(c.row-seen[i-1].row)),
      totalMs:seen.length>1?seen[seen.length-1].t-seen[0].t:0};
  })()`);
  check('gridMove идёт пошагово по клеткам 150–200 мс, без телепорта, затем передаёт ход',
    stepMove.ok && stepMove.initial.col === stepMove.from.col &&
    stepMove.initial.row === stepMove.from.row &&
    stepMove.seen.length >= 4 &&
    stepMove.seen[stepMove.seen.length-1].col === stepMove.to.col &&
    stepMove.seen[stepMove.seen.length-1].row === stepMove.to.row &&
    stepMove.steps.every(s => s === 0 || s === 1) &&
    stepMove.totalMs >= 280 &&
    stepMove.nextHeroIdx >= 0 && stepMove.nextHeroIdx !== stepMove.heroIdx,
    JSON.stringify(stepMove));
  await ev(`window.__mm6Debug.setSettings({heroSpeed:${rangeCheck.oldSpeed}}); true`);
  await waitFor(`(()=>{const b=window.__mm6State().battle;return !!b&&b.turn==='hero'&&!b.busy&&b.phase==='idle'&&!b.attacking;})()`, 8000);
  const collide = await ev(`(()=>{const b=window.__mm6State().battle,g=window.__mm6State();
    const hi=b.heroIdx,e=b.enemies.findIndex(x=>x.alive),cell=(()=>{
      const c=b.enemies[e];return {col:c.cellCol,row:c.cellRow};})();
    // Ставим активного героя вплотную к врагу: столкновение на его клетке сразу открывает дуэль.
    const h=g.party[hi];
    const cols=window.__mm6Debug.battleFieldReport().grid.cols;
    h.cellCol=Math.min(cols-1,cell.col+1); h.cellRow=cell.row;
    const other=g.party.findIndex((x,i)=>i!==hi&&x.hp>0&&x.cellCol===h.cellCol&&x.cellRow===h.cellRow);
    if(other>=0) h.cellCol=Math.max(0,cell.col-1);
    const ok=window.__mm6Debug.gridMove(hi,cell.col,cell.row);
    return {ok,mode:b.battleMode,duel:b.duel&&{heroIdx:b.duel.heroIdx,enemyIdx:b.duel.enemyIdx},
      field:window.__mm6Debug.battleFieldReport().duel};})()`);
  check('столкновение на сетке переводит бой в дуэль 1v1 (герой слева, враг справа)',
    collide.mode === 'duel' && !!collide.field &&
    collide.field.hero.x < collide.field.enemy.x,
    JSON.stringify(collide));
  const duelKill = await ev(`(()=>{const g=window.__mm6State(),b=g.battle;
    const ei=b.duel.enemyIdx;b.enemies[ei].hp=1;
    window.__mm6Debug.heroAttack();
    return {mode:b.battleMode,alive:b.enemies.map(e=>e.alive),targetIdx:b.targetIdx,
      end:b.end};})()`);
  check('победа в дуэли при живых врагах возвращает на сетку к следующему врагу',
    duelKill.mode === 'grid' && duelKill.alive.some(Boolean) && !duelKill.end &&
    duelKill.targetIdx === duelKill.alive.findIndex(Boolean),
    JSON.stringify(duelKill));

  await apiSleep(700);
  const cleared = await ev(`(()=>{const g=window.__mm6State(),b=g.battle;if(!b)return {closed:true};
    const ei=b.enemies.findIndex(e=>e.alive);if(ei<0)return {closed:false,mode:b.battleMode,end:b.end};
    b.enemies[ei].hp=1;b.targetIdx=ei;b.turn='hero';b.busy=false;
    b.battleMode='duel';b.duel={heroIdx:b.heroIdx,enemyIdx:ei,initiator:'hero'};
    window.__mm6Debug.heroAttack();
    return {mode:b.battleMode,end:b.end,alive:b.enemies.map(e=>e.alive)};})()`);
  check('последний враг завершает бой и возвращает на карту',
    cleared.end === 'win' || cleared.end === 'lose', JSON.stringify(cleared));

  // --- Дистанция атаки по оружию и магии, подход к врагу кликом ---
  // Дожидаемся, пока заставка победы прошлого боя снимется и перестанет перехватывать клавиши.
  await waitFor(`!document.getElementById('battleEndOverlay')`, 5000);
  const ranges = await ev(`(()=>{
    const d=window.__mm6Debug;
    const w=(wkind,quality,qualityId,name)=>({type:'weapon',wkind,quality,qualityId,name});
    return {
      sword:d.attackRange(w('sword',1,'sharp','Острый меч')),
      axe:d.attackRange(w('axe',1,'sharp','Острый топор')),
      twoHanded:d.attackRange(w('axe',2,'gold','Золотой двуручный топор')),
      dagger:d.attackRange(w('dagger',0,'rusty','Ржавый кинжал')),
      fist:d.attackRange(null),
      spear:d.attackRange(w('spear',1,'sharp','Острое копьё')),
      staff:d.attackRange(w('staff',0,'rusty','Ржавый посох')),
      bowRusty:d.attackRange(w('bow',0,'rusty','Ржавый лук')),
      bowSharp:d.attackRange(w('bow',1,'sharp','Острый лук')),
      bowGold:d.attackRange(w('bow',2,'gold','Золотой лук')),
      bowMagic:d.attackRange(w('bow',3,'magic','Волшебный лук')),
      grenade:d.attackRange({type:'grenade',element:'fire'}),
      magicWeak:d.attackRange('magic_arrow'),
      magicMedium:d.attackRange('fire'),
      magicStrong:d.attackRange('lightning_strong'),
      magicWeakObj:d.attackRange({type:'spell',tier:'weak'}),
      magicMediumObj:d.attackRange({type:'spell',tier:'medium'}),
      magicStrongObj:d.attackRange({type:'spell',tier:'strong'})
    };
  })()`);
  check('attackRange: ближний бой и двуручное — 1, кулаки — 1',
    ranges.sword === 1 && ranges.axe === 1 && ranges.twoHanded === 1 &&
    ranges.dagger === 1 && ranges.fist === 1, JSON.stringify(ranges));
  check('attackRange: копьё — 2, посох — 2, гранаты — 3',
    ranges.spear === 2 && ranges.staff === 2 && ranges.grenade === 3, JSON.stringify(ranges));
  check('attackRange: лук слабый (ржавый/острый) — 2, сильный (золотой/волшебный) — 3',
    ranges.bowRusty === 2 && ranges.bowSharp === 2 &&
    ranges.bowGold === 3 && ranges.bowMagic === 3, JSON.stringify(ranges));
  check('attackRange: магия weak — 2, medium — 3, strong — 3–4',
    ranges.magicWeak === 2 && ranges.magicWeakObj === 2 &&
    ranges.magicMedium === 3 && ranges.magicMediumObj === 3 &&
    ranges.magicStrong >= 3 && ranges.magicStrong <= 4 &&
    ranges.magicStrongObj >= 3 && ranges.magicStrongObj <= 4, JSON.stringify(ranges));

  await ev(`(()=>{const d=window.__mm6Debug; if(window.__mm6State().battle) d.closeBattle();
    const mk=(name)=>({name,alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,def:{},gold:[0,0]});
    d.startBattle([mk('Дальний A'),mk('Дальний B')]); return true;})()`);
  await waitFor(`(()=>{const b=window.__mm6State().battle;return !!b&&b.turn==='hero'&&b.phase==='idle'&&!b.busy&&!b.attacking;})()`, 8000);
  // Герой в 13 клетках от врага: клик по врагу ведёт героя к цели, а не показывает «Слишком далеко».
  const farSetup = await ev(`(()=>{
    const d=window.__mm6Debug,g=window.__mm6State(),b=g.battle,grid=d.battleFieldReport().grid;
    g.party.forEach((h,i)=>{ h.hp=9999; h.maxHp=9999; h.cellCol=[19,10,10][i]; h.cellRow=[5,0,1][i]; });
    b.enemies[0].cellCol=6; b.enemies[0].cellRow=5;
    b.enemies[1].cellCol=6; b.enemies[1].cellRow=7;
    b.battleMode='grid'; b.duel=null; b.turn='hero'; b.heroIdx=0; b.targetIdx=1;
    b.phase='idle'; b.busy=false; b.attacking=false; b.move=null;
    for(let r=0;r<grid.rows;r++) for(let c=0;c<grid.cols;c++)
      if(b.terrain&&b.terrain[r]) b.terrain[r][c]='grass';
    b.targetIdx=0;
    const rep=d.attackRangeReport();
    return {dist:rep.dist,attackRange:rep.range,label:rep.label,moveRange:d.heroMoveRange(0),
      grid:{cols:grid.cols,rows:grid.rows}};
  })()`);
  check('подготовка подхода: герой в 13 клетках от врага, дистанция атаки меньше 13, радиус хода есть',
    farSetup.dist === 13 && farSetup.attackRange < 13 && farSetup.moveRange >= 2 &&
    farSetup.grid.cols === 20 && farSetup.grid.rows === 10, JSON.stringify(farSetup));
  const farLogStart = await ev(`window.__mm6State().battle.log.length`);
  const farEnemyPoint = await enemyPoint(0);
  await click(farEnemyPoint.x, farEnemyPoint.y);
  await apiSleep(40);
  const approachStart = await ev(`(()=>{const g=window.__mm6State(),b=g.battle,h=g.party[0];
    return {targetIdx:b.targetIdx,busy:!!b.busy,moving:!!b.move,
      path:b.move?b.move.path.map(c=>({col:c.col,row:c.row})):[],
      cur:{col:h.cellCol,row:h.cellRow},
      toast:document.getElementById('toast').textContent,
      logs:b.log.slice(${farLogStart}).map(e=>e.text)};})()`);
  check('клик по врагу в 13 клетках: герой идёт к цели пошагово, в логе «Идёт к цели», без «Слишком далеко»',
    approachStart.targetIdx === 0 && approachStart.moving && approachStart.busy &&
    approachStart.path.length >= 2 &&
    approachStart.path[approachStart.path.length - 1].col < 19 &&
    approachStart.path.every((c, i) => i === 0 ? Math.abs(c.col - 19) + Math.abs(c.row - 5) === 1 :
      Math.abs(c.col - approachStart.path[i - 1].col) + Math.abs(c.row - approachStart.path[i - 1].row) === 1) &&
    approachStart.logs.some(t => t.includes('Идёт к цели')) &&
    !approachStart.logs.some(t => t.includes('Слишком далеко')) &&
    !approachStart.toast.includes('Слишком далеко'),
    JSON.stringify(approachStart));
  await waitFor(`(()=>{const g=window.__mm6State(),b=g.battle,h=g.party[0];
    return !!b&&!b.busy&&!b.move&&(h.cellCol!==19||h.cellRow!==5);})()`, 6000);
  const approachEnd = await ev(`(()=>{const g=window.__mm6State(),b=g.battle,h=g.party[0];
    const dist=Math.abs(h.cellCol-6)+Math.abs(h.cellRow-5);
    return {cur:{col:h.cellCol,row:h.cellRow},dist,steps:${approachStart.path.length},
      logs:b.log.slice(${farLogStart}).map(e=>e.text),
      toast:document.getElementById('toast').textContent};})()`);
  check('подход завершён: герой приблизился ровно на шаги пути и не получил отказ',
    approachEnd.dist === 13 - approachEnd.steps &&
    approachEnd.logs.some(t => /переходит в клетку/.test(t)) &&
    !approachEnd.logs.some(t => t.includes('Слишком далеко')) &&
    !approachEnd.toast.includes('Слишком далеко'),
    JSON.stringify(approachEnd));

  // В радиусе атаки: клик по врагу выбирает цель и пишет «Дистанция 1 (оружие)»,
  // затем удар по выбранной цели проходит без отказа.
  await waitFor(`(()=>{const b=window.__mm6State().battle;return !!b&&b.turn==='hero'&&b.phase==='idle'&&!b.busy&&!b.attacking;})()`, 8000);
  const nearSetup = await ev(`(()=>{
    const d=window.__mm6Debug,g=window.__mm6State(),b=g.battle,hi=b.heroIdx,h=g.party[hi];
    g.party.forEach((p,i)=>{ if(i!==hi){ p.hp=9999; p.maxHp=9999; p.cellCol=10+i; p.cellRow=0; } });
    h.cellCol=10; h.cellRow=5;
    b.enemies[0].cellCol=11; b.enemies[0].cellRow=5; b.enemies[0].hp=100000;
    b.enemies[1].cellCol=6; b.enemies[1].cellRow=7;
    b.battleMode='grid'; b.duel=null; b.turn='hero'; b.busy=false; b.attacking=false; b.phase='idle';
    b.targetIdx=0;
    for(let r=0;r<10;r++) for(let c=0;c<20;c++)
      if(b.terrain&&b.terrain[r]) b.terrain[r][c]='grass';
    // Захватываем все новые строки боя: сам лог хранит только 9 последних.
    window.__nearLogCap=[];
    const origPush=b.log.push.bind(b.log);
    b.log.push=(e)=>{ window.__nearLogCap.push(e.text); return origPush(e); };
    const rep=d.attackRangeReport();
    return {heroIdx:hi,hero:h.def.name,atkRange:rep.range,label:rep.label,dist:rep.dist,
      hp:b.enemies[0].hp};})()`);
  await clickEnemy(0);
  await apiSleep(40);
  const nearClick = await ev(`(()=>{const g=window.__mm6State(),b=g.battle,h=g.party[${nearSetup.heroIdx}];
    return {targetIdx:b.targetIdx,busy:!!b.busy,moving:!!b.move,
      cell:{col:h.cellCol,row:h.cellRow},
      logs:window.__nearLogCap.slice()};})()`);
  check('клик по врагу в радиусе атаки: выбор цели, «Дистанция 1 (оружие)», без движения',
    nearSetup.dist === 1 && nearSetup.atkRange >= 1 && nearClick.targetIdx === 0 &&
    !nearClick.busy && !nearClick.moving &&
    nearClick.cell.col === 10 && nearClick.cell.row === 5 &&
    nearClick.logs.some(t => t === 'Дистанция 1 (' + nearSetup.label + ').'),
    JSON.stringify({nearSetup, nearClick}));
  const hpBeforeNearHit = await ev(`window.__mm6State().battle.enemies[0].hp`);
  await send('Input.dispatchKeyEvent', { type: 'keyDown', key: ' ', code: 'Space', windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
  await send('Input.dispatchKeyEvent', { type: 'keyUp', key: ' ', code: 'Space', windowsVirtualKeyCode: 32, nativeVirtualKeyCode: 32 });
  await apiSleep(60);
  const nearHit = await ev(`(()=>{const g=window.__mm6State(),b=g.battle;
    return {mode:b.battleMode,hp:b.enemies[0].hp,
      logs:window.__nearLogCap.slice()};})()`);
  check('удар в радиусе атаки проходит: урон, дуэль и лог «Дистанция 1 (оружие)»',
    nearHit.hp < hpBeforeNearHit &&
    nearHit.logs.some(t => /^Дистанция 1 \(/.test(t)) &&
    nearHit.logs.some(t => /ударил|ударила/.test(t)) &&
    !nearHit.logs.some(t => t.includes('Слишком далеко')),
    JSON.stringify(nearHit));
  await ev(`window.__mm6Debug.closeBattle(); true`);

  check('консоль без ошибок', consoleErrors.length === 0, JSON.stringify(consoleErrors));
  check('нет 4xx/5xx', badResponses.length === 0, JSON.stringify(badResponses));
  console.log(failures ? `BATTLE CLICK CHECKS FAILED (${failures})` : 'BATTLE CLICK CHECKS PASSED');
  ws.close();
  process.exitCode = failures ? 1 : 0;
} catch (e) {
  console.error('CDP TEST ERROR', e);
  process.exitCode = 1;
} finally {
  if (ws) ws.close();
  chrome.kill('SIGKILL');
  server.close();
}
