// Часть 4: инвентарь 5×5 без скролла, иконки вдвое крупнее прежних 32 px.
// Запуск: node scripts/cdp-mm6-inventory-grid5.mjs
import { runCdp } from './cdp-lib.mjs';

runCdp('INVENTORY GRID 5x5 PART 4', async api => {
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
      overlaps:window.__mm6Debug.overlapReport().overlaps
    };
  })()`);
  const g = state.report;
  api.check('инвентарь — фиксированная сетка 5×5 на 25 клеток без скролла',
    g.expected.cols === 5 && g.expected.rows === 5 && g.expected.cells === 25 &&
    g.cells === 25 && state.cols === 5 && state.rows === 5 &&
    state.overflow === 'hidden' && g.scroll.height === g.scroll.content,
    JSON.stringify({ expected: g.expected, cells: g.cells, columns: state.cols,
      rows: state.rows, overflow: state.overflow, scroll: g.scroll }));
  api.check('иконки предметов 64 px — вдвое больше прежних 32 px',
    state.stack === 64 && state.img === 64 && Math.abs(state.cell - 70) <= 1,
    JSON.stringify({ stack: state.stack, img: state.img, cell: state.cell }));
  api.check('окно инвентаря не перекрывает другие окна', state.overlaps.length === 0,
    JSON.stringify(state.overlaps));

  const hardMax = await api.ev(`(()=>{const g=window.__mm6State(),start=g.bag.length;
    for(let i=0;i<200;i++) g.bag.push({uid:'grid5-fill-'+i,count:1,cost:0,sell:0,type:'misc',
      name:'Заполнитель '+i,icon:'•',weight:0});
    window.__mm6Debug.toggleInventory(true);
    const r=window.__mm6Debug.inventoryGridReport();
    g.bag.splice(start,200); window.__mm6Debug.toggleInventory(true);
    return r;})()`);
  api.check('свыше 25 клеток предметы не добавляются и не прячутся',
    hardMax.cells === 25 && hardMax.items <= 25 && hardMax.overflow === 'hidden' &&
    hardMax.scroll.height === hardMax.scroll.content,
    JSON.stringify(hardMax));
});
