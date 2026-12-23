// CDP-проверка дуэли 1v1: под ногами каждого участника рисуется полноценная
// платформа-клетка (скруглённый квадрат 32×24, центр — точка юнита) цветом
// местности: вода синяя, болото #31532f, скалы #5a6470, трава #2f6f3d,
// лес #1f4d2a. Фигура рисуется поверх платформы, овал/полоса воды убраны.
// В верхнем правом углу остаётся land effect активного героя («Вода −10%»
// красным, «Поле +10%» жёлтым).
// Запуск: node scripts/cdp-mm6-duel-water.mjs
import { runCdp } from './cdp-lib.mjs';

const WATER_LOG = 'Вода: −1 скорость, −1 защита';
const isBlue = c => Array.isArray(c) && c[2] > c[0] + 50 && c[2] > c[1] + 40;
const near = (c, rgb, tol = 14) => Array.isArray(c) &&
  Math.abs(c[0] - rgb[0]) <= tol && Math.abs(c[1] - rgb[1]) <= tol && Math.abs(c[2] - rgb[2]) <= tol;
const PLATFORM_RGB = {
  grass: [47, 111, 61],
  forest: [31, 77, 42],
  swamp: [49, 83, 47],
  stone: [90, 100, 112]
};
const MAP_CELLS = {
  grass: { t: 'grass', ground: 'grass' },
  water: { t: 'water', ground: 'sand', water: true },
  swamp: { t: 'swamp', ground: 'grass' },
  stone: { t: 'rock', ground: 'stone' },
  forest: { t: 'tree', ground: 'grass' }
};

// Запуск боя с одним героем и одним врагом; клетки окна 15×8 задаются картой.
// cells — объект вида {"3,3":"water","2,2":"stone"}; остальные клетки — трава.
const duelSource = (cells) => `(()=>{
  const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
  const px=Math.floor(m.size/2), py=Math.floor(m.size/2), start={col:px-7,row:py-4};
  for(let r=0;r<8;r++) for(let c=0;c<15;c++) m.cells[start.row+r][start.col+c]={t:'grass',ground:'grass'};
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
  // Герой шагает на клетку (3,3) по соседству с врагом на (2,2) — начинается дуэль.
  const ok=d.gridMove(0,3,3);
  const b=g.battle, f=d.battleFieldReport();
  return {ok,mode:f.mode,duel:f.duel,active:f.active,log:b.log.map(e=>e.text),grid:f.grid};
})()`;

const pixelSource = `(()=>{
  const cv=document.getElementById('cv'), ctx=cv.getContext('2d');
  const at=(x,y)=>{ const p=ctx.getImageData(Math.round(x),Math.round(y),1,1).data; return [p[0],p[1],p[2]]; };
  const f=window.__mm6Debug.battleFieldReport(), duel=f.duel;
  const hx=duel.hero.x, hy=duel.hero.y, ex=duel.enemy.x, ey=duel.enemy.y;
  const hero={
    // Углы платформы-клетки 32×24 (центр в точке юнита): слева/справа на уровне
    // середины платформы и в нижних углах, вне тела фигуры и полоски HP.
    left:at(hx-14,hy-5), right:at(hx+14,hy-5),
    bottomLeft:at(hx-12,hy+9), bottomRight:at(hx+12,hy+9),
    beyondLeft:at(hx-19,hy-5), beyondRight:at(hx+19,hy-5), beyondBottom:at(hx,hy+16),
    body:at(hx,hy-24), shin:at(hx,hy-5)
  };
  const enemy={
    bottomLeft:at(ex-12,ey+9), bottomRight:at(ex+12,ey+9),
    beyondLeft:at(ex-19,ey-5), beyondRight:at(ex+19,ey-5), beyondBottom:at(ex,ey+16),
    body:at(ex,ey-30)
  };
  // Пиксели текста подсказки в правом верхнем углу (та же плашка, что на сетке).
  const img=ctx.getImageData(484,12,150,22).data;
  let red=0, yellow=0;
  for(let i=0;i<img.length;i+=4){
    const r=img[i], g=img[i+1], b=img[i+2];
    if(r>220 && g<195 && b<195 && g>110) red++;
    if(r>220 && g>200 && b<180) yellow++;
  }
  return {hero,enemy,label:{red,yellow}};
})()`;

