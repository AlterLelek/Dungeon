// CDP-проверка шестой части: вкладки лавки по правилу владельца.
// Рисуются только те вкладки, которыми лавка торгует; «Продажа» есть всегда.
// Запуск: node scripts/cdp-mm6-shop-p6.mjs
import { runCdp } from './cdp-lib.mjs';

// Правило владельца: рисуются только вкладки, которыми лавка торгует;
// «Продажа» есть всегда и не бывает пустой/disabled.
const EXPECTED_BY_SHOP = {
  weapons: ['weapons', 'armor', 'trainer', 'sale'],
  armory:  ['weapons', 'armor', 'sale'],
  forge:   ['weapons', 'services', 'workshop', 'sale'],
  armor:   ['armor', 'services', 'workshop', 'sale'],
  magic:   ['magic', 'stones', 'trainer', 'sale'],
  jeweler: ['stones', 'services', 'sale'],
  market:  ['weapons', 'armor', 'herbs', 'workshop', 'sale'],
  tavern:  ['food', 'rumors', 'trainer', 'sale'],
  inn:     ['sale'],
  church:  ['sale'],
  hall:    ['sale']
};
// Товарные лавки — та же сетка 15×10 с упаковкой по размеру, что инвентарь;
// церковь, гостиница, таверна и ратуша — прежний список.
const EXPECTED_LAYOUT = {
  weapons: 'grid', armory: 'grid', forge: 'grid', armor: 'grid', magic: 'grid',
  jeweler: 'grid', market: 'grid', tavern: 'list', inn: 'list', church: 'list', hall: 'list'
};

