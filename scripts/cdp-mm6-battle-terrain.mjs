// CDP-проверка боевой сетки из местности карты: детерминированное окно 15×8
// вокруг игрока, маппинг типов клеток, край карты → трава, проходимая вода
// со штрафом «−1 скорость, −1 защита» и отрицательным land effect в HUD.
// Запуск: node scripts/cdp-mm6-battle-terrain.mjs
import { runCdp } from './cdp-lib.mjs';

const WATER_LOG = 'Вода: −1 скорость, −1 защита';
const WATER_SHORT = 'Вода −10%';
const GRASS_SHORT = 'Поле +10%';

runCdp('BATTLE TERRAIN', async api => {
  await api.startGame();
  await api.ev(`Math.random=()=>0.5; window.__mm6Debug.startGame('normal',[0])`);
  await api.waitFor('!!window.__mm6State() && window.__mm6State().world.count>0', 8000);
  await api.sleep(300);

  // 1. Окно 15×8 из клеток карты вокруг игрока: все типы маппинга.
  const setup = await api.ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
    const size=m.size, px=Math.floor(size/2), py=Math.floor(size/2);
    const start={col:px-7,row:py-4};
    const set=(rx,ry,t,extra)=>{ const x=start.col+rx,y=start.row+ry;
      m.cells[y][x]=Object.assign({t,ground:'grass'},extra||{}); };
    for(let r=0;r<8;r++) for(let c=0;c<15;c++){
      const x=start.col+c,y=start.row+r;
      if(x>=0&&y>=0&&x<size&&y<size) m.cells[y][x]={t:'grass',ground:'grass'};
    }
    set(7,4,'grass');
    set(8,4,'tree'); set(6,4,'forest');
    set(7,3,'mountain'); set(7,5,'rock');
    set(5,3,'swamp');
    set(9,5,'water',{water:true}); set(9,4,'ice');
    set(5,4,'road'); set(4,4,'sand'); set(4,5,'flowers'); set(3,4,'bridge');
    set(3,5,'gate'); set(2,4,'shop'); set(2,5,'boss'); set(1,4,'dirt');
    g.player.x=px; g.player.y=py;
    if(g.battle) d.closeBattle();
    const mk=()=>({name:'Тест',alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,def:{},gold:[0,0]});
    const b=d.startBattle([mk()]);
    const f=d.battleFieldReport();
    return {size,px,py,start,rows:f.terrainRows,counts:f.terrain,active:f.active,
      grid:{cols:f.grid.cols,rows:f.grid.rows}};
  })()`);

  const R = setup.rows || [];
  api.check('сетка боя — 15×8 клеток из окна вокруг игрока',
    setup.grid.cols === 15 && setup.grid.rows === 8 &&
    R.length === 8 && R.every(line => line.length === 15) &&
    Object.values(setup.counts).reduce((a, b) => a + b, 0) === 120,
    JSON.stringify({ grid: setup.grid, counts: setup.counts, player: { x: setup.px, y: setup.py } }));
  api.check('маппинг местности: трава, лес, скалы, болото и вода из клеток карты',
    R[4] && R[4][7] === 'grass' &&
    R[4][8] === 'forest' && R[4][6] === 'forest' &&
    R[3][7] === 'stone' && R[5][7] === 'stone' &&
    R[3][5] === 'swamp' &&
    R[5][9] === 'water' && R[4][9] === 'water',
    JSON.stringify({ grass: R[4] && R[4][7], forest: [R[4] && R[4][8], R[4] && R[4][6]],
      stone: [R[3] && R[3][7], R[5] && R[5][7]], swamp: R[3] && R[3][5],
      water: [R[5] && R[5][9], R[4] && R[4][9]] }));
  api.check('дорога, песок, цветы, мост, ворота, лавка, босс и неизвестный тип → трава',
    R[4][5] === 'grass' && R[4][4] === 'grass' &&
    R[5][4] === 'grass' && R[4][3] === 'grass' && R[5][3] === 'grass' &&
    R[4][2] === 'grass' && R[5][2] === 'grass' && R[4][1] === 'grass',
    JSON.stringify(R[4]));
  api.check('герой на траве видит land effect «Поле +10%» для своей клетки',
    setup.active && setup.active.hero === 0 && setup.active.land === 10 &&
    setup.active.text && setup.active.text.short === GRASS_SHORT,
    JSON.stringify(setup.active));

  // 2. Детерминированность: та же позиция игрока даёт ту же сетку.
  const again = await api.ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State();
    d.closeBattle();
    const mk=()=>({name:'Тест',alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,def:{},gold:[0,0]});
    d.startBattle([mk()]);
    return d.battleFieldReport().terrainRows;
  })()`);
  api.check('одинаковая позиция игрока даёт одинаковую сетку боя',
    JSON.stringify(again) === JSON.stringify(R),
    JSON.stringify({ same: JSON.stringify(again) === JSON.stringify(R) }));

  // 3. Вода проходима: герой заходит в воду, теряет скорость и защиту, видит запись в логе.
  const setupWaterMove = await api.ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
    const px=Math.floor(m.size/2), py=Math.floor(m.size/2), start={col:px-7,row:py-4};
    for(let r=0;r<8;r++) for(let c=0;c<15;c++) m.cells[start.row+r][start.col+c]={t:'grass',ground:'grass'};
    // Клетка слева от героя 0 (14,3 → 13,3) — вода; клетка (12,3) под врага — трава.
    m.cells[start.row+3][start.col+13]={t:'water',ground:'sand',water:true};
    g.player.x=px; g.player.y=py;
    g.party.forEach((h,i)=>{ h.hp=i===0?9999:0; h.maxHp=9999; });
    if(!g.party[0].bonus) g.party[0].bonus={};
    g.party[0].bonus.def=5;
    if(g.battle) d.closeBattle();
    const b=d.startBattle([{name:'Тест',alive:true,hp:100000,maxHp:100000,atk:5,defVal:5,speed:1,def:{},gold:[0,0]}]);
    const f=d.battleFieldReport();
    return {ok:!!b,active:f.active,hero0:f.heroes[0]};
  })()`);
  await api.waitFor(`(()=>{const g=window.__mm6State(),b=g.battle;
    return !!b&&b.turn==='hero'&&b.heroIdx===0&&!b.busy&&b.phase==='idle';})()`, 8000);
  api.check('герой на траве перед заходом в воду без штрафа',
    setupWaterMove.ok && setupWaterMove.hero0.kind === 'grass' &&
    setupWaterMove.hero0.land === 10 && setupWaterMove.active.speed > 1 &&
    setupWaterMove.active.defenseBase > 0 &&
    setupWaterMove.active.defense === Math.round(setupWaterMove.active.defenseBase * 1.1),
    JSON.stringify(setupWaterMove));

  const moved = await api.ev(`(async()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), b=g.battle;
    const ok=d.gridMove(0,13,3);
    const t0=performance.now();
    while(performance.now()-t0<2500){
      if(g.party[0].cellCol===13&&g.party[0].cellRow===3&&!b.move) break;
      await new Promise(r=>setTimeout(r,20));
    }
    const f=d.battleFieldReport();
    const unit=b.units.find(u=>u.side==='hero'&&u.idx===0&&!u.bonusAct);
    return {ok,active:f.active,hero0:f.heroes[0],unitSpeed:unit&&unit.speed,
      log:b.log.map(e=>e.text),heroIdx:b.heroIdx,turn:b.turn};
  })()`);
  api.check('вода проходима: герой заходит в водную клетку и получает штраф',
    moved.ok && moved.hero0.kind === 'water' && moved.hero0.land === -10 &&
    moved.active.hero === 0 && moved.active.land === -10 &&
    moved.active.text && moved.active.text.short === WATER_SHORT &&
    Math.abs(moved.active.speed - (setupWaterMove.active.speed - 1)) < 1e-9 &&
    Math.abs(moved.unitSpeed - moved.active.speed) < 1e-9 &&
    moved.active.defense === Math.max(0, moved.active.defenseBase - 1) &&
    moved.active.defenseBase === setupWaterMove.active.defenseBase,
    JSON.stringify({ ok: moved.ok, active: moved.active, unitSpeed: moved.unitSpeed,
      beforeSpeed: setupWaterMove.active.speed }));
  api.check('в логе перехода в воду есть запись «Вода: −1 скорость, −1 защита»',
    moved.log.some(t => t === WATER_LOG),
    JSON.stringify(moved.log));

  // После хода врага снова ходит герой; клетка героя остаётся водой.
  await api.waitFor(`(()=>{const g=window.__mm6State(),b=g.battle;
    return !!b&&b.turn==='hero'&&b.heroIdx===0&&!b.busy&&b.phase==='idle';})()`, 5000);

  // 4. Атака из воды по врагу на траве: лог воды и защита цели от её клетки.
  await api.ev(`(()=>{
    const b=window.__mm6State().battle, e=b.enemies[0];
    e.cellCol=12; e.cellRow=3;
    window.__mm6Debug.heroAttack();
    return true;
  })()`);
  await api.sleep(60);
  const attackFromWater = await api.ev(`(()=>{
    const b=window.__mm6State().battle;
    return {lastHit:b.lastHit,log:b.log.map(e=>e.text),mode:b.battleMode,phase:b.phase};
  })()`);
  api.check('при атаке из воды лог содержит «Вода: −1 скорость, −1 защита», защита цели считается по её траве',
    attackFromWater.lastHit && attackFromWater.lastHit.defenseBase === 5 &&
    attackFromWater.lastHit.landPct === 10 && attackFromWater.lastHit.defense === 6 &&
    attackFromWater.log.some(t => t === WATER_LOG),
    JSON.stringify({ lastHit: attackFromWater.lastHit, log: attackFromWater.log }));

  // Ответ врага по герою в воде: защита героя −1 и запись воды в логе.
  await api.sleep(760);
  const replyToWaterHero = await api.ev(`(()=>{
    const g=window.__mm6State(), b=g.battle;
    return b ? {lastHit:b.lastHit,log:b.log.map(e=>e.text),
      heroCell:{col:g.party[0].cellCol,row:g.party[0].cellRow}} : null;
  })()`);
  api.check('при защите в воде враг бьёт по защите героя −1, в логе есть запись воды',
    replyToWaterHero && replyToWaterHero.lastHit &&
    replyToWaterHero.lastHit.attacker === 'Тест' &&
    replyToWaterHero.lastHit.landPct === -10 &&
    replyToWaterHero.lastHit.defenseBase === setupWaterMove.active.defenseBase &&
    replyToWaterHero.lastHit.defenseBase > 0 &&
    replyToWaterHero.lastHit.defense === setupWaterMove.active.defenseBase - 1 &&
    replyToWaterHero.heroCell.col === 13 && replyToWaterHero.heroCell.row === 3 &&
    replyToWaterHero.log.some(t => t === WATER_LOG),
    JSON.stringify(replyToWaterHero));

  // 5. Враг в воде: его защита снижается на 1, в логе боя запись воды.
  await api.ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
    const px=Math.floor(m.size/2), py=Math.floor(m.size/2), start={col:px-7,row:py-4};
    for(let r=0;r<8;r++) for(let c=0;c<15;c++) m.cells[start.row+r][start.col+c]={t:'grass',ground:'grass'};
    m.cells[start.row+3][start.col+13]={t:'water',ground:'sand',water:true};
    g.player.x=px; g.player.y=py;
    if(g.battle) d.closeBattle();
    d.startBattle([{name:'Тест',alive:true,hp:100000,maxHp:100000,atk:5,defVal:5,speed:1,def:{},gold:[0,0]}]);
    return true;
  })()`);
  await api.waitFor(`(()=>{const g=window.__mm6State(),b=g.battle;
    return !!b&&b.turn==='hero'&&b.heroIdx===0&&!b.busy&&b.phase==='idle';})()`, 8000);
  const enemyInWater = await api.ev(`(()=>{
    const d=window.__mm6Debug, b=window.__mm6State().battle, e=b.enemies[0];
    e.cellCol=13; e.cellRow=3;
    d.heroAttack();
    return {lastHit:b.lastHit,log:b.log.map(x=>x.text)};
  })()`);
  api.check('враг в воде получает защиту −1, в логе есть «Вода: −1 скорость, −1 защита»',
    enemyInWater.lastHit && enemyInWater.lastHit.defenseBase === 5 &&
    enemyInWater.lastHit.landPct === -10 && enemyInWater.lastHit.defense === 4 &&
    enemyInWater.log.some(t => t === WATER_LOG),
    JSON.stringify(enemyInWater));

  // 6. У края карты клетки за границей окна заменяются травой.
  const northWest = await api.ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
    if(g.battle) d.closeBattle();
    m.cells[0][0]={t:'water',water:true,ground:'sand'};
    m.cells[0][1]={t:'swamp',ground:'grass'};
    m.cells[1][1]={t:'grass',ground:'grass'};
    m.cells[1][2]={t:'mountain',ground:'stone'};
    g.player.x=1; g.player.y=1;
    d.startBattle([{name:'Тест',alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,def:{},gold:[0,0]}]);
    return d.battleFieldReport().terrainRows;
  })()`);
  api.check('у верхнего и левого края карты клетки за границей — трава, клетки карты маппятся',
    northWest.length === 8 && northWest.every(line => line.length === 15) &&
    northWest.every((line, r) => line.every((k, c) => (c < 6 || r < 3) ? k === 'grass' : true)) &&
    northWest[3][6] === 'water' && northWest[3][7] === 'swamp' &&
    northWest[4][7] === 'grass' && northWest[4][8] === 'stone',
    JSON.stringify({ row3: northWest[3], row4: northWest[4] }));

  const southEast = await api.ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
    const size=m.size;
    if(g.battle) d.closeBattle();
    m.cells[size-1][size-1]={t:'grass',ground:'grass'};
    m.cells[size-1][size-2]={t:'water',water:true,ground:'sand'};
    g.player.x=size-1; g.player.y=size-1;
    d.startBattle([{name:'Тест',alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,def:{},gold:[0,0]}]);
    return d.battleFieldReport().terrainRows;
  })()`);
  api.check('у нижнего и правого края карты клетки за границей — трава, клетки карты маппятся',
    southEast.length === 8 && southEast.every(line => line.length === 15) &&
    southEast.every((line, r) => line.every((k, c) => (c >= 8 || r >= 5) ? k === 'grass' : true)) &&
    southEast[4][6] === 'water' && southEast[4][7] === 'grass',
    JSON.stringify({ row4: southEast[4] }));

  api.check('консоль без ошибок', api.consoleErrors.length === 0, JSON.stringify(api.consoleErrors));
  api.check('нет 4xx/5xx', api.badResponses.length === 0, JSON.stringify(api.badResponses));
});