// Платформа цвета rgb/синяя на всех опорных точках и отсутствует за пределами клетки.
function platformChecks(px, side, rgb, blue) {
  const p = px[side];
  const onColor = c => blue ? isBlue(c) : near(c, rgb, 10);
  const offColor = c => blue ? !isBlue(c) : !near(c, rgb, 4);
  const points = side === 'hero'
    ? [p.left, p.right, p.bottomLeft, p.bottomRight]
    : [p.bottomLeft, p.bottomRight];
  return points.every(onColor) &&
    offColor(p.beyondLeft) && offColor(p.beyondRight) && offColor(p.beyondBottom);
}
// Тело фигуры нарисовано поверх платформы и не совпадает с её цветом.
function bodyOverPlatform(px, side, rgb, blue) {
  const c = px[side].body;
  return blue ? !isBlue(c) : !near(c, rgb, 6);
}

runCdp('DUEL WATER', async api => {
  await api.startGame();
  await api.ev(`Math.random=()=>0.5; window.__mm6Debug.startGame('normal',[0])`);
  await api.waitFor('!!window.__mm6State() && window.__mm6State().world.count>0', 8000);
  await api.sleep(300);

  // 1. Герой в воде, враг на траве.
  const heroWater = await api.ev(duelSource({ '3,3': 'water', '2,2': 'grass' }));
  await api.sleep(350);
  const heroWaterPx = await api.ev(pixelSource);
  api.check('дуэль: герой в воде — режим duel, клетка героя вода, в логе штраф воды',
    heroWater.ok && heroWater.mode === 'duel' && heroWater.duel &&
    heroWater.duel.heroKind === 'water' && heroWater.duel.enemyKind === 'grass' &&
    heroWater.duel.heroCell.col === 3 && heroWater.duel.heroCell.row === 3 &&
    heroWater.duel.enemyCell.col === 2 && heroWater.duel.enemyCell.row === 2 &&
    heroWater.log.includes(WATER_LOG),
    JSON.stringify({ mode: heroWater.mode, duel: heroWater.duel, log: heroWater.log }));
  api.check('дуэль: герой в воде — в интерфейсе «Вода −10%» красным, land effect отрицательный',
    heroWater.active && heroWater.active.hero === 0 && heroWater.active.land === -10 &&
    heroWater.active.text && heroWater.active.text.short === 'Вода −10%' &&
    heroWaterPx.label.red > 20 && heroWaterPx.label.yellow === 0,
    JSON.stringify({ active: heroWater.active, label: heroWaterPx.label }));
  api.check('дуэль: под героем в воде платформа-клетка синяя, фигура поверх и за клеткой воды нет',
    platformChecks(heroWaterPx, 'hero', null, true) &&
    bodyOverPlatform(heroWaterPx, 'hero', null, true) && !isBlue(heroWaterPx.hero.shin),
    JSON.stringify(heroWaterPx.hero));
  api.check('дуэль: под врагом на траве зелёная платформа-клетка, синей воды нет',
    platformChecks(heroWaterPx, 'enemy', PLATFORM_RGB.grass, false) &&
    bodyOverPlatform(heroWaterPx, 'enemy', PLATFORM_RGB.grass, false),
    JSON.stringify(heroWaterPx.enemy));

  // 2. Враг в воде, герой на траве.
  const enemyWater = await api.ev(duelSource({ '2,2': 'water', '3,3': 'grass' }));
  await api.sleep(350);
  const enemyWaterPx = await api.ev(pixelSource);
  api.check('дуэль: враг в воде — клетка врага вода, клетка героя трава',
    enemyWater.ok && enemyWater.mode === 'duel' && enemyWater.duel &&
    enemyWater.duel.enemyKind === 'water' && enemyWater.duel.heroKind === 'grass' &&
    enemyWater.duel.enemyCell.col === 2 && enemyWater.duel.enemyCell.row === 2 &&
    enemyWater.duel.heroCell.col === 3 && enemyWater.duel.heroCell.row === 3,
    JSON.stringify({ mode: enemyWater.mode, duel: enemyWater.duel }));
  api.check('дуэль: герой на траве — в интерфейсе «Поле +10%» жёлтым, без красного текста',
    enemyWater.active && enemyWater.active.hero === 0 && enemyWater.active.land === 10 &&
    enemyWater.active.text && enemyWater.active.text.short === 'Поле +10%' &&
    enemyWaterPx.label.yellow > 20 && enemyWaterPx.label.red === 0,
    JSON.stringify({ active: enemyWater.active, label: enemyWaterPx.label }));
  api.check('дуэль: под врагом в воде платформа-клетка синяя, фигура поверх, под героем на траве — зелёная',
    platformChecks(enemyWaterPx, 'enemy', null, true) &&
    bodyOverPlatform(enemyWaterPx, 'enemy', null, true) &&
    platformChecks(enemyWaterPx, 'hero', PLATFORM_RGB.grass, false) &&
    bodyOverPlatform(enemyWaterPx, 'hero', PLATFORM_RGB.grass, false) && !isBlue(enemyWaterPx.hero.shin),
    JSON.stringify({ enemy: enemyWaterPx.enemy, hero: enemyWaterPx.hero }));

  // 3. Оба на траве: платформы травы есть у обоих, подсказка «Поле +10%».
  const grassBoth = await api.ev(duelSource({ '3,3': 'grass', '2,2': 'grass' }));
  await api.sleep(350);
  const grassPx = await api.ev(pixelSource);
  api.check('дуэль: оба на траве — land effect «Поле +10%», у обоих зелёные платформы-клетки',
    grassBoth.ok && grassBoth.mode === 'duel' && grassBoth.duel &&
    grassBoth.duel.heroKind === 'grass' && grassBoth.duel.enemyKind === 'grass' &&
    grassBoth.active.text && grassBoth.active.text.short === 'Поле +10%' &&
    grassPx.label.yellow > 20 && grassPx.label.red === 0 &&
    platformChecks(grassPx, 'hero', PLATFORM_RGB.grass, false) &&
    platformChecks(grassPx, 'enemy', PLATFORM_RGB.grass, false) &&
    bodyOverPlatform(grassPx, 'hero', PLATFORM_RGB.grass, false) &&
    bodyOverPlatform(grassPx, 'enemy', PLATFORM_RGB.grass, false),
    JSON.stringify({ active: grassBoth.active, label: grassPx.label,
      hero: grassPx.hero, enemy: grassPx.enemy }));

  // 4. Герой в болоте, враг на скалах: цвета платформ #31532f и #5a6470.
  const swampStone = await api.ev(duelSource({ '3,3': 'swamp', '2,2': 'stone' }));
  await api.sleep(350);
  const swampPx = await api.ev(pixelSource);
  api.check('дуэль: болото и скалы — платформы #31532f под героем и #5a6470 под врагом',
    swampStone.ok && swampStone.mode === 'duel' && swampStone.duel &&
    swampStone.duel.heroKind === 'swamp' && swampStone.duel.enemyKind === 'stone' &&
    platformChecks(swampPx, 'hero', PLATFORM_RGB.swamp, false) &&
    platformChecks(swampPx, 'enemy', PLATFORM_RGB.stone, false) &&
    bodyOverPlatform(swampPx, 'hero', PLATFORM_RGB.swamp, false) &&
    bodyOverPlatform(swampPx, 'enemy', PLATFORM_RGB.stone, false),
    JSON.stringify({ duel: swampStone.duel, hero: swampPx.hero, enemy: swampPx.enemy }));

  // 5. Герой в лесу: платформа #1f4d2a, враг на траве — #2f6f3d.
  const forestHero = await api.ev(duelSource({ '3,3': 'forest', '2,2': 'grass' }));
  await api.sleep(350);
  const forestPx = await api.ev(pixelSource);
  api.check('дуэль: герой в лесу — платформа #1f4d2a, у врага на траве — #2f6f3d',
    forestHero.ok && forestHero.mode === 'duel' && forestHero.duel &&
    forestHero.duel.heroKind === 'forest' && forestHero.duel.enemyKind === 'grass' &&
    platformChecks(forestPx, 'hero', PLATFORM_RGB.forest, false) &&
    platformChecks(forestPx, 'enemy', PLATFORM_RGB.grass, false) &&
    bodyOverPlatform(forestPx, 'hero', PLATFORM_RGB.forest, false) &&
    bodyOverPlatform(forestPx, 'enemy', PLATFORM_RGB.grass, false),
    JSON.stringify({ duel: forestHero.duel, hero: forestPx.hero, enemy: forestPx.enemy }));

  api.check('консоль без ошибок', api.consoleErrors.length === 0, JSON.stringify(api.consoleErrors));
  api.check('нет 4xx/5xx', api.badResponses.length === 0, JSON.stringify(api.badResponses));
});
