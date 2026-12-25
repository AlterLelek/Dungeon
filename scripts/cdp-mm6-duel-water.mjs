// CDP-проверка дуэли 1v1: под ногами каждого участника рисуется платформа
// размером с его клетку плюс по клетке по периметру — 3×3 клетки текущей
// сетки (63×66 при базовой клетке 21×22), центр — точка юнита. Цвета местности: вода #1d4ed8
// (синяя), болото #31532f, скалы #5a6470, трава #2f6f3d, лес #1f4d2a,
// alpha около 0.7, окантовка rgba(255,255,255,.15), лёгкая тень. Фигура
// рисуется поверх платформы. В верхнем правом углу остаётся land effect
// активного героя («Вода −10%» красным, «Поле +10%» жёлтым).
// Запуск: node scripts/cdp-mm6-duel-water.mjs
import { runCdp } from './cdp-lib.mjs';

const WATER_LOG = 'Вода: −1 скорость, −1 защита';
const isBlue = c => Array.isArray(c) && c[2] > c[0] + 50 && c[2] > c[1] + 40;
const near = (c, rgb, tol = 14) => Array.isArray(c) &&
  Math.abs(c[0] - rgb[0]) <= tol && Math.abs(c[1] - rgb[1]) <= tol && Math.abs(c[2] - rgb[2]) <= tol;
// Цвета платформы (RGB без alpha) и допуски: платформа полупрозрачная (alpha 0.7),
// поэтому пиксель на canvas — смесь её цвета с фоном поля боя.
const PLATFORM = {
  water: { rgb: [29, 78, 216], blue: true },
  grass: { rgb: [47, 111, 61], tol: 20, off: 14 },
  forest: { rgb: [31, 77, 42], tol: 16, off: 12 },
  swamp: { rgb: [49, 83, 47], tol: 12, off: 10 },
  stone: { rgb: [90, 100, 112], tol: 26, off: 20 }
};
// На болоте и в лесу цвет платформы близок к траве фона, поэтому отсутствие
// платформы за нижним краем проверяется у всех типов, а за боковыми — у контрастных.
const SIDE_OFF_KINDS = new Set(['water', 'grass', 'stone']);
const MAP_CELLS = {
  grass: { t: 'grass', ground: 'grass' },
  water: { t: 'water', ground: 'sand', water: true },
  swamp: { t: 'swamp', ground: 'grass' },
  stone: { t: 'rock', ground: 'stone' },
  forest: { t: 'tree', ground: 'grass' }
};

// Запуск боя с одним героем и одним врагом; клетки окна 20×10 задаются картой.
// cells — объект вида {"3,3":"water","2,3":"stone"}; остальные клетки — трава.
const duelSource = (cells) => `(async()=>{
  const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
  const px=Math.floor(m.size/2), py=Math.floor(m.size/2), start={col:px-10,row:py-5};
  for(let r=0;r<10;r++) for(let c=0;c<20;c++) m.cells[start.row+r][start.col+c]={t:'grass',ground:'grass'};
  const kinds=${JSON.stringify(MAP_CELLS)};
  const overrides=${JSON.stringify(cells)};
  Object.keys(overrides).forEach(k=>{
    const [c,r]=k.split(',').map(Number);
    m.cells[start.row+r][start.col+c]=Object.assign({},kinds[overrides[k]]);
  });
  g.player.x=px; g.player.y=py;
  g.party.forEach((h,i)=>{ h.hp=i===0?9999:0; h.maxHp=9999; });
  if(g.battle) d.closeBattle();
  d.startBattle([{name:'Тест',alive:true,hp:100000,maxHp:100000,atk:5,defVal:5,speed:1,def:{},gold:[0,0]}]);
  // Герой начинает в радиусе хода от (3,3) и шагает на неё по соседству с врагом (2,3) — дуэль.
  g.party[0].cellCol=4; g.party[0].cellRow=3;
  const ok=d.gridMove(0,3,3);
  const t0=performance.now();
  while(performance.now()-t0<2500){
    const bb=window.__mm6State().battle;
    if(!bb||bb.end) break;
    if(bb.battleMode==='duel'&&!bb.move) break;
    await new Promise(r=>setTimeout(r,20));
  }
  const b=g.battle, f=d.battleFieldReport();
  return {ok,mode:f.mode,duel:f.duel,active:f.active,log:b.log.map(e=>e.text),grid:f.grid};
})()`;

