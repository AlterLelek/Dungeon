// CDP-проверка второй части новой задачи: контейнеры, категории, вес и миграция.
// Запуск: node scripts/cdp-mm6-containers-p2.mjs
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
const debugPort = 9700 + Math.floor(Math.random() * 200);
const profile = await mkdtemp(join(tmpdir(), 'mm6-containers-p2-'));
const chrome = spawn(chromePath, ['--headless=new', '--no-sandbox', '--disable-gpu',
  '--remote-debugging-port=' + debugPort, '--user-data-dir=' + profile, 'about:blank'], { stdio: 'ignore' });
const sleep = ms => new Promise(r => setTimeout(r, ms));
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
  await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false });
  async function ev(expr) {
    const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.text + ' ' + (r.exceptionDetails.exception?.description || ''));
    return r.result.value;
  }
  async function waitFor(expr, timeout = 8000) {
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
  const toast = () => ev(`document.getElementById('toast').textContent`);
  const report = () => ev(`window.__mm6Debug.containerReport()`);

  await send('Page.navigate', { url: base + '/games/mm6/index.html' });
  await waitFor('!!window.__mm6Debug', 8000);
  const play = await ev(`(()=>{const r=document.getElementById('ul-play').getBoundingClientRect();return {x:r.left+r.width/2,y:r.top+r.height/2};})()`);
  await click(play.x, play.y);
  await waitFor('!!window.__mm6State() && document.getElementById("unified-launch").classList.contains("ul-hidden")', 8000);
  /* Пояс и сундук открываются третьим рангом гильдии: проверяем полный комплект ёмкостей. */
  await ev(`(()=>{const g=window.__mm6State();g.party.forEach((h,i)=>window.__mm6Debug.setGuildRank(i,'expert'));return true;})()`);
  await ev(`window.__mm6Debug.toggleInventory(true)`);
  await sleep(150);

  const initial = await report();
  check('семь контейнеров созданы', initial.containers.length === 7 &&
    ['pockets','purse','bag','chest','belt_potions','belt_scrolls','basket'].every(id => initial.containers.some(c => c.id === id)),
    JSON.stringify(initial.containers.map(c => c.id)));
  const acceptMap=Object.fromEntries(initial.containers.map(c=>[c.id,c.accept.join(',')]));
  check('строгие правила accept для каждой ёмкости',
    acceptMap.pockets === 'coin' && acceptMap.purse === 'herb,coin,crystal' &&
    acceptMap.bag === 'weapon' && acceptMap.chest === 'armor' &&
    acceptMap.belt_potions === 'potion,liquid' && acceptMap.belt_scrolls === 'scroll' &&
    acceptMap.basket === 'food,material,grenade,misc',
    JSON.stringify(acceptMap));
  const domTabs = await ev(`[...document.querySelectorAll('.containerTab')].map(b=>({text:b.textContent.trim(),title:b.title,aria:b.getAttribute('aria-label')}))`);
  check('вкладки контейнеров компактны: иконка и X/Y, полный текст в title',
    domTabs.length === 7 && domTabs.every((t, i) =>
      /^\S+\d+\/\d+/.test(t.text) && !/\s/.test(t.text.replace(/🔒/g, '')) &&
      t.title.includes(initial.tabs[i]) && /\d+\/\d+/.test(t.title) && t.aria === t.title),
    JSON.stringify(domTabs));
  check('вес контейнеров входит в общий вес',
    initial.weight === 0 && initial.totalWeight === initial.gearWeight && initial.ok,
    JSON.stringify({ weight: initial.weight, total: initial.totalWeight, gear: initial.gearWeight }));

  // Каталог ёмкостей продолжает тиры PR #24, но задаёт назначение и полный вес.
  const catalog = await ev('window.__mm6Debug.itemsReport()');
  check('каталог ёмкостей: назначение, полный вес и объём', catalog.ok &&
    catalog.containers.chest.purpose === 'снаряжение' && catalog.containers.chest.weight === 0 &&
    catalog.containers.chest.volume === 12 && catalog.containers.chest.worn === false &&
    catalog.containers.bag.purpose === 'припасы' && catalog.containers.bag.weight === 0 &&
    catalog.containers.bag.volume === 16 && catalog.containers.bag.worn === false &&
    catalog.containers.purse.purpose === 'монеты и драгоценности' && catalog.containers.purse.weight === 0.3 &&
    catalog.containers.purse.volume === 4 && catalog.containers.purse.worn === true &&
    catalog.containers.belt.purpose === 'зелья, травы и еда' && catalog.containers.belt.weight === 0.4 &&
    catalog.containers.belt.volume === 6 && catalog.containers.belt.worn === true,
    JSON.stringify(catalog.containers));
  check('классы 1/2/3 дают +2/+4/+6 и требуют носку', catalog.containerClasses.length === 3 &&
    catalog.containerClasses.map(c => c.slots).join(',') === '2,4,6' &&
    catalog.containerClasses.map(c => c.rank).join(',') === 'novice,leading,expert' &&
    catalog.containerClasses.map(c => c.tier).join(',') === 'leather,reinforced,enchanted',
    JSON.stringify(catalog.containerClasses));
  const bagUid = await ev(`window.__mm6Debug.addCatalogItem('bag_fine')`);
  const bagCatalog = await ev(`(()=>{const g=window.__mm6State(),it=g.bag.find(x=>x.uid==='${bagUid}');
    return it?{id:it.id,weight:it.weight,capacity:it.capacity,kind:it.containerKind,tier:it.tier,mastery:it.mastery}:null;})()`);
  check('предмет ёмкости из каталога несёт вес, слоты и ранг', !!bagUid && bagCatalog &&
    bagCatalog.id === 'bag_fine' && bagCatalog.weight === 0.4 && bagCatalog.capacity === 20 &&
    bagCatalog.kind === 'bag' && bagCatalog.tier === 'reinforced' && bagCatalog.mastery === 'leading',
    JSON.stringify(bagCatalog));
  const wornTogether = await ev(`(()=>{const d=window.__mm6Debug,chest=d.addCatalogItem('chest_plain');
    const installed=[d.installContainerItem('${bagUid}'),d.installContainerItem(chest)];
    const rows=d.containerReport().containers.filter(c=>c.id==='bag'||c.id==='chest');
    const g=window.__mm6State();
    ['${bagUid}',chest].forEach(uid=>{const i=g.bag.findIndex(x=>x.uid===uid);if(i>=0)g.bag.splice(i,1);});
    return {chest:!!chest,installed,rows:rows.map(c=>({id:c.id,available:c.available,capacity:c.capacity}))};})()`);
  check('инвентарные сундук и мешок надеваются одновременно', wornTogether.chest &&
    wornTogether.installed.every(Boolean) && wornTogether.rows.length === 2 &&
    wornTogether.rows.every(c => c.available) &&
    wornTogether.rows.find(c => c.id === 'bag').capacity === 20 &&
    wornTogether.rows.find(c => c.id === 'chest').capacity === 14, JSON.stringify(wornTogether));
  await ev(`(()=>{const g=window.__mm6State(),i=g.bag.findIndex(x=>x.uid==='${bagUid}');if(i>=0)g.bag.splice(i,1);return true;})()`);

  // Переполнение: все подходящие контейнеры закрыты, предмет обязан остаться в инвентаре.
  await ev(`(()=>{window.__mm6Debug.setContainerCapacity('belt_potions',0);
    window.__mm6Debug.setContainerCapacity('belt_scrolls',0);
    window.__mm6Debug.setContainerCapacity('pockets',0);
    window.__mm6Debug.setContainerCapacity('purse',0);
    window.__mm6Debug.setContainerCapacity('bag',0);return true;})()`);
  const overflowUid = await ev(`window.__mm6Debug.addItemBySpec({id:'c2-overflow',type:'herb',name:'Переполненная трава',icon:'🌿',effect:'hp',value:1,cost:1,sell:1})`);
  const overflow = await ev(`(()=>{const it=window.__mm6State().bag.find(x=>x.uid==='${overflowUid}');
    return {found:!!it,container:it&&it.container||null,r:window.__mm6Debug.containerReport()};})()`);
  check('переполнение контейнера даёт тост', (await toast()).includes('переполнен'), await toast());
  check('переполнение не теряет предмет', overflow.found && overflow.container === null &&
    overflow.r.loose.includes('Переполненная трава'), JSON.stringify({ found: overflow.found, container: overflow.container }));
  await ev(`(()=>{window.__mm6Debug.setContainerCapacity('belt_potions',6);
    window.__mm6Debug.setContainerCapacity('belt_scrolls',6);
    window.__mm6Debug.setContainerCapacity('pockets',8);
    window.__mm6Debug.setContainerCapacity('purse',1);
    window.__mm6Debug.setContainerCapacity('bag',16);return true;})()`);
  await ev(`(()=>{const g=window.__mm6State(),it=g.bag.find(x=>x.uid==='${overflowUid}');
    it.container=null;return true;})()`);

  // Авто-подбор строго по правилам: у каждого типа своя ёмкость.
  const herbUid = await ev(`window.__mm6Debug.addItemBySpec({id:'c2-herb',type:'herb',name:'Поясная трава',icon:'🌿',effect:'hp',value:2,cost:1,sell:1})`);
  const scrollUid = await ev(`window.__mm6Debug.addItemBySpec({id:'c2-scroll',type:'scroll',name:'Карманный свиток',icon:'📜',spell:'fire',cost:4,sell:2})`);
  const weaponUid = await ev(`window.__mm6Debug.addItemBySpec({type:'weapon',name:'Сумковый меч',dmg:2,baseDmg:2,wkind:'sword',quality:1,set:'any',cost:3,sell:1,icon:'⚔'})`);
  const armorUid = await ev(`window.__mm6Debug.addItemBySpec({id:'c2-armor',type:'armor',name:'Сундучный доспех',icon:'🛡',slot:'body',armorDef:3,set:'any',cost:5,sell:2})`);
  const foodUid = await ev(`window.__mm6Debug.addItemBySpec({id:'c2-food',type:'food',name:'Хлеб',icon:'🍞',effect:'hp',value:3,cost:1,sell:1})`);
  const placed = await ev(`(()=>{const g=window.__mm6State(),get=u=>g.bag.find(x=>x.uid===u);
    return {herb:get('${herbUid}').container,scroll:get('${scrollUid}').container,
      weapon:get('${weaponUid}').container,armor:get('${armorUid}').container,
      food:get('${foodUid}').container};})()`);
  check('авто-подбор раскладывает строго по категориям',
    placed.herb === 'purse' && placed.scroll === 'belt_scrolls' && placed.weapon === 'bag' &&
    placed.armor === 'chest' && placed.food === 'basket', JSON.stringify(placed));

  // Вес снаряжённого контейнера (пояс/мошна) увеличивает общий вес.
  await ev(`(()=>{window.__mm6State().containers.belt_potions.weight=3;return true;})()`);
  const weighted = await report();
  check('вес надетого контейнера прибавляется к нагрузке',
    weighted.weight === 3 && weighted.totalWeight === weighted.gearWeight + 3,
    JSON.stringify({ weight: weighted.weight, gear: weighted.gearWeight, total: weighted.totalWeight }));
  await ev(`(()=>{window.__mm6State().containers.belt_potions.weight=0;return true;})()`);

  // Ручное перекладывание: монета — единственный тип с двумя ёмкостями.
  await ev(`(()=>{window.__mm6Debug.setContainerCapacity('purse',5);
    const g=window.__mm6State();
    g.bag.push({uid:'c2-coin',type:'coin',name:'Монета',count:5,weight:0,cost:1,sell:1,container:'pockets'});
    return true;})()`);
  const coinMove = await ev(`(()=>{const g=window.__mm6State(),it=g.bag.find(x=>x.uid==='c2-coin');
    const ok=window.__mm6Debug.moveToContainer('c2-coin','purse');
    return {ok,container:it&&it.container};})()`);
  check('ручное перекладывание монеты в мошну',
    coinMove.ok && coinMove.container === 'purse', JSON.stringify(coinMove));
  await ev(`(()=>{window.__mm6Debug.moveToContainer('c2-coin','pockets');
    document.querySelector('.containerTab[data-container="pockets"]').click();return true;})()`);
  await sleep(100);
  const moveUi = await ev(`(()=>{const b=document.querySelector('.invCell .moveBtn');if(!b) return null;
    b.click();const g=window.__mm6State(),it=g.bag.find(x=>x.uid==='c2-coin');
    return {target:b.dataset.move,container:it&&it.container||null};})()`);
  check('кнопка перекладывания в сетке работает',
    !!moveUi && moveUi.target === 'purse' && moveUi.container === 'purse', JSON.stringify(moveUi));
  await ev(`(()=>{const g=window.__mm6State(),i=g.bag.findIndex(x=>x.uid==='c2-coin');
    if(i>=0) g.bag.splice(i,1);
    const sel=document.querySelector('.containerTab.sel'); if(sel) sel.click();
    window.__mm6Debug.setContainerCapacity('purse',1);
    const herb=g.bag.find(x=>x.uid==='${herbUid}'); if(herb) herb.container='purse';
    window.__mm6Debug.toggleInventory(true); return true;})()`);

  // Переполнение при ручном перекладывании: предмет остаётся на месте.
  await ev(`(()=>{window.__mm6Debug.setContainerCapacity('purse',1);
    const g=window.__mm6State(),it=g.bag.find(x=>x.uid==='${herbUid}');it.container='purse';return true;})()`);
  const secondHerb = await ev(`window.__mm6Debug.addItemBySpec({id:'c2-herb2',type:'herb',name:'Вторая трава',icon:'🌿',effect:'hp',value:2,cost:1,sell:1})`);
  const manualOverflow = await ev(`(()=>{const ok=window.__mm6Debug.moveToContainer('${secondHerb}','purse');
    const g=window.__mm6State(),it=g.bag.find(x=>x.uid==='${secondHerb}');
    return {ok,container:it&&it.container||null,stillThere:!!it};})()`);
  check('ручное перекладывание в полный контейнер не теряет предмет',
    manualOverflow.ok === false && manualOverflow.stillThere && manualOverflow.container !== 'purse' &&
    (await toast()).includes('полон'), JSON.stringify(manualOverflow));
  await ev(`(()=>{window.__mm6Debug.setContainerCapacity('purse',1);return true;})()`);

  // Апгрейд контейнера увеличивает число слотов и списывает золото.
  const beforeUpgrade = await ev(`({gold:window.__mm6State().gold,cap:window.__mm6State().containers.pockets.capacity})`);
  const upgraded = await ev(`window.__mm6Debug.upgradeContainer('pockets')`);
  const afterUpgrade = await ev(`({gold:window.__mm6State().gold,cap:window.__mm6State().containers.pockets.capacity,
    up:window.__mm6State().containers.pockets.upgrade})`);
  check('апгрейд контейнера добавляет слоты и стоит золота',
    upgraded && afterUpgrade.cap > beforeUpgrade.cap && afterUpgrade.gold < beforeUpgrade.gold && afterUpgrade.up === 1,
    JSON.stringify({ before: beforeUpgrade, after: afterUpgrade }));
  await ev(`(()=>{document.querySelector('.containerTab[data-container="pockets"]').click();return true;})()`);
  await sleep(100);
  check('вкладка показывает обновлённое число слотов',
    (await ev(`document.querySelector('.containerTab[data-container="pockets"]').textContent`)).includes('/'+afterUpgrade.cap),
    await ev(`document.querySelector('.containerTab[data-container="pockets"]').textContent`));

  // Замена пояса переносит ёмкость и вес, содержимое сохраняется.
  await ev(`(()=>{const g=window.__mm6State();g.bag.push({uid:'c2-belt',type:'container',containerKind:'belt',
    name:'Новый пояс',capacity:9,weight:2,cost:6,sell:3,icon:'🎒'});return true;})()`);
  const beforeBelt = await report();
  const replaced = await ev(`window.__mm6Debug.replaceBelt('c2-belt')`);
  const afterBelt = await report();
  const beltRow = afterBelt.containers.find(c => c.id === 'belt_potions');
  check('замена пояса увеличивает ёмкость и сохраняет содержимое',
    replaced && beltRow.capacity >= 9 && beltRow.weight === 2 && beltRow.used === beforeBelt.containers.find(c => c.id === 'belt_potions').used &&
    await ev(`!window.__mm6State().bag.some(x=>x.uid==='c2-belt')`), JSON.stringify(beltRow));
  check('вес нового пояса учтён в нагрузке', afterBelt.weight === 2 && afterBelt.totalWeight === afterBelt.gearWeight + 2,
    JSON.stringify({ weight: afterBelt.weight, total: afterBelt.totalWeight, gear: afterBelt.gearWeight }));

  // Миграция старого сейва: нет контейнеров и поля container у предметов.
  const savedCount = await ev(`window.__mm6Debug.saveWorld()`);
  const stripped = await ev(`(()=>{const k='mm6_world_save_v1',raw=JSON.parse(localStorage.getItem(k));
    delete raw.containers;
    (raw.bag||[]).forEach(it=>delete it.container);
    localStorage.setItem(k,JSON.stringify(raw));return {bags:(raw.bag||[]).length};})()`);
  const loaded = await ev(`window.__mm6Debug.loadWorld()`);
  await ev(`window.__mm6Debug.toggleInventory(true)`);
  await sleep(150);
  const migrated = await report();
  const afterCount = await ev(`window.__mm6State().bag.length`);
  check('старый сейв загружается', savedCount && loaded && stripped.bags === afterCount,
    JSON.stringify({ savedCount, loaded, before: stripped.bags, after: afterCount }));
  check('миграция восстанавливает контейнеры и не теряет предметы',
    migrated.ok && migrated.containers.length === 7 && migrated.containers.every(c => c.accept.length >= 0) &&
    migrated.tabs.length === 7 && stripped.bags === afterCount,
    JSON.stringify({ ok: migrated.ok, errors: migrated.errors, loose: migrated.loose }));

  check('консоль без ошибок', consoleErrors.length === 0, JSON.stringify(consoleErrors));
  check('нет 4xx/5xx', badResponses.length === 0, JSON.stringify(badResponses));
  console.log(failures ? `CONTAINERS PART 2 CHECKS FAILED (${failures})` : 'CONTAINERS PART 2 CHECKS PASSED');
  process.exitCode = failures ? 1 : 0;
} catch (e) {
  console.error('CDP TEST ERROR', e);
  process.exitCode = 1;
} finally {
  if (ws) ws.close();
  chrome.kill('SIGKILL');
  server.close();
}
