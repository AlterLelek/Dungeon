// Часть 4: инвентарь 15×10 без скролла, блоки предметов по itemFootprint().
// Запуск: node scripts/cdp-mm6-inventory-grid5.mjs
import { runCdp } from './cdp-lib.mjs';

runCdp('INVENTORY GRID 15x10 PART 4', async api => {
  await api.startGame();
  // Трава получает SVG-спрайт через itemSpritePath(), поэтому в ячейке есть <img>.
  await api.ev(`window.__mm6Debug.addItemBySpec({type:'herb',name:'Проверка иконки',icon:'🌿',cost:0,sell:0});
    window.__mm6Debug.toggleInventory(true); true`);
  await api.sleep(180);
  const state = await api.ev(`(()=>{
    const grid=document.querySelector('.invGrid'), s=getComputedStyle(grid);
    const stack=document.querySelector('.invCell .itemStack'), img=document.querySelector('.invCell img');
    const cell=document.querySelector('.invCell');
    const px=e=>e?Math.round(parseFloat(getComputedStyle(e).width)):0;
    return {
      report:window.__mm6Debug.inventoryGridReport(),
      cols:s.gridTemplateColumns.split(' ').length,
      rows:s.gridTemplateRows.split(' ').length,
      overflow:s.overflow,
      stack:px(stack), img:px(img), cell:px(cell),
      footprints:[...document.querySelectorAll('.invCell[data-footprint]')].map(b=>b.dataset.footprint),
      overlaps:window.__mm6Debug.overlapReport().overlaps
    };
  })()`);
  const g = state.report;
  api.check('инвентарь — фиксированная сетка 15×10 на 150 клеток без скролла',
    g.expected.cols === 15 && g.expected.rows === 10 && g.expected.cells === 150 &&
    g.cells === 150 && state.cols === 15 && state.rows === 10 &&
    state.overflow === 'hidden' && g.scroll.height === g.scroll.content,
    JSON.stringify({ expected: g.expected, cells: g.cells, columns: state.cols,
      rows: state.rows, overflow: state.overflow, scroll: g.scroll }));
  api.check('иконка травы 1×1 уменьшена под клетку 24–28 px',
    state.stack > 0 && state.stack < state.cell && state.img === state.stack &&
    state.cell >= 24 && state.cell <= 28,
    JSON.stringify({ stack: state.stack, img: state.img, cell: state.cell }));
  api.check('предметы получают блок по itemFootprint()',
    state.footprints.length > 0 && state.footprints.every(f => /^[1-4]x[1-6]$/.test(f)),
    JSON.stringify(state.footprints));
  api.check('окно инвентаря не перекрывает другие окна', state.overlaps.length === 0,
    JSON.stringify(state.overlaps));

  const hardMax = await api.ev(`(()=>{const g=window.__mm6State(),start=g.bag.length;
    for(let i=0;i<200;i++) g.bag.push({uid:'grid5-fill-'+i,count:1,cost:0,sell:0,type:'misc',
      name:'Заполнитель '+i,icon:'•',weight:0});
    window.__mm6Debug.toggleInventory(true);
    const r=window.__mm6Debug.inventoryGridReport();
    g.bag.splice(start,200); window.__mm6Debug.toggleInventory(true);
    return r;})()`);
  api.check('свыше 150 клеток предметы не добавляются и не прячутся',
    hardMax.cells === 150 && hardMax.items <= 150 && hardMax.overflow === 'hidden' &&
    hardMax.scroll.height === hardMax.scroll.content,
    JSON.stringify(hardMax));
});
