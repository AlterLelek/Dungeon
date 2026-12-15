// CDP-проверка шестой части: вкладки лавки по правилу владельца.
// Рисуются только те вкладки, которыми лавка торгует; «Продажа» есть всегда.
// Запуск: node scripts/cdp-mm6-shop-p6.mjs
import { runCdp } from './cdp-lib.mjs';

// Правило владельца: рисуются только вкладки, которыми лавка торгует;
// «Продажа» есть всегда и не бывает пустой/disabled.
const EXPECTED_BY_SHOP = {
  weapons: ['weapons', 'armor', 'trainer', 'sale'],
  armory:  ['weapons', 'armor', 'sale'],
  forge:   ['weapons', 'services', 'sale'],
  armor:   ['armor', 'services', 'sale'],
  magic:   ['magic', 'stones', 'trainer', 'sale'],
  jeweler: ['stones', 'services', 'sale'],
  market:  ['weapons', 'armor', 'herbs', 'sale'],
  tavern:  ['food', 'rumors', 'trainer', 'sale'],
  inn:     ['sale'],
  church:  ['sale'],
  hall:    ['sale']
};
// Товарные лавки — сетка как инвентарь; церковь, гостиница, лавка и ратуша — прежний список.
const EXPECTED_LAYOUT = {
  weapons: 'grid', armory: 'grid', forge: 'grid', armor: 'grid', magic: 'grid',
  jeweler: 'grid', tavern: 'grid', market: 'list', inn: 'list', church: 'list', hall: 'list'
};

