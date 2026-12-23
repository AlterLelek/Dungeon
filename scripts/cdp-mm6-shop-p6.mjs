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
  magic:   ['magic', 'school', 'stones', 'sale'],
  jeweler: ['stones', 'services', 'sale'],
  market:  ['weapons', 'armor', 'herbs', 'workshop', 'sale'],
  tavern:  ['food', 'rumors', 'trainer', 'sale'],
  inn:     ['stay', 'trainer', 'sale'],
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

  const service = reports.filter(r => ['church', 'hall'].includes(r.type));
  api.check('в церкви и ратуше показывается только «Продажа»',
    service.every(r => r.report.tabs.length === 1 && r.report.tabs[0].id === 'sale' && !r.report.tabs[0].disabled),
    JSON.stringify(service.map(r => ({ type: r.type, tabs: r.report && r.report.tabs.map(t => t.id) }))));
  const inn = reports.find(r => r.type === 'inn');
  api.check('в гостинице вкладки «Постой», «Тренер», «Продажа», открывается «Постой»',
    !!inn && inn.report.layout === 'list' && inn.dom.cells === 0 && inn.dom.rows > 0 &&
    inn.report.category === 'stay' && inn.report.tabs.map(t => t.label.replace(/^\S+\s/, '')).join('|') === 'Постой|Тренер|Продажа' &&
    inn.report.tabs.find(t => t.id === 'stay').selected,
    JSON.stringify({ layout: inn && inn.report.layout, rows: inn && inn.dom.rows,
      category: inn && inn.report.category, tabs: inn && inn.report.tabs }));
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

  const magicUi = await api.ev(`(()=>{
    const label=t=>t.label.replace(/^\\S+\\s/,'');
    const rep=window.__mm6Debug.shopReport();
    const list=document.getElementById('shopList');
    const goodsText=list.textContent, goodsCells=list.querySelectorAll('.shopCell').length;
    document.querySelector('#shopTabs [data-shop-tab="school"]').click();
    const school=window.__mm6Debug.shopReport(), schoolList=document.getElementById('shopList');
    const schoolText=schoolList.textContent, schoolCells=schoolList.querySelectorAll('.shopCell').length;
    const schoolActions=!!schoolList.querySelector('.shopActions');
    document.querySelector('#shopTabs [data-shop-tab="stones"]').click();
    const stones=window.__mm6Debug.shopReport(), stonesList=document.getElementById('shopList');
    const stonesText=stonesList.textContent, stonesCells=stonesList.querySelectorAll('.shopCell').length;
    document.querySelector('#shopTabs [data-shop-tab="magic"]').click();
    return {labels:rep.tabs.map(label),goodsCategory:rep.category,
      goodsSelected:rep.tabs.find(t=>t.id==='magic').selected,goodsText,goodsCells,
      schoolCategory:school.category,schoolSelected:school.tabs.find(t=>t.id==='school').selected,
      schoolText,schoolCells,schoolActions,
      stonesCategory:stones.category,stonesSelected:stones.tabs.find(t=>t.id==='stones').selected,
      stonesText,stonesCells};
  })()`);
  api.check('магазин магии: четыре вкладки, обучение и гильдия только в «Магической школе»',
    magicUi.labels.join('|') === 'Магия|Магическая школа|Камни|Продажа' &&
    magicUi.goodsCategory === 'magic' && magicUi.goodsSelected && magicUi.goodsCells > 0 &&
    !/Магическая школа|Гильдия магии|выучить|Изучено|повысить ранг/.test(magicUi.goodsText) &&
    magicUi.schoolCategory === 'school' && magicUi.schoolSelected &&
    magicUi.schoolCells === 0 && magicUi.schoolActions &&
    /выучить|Изучено|⚠/.test(magicUi.schoolText) && /Гильдия магии/.test(magicUi.schoolText) &&
    magicUi.stonesCategory === 'stones' && magicUi.stonesSelected && magicUi.stonesCells > 0 &&
    /Кристалл/.test(magicUi.stonesText) && !/Гильдия магии|выучить|Изучено/.test(magicUi.stonesText),
    JSON.stringify({ labels: magicUi.labels, goods: magicUi.goodsCells,
      school: { category: magicUi.schoolCategory, cells: magicUi.schoolCells, actions: magicUi.schoolActions },
      stones: { category: magicUi.stonesCategory, cells: magicUi.stonesCells } }));

  await api.ev(`window.__mm6Debug.forceShop('inn')`);
  const innUi = await api.ev(`(()=>{
    const label=t=>t.label.replace(/^\\S+\\s/,'');
    const report=()=>window.__mm6Debug.shopReport();
    const visibleText=()=>{const list=document.getElementById('shopList');
      return [...list.children].filter(el=>getComputedStyle(el).display!=='none').map(el=>el.textContent).join(' ');};
    const r0=report(), stayText=visibleText();
    document.querySelector('#shopTabs [data-shop-tab="trainer"]').click();
    const r1=report(), trainText=visibleText();
    document.querySelector('#shopTabs [data-shop-tab="sale"]').click();
    const r2=report(), saleText=visibleText();
    document.querySelector('#shopTabs [data-shop-tab="stay"]').click();
    const r3=report(), backText=visibleText();
    return {labels:r0.tabs.map(label),
      stayCategory:r0.category,staySelected:r0.tabs.find(t=>t.id==='stay').selected,stayText,
      trainCategory:r1.category,trainSelected:r1.tabs.find(t=>t.id==='trainer').selected,trainText,
      saleCategory:r2.category,saleOnly:r2.saleOnly,saleSelected:r2.tabs.find(t=>t.id==='sale').selected,saleText,
      backCategory:r3.category,backText};
  })()`);
  api.check('гостиница: вкладки Постой/Тренер/Продажа, каждая работает отдельно',
    innUi.labels.join('|') === 'Постой|Тренер|Продажа' &&
    innUi.stayCategory === 'stay' && innUi.staySelected &&
    /Короткий отдых/.test(innUi.stayText) && /Полный сон/.test(innUi.stayText) &&
    /Книга постояльцев/.test(innUi.stayText) && !/Уровень/.test(innUi.stayText) &&
    innUi.trainCategory === 'trainer' && innUi.trainSelected && /Уровень/.test(innUi.trainText) &&
    !/Короткий отдых/.test(innUi.trainText) &&
    innUi.saleCategory === 'sale' && innUi.saleOnly && innUi.saleSelected && /Продажа/.test(innUi.saleText) &&
    innUi.backCategory === 'stay' && /Короткий отдых/.test(innUi.backText),
    JSON.stringify({ labels: innUi.labels, stay: innUi.stayCategory,
      trainer: innUi.trainCategory, sale: innUi.saleCategory }));

  const fit = await api.ev(`(()=>{
    const types=['weapons','armory','forge','armor','magic','jeweler','market','tavern','inn','church','hall'];
    const out=[];
    for(const type of types){
      window.__mm6Debug.forceShop(type);
      const box=document.querySelector('#shop .box'), br=box.getBoundingClientRect();
      const tabs=document.getElementById('shopTabs'), tr=tabs.getBoundingClientRect();
      const btns=[...tabs.querySelectorAll('button')].map(b=>b.getBoundingClientRect());
      window.__mm6Debug.showToast('Контейнер переполнен: предмет остался в инвентаре.');
      const dlg=document.getElementById('npcDialogue'), toast=document.getElementById('toast');
      const dlgVisible=!!dlg&&!dlg.classList.contains('hidden')&&getComputedStyle(dlg).display!=='none';
      const toastVisible=!!toast&&toast.classList.contains('show')&&getComputedStyle(toast).display!=='none';
      out.push({type,
        boxIn:br.left>=-0.5&&br.top>=-0.5&&br.right<=innerWidth+0.5&&br.bottom<=innerHeight+0.5,
        tabsIn:tr.left>=br.left-0.5&&tr.right<=br.right+0.5&&tr.bottom<=br.bottom+0.5,
        buttonsIn:btns.every(r=>r.left>=br.left-0.5&&r.right<=br.right+0.5),
        dlgVisible,toastVisible});
    }
    return out;
  })()`);
  api.check('во всех лавках окно и вкладки в экране, служебный тост не рисует окно поверх шапки',
    fit.every(r => r.boxIn && r.tabsIn && r.buttonsIn && !r.dlgVisible && !r.toastVisible),
    JSON.stringify(fit.filter(r => !r.boxIn || !r.tabsIn || !r.buttonsIn || r.dlgVisible || r.toastVisible)));

  // Нижняя панель описания убрана. На плитке только цена цифрой сверху слева
  // (золото) и основной стат цифрой справа снизу (синий), без кнопок.
  // Одинарный клик выбирает плитку и показывает детали в правой панели.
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
    const panel=document.getElementById('shopCategories');
    const price=cell.querySelector('.shopCellPrice');
    const stat=cell.querySelector('.shopCellStat');
    const cr=cell.getBoundingClientRect();
    const pr=price?price.getBoundingClientRect():null;
    const sr=stat?stat.getBoundingClientRect():null;
    const box=document.querySelector('#shop .box');
    const boxCs=getComputedStyle(box);
    const cs=getComputedStyle(list);
    const sticky=document.getElementById('shopSticky');
    const stickyCs=sticky?getComputedStyle(sticky):null;
    const last=cells[cells.length-1].getBoundingClientRect();
    const gr=grid?grid.getBoundingClientRect():cr;
    const rows={};
    panel.querySelectorAll('.sc-row').forEach(r=>{
      rows[r.getAttribute('data-shop-row')||(r.querySelector('span')||{}).textContent||'']=(r.querySelector('b')||{}).textContent||'';
    });
    const name=cell.dataset.name||'';
    const priceText=price?price.textContent.trim():'';
    return {overflowY:cs.overflowY, listClip:list.scrollHeight>list.clientHeight+1,
      gridClip:grid?grid.scrollHeight>grid.clientHeight+1:null,
      detailVisible:!!detail&&detail.getClientRects().length>0,
      detailDisplay:detail?getComputedStyle(detail).display:null,
      hasPrice:!!price, hasStat:!!stat,
      hasBuy:!!cell.querySelector('.shopCellBuy'),
      cellButtons:cell.querySelectorAll('button').length,
      cellText:cell.textContent.trim(),
      selected:cell.classList.contains('sel'),
      title:cell.title,
      panelPickName:(panel.querySelector('[data-shop-pick-name]')||{}).textContent||'',
      rows, panelVisible:!!panel.getClientRects().length,
      hasTotal:panel.querySelector('.sc-total')!==null,
      stockCount:list.querySelectorAll('.shopCellStock').length,
      priceColor:price?getComputedStyle(price).color:null,
      statColor:stat?getComputedStyle(stat).color:null,
      priceColorText:priceText,
      priceTop:pr?Math.abs(pr.top-cr.top):null,
      statTop:sr?Math.abs(sr.top-cr.top):null,
      statBottom:sr?cr.bottom-sr.bottom:null,
      priceLeft:pr?pr.left-cr.left:null,
      statRight:sr?cr.right-sr.right:null,
      statText:stat?stat.textContent.trim():null,
      statCenterRight:sr?(sr.left+sr.width/2)>(cr.left+cr.width/2):null,
      statCenterBottom:sr?(sr.top+sr.height/2)>(cr.top+cr.height/2):null,
      name, lastBottom:+last.bottom.toFixed(1),
      lastInside:last.bottom<=gr.bottom+0.5&&last.top>=gr.top-0.5,
      boxScrollable:box.scrollHeight<=box.clientHeight+1,
      listMin:cs.minHeight, listMax:cs.maxHeight,
      boxMin:boxCs.minHeight, boxMax:boxCs.maxHeight,
      stickyMin:stickyCs?stickyCs.minHeight:null};
  })()`);
  api.check('нижняя панель скрыта, цена цифрой сверху слева, стат цифрой справа снизу, кнопок нет, детали в правой панели, высоты стабильны',
    !!labels && !labels.detailVisible && labels.detailDisplay === 'none' &&
    labels.hasPrice && labels.hasStat &&
    !labels.hasBuy && labels.cellButtons === 0 &&
    !/Купить|Продать|Защита|Урон|в наличии/i.test(labels.cellText) &&
    labels.selected && labels.title === 'Купить: ' + labels.name + ' · Урон ' + labels.statText + ' · цена ' + labels.priceColorText &&
    labels.panelVisible && labels.panelPickName === labels.name && !labels.hasTotal &&
    labels.rows['Тип'] !== undefined && labels.rows['Урон'] === labels.statText &&
    labels.rows['Вес'] !== undefined && labels.rows['Цена'] === labels.priceColorText &&
    labels.rows['Наличие'] !== undefined &&
    labels.stockCount === 0 && /^\d+$/.test(labels.statText || '') &&
    /^\d+$/.test(labels.priceColorText || '') &&
    labels.priceColor === 'rgb(251, 191, 36)' &&
    labels.statColor === 'rgb(147, 197, 253)' &&
    labels.priceTop < 12 && labels.priceLeft < 12 &&
    labels.statBottom < 12 && labels.statRight < 12 &&
    labels.statCenterRight && labels.statCenterBottom &&
    labels.lastInside && labels.gridClip === false &&
    labels.overflowY === 'hidden' && labels.boxScrollable &&
    labels.listMin !== '0px' && labels.listMin === labels.listMax &&
    labels.boxMin !== '0px' && labels.boxMax !== 'none' &&
    labels.stickyMin && labels.stickyMin !== '0px' && labels.stickyMin !== 'auto',
    JSON.stringify(labels));
});