const pixelSource = `(()=>{
  const cv=document.getElementById('cv'), ctx=cv.getContext('2d');
  const at=(x,y)=>{ const p=ctx.getImageData(Math.round(x),Math.round(y),1,1).data; return [p[0],p[1],p[2]]; };
  const f=window.__mm6Debug.battleFieldReport(), duel=f.duel, pf=duel.platform;
  const hx=duel.hero.x, hy=duel.hero.y, ex=duel.enemy.x, ey=duel.enemy.y;
  // Точки платформы 3×3 клетки с центром в позиции юнита: внутри у всех
  // четырёх краёв, за прежней клеткой и за границами платформы (beyond*).
  const hw=pf.w/2, hh=pf.h/2, inX=Math.max(4,hw-10), inY=Math.max(4,hh-12);
  const sample=(x,y)=>({
    tl:at(x-inX,y-inY), tr:at(x+inX,y-inY),
    left:at(x-inX,y+6), right:at(x+inX,y+6),
    bl:at(x-inX,y+inY), br:at(x+inX,y+inY),
    bottom:at(x,y+hh-6),
    edgeL:at(x-hw+4,y+6), edgeR:at(x+hw-4,y+6),
    beyondLeft:at(x-hw-12,y+6), beyondRight:at(x+hw+12,y+6), beyondBottom:at(x,y+hh+8),
    body:at(x,y-24), shin:at(x,y-5)
  });
  const hero=sample(hx,hy), enemy=sample(ex,ey);
  // Пиксели текста подсказки в правом верхнем углу (та же плашка, что на сетке).
  const img=ctx.getImageData(f.right-150,12,150,22).data;
  let red=0, yellow=0;
  for(let i=0;i<img.length;i+=4){
    const r=img[i], g=img[i+1], b=img[i+2];
    if(r>220 && g<195 && b<195 && g>110) red++;
    if(r>220 && g>200 && b<180) yellow++;
  }
  return {platform:duel.platform,hero,enemy,label:{red,yellow}};
})()`;

// Платформа под юнитом — 3×3 клетки текущей сетки (в базовом бою клетка 21×22 →
// платформа 63×66), то есть клетка юнита плюс клетка по периметру.
function platformSizeOk(duel) {
  const p = duel && duel.platform;
  if (!p) return false;
  return p.cellW === 21 && p.cellH === 22 &&
    p.w === 3 * p.cellW && p.h === 3 * p.cellH &&
    p.w >= 2 * p.cellW && p.w <= 3 * p.cellW &&
    p.h >= 2 * p.cellH && p.h <= 3 * p.cellH &&
    p.w >= 42 && p.w <= 63 && p.h >= 44 && p.h <= 66;
}

// Платформа цвета kind (или синяя для воды) на всех опорных точках, включая
// точки у краёв новой платформы, и отсутствует за её пределами.
function platformChecks(px, side, kind) {
  const p = px[side], def = PLATFORM[kind];
  const onColor = c => def.blue ? isBlue(c) : near(c, def.rgb, def.tol);
  const offColor = c => def.blue ? !isBlue(c) : !near(c, def.rgb, def.off);
  const points = [p.tl, p.tr, p.left, p.right, p.bl, p.br, p.bottom, p.edgeL, p.edgeR];
  return points.every(onColor) &&
    offColor(p.beyondBottom) &&
    (!SIDE_OFF_KINDS.has(kind) || (offColor(p.beyondLeft) && offColor(p.beyondRight)));
}
// Тело фигуры нарисовано поверх платформы и не совпадает с её цветом.
function bodyOverPlatform(px, side, kind) {
  const c = px[side].body, def = PLATFORM[kind];
  return def.blue ? !isBlue(c) : !near(c, def.rgb, 8);
}