runCdp('SHOP PART 6', async api => {
  await api.startGame();
  const all = ['weapons', 'armory', 'forge', 'armor', 'magic', 'jeweler', 'market', 'tavern', 'inn', 'church', 'hall'];
  const reports = [];
  for (const type of all) {
    const report = await api.ev(`window.__mm6Debug.forceShop('${type}')`);
    const dom = await api.ev(`(()=>{const list=document.getElementById('shopList'), cs=getComputedStyle(list);
      const cells=[...list.querySelectorAll('.shopCell')].filter(c=>c.style.display!=='none');
      const cell=cells[0]; const cr=cell?cell.getBoundingClientRect():null;
      return {layout:document.getElementById('shop').dataset.shopLayout,cells:cells.length,
        rows:list.querySelectorAll('.rowItem').length,display:cs.display,
        columns:cs.gridTemplateColumns==='none'?0:cs.gridTemplateColumns.split(' ').length,
        cell:cr?{w:+cr.width.toFixed(1),h:+cr.height.toFixed(1)}:null};})()`);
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

  api.check('товарные лавки показывают сетку 5×56 как инвентарь, а церковь/гостиница/лавка/ратуша — прежний список',
    reports.every(r => r.report && r.dom.layout === EXPECTED_LAYOUT[r.type] &&
      (EXPECTED_LAYOUT[r.type] === 'grid'
        ? r.dom.display === 'grid' && r.dom.columns === 5 && r.dom.cells > 0 && r.dom.rows === 0 &&
          r.dom.cell && r.dom.cell.w === 56 && r.dom.cell.h === 56
        : r.dom.display === 'block' && r.dom.cells === 0 && r.dom.rows > 0)),
    JSON.stringify(reports.map(r => ({ type: r.type, want: EXPECTED_LAYOUT[r.type], dom: r.dom }))));

  const service = reports.filter(r => ['inn', 'church', 'hall'].includes(r.type));
  api.check('в церкви, гостинице и ратуше показывается только «Продажа»',
    service.every(r => r.report.tabs.length === 1 && r.report.tabs[0].id === 'sale' && !r.report.tabs[0].disabled),
    JSON.stringify(service.map(r => ({ type: r.type, tabs: r.report && r.report.tabs.map(t => t.id) }))));
  const tavern = reports.find(r => r.type === 'tavern');
  const tavernTabs = tavern ? tavern.report.tabs.map(t => t.id) : [];
  api.check('в таверне тренер вынесен отдельной вкладкой рядом с «Продажа»',
    !!tavern && tavern.report.layout === 'grid' &&
    tavernTabs[tavernTabs.length - 2] === 'trainer' && tavernTabs[tavernTabs.length - 1] === 'sale' &&
    tavern.report.tabs.every(t => !t.disabled),
    JSON.stringify({ layout: tavern && tavern.report.layout, tabs: tavernTabs }));

  await api.ev(`window.__mm6Debug.forceShop('market')`);
  const before = await api.ev(`window.__mm6Debug.shopReport()`);
  api.check('рынок открывается на вкладке «Травы»', before.category === 'herbs' &&
    before.tabs.find(t => t.id === 'herbs').selected && !before.saleOnly,
    JSON.stringify({ category: before.category, tabs: before.tabs }));
  await api.ev(`document.querySelector('#shopTabs [data-shop-tab="sale"]').click()`);
  const sale = await api.ev(`window.__mm6Debug.shopReport()`);
  const saleSections = await api.ev(`[...document.querySelectorAll('#shopList .sec')]
    .filter(e=>getComputedStyle(e).display!=='none').map(e=>e.textContent)`);
  api.check('вкладка «Продажа» показывает только продажу',
    sale.saleOnly && sale.category === 'sale' && saleSections.length === 1 && /Продажа/.test(saleSections[0]) &&
    sale.tabs.find(t => t.id === 'sale').selected,
    JSON.stringify({ saleOnly: sale.saleOnly, category: sale.category, sections: saleSections }));
  await api.ev(`document.querySelector('#shopTabs [data-shop-tab="herbs"]').click()`);
  const back = await api.ev(`window.__mm6Debug.shopReport()`);
  const herbSections = await api.ev(`[...document.querySelectorAll('#shopList .sec')]
    .filter(e=>getComputedStyle(e).display!=='none').map(e=>e.textContent)`);
  api.check('возврат на раздел восстанавливает товары',
    !back.saleOnly && back.category === 'herbs' && herbSections.length > 1 &&
    herbSections.some(s => /Травы/.test(s)),
    JSON.stringify({ category: back.category, sections: herbSections }));

  await api.ev(`window.__mm6Debug.forceShop('magic')`);
  const magic = await api.ev(`window.__mm6Debug.shopReport()`);
  api.check('магическая лавка сохраняет точный заголовок и активную вкладку «Магия»',
    magic.displayedTitle === 'Магазин Магии' && magic.category === 'magic' &&
    magic.tabs.find(t => t.id === 'magic').selected,
    JSON.stringify({ title: magic.displayedTitle, category: magic.category }));

  // Карточка товара живёт под витриной: не перекрывает последний ряд и сетка не обрезана.
  await api.ev(`window.__mm6Debug.forceShop('weapons')`);
  await api.sleep(80);
  const overlap = await api.ev(`(()=>{
    const cell=document.querySelector('#shopList .shopCell');
    if(!cell) return null;
    cell.click();
    const list=document.getElementById('shopList'), detail=document.getElementById('shopDetail');
    const box=document.querySelector('#shop .box');
    const lr=list.getBoundingClientRect(), dr=detail.getBoundingClientRect();
    const cs=getComputedStyle(list);
    const cells=[...list.querySelectorAll('.shopCell')].filter(c=>c.getClientRects().length);
    const last=cells[cells.length-1].getBoundingClientRect();
    return {overflowY:cs.overflowY, listClip:list.scrollHeight>list.clientHeight+1,
      detailTop:+dr.top.toFixed(1), listBottom:+lr.bottom.toFixed(1),
      detailBelow:dr.top>=lr.bottom-0.5,
      lastBottom:+last.bottom.toFixed(1), lastInside:last.bottom<=lr.bottom+0.5&&last.top>=lr.top-0.5,
      pinnedButtons:detail.querySelectorAll('button.act').length,
      boxScrollable:box.scrollHeight>=box.clientHeight};
  })()`);
  api.check('карточка под сеткой не перекрывает последний ряд, сетка не обрезана',
    !!overlap && overlap.detailBelow && overlap.lastInside && !overlap.listClip &&
    overlap.overflowY === 'visible' && overlap.pinnedButtons > 0 && overlap.boxScrollable,
    JSON.stringify(overlap));
});