runCdp('SHOP PART 6', async api => {
  await api.startGame();
  const all = ['weapons', 'armory', 'forge', 'armor', 'magic', 'jeweler', 'market', 'tavern', 'inn', 'church', 'hall'];
  const reports = [];
  for (const type of all) {
    const report = await api.ev(`window.__mm6Debug.forceShop('${type}')`);
    const dom = await api.ev(`(()=>{const list=document.getElementById('shopList'), cs=getComputedStyle(list);
      const cells=[...list.querySelectorAll('.shopCell')].filter(c=>c.style.display!=='none');
      const grid=list.querySelector('.invGrid'), gs=grid?getComputedStyle(grid):null;
      const cell=cells[0]; const cr=cell?cell.getBoundingClientRect():null;
      return {layout:document.getElementById('shop').dataset.shopLayout,cells:cells.length,
        rows:list.querySelectorAll('.rowItem').length,display:cs.display,
        gridDisplay:gs?gs.display:null,
        columns:gs&&gs.gridTemplateColumns!=='none'?gs.gridTemplateColumns.split(' ').length:0,
        rowTracks:gs&&gs.gridTemplateRows!=='none'?gs.gridTemplateRows.split(' ').length:0,
        heads:list.querySelectorAll('.sec,.shopGroupHead').length,
        footprints:cells.map(c=>c.dataset.footprint||''),
        cell:cr?{w:+cr.width.toFixed(1),h:+cr.height.toFixed(1)}:null,
        gridClip:grid?grid.scrollHeight>grid.clientHeight+1:null};})()`);
    reports.push({ type, report, dom });
  }
  api.check('все лавки открываются с отчётом', reports.every(r => r.report && r.report.ok),
    JSON.stringify(reports.filter(r => !r.report || !r.report.ok).map(r => ({ type: r.type, errors: r.report && r.report.errors }))));
  api.check('вкладки только торгуемые, «Продажа» всегда есть',
    reports.every(r => r.report &&
      JSON.stringify(r.report.tabs.map(t => t.id)) === JSON.stringify(EXPECTED_BY_SHOP[r.type]) &&
      r.report.tabs.some(t => t.id === 'sale') && r.report.tabs.every(t => !t.disabled)),
    JSON.stringify(reports.map(r => ({ type: r.type, tabs: r.report && r.report.tabs.map(t => t.id) }))));

  const geometry = await api.ev(`(()=>{const host=document.getElementById('shopTabs');
    const buttons=[...host.querySelectorAll('button[data-shop-tab]')].map(b=>{const r=b.getBoundingClientRect();
      return {x:+r.x.toFixed(1),y:+r.y.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)};});
    return {host:{y:+host.getBoundingClientRect().y.toFixed(1),wrap:getComputedStyle(host).flexWrap},buttons};})()`);
  api.check('вкладки образуют одну горизонтальную строку',
    geometry.host.wrap === 'nowrap' && geometry.buttons.length >= 1 &&
    geometry.buttons.every((b, i) => b.y === geometry.buttons[0].y && b.w > 0 && (!i || b.x > geometry.buttons[i - 1].x)),
    JSON.stringify(geometry));

  const headerSale = await api.ev(`(()=>({header:!!document.querySelector('#shopTabs [data-sale="1"]'),
    bottom:!!document.querySelector('#shopList [data-sale="1"]')}))()`);
  api.check('«Продажа» — вкладка в шапке, а не кнопка внизу', headerSale.header && !headerSale.bottom,
    JSON.stringify(headerSale));

  api.check('товарные лавки показывают ту же сетку 15×10 с упаковкой по размеру, а действия вынесены списком под ней',
    reports.every(r => r.report && r.dom.layout === EXPECTED_LAYOUT[r.type] &&
      (EXPECTED_LAYOUT[r.type] === 'grid'
        ? r.dom.display === 'block' && r.dom.gridDisplay === 'grid' &&
          r.dom.columns === 15 && r.dom.rowTracks === 10 &&
          r.dom.cells > 0 && r.dom.heads === 0 &&
          r.dom.gridClip === false && r.dom.footprints.every(f => /^[1-4]x[1-6]$/.test(f))
        : r.dom.display === 'block' && r.dom.cells === 0 && r.dom.rows > 0)),
    JSON.stringify(reports.map(r => ({ type: r.type, want: EXPECTED_LAYOUT[r.type], dom: r.dom }))));

  const service = reports.filter(r => ['inn', 'church', 'hall'].includes(r.type));
  api.check('в церкви, гостинице и ратуше показывается только «Продажа»',
    service.every(r => r.report.tabs.length === 1 && r.report.tabs[0].id === 'sale' && !r.report.tabs[0].disabled),
    JSON.stringify(service.map(r => ({ type: r.type, tabs: r.report && r.report.tabs.map(t => t.id) }))));
  const tavern = reports.find(r => r.type === 'tavern');
  const tavernTabs = tavern ? tavern.report.tabs.map(t => t.id) : [];
  api.check('в таверне тренер вынесен отдельной вкладкой рядом с «Продажа», список прежний',
    !!tavern && tavern.report.layout === 'list' && tavern.dom.cells === 0 && tavern.dom.rows > 0 &&
    tavernTabs[tavernTabs.length - 2] === 'trainer' && tavernTabs[tavernTabs.length - 1] === 'sale' &&
    tavern.report.tabs.every(t => !t.disabled),
    JSON.stringify({ layout: tavern && tavern.report.layout, cells: tavern && tavern.dom.cells,
      rows: tavern && tavern.dom.rows, tabs: tavernTabs }));

  await api.ev(`window.__mm6Debug.forceShop('market')`);
  const before = await api.ev(`window.__mm6Debug.shopReport()`);
  api.check('рынок открывается на вкладке «Травы»', before.category === 'herbs' &&
    before.tabs.find(t => t.id === 'herbs').selected && !before.saleOnly,
    JSON.stringify({ category: before.category, tabs: before.tabs }));
  await api.ev(`window.__mm6Debug.addItemBySpec({id:'mm6-sale-check',type:'herb',name:'Трава на продажу',
    icon:'🌿',effect:'hp',value:1,cost:2,sell:1}); true`);
  await api.ev(`document.querySelector('#shopTabs [data-shop-tab="sale"]').click()`);
  const sale = await api.ev(`window.__mm6Debug.shopReport()`);
  const saleDom = await api.ev(`(()=>{const list=document.getElementById('shopList');
    return {cells:[...list.querySelectorAll('.shopCell')].filter(c=>c.getClientRects().length).length,
      sections:[...list.querySelectorAll('.sec,.shopGroupHead')].length};})()`);
  api.check('вкладка «Продажа» показывает товар сеткой без заголовков',
    sale.saleOnly && sale.category === 'sale' && sale.tabs.find(t => t.id === 'sale').selected &&
    saleDom.cells > 0 && saleDom.sections === 0,
    JSON.stringify({ saleOnly: sale.saleOnly, category: sale.category, dom: saleDom }));
  await api.ev(`document.querySelector('#shopTabs [data-shop-tab="herbs"]').click()`);
  const back = await api.ev(`window.__mm6Debug.shopReport()`);
  const backDom = await api.ev(`(()=>{const list=document.getElementById('shopList');
    return {cells:[...list.querySelectorAll('.shopCell')].filter(c=>c.getClientRects().length).length,
      sections:[...list.querySelectorAll('.sec,.shopGroupHead')].length};})()`);
  api.check('возврат на раздел восстанавливает товары',
    !back.saleOnly && back.category === 'herbs' && backDom.cells > 0 && backDom.sections === 0 &&
    back.categories.some(c => /Травы/.test(c.title) && c.rows > 0),
    JSON.stringify({ category: back.category, dom: backDom,
      categories: back.categories.map(c => ({ title: c.title, rows: c.rows })) }));

  await api.ev(`window.__mm6Debug.forceShop('magic')`);
  const magic = await api.ev(`window.__mm6Debug.shopReport()`);
  api.check('магическая лавка сохраняет точный заголовок и активную вкладку «Магия»',
    magic.displayedTitle === 'Магазин Магии' && magic.category === 'magic' &&
    magic.tabs.find(t => t.id === 'magic').selected,
    JSON.stringify({ title: magic.displayedTitle, category: magic.category }));

  // Нижняя панель описания убрана. На плитке цена подписана сверху-слева
  // золотом, основной стат — снизу-справа синим; сетка не обрезана.
  await api.ev(`window.__mm6Debug.forceShop('weapons')`);
  await api.sleep(80);
  const labels = await api.ev(`(()=>{
    const list=document.getElementById('shopList');
    const grid=list.querySelector('.invGrid');
    const cells=[...list.querySelectorAll('.shopCell')].filter(c=>c.getClientRects().length);
    const cell=cells.find(c=>c.querySelector('.shopCellPrice')&&c.querySelector('.shopCellStat'))||cells[0];
    if(!cell) return null;
    cell.click();
    const detail=document.getElementById('shopDetail');
    const price=cell.querySelector('.shopCellPrice');
    const stat=cell.querySelector('.shopCellStat');
    const cr=cell.getBoundingClientRect();
    const pr=price?price.getBoundingClientRect():null;
    const sr=stat?stat.getBoundingClientRect():null;
    const box=document.querySelector('#shop .box');
    const cs=getComputedStyle(list);
    const last=cells[cells.length-1].getBoundingClientRect();
    const gr=grid?grid.getBoundingClientRect():cr;
    return {overflowY:cs.overflowY, listClip:list.scrollHeight>list.clientHeight+1,
      gridClip:grid?grid.scrollHeight>grid.clientHeight+1:null,
      detailVisible:!!detail&&detail.getClientRects().length>0,
      detailDisplay:detail?getComputedStyle(detail).display:null,
      hasPrice:!!price, hasStat:!!stat,
      priceColor:price?getComputedStyle(price).color:null,
      statColor:stat?getComputedStyle(stat).color:null,
      priceTop:pr?Math.abs(pr.top-cr.top):null,
      statBottom:sr?Math.abs(cr.bottom-sr.bottom):null,
      priceLeft:pr?pr.left-cr.left:null,
      statRight:sr?cr.right-sr.right:null,
      lastBottom:+last.bottom.toFixed(1),
      lastInside:last.bottom<=gr.bottom+0.5&&last.top>=gr.top-0.5,
      boxScrollable:box.scrollHeight>=box.clientHeight};
  })()`);
  api.check('нижняя панель описания скрыта, цена сверху золотая, стат снизу синий',
    !!labels && !labels.detailVisible && labels.detailDisplay === 'none' &&
    labels.hasPrice && labels.hasStat &&
    labels.priceColor === 'rgb(251, 191, 36)' &&
    labels.statColor === 'rgb(147, 197, 253)' &&
    labels.priceTop < 12 && labels.priceLeft < 12 &&
    labels.statBottom < 12 && labels.statRight < 12 &&
    labels.lastInside && !labels.listClip && labels.gridClip === false &&
    labels.overflowY === 'visible' && labels.boxScrollable,
    JSON.stringify(labels));
});