runCdp('DUEL WATER', async api => {
  await api.startGame();
  await api.ev(`Math.random=()=>0.5; window.__mm6Debug.startGame('normal',[0])`);
  await api.waitFor('!!window.__mm6State() && window.__mm6State().world.count>0', 8000);
  await api.sleep(300);

  // 0. Исходник: палитра платформы, alpha около 0.7, окантовка и порядок отрисовки.
  const src = await api.ev(`fetch('index.html').then(r=>r.text())`);
  const defStart = src.indexOf('const DUEL_PLATFORM=');
  const defEnd = src.indexOf('function drawDuelGround');
  const defBlock = defStart >= 0 && defEnd > defStart ? src.slice(defStart, defEnd) : '';
  const parsedColors = {};
  for (const m of defBlock.matchAll(/(water|swamp|stone|grass|forest):'rgba\((\d+),(\d+),(\d+),([\d.]+)\)'/g)) {
    parsedColors[m[1]] = { rgb: [Number(m[2]), Number(m[3]), Number(m[4])], alpha: Number(m[5]) };
  }
  const colorNames = Object.keys(PLATFORM);
  const paletteOk = defBlock.length > 0 && colorNames.every(k => {
    const c = parsedColors[k];
    return !!c && c.rgb.join(',') === PLATFORM[k].rgb.join(',') &&
      c.alpha >= 0.65 && c.alpha <= 0.75;
  });
  const battleStart = src.indexOf('function drawBattle(now,dt)');
  const battleEnd = src.indexOf('/* ============================ 13. СТАРТОВЫЙ ЭКРАН', battleStart);
  const battleSrc = battleStart >= 0 && battleEnd > battleStart ? src.slice(battleStart, battleEnd) : '';
  const groundCall = battleSrc.indexOf('drawDuelGround(b,duelPair)');
  const orderOk = groundCall > 0 &&
    groundCall < battleSrc.indexOf('drawMonsterArt(') &&
    groundCall < battleSrc.indexOf('drawHeroFigure(');
  api.check('дуэль: платформа 2–3 клетки, цвета #2f6f3d/#1f4d2a/#31532f/#5a6470/#1d4ed8 с alpha 0.7, окантовка и фигура поверх',
    defBlock.includes("roundRect(x-w/2,y-h/2,w,h,r)") &&
    defBlock.includes("rgba(255,255,255,.15)") &&
    paletteOk && orderOk,
    JSON.stringify({ paletteOk, parsedColors, border: defBlock.includes("rgba(255,255,255,.15)"),
      center: defBlock.includes('roundRect(x-w/2,y-h/2,w,h,r)'), orderOk }));

  // 1. Герой в воде, враг на траве.
  const heroWater = await api.ev(duelSource({ '3,3': 'water', '2,3': 'grass' }));
  await api.sleep(350);
  const heroWaterPx = await api.ev(pixelSource);
  api.check('дуэль: герой в воде — режим duel, клетка героя вода, в логе штраф воды',
    heroWater.ok && heroWater.mode === 'duel' && heroWater.duel &&
    heroWater.duel.heroKind === 'water' && heroWater.duel.enemyKind === 'grass' &&
    heroWater.duel.heroCell.col === 3 && heroWater.duel.heroCell.row === 3 &&
    heroWater.duel.enemyCell.col === 2 && heroWater.duel.enemyCell.row === 3 &&
    heroWater.log.includes(WATER_LOG),
    JSON.stringify({ mode: heroWater.mode, duel: heroWater.duel, log: heroWater.log }));
  api.check('дуэль: платформа под юнитом 3×3 клетки (63×66 при клетке 21×22), центр в позиции юнита',
    platformSizeOk(heroWater.duel) && heroWaterPx.platform &&
    heroWaterPx.platform.w === 63 && heroWaterPx.platform.h === 66,
    JSON.stringify(heroWaterPx.platform));
  api.check('дуэль: герой в воде — в интерфейсе «Вода −10%» красным, land effect отрицательный',
    heroWater.active && heroWater.active.hero === 0 && heroWater.active.land === -10 &&
    heroWater.active.text && heroWater.active.text.short === 'Вода −10%' &&
    heroWaterPx.label.red > 20 && heroWaterPx.label.yellow === 0,
    JSON.stringify({ active: heroWater.active, label: heroWaterPx.label }));
  api.check('дуэль: под героем в воде увеличена синяя платформа (2–3 клетки), фигура поверх и за платформой воды нет',
    platformChecks(heroWaterPx, 'hero', 'water') &&
    bodyOverPlatform(heroWaterPx, 'hero', 'water') && !isBlue(heroWaterPx.hero.shin),
    JSON.stringify(heroWaterPx.hero));
  api.check('дуэль: под врагом на траве увеличена зелёная платформа (2–3 клетки), синей воды нет',
    platformChecks(heroWaterPx, 'enemy', 'grass') &&
    bodyOverPlatform(heroWaterPx, 'enemy', 'grass'),
    JSON.stringify(heroWaterPx.enemy));

  // 2. Враг в воде, герой на траве.
  const enemyWater = await api.ev(duelSource({ '2,3': 'water', '3,3': 'grass' }));
  await api.sleep(350);
  const enemyWaterPx = await api.ev(pixelSource);
  api.check('дуэль: враг в воде — клетка врага вода, клетка героя трава',
    enemyWater.ok && enemyWater.mode === 'duel' && enemyWater.duel &&
    enemyWater.duel.enemyKind === 'water' && enemyWater.duel.heroKind === 'grass' &&
    enemyWater.duel.enemyCell.col === 2 && enemyWater.duel.enemyCell.row === 3 &&
    enemyWater.duel.heroCell.col === 3 && enemyWater.duel.heroCell.row === 3,
    JSON.stringify({ mode: enemyWater.mode, duel: enemyWater.duel }));
  api.check('дуэль: герой на траве — в интерфейсе «Поле +10%» жёлтым, без красного текста',
    enemyWater.active && enemyWater.active.hero === 0 && enemyWater.active.land === 10 &&
    enemyWater.active.text && enemyWater.active.text.short === 'Поле +10%' &&
    enemyWaterPx.label.yellow > 20 && enemyWaterPx.label.red === 0,
    JSON.stringify({ active: enemyWater.active, label: enemyWaterPx.label }));
  api.check('дуэль: под врагом в воде увеличена синяя платформа, фигура поверх, под героем на траве — зелёная 2–3 клетки',
    platformSizeOk(enemyWater.duel) &&
    platformChecks(enemyWaterPx, 'enemy', 'water') &&
    bodyOverPlatform(enemyWaterPx, 'enemy', 'water') &&
    platformChecks(enemyWaterPx, 'hero', 'grass') &&
    bodyOverPlatform(enemyWaterPx, 'hero', 'grass') && !isBlue(enemyWaterPx.hero.shin),
    JSON.stringify({ enemy: enemyWaterPx.enemy, hero: enemyWaterPx.hero }));

  // 3. Оба на траве: платформы травы есть у обоих, подсказка «Поле +10%».
  const grassBoth = await api.ev(duelSource({ '3,3': 'grass', '2,3': 'grass' }));
  await api.sleep(350);
  const grassPx = await api.ev(pixelSource);
  api.check('дуэль: оба на траве — land effect «Поле +10%», у обоих увеличенные зелёные платформы 2–3 клетки',
    grassBoth.ok && grassBoth.mode === 'duel' && grassBoth.duel &&
    grassBoth.duel.heroKind === 'grass' && grassBoth.duel.enemyKind === 'grass' &&
    grassBoth.active.text && grassBoth.active.text.short === 'Поле +10%' &&
    grassPx.label.yellow > 20 && grassPx.label.red === 0 &&
    platformSizeOk(grassBoth.duel) &&
    platformChecks(grassPx, 'hero', 'grass') &&
    platformChecks(grassPx, 'enemy', 'grass') &&
    bodyOverPlatform(grassPx, 'hero', 'grass') &&
    bodyOverPlatform(grassPx, 'enemy', 'grass'),
    JSON.stringify({ active: grassBoth.active, label: grassPx.label,
      hero: grassPx.hero, enemy: grassPx.enemy }));

  // 4. Герой в болоте, враг на скалах: цвета платформ #31532f и #5a6470.
  const swampStone = await api.ev(duelSource({ '3,3': 'swamp', '2,3': 'stone' }));
  await api.sleep(350);
  const swampPx = await api.ev(pixelSource);
  api.check('дуэль: болото и скалы — увеличенные платформы 2–3 клетки #31532f под героем и #5a6470 под врагом',
    swampStone.ok && swampStone.mode === 'duel' && swampStone.duel &&
    swampStone.duel.heroKind === 'swamp' && swampStone.duel.enemyKind === 'stone' &&
    platformSizeOk(swampStone.duel) &&
    platformChecks(swampPx, 'hero', 'swamp') &&
    platformChecks(swampPx, 'enemy', 'stone') &&
    bodyOverPlatform(swampPx, 'hero', 'swamp') &&
    bodyOverPlatform(swampPx, 'enemy', 'stone'),
    JSON.stringify({ duel: swampStone.duel, hero: swampPx.hero, enemy: swampPx.enemy }));

  // 5. Герой в лесу: платформа #1f4d2a, враг на траве — #2f6f3d.
  const forestHero = await api.ev(duelSource({ '3,3': 'forest', '2,3': 'grass' }));
  await api.sleep(350);
  const forestPx = await api.ev(pixelSource);
  api.check('дуэль: герой в лесу — увеличенная платформа 2–3 клетки #1f4d2a, у врага на траве — #2f6f3d',
    forestHero.ok && forestHero.mode === 'duel' && forestHero.duel &&
    forestHero.duel.heroKind === 'forest' && forestHero.duel.enemyKind === 'grass' &&
    platformSizeOk(forestHero.duel) &&
    platformChecks(forestPx, 'hero', 'forest') &&
    platformChecks(forestPx, 'enemy', 'grass') &&
    bodyOverPlatform(forestPx, 'hero', 'forest') &&
    bodyOverPlatform(forestPx, 'enemy', 'grass'),
    JSON.stringify({ duel: forestHero.duel, hero: forestPx.hero, enemy: forestPx.enemy }));

  api.check('консоль без ошибок', api.consoleErrors.length === 0, JSON.stringify(api.consoleErrors));
  api.check('нет 4xx/5xx', api.badResponses.length === 0, JSON.stringify(api.badResponses));
});
