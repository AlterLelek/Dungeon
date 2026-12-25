// CDP-проверка цвета клеток боевой сетки 20×10: каждая клетка заливается цветом
// своего типа из b.terrain (трава, лес, болото, скалы, вода), тип сохраняется
// в структуре боя и не подменяется биомом карты; границы клеток остаются светлыми.
// Запуск: node scripts/cdp-mm6-battle-colors.mjs
import { runCdp } from './cdp-lib.mjs';

const FILL = {
  grass: [47, 111, 61],   // #2f6f3d
  forest: [31, 77, 42],   // #1f4d2a
  swamp: [49, 83, 47],    // #31532f
  stone: [90, 100, 112],  // #5a6470
  water: [29, 78, 216],   // #1d4ed8
};
const FILL_HEX = { grass: '#2f6f3d', forest: '#1f4d2a', swamp: '#31532f', stone: '#5a6470', water: '#1d4ed8' };
const sameColor = (a, b) => Array.isArray(a) && Array.isArray(b) &&
  a.length === 3 && a.every((v, i) => v === b[i]);

runCdp('BATTLE COLORS', async api => {
  await api.startGame();
  await api.ev(`Math.random=()=>0.5; window.__mm6Debug.startGame('normal',[0])`);
  await api.waitFor('!!window.__mm6State() && window.__mm6State().world.count>0', 8000);
  await api.sleep(300);

  // 1. Полоса типов по свободному ряду 6: трава, лес, болото, скалы, вода.
  const setup = await api.ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
    const size=m.size, px=Math.floor(size/2), py=Math.floor(size/2), start={col:px-10,row:py-5};
    for(let r=0;r<10;r++) for(let c=0;c<20;c++){
      const x=start.col+c,y=start.row+r;
      if(x>=0&&y>=0&&x<size&&y<size) m.cells[y][x]={t:'grass',ground:'grass'};
    }
    const set=(rx,ry,t,extra)=>{ m.cells[start.row+ry][start.col+rx]=Object.assign({t,ground:'grass'},extra||{}); };
    for(let c=0;c<5;c++) set(c,6,'grass');
    for(let c=5;c<7;c++) set(c,6,'tree');
    for(let c=7;c<9;c++) set(c,6,'swamp');
    for(let c=9;c<11;c++) set(c,6,'mountain');
    for(let c=11;c<13;c++) set(c,6,'water',{water:true});
    // Углы окна: лес и болото (проверка маппинга «tree → forest», «swamp → swamp»).
    set(0,0,'tree'); set(19,9,'swamp');
    g.player.x=px; g.player.y=py;
    if(g.battle) d.closeBattle();
    const mk=()=>({name:'Тест',alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,def:{},gold:[0,0]});
    const b=d.startBattle([mk()]);
    return {battle:!!b,report:d.battleFieldReport()};
  })()`);

  const rep = setup.report || {};
  const expectedRow6 = ['grass', 'grass', 'grass', 'grass', 'grass', 'forest', 'forest',
    'swamp', 'swamp', 'stone', 'stone', 'water', 'water',
    'grass', 'grass', 'grass', 'grass', 'grass', 'grass', 'grass'];
  api.check('типы клеток сохранены в b.terrain и совпадают с типами карты',
    setup.battle && Array.isArray(rep.terrainRows) && rep.terrainRows.length === 10 &&
    JSON.stringify(rep.terrainRows[6]) === JSON.stringify(expectedRow6) &&
    rep.terrainRows[0][0] === 'forest' && rep.terrainRows[9][19] === 'swamp' &&
    rep.terrain.forest === 3 && rep.terrain.swamp === 3 &&
    rep.terrain.water === 2 && rep.terrain.stone === 2 && rep.terrain.grass === 190,
    JSON.stringify({ row6: rep.terrainRows && rep.terrainRows[6], counts: rep.terrain }));
  api.check('цвета заливки клеток соответствуют типам местности',
    rep.terrainColors &&
    ['grass', 'forest', 'swamp', 'stone', 'water'].every(k =>
      String(rep.terrainColors[k]).toLowerCase() === FILL_HEX[k]),
    JSON.stringify(rep.terrainColors));

  // 2. Пиксели холста: центр каждой клетки ряда 6 и окрестность ±3 пикселя
  //    окрашены ровно в цвет своего типа, а не в общий зелёный цвет поля.
  const sampleCols = { 2: 'grass', 5: 'forest', 7: 'swamp', 9: 'stone', 11: 'water' };
  // Мигающее поле хода рисуется только в ход героя; для проверки базовых цветов клеток
  // временно показываем ход врага, затем возвращаем ход герою.
  await api.ev(`(()=>{const b=window.__mm6State().battle; if(b) b.turn='enemy'; return true;})()`);
  await api.sleep(250);
  const pixels = await api.ev(`(()=>{
    const cv=document.getElementById('cv'), ctx=cv.getContext('2d');
    const g=window.__mm6Debug.battleFieldReport().grid;
    const cols=${JSON.stringify(Object.keys(sampleCols).map(Number))};
    const out={};
    cols.forEach(col=>{
      const cx=g.x0+col*g.cellW+g.cellW/2, cy=g.y0+6*g.cellH+g.cellH/2;
      const pts=[[0,0],[-3,-2],[3,-2],[-3,2],[3,2]];
      out[col]=pts.map(([dx,dy])=>{
        const p=ctx.getImageData(Math.round(cx+dx),Math.round(cy+dy),1,1).data;
        return [p[0],p[1],p[2]];
      });
      // Пиксель на линии сетки слева от клетки — светлее заливки (границы сохранены).
      const bx=Math.round(g.x0+col*g.cellW), by=Math.round(cy);
      const lp=ctx.getImageData(bx,by,1,1).data;
      out['line'+col]=[lp[0],lp[1],lp[2]];
    });
    return out;
  })()`);
  await api.ev(`(()=>{const b=window.__mm6State().battle; if(b&&!b.end) b.turn='hero'; return true;})()`);
  const badPixels = [];
  for(const [colStr, kind] of Object.entries(sampleCols)) {
    const samples = pixels[colStr] || [];
    if(!samples.length || samples.some(s => !sameColor(s, FILL[kind]))) {
      badPixels.push({ col: Number(colStr), kind, expected: FILL[kind], samples });
    }
  }
  api.check('клетки ряда 6 окрашены по типу: трава, лес, болото, скалы, вода',
    badPixels.length === 0,
    JSON.stringify({ badPixels, fills: FILL }));
  const seen = Object.keys(sampleCols).map(c => ((pixels[c] && pixels[c][0]) || []).join(','));
  api.check('все пять типов местности различаются цветом заливки на холсте',
    seen.length === 5 && new Set(seen).size === 5,
    JSON.stringify({ colors: seen }));
  api.check('границы клеток rgba(255,255,255,.12) сохранены: линия светлее заливки клетки',
    Object.keys(sampleCols).every(c => {
      const line = pixels['line' + c], base = pixels[c] && pixels[c][0];
      return Array.isArray(line) && Array.isArray(base) &&
        (line[0] + line[1] + line[2]) > (base[0] + base[1] + base[2]);
    }),
    JSON.stringify({ lines: Object.keys(sampleCols).map(c => pixels['line' + c]) }));

  // 3. Герой на лесу: подсказка «Лес +30%», вокруг — тёмно-зелёные, болотные,
  //    серые, синие и травяные клетки; цвет клеток сохраняется спустя время.
  const forestSetup = await api.ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State(), m=g.world.maps[g.world.current];
    const px=Math.floor(m.size/2), py=Math.floor(m.size/2), start={col:px-10,row:py-5};
    for(let r=0;r<10;r++) for(let c=0;c<20;c++) m.cells[start.row+r][start.col+c]={t:'grass',ground:'grass'};
    const set=(rx,ry,t,extra)=>{ m.cells[start.row+ry][start.col+rx]=Object.assign({t,ground:'grass'},extra||{}); };
    set(19,3,'tree');            // клетка героя 0 → лес
    set(18,3,'tree');            // слева от героя — лес
    set(17,2,'swamp');           // сверху — болото
    set(16,2,'mountain');        // сверху-слева — скалы
    set(17,3,'water',{water:true}); // слева — вода
    set(16,3,'grass');           // дальше слева — трава
    set(16,4,'tree'); set(17,4,'tree'); // лес в нижнем ряду
    g.player.x=px; g.player.y=py;
    g.party.forEach((h,i)=>{ h.hp=i===0?9999:0; h.maxHp=9999; });
    if(g.battle) d.closeBattle();
    const mk=()=>({name:'Тест',alive:true,hp:100000,maxHp:100000,atk:1,defVal:0,speed:1,def:{},gold:[0,0]});
    d.startBattle([mk()]);
    const f=d.battleFieldReport();
    return {row2:f.terrainRows[2],row3:f.terrainRows[3],row4:f.terrainRows[4],
      active:f.active,hero0:f.heroes[0]};
  })()`);
  await api.ev(`(()=>{const b=window.__mm6State().battle; if(b) b.turn='enemy'; return true;})()`);
  await api.sleep(250);
  const forestPixels = await api.ev(`(()=>{
    const cv=document.getElementById('cv'), ctx=cv.getContext('2d');
    const g=window.__mm6Debug.battleFieldReport().grid;
    const at=(col,row)=>{ const p=ctx.getImageData(
      Math.round(g.x0+(col+0.5)*g.cellW),Math.round(g.y0+(row+0.5)*g.cellH),1,1).data;
      return [p[0],p[1],p[2]]; };
    return {forest:at(16,4),forest2:at(17,4),swamp:at(17,2),stone:at(16,2),
      water:at(17,3),grass:at(16,3)};
  })()`);
  await api.ev(`(()=>{const b=window.__mm6State().battle; if(b&&!b.end) b.turn='hero'; return true;})()`);
  api.check('герой на лесу: land effect «Лес +30%», тип героя — лес, вокруг лес, болото, скалы, вода и трава',
    forestSetup.hero0 && forestSetup.hero0.kind === 'forest' &&
    forestSetup.hero0.col === 19 && forestSetup.hero0.row === 3 &&
    forestSetup.active && forestSetup.active.hero === 0 && forestSetup.active.land === 30 &&
    forestSetup.active.text && forestSetup.active.text.short === 'Лес +30%' &&
    forestSetup.row2 && forestSetup.row2[16] === 'stone' && forestSetup.row2[17] === 'swamp' &&
    forestSetup.row3 && forestSetup.row3[16] === 'grass' && forestSetup.row3[17] === 'water' &&
    forestSetup.row3[18] === 'forest' && forestSetup.row3[19] === 'forest' &&
    forestSetup.row4 && forestSetup.row4[16] === 'forest' && forestSetup.row4[17] === 'forest',
    JSON.stringify({ active: forestSetup.active, hero0: forestSetup.hero0,
      row2: forestSetup.row2, row3: forestSetup.row3, row4: forestSetup.row4 }));
  api.check('вокруг героя на лесу клетки окрашены в свои цвета: лес темнее травы, болото, скалы и вода отличимы',
    sameColor(forestPixels.forest, FILL.forest) && sameColor(forestPixels.forest2, FILL.forest) &&
    sameColor(forestPixels.swamp, FILL.swamp) && sameColor(forestPixels.stone, FILL.stone) &&
    sameColor(forestPixels.water, FILL.water) && sameColor(forestPixels.grass, FILL.grass) &&
    (FILL.forest[0] + FILL.forest[1] + FILL.forest[2]) <
      (FILL.grass[0] + FILL.grass[1] + FILL.grass[2]),
    JSON.stringify({ pixels: forestPixels, fills: FILL }));

  api.check('консоль без ошибок', api.consoleErrors.length === 0, JSON.stringify(api.consoleErrors));
  api.check('нет 4xx/5xx', api.badResponses.length === 0, JSON.stringify(api.badResponses));
});
