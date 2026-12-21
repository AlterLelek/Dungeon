// CDP-проверка дуэли 1v1: если герой или враг стоит в воде, под ногами
// рисуется синяя полоса воды (по щиколотку), а в верхнем правом углу
// показывается land effect активного героя в том же формате, что на сетке
// («Вода −10%» красным, «Поле +10%» жёлтым).
// Запуск: node scripts/cdp-mm6-duel-water.mjs
import { runCdp } from './cdp-lib.mjs';

const WATER_LOG = 'Вода: −1 скорость, −1 защита';
const isBlue = c => Array.isArray(c) && c[2] > c[0] + 50 && c[2] > c[1] + 40;

// Запуск боя с одним героем и одним врагом; клетки окна 15×8 задаются картой.
const duelSource = (waterCells) => `(()=>{
  const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
  const px=Math.floor(m.size/2), py=Math.floor(m.size/2), start={col:px-7,row:py-4};
  for(let r=0;r<8;r++) for(let c=0;c<15;c++) m.cells[start.row+r][start.col+c]={t:'grass',ground:'grass'};
  ${waterCells}.forEach(([c,r])=>{ m.cells[start.row+r][start.col+c]={t:'water',ground:'sand',water:true}; });
  g.player.x=px; g.player.y=py;
  g.party.forEach((h,i)=>{ h.hp=i===0?9999:0; h.maxHp=9999; });
  if(g.battle) d.closeBattle();
  d.startBattle([{name:'Тест',alive:true,hp:100000,maxHp:100000,atk:5,defVal:5,speed:1,def:{},gold:[0,0]}]);
  // Герой шагает на клетку (3,3) по соседству с врагом на (2,2) — начинается дуэль.
  const ok=d.gridMove(0,3,3);
  const b=g.battle, f=d.battleFieldReport();
  return {ok,mode:f.mode,duel:f.duel,active:f.active,log:b.log.map(e=>e.text)};
})()`;

const pixelSource = `(()=>{
  const cv=document.getElementById('cv'), ctx=cv.getContext('2d');
  const at=(x,y)=>{ const p=ctx.getImageData(Math.round(x),Math.round(y),1,1).data; return [p[0],p[1],p[2]]; };
  const f=window.__mm6Debug.battleFieldReport(), duel=f.duel;
  const hx=duel.hero.x, hy=duel.hero.y, ex=duel.enemy.x, ey=duel.enemy.y;
  const hero={left:at(hx-15,hy+1),right:at(hx+15,hy+1),farLeft:at(hx-20,hy+1),
    ankle:at(hx,hy-2),shin:at(hx,hy-5)};
  const enemy={left:at(ex-18,ey),right:at(ex+18,ey),farLeft:at(ex-25,ey),
    ankle:at(ex,ey-2),shin:at(ex,ey-6)};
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

runCdp('DUEL WATER', async api => {
  await api.startGame();
  await api.ev(`Math.random=()=>0.5; window.__mm6Debug.startGame('normal',[0])`);
  await api.waitFor('!!window.__mm6State() && window.__mm6State().world.count>0', 8000);
  await api.sleep(300);

  // 1. Герой в воде, враг на траве.
  const heroWater = await api.ev(duelSource('[[3,3]]'));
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
  api.check('дуэль: под ногами героя в воде синяя полоса по щиколотку, вокруг неё и выше — без воды',
    isBlue(heroWaterPx.hero.left) && isBlue(heroWaterPx.hero.right) &&
    !isBlue(heroWaterPx.hero.farLeft) && isBlue(heroWaterPx.hero.ankle) &&
    !isBlue(heroWaterPx.hero.shin),
    JSON.stringify(heroWaterPx.hero));
  api.check('дуэль: враг на траве — под врагом нет синей воды',
    !isBlue(heroWaterPx.enemy.left) && !isBlue(heroWaterPx.enemy.right) &&
    !isBlue(heroWaterPx.enemy.ankle),
    JSON.stringify(heroWaterPx.enemy));

  // 2. Враг в воде, герой на траве.
  const enemyWater = await api.ev(duelSource('[[2,2]]'));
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
  api.check('дуэль: под ногами врага в воде синяя полоса по щиколотку, под героем на траве воды нет',
    isBlue(enemyWaterPx.enemy.left) && isBlue(enemyWaterPx.enemy.right) &&
    !isBlue(enemyWaterPx.enemy.farLeft) && isBlue(enemyWaterPx.enemy.ankle) &&
    !isBlue(enemyWaterPx.enemy.shin) &&
    !isBlue(enemyWaterPx.hero.left) && !isBlue(enemyWaterPx.hero.right) &&
    !isBlue(enemyWaterPx.hero.ankle),
    JSON.stringify({ enemy: enemyWaterPx.enemy, hero: enemyWaterPx.hero }));

  // 3. Оба на траве: подсказка «Поле +10%», синей воды под ногами нет.
  const grassBoth = await api.ev(duelSource('[]'));
  await api.sleep(350);
  const grassPx = await api.ev(pixelSource);
  api.check('дуэль: оба на траве — land effect «Поле +10%», синей воды под ногами нет',
    grassBoth.ok && grassBoth.mode === 'duel' && grassBoth.duel &&
    grassBoth.duel.heroKind === 'grass' && grassBoth.duel.enemyKind === 'grass' &&
    grassBoth.active.text && grassBoth.active.text.short === 'Поле +10%' &&
    grassPx.label.yellow > 20 && grassPx.label.red === 0 &&
    !isBlue(grassPx.hero.left) && !isBlue(grassPx.hero.right) &&
    !isBlue(grassPx.hero.ankle) && !isBlue(grassPx.enemy.left) &&
    !isBlue(grassPx.enemy.right) && !isBlue(grassPx.enemy.ankle),
    JSON.stringify({ active: grassBoth.active, label: grassPx.label,
      hero: grassPx.hero, enemy: grassPx.enemy }));

  api.check('консоль без ошибок', api.consoleErrors.length === 0, JSON.stringify(api.consoleErrors));
  api.check('нет 4xx/5xx', api.badResponses.length === 0, JSON.stringify(api.badResponses));
});
