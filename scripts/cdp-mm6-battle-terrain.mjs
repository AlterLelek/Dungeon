// CDP-проверка боевой сетки из местности карты: детерминированное окно 20×10
// вокруг игрока, маппинг типов клеток, край карты → трава, проходимая вода
// со штрафом «−1 скорость, −1 защита» и отрицательным land effect в HUD,
// а также адаптивный размер поля (25×12 / 30×20) при большом числе врагов и боссе.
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

  // 1. Окно 20×10 из клеток карты вокруг игрока: все типы маппинга.
  const setup = await api.ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
    const size=m.size, px=Math.floor(size/2), py=Math.floor(size/2);
    const start={col:px-10,row:py-5};
    const set=(rx,ry,t,extra)=>{ const x=start.col+rx,y=start.row+ry;
      m.cells[y][x]=Object.assign({t,ground:'grass'},extra||{}); };
    for(let r=0;r<10;r++) for(let c=0;c<20;c++){
      const x=start.col+c,y=start.row+r;
      if(x>=0&&y>=0&&x<size&&y<size) m.cells[y][x]={t:'grass',ground:'grass'};
    }
    set(10,5,'grass');
    set(11,5,'tree'); set(9,5,'forest');
    set(10,4,'mountain'); set(10,6,'rock');
    set(8,4,'swamp');
    set(12,6,'water',{water:true}); set(12,5,'ice');
    set(8,5,'road'); set(7,5,'sand'); set(7,6,'flowers'); set(6,5,'bridge');
    set(6,6,'gate'); set(5,5,'shop'); set(5,6,'boss'); set(4,5,'dirt');
    g.player.x=px; g.player.y=py;
    if(g.battle) d.closeBattle();
    const mk=()=>({name:'Тест',alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,def:{},gold:[0,0]});
    const b=d.startBattle([mk()]);
    const f=d.battleFieldReport();
    return {size,px,py,start,rows:f.terrainRows,counts:f.terrain,active:f.active,
      grid:{cols:f.grid.cols,rows:f.grid.rows},
      rect:{x0:f.grid.x0,y0:f.grid.y0,cellW:f.grid.cellW,cellH:f.grid.cellH,right:f.right,bottom:f.bottom,msgY:window.__mm6Debug.battleHudReport().msg.y}};
  })()`);

  const R = setup.rows || [];
  api.check('базовая сетка боя — 20×10 клеток из окна вокруг игрока, вписана в правые две трети',
    setup.grid.cols === 20 && setup.grid.rows === 10 &&
    R.length === 10 && R.every(line => line.length === 20) &&
    Object.values(setup.counts).reduce((a, b) => a + b, 0) === 200 &&
    setup.rect.x0 >= 640 / 3 && setup.rect.right <= 634 &&
    setup.rect.y0 >= 0 && setup.rect.bottom <= setup.rect.msgY - 6 &&
    setup.rect.cellW * setup.grid.cols <= 634 - 214 &&
    setup.rect.cellH * setup.grid.rows <= 260 - 40,
    JSON.stringify({ grid: setup.grid, counts: setup.counts, rect: setup.rect }));
  api.check('маппинг местности: трава, лес, скалы, болото и вода из клеток карты',
    R[5] && R[5][10] === 'grass' &&
    R[5][11] === 'forest' && R[5][9] === 'forest' &&
    R[4][10] === 'stone' && R[6][10] === 'stone' &&
    R[4][8] === 'swamp' &&
    R[6][12] === 'water' && R[5][12] === 'water',
    JSON.stringify({ grass: R[5] && R[5][10], forest: [R[5] && R[5][11], R[5] && R[5][9]],
      stone: [R[4] && R[4][10], R[6] && R[6][10]], swamp: R[4] && R[4][8],
      water: [R[6] && R[6][12], R[5] && R[5][12]] }));
  api.check('дорога, песок, цветы, мост, ворота, лавка, босс и неизвестный тип → трава',
    R[5][8] === 'grass' && R[5][7] === 'grass' &&
    R[6][7] === 'grass' && R[5][6] === 'grass' && R[6][6] === 'grass' &&
    R[5][5] === 'grass' && R[6][5] === 'grass' && R[5][4] === 'grass',
    JSON.stringify(R[5]));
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
    const px=Math.floor(m.size/2), py=Math.floor(m.size/2), start={col:px-10,row:py-5};
    for(let r=0;r<10;r++) for(let c=0;c<20;c++) m.cells[start.row+r][start.col+c]={t:'grass',ground:'grass'};
    // Клетка слева от героя 0 (19,3 → 18,3) — вода; клетка (17,3) под врага — трава.
    m.cells[start.row+3][start.col+18]={t:'water',ground:'sand',water:true};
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
    const ok=d.gridMove(0,18,3);
    const t0=performance.now();
    while(performance.now()-t0<2500){
      if(g.party[0].cellCol===18&&g.party[0].cellRow===3&&!b.move) break;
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
    e.cellCol=17; e.cellRow=3;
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
    replyToWaterHero.heroCell.col === 18 && replyToWaterHero.heroCell.row === 3 &&
    replyToWaterHero.log.some(t => t === WATER_LOG),
    JSON.stringify(replyToWaterHero));

  // 5. Враг в воде: его защита снижается на 1, в логе боя запись воды.
  await api.ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
    const px=Math.floor(m.size/2), py=Math.floor(m.size/2), start={col:px-10,row:py-5};
    for(let r=0;r<10;r++) for(let c=0;c<20;c++) m.cells[start.row+r][start.col+c]={t:'grass',ground:'grass'};
    m.cells[start.row+3][start.col+18]={t:'water',ground:'sand',water:true};
    g.player.x=px; g.player.y=py;
    if(g.battle) d.closeBattle();
    d.startBattle([{name:'Тест',alive:true,hp:100000,maxHp:100000,atk:5,defVal:5,speed:1,def:{},gold:[0,0]}]);
    return true;
  })()`);
  await api.waitFor(`(()=>{const g=window.__mm6State(),b=g.battle;
    return !!b&&b.turn==='hero'&&b.heroIdx===0&&!b.busy&&b.phase==='idle';})()`, 8000);
  const enemyInWater = await api.ev(`(()=>{
    const d=window.__mm6Debug, b=window.__mm6State().battle, e=b.enemies[0];
    e.cellCol=18; e.cellRow=3;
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
    northWest.length === 10 && northWest.every(line => line.length === 20) &&
    northWest.every((line, r) => line.every((k, c) => (c < 9 || r < 4) ? k === 'grass' : true)) &&
    northWest[4][9] === 'water' && northWest[4][10] === 'swamp' &&
    northWest[5][10] === 'grass' && northWest[5][11] === 'stone',
    JSON.stringify({ row4: northWest[4], row5: northWest[5] }));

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
    southEast.length === 10 && southEast.every(line => line.length === 20) &&
    southEast.every((line, r) => line.every((k, c) => (c >= 11 || r >= 6) ? k === 'grass' : true)) &&
    southEast[5][9] === 'water' && southEast[5][10] === 'grass',
    JSON.stringify({ row5: southEast[5] }));

  // 7. Адаптивный размер поля: база 20×10, 7–8 врагов → 25×12,
  //    9 врагов или боссовый бой → 30×20; поле не выходит за правые две трети и не обрезано.
  // Для этой части нужен полный отряд из трёх героев.
  await api.ev(`window.__mm6Debug.startGame('normal',[0,1,2])`);
  await api.waitFor('!!window.__mm6State() && window.__mm6State().world.count>0', 8000);
  await api.sleep(250);
  async function adaptiveBattle(enemyCount, boss) {
    return api.ev(`(async()=>{
      const d=window.__mm6Debug, g=window.__mm6State();
      if(g.battle) d.closeBattle();
      g.party.forEach((h,i)=>{ h.hp=h.maxHp=100000; h.mp=h.maxMp=999; });
      const specs=Array.from({length:${enemyCount}},(_,i)=>({name:'Враг '+(i+1),alive:true,
        hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,acts:1,def:{},gold:[0,0],
        isBoss:${boss ? 'i===0' : 'false'}}));
      const b=d.startBattle(specs);
      if(!b) return {ok:false};
      const f=d.battleFieldReport(), grid=f.grid, msg=d.battleHudReport().msg;
      const list=[];
      g.party.forEach((h,i)=>{ if(h&&h.hp>0) list.push({side:'hero',idx:i,col:h.cellCol,row:h.cellRow}); });
      b.enemies.forEach((e,i)=>{ if(e&&e.alive) list.push({side:'enemy',idx:i,col:e.cellCol,row:e.cellRow}); });
      const seen=new Set(), dups=[];
      list.forEach(u=>{ const k=u.col+','+u.row; if(seen.has(k)) dups.push(k); else seen.add(k); });
      const valid=list.every(u=>Number.isInteger(u.col)&&Number.isInteger(u.row)&&
        u.col>=0&&u.col<grid.cols&&u.row>=0&&u.row<grid.rows);
      const t0=performance.now();
      while(performance.now()-t0<8000){
        const bb=g.battle;
        if(bb&&bb.turn==='hero'&&bb.phase==='idle'&&!bb.busy&&!bb.attacking) break;
        await new Promise(r=>setTimeout(r,20));
      }
      return {ok:true,active:b.enemies.length,spectators:b.spectators.length,
        grid, rect:{right:f.right,bottom:f.bottom,msgY:msg.y},
        rowLengths:f.terrainRows.map(r=>r.length),
        terrainTotal:Object.values(f.terrain).reduce((a,b)=>a+b,0),
        units:list,unique:dups.length===0&&valid,turn:b.turn,
        heroCells:f.heroes.map(p=>({col:p.col,row:p.row})),
        enemyCells:f.enemies.map(p=>({col:p.col,row:p.row}))};
    })()`);
  }
  const fitGrid = r => !!r.ok && r.rect.right <= 634 && r.grid.x0 >= 640 / 3 &&
    r.grid.x0 + r.grid.cols * r.grid.cellW === r.rect.right &&
    r.grid.y0 >= 0 && r.rect.bottom <= r.rect.msgY - 6 &&
    r.rowLengths.length === r.grid.rows && r.rowLengths.every(n => n === r.grid.cols) &&
    r.terrainTotal === r.grid.cols * r.grid.rows;

  const baseGrid = await adaptiveBattle(2, false);
  api.check('3 героя + 2 врага → поле 20×10, все клетки и бойцы внутри, поле не обрезано',
    baseGrid.ok && baseGrid.grid.cols === 20 && baseGrid.grid.rows === 10 &&
    baseGrid.active === 2 && baseGrid.unique && baseGrid.units.length === 5 &&
    baseGrid.heroCells.every((p, i) => p.col === 19 - i) &&
    baseGrid.enemyCells.every(p => p.col >= 2 && p.col <= 8) &&
    fitGrid(baseGrid),
    JSON.stringify({ grid: baseGrid.grid, rect: baseGrid.rect, units: baseGrid.units }));

  const sevenGrid = await adaptiveBattle(7, false);
  api.check('3 героя + 7 врагов → поле 25×12 (больше базового), всё влезает в правые две трети',
    sevenGrid.ok && sevenGrid.grid.cols === 25 && sevenGrid.grid.rows === 12 &&
    sevenGrid.grid.cols > baseGrid.grid.cols && sevenGrid.grid.rows > baseGrid.grid.rows &&
    sevenGrid.active === 7 && sevenGrid.unique && sevenGrid.units.length === 10 &&
    fitGrid(sevenGrid),
    JSON.stringify({ grid: sevenGrid.grid, rect: sevenGrid.rect, units: sevenGrid.units.length }));

  const nineGrid = await adaptiveBattle(9, false);
  api.check('3 героя + 9 врагов → поле 30×20 (больше 25×12), все 12 бойцов на разных клетках и всё влезает',
    nineGrid.ok && nineGrid.grid.cols === 30 && nineGrid.grid.rows === 20 &&
    nineGrid.active === 9 && nineGrid.unique && nineGrid.units.length === 12 &&
    nineGrid.heroCells.every((p, i) => p.col === 29 - i) &&
    nineGrid.enemyCells.every(p => p.col >= 2 && p.col <= 6) &&
    fitGrid(nineGrid),
    JSON.stringify({ grid: nineGrid.grid, rect: nineGrid.rect, units: nineGrid.units }));

  const bossGrid = await adaptiveBattle(2, true);
  api.check('боссовый бой (даже с двумя врагами) → поле 30×20, всё влезает и не обрезано',
    bossGrid.ok && bossGrid.grid.cols === 30 && bossGrid.grid.rows === 20 &&
    bossGrid.active === 2 && bossGrid.unique && bossGrid.units.length === 5 &&
    fitGrid(bossGrid),
    JSON.stringify({ grid: bossGrid.grid, rect: bossGrid.rect, units: bossGrid.units.length }));

  // Движение, мигание поля хода, коллизии и land effect на расширенной сетке 30×20.
  await adaptiveBattle(9, false);
  const wideMove = await api.ev(`(async()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), b=g.battle, f=d.battleFieldReport();
    const grid=f.grid, hi=b.heroIdx, h=g.party[hi];
    const rep=d.battleMoveReport();
    const from={col:h.cellCol,row:h.cellRow};
    const occ=new Set();
    g.party.forEach(x=>{ if(x&&x.hp>0) occ.add(x.cellCol+','+x.cellRow); });
    b.enemies.forEach(e=>{ if(e&&e.alive) occ.add(e.cellCol+','+e.cellRow); });
    const expected=[];
    for(let r=0;r<grid.rows;r++) for(let c=0;c<grid.cols;c++){
      const dist=Math.abs(c-from.col)+Math.abs(r-from.row);
      if(dist>=1&&dist<=rep.range&&!occ.has(c+','+r)) expected.push(c+','+r);
    }
    const got=rep.cells.map(x=>x.col+','+x.row).sort();
    const inBounds=rep.cells.every(x=>x.col>=0&&x.col<grid.cols&&x.row>=0&&x.row<grid.rows);
    const target=rep.cells.find(x=>x.col>=20&&!occ.has(x.col+','+x.row));
    if(!target) return {ok:false,reason:'нет цели для хода',range:rep.range};
    b.terrain[target.row][target.col]='water';
    const ok=d.gridMove(hi,target.col,target.row);
    const t0=performance.now();
    while(performance.now()-t0<4000){
      if(h.cellCol===target.col&&h.cellRow===target.row&&!b.move) break;
      await new Promise(r=>setTimeout(r,20));
    }
    const after=d.battleFieldReport();
    const seen=new Set(), dups=[];
    g.party.forEach(x=>{ if(x&&x.hp>0){const k=x.cellCol+','+x.cellRow; if(seen.has(k)) dups.push(k); else seen.add(k);} });
    b.enemies.forEach(e=>{ if(e&&e.alive){const k=e.cellCol+','+e.cellRow; if(seen.has(k)) dups.push(k); else seen.add(k);} });
    const wrep=d.battleMoveReport();
    return {ok,hi,range:rep.range,alpha:rep.alpha,blink:{alpha:wrep.alpha,range:wrep.range},
      from,to:{col:h.cellCol,row:h.cellRow},target,grid:{cols:grid.cols,rows:grid.rows},
      got,expected:expected.sort(),inBounds,count:rep.cells.length,
      hero:after.heroes[hi],active:after.active,unique:dups.length===0,
      log:b.log.map(e=>e.text)};
  })()`);
  api.check('расширенная сетка 30×20: поле хода и мигание считаются по 30×20, герой идёт в воду, land effect и коллизии работают',
    wideMove.ok && wideMove.grid.cols === 30 && wideMove.grid.rows === 20 &&
    wideMove.range >= 2 && wideMove.range <= 6 &&
    wideMove.inBounds && wideMove.count > 0 &&
    JSON.stringify(wideMove.got) === JSON.stringify(wideMove.expected) &&
    wideMove.alpha >= 0.2 && wideMove.alpha <= 0.4 &&
    wideMove.to.col === wideMove.target.col && wideMove.to.row === wideMove.target.row &&
    wideMove.hero && wideMove.hero.kind === 'water' && wideMove.hero.land === -10 &&
    wideMove.hero.col === wideMove.target.col && wideMove.hero.row === wideMove.target.row &&
    wideMove.unique && wideMove.log.some(t => t === WATER_LOG),
    JSON.stringify({ range: wideMove.range, got: wideMove.count, expected: wideMove.expected && wideMove.expected.length,
      alpha: wideMove.alpha, from: wideMove.from, to: wideMove.to, target: wideMove.target,
      hi: wideMove.hi, hero: wideMove.hero, active: wideMove.active, unique: wideMove.unique, inBounds: wideMove.inBounds }));

  api.check('консоль без ошибок', api.consoleErrors.length === 0, JSON.stringify(api.consoleErrors));
  api.check('нет 4xx/5xx', api.badResponses.length === 0, JSON.stringify(api.badResponses));
});
