// CDP-проверка шестой части: вкладки лавки по правилу владельца.
// Рисуются только те вкладки, которыми лавка торгует; «Продажа» есть всегда.
// Запуск: node scripts/cdp-mm6-shop-p6.mjs
import { runCdp } from './cdp-lib.mjs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { statSync } from 'node:fs';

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
// церковь, гостиница, таверна и ратуша на своих основных вкладках — прежний
// список, а вкладка «Продажа» у всех — сетка 15×10.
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
    const saleDom=document.getElementById('shopList');
    const saleInfo={layout:r2.layout,grid:!!saleDom.querySelector('.invGrid'),
      cells:saleDom.querySelectorAll('.shopCell').length,
      rows:saleDom.querySelectorAll('.rowItem').length,
      stub:(saleDom.querySelector('.shopEmpty')||{}).textContent||''};
    document.querySelector('#shopTabs [data-shop-tab="stay"]').click();
    const r3=report(), backText=visibleText();
    return {labels:r0.tabs.map(label),stayLayout:r0.layout,
      stayCategory:r0.category,staySelected:r0.tabs.find(t=>t.id==='stay').selected,stayText,
      trainCategory:r1.category,trainSelected:r1.tabs.find(t=>t.id==='trainer').selected,trainText,
      saleCategory:r2.category,saleOnly:r2.saleOnly,saleSelected:r2.tabs.find(t=>t.id==='sale').selected,saleText,
      saleInfo,
      backCategory:r3.category,backText,backLayout:r3.layout};
  })()`);
  api.check('гостиница: вкладки Постой/Тренер/Продажа, каждая работает отдельно; «Продажа» — сетка или заглушка',
    innUi.labels.join('|') === 'Постой|Тренер|Продажа' &&
    innUi.stayCategory === 'stay' && innUi.staySelected && innUi.stayLayout === 'list' &&
    /Короткий отдых/.test(innUi.stayText) && /Полный сон/.test(innUi.stayText) &&
    /Книга постояльцев/.test(innUi.stayText) && !/Уровень/.test(innUi.stayText) &&
    innUi.trainCategory === 'trainer' && innUi.trainSelected && /Уровень/.test(innUi.trainText) &&
    !/Короткий отдых/.test(innUi.trainText) &&
    innUi.saleCategory === 'sale' && innUi.saleOnly && innUi.saleSelected &&
    innUi.saleInfo.layout === 'grid' && innUi.saleInfo.rows === 0 &&
    !/Цена продажи|Продать/.test(innUi.saleText) &&
    (innUi.saleInfo.stub === 'Нет предметов для продажи' ||
      (innUi.saleInfo.grid && innUi.saleInfo.cells > 0)) &&
    innUi.backCategory === 'stay' && innUi.backLayout === 'list' && /Короткий отдых/.test(innUi.backText),
    JSON.stringify({ labels: innUi.labels, stay: innUi.stayCategory,
      trainer: innUi.trainCategory, sale: innUi.saleCategory, saleInfo: innUi.saleInfo }));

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

  // Вкладка «Продажа» в сервисных зданиях (таверна, гостиница, церковь,
  // ратуша) — та же сетка 15×10, что у товарных лавок, а не список.
  const serviceSale = await api.ev(`(()=>{
    const out={};
    for(const id of ['tavern','inn','church','hall']){
      window.__mm6Debug.forceShop(id);
      window.__mm6Debug.addItemBySpec({id:'svc-sale-'+id,type:'weapon',
        name:'Клинок '+id,dmg:7,cost:20,sell:10});
      document.querySelector('#shopTabs [data-shop-tab="sale"]').click();
      const list=document.getElementById('shopList');
      const grid=list.querySelector('.invGrid');
      const gs=grid?getComputedStyle(grid):null;
      const cells=[...list.querySelectorAll('.shopCell')].filter(c=>c.getClientRects().length);
      const cell=cells.find(c=>c.dataset.name==='Клинок '+id);
      let cellInfo=null;
      if(cell){
        const price=cell.querySelector('.shopCellPrice'), stat=cell.querySelector('.shopCellStat');
        const cr=cell.getBoundingClientRect();
        const pr=price?price.getBoundingClientRect():null, sr=stat?stat.getBoundingClientRect():null;
        cellInfo={
          hasPrice:!!price, hasStat:!!stat,
          price:price?price.textContent.trim():'', stat:stat?stat.textContent.trim():'',
          priceColor:price?getComputedStyle(price).color:null,
          statColor:stat?getComputedStyle(stat).color:null,
          priceTopLeft:!!pr&&pr.left-cr.left<12&&pr.top-cr.top<12,
          statBottomRight:!!sr&&cr.right-sr.right<12&&cr.bottom-sr.bottom<12,
          humanButtons:cell.querySelectorAll('button').length,
          invCell:cell.classList.contains('invCell'),
          title:cell.title,
          text:cell.textContent.trim()};
      }
      const rep=window.__mm6Debug.shopReport();
      const text=list.textContent;
      out[id]={layout:rep.layout,saleOnly:rep.saleOnly,category:rep.category,
        saleSelected:rep.tabs.find(t=>t.id==='sale').selected,
        grid:!!grid,gridDisplay:gs?gs.display:null,
        columns:gs&&gs.gridTemplateColumns!=='none'?gs.gridTemplateColumns.split(' ').length:0,
        rowTracks:gs&&gs.gridTemplateRows!=='none'?gs.gridTemplateRows.split(' ').length:0,
        cells:cells.length,rows:list.querySelectorAll('.rowItem').length,
        headings:list.querySelectorAll('.sec,.shopGroupHead').length,
        hasPriceSale:/Цена продажи/.test(text),hasSellButton:/Продать/.test(text),
        hasStub:!!list.querySelector('.shopEmpty'),cell:cellInfo};
    }
    return out;
  })()`);
  api.check('сервисные здания: «Продажа» — сетка 15×10 с плитками (цена сверху слева, стат справа снизу), без строки «Цена продажи» и кнопки «Продать N»',
    ['tavern','inn','church','hall'].every(id => {
      const s = serviceSale[id];
      return s && s.layout === 'grid' && s.saleOnly && s.category === 'sale' &&
        s.saleSelected && s.grid && s.gridDisplay === 'grid' &&
        s.columns === 15 && s.rowTracks === 10 && s.cells > 0 &&
        s.rows === 0 && s.headings === 0 && !s.hasPriceSale && !s.hasSellButton &&
        !s.hasStub && s.cell && s.cell.hasPrice && s.cell.hasStat &&
        s.cell.price === '5' && s.cell.stat === '7' &&
        s.cell.priceColor === 'rgb(251, 191, 36)' &&
        s.cell.statColor === 'rgb(147, 197, 253)' &&
        s.cell.priceTopLeft && s.cell.statBottomRight &&
        s.cell.humanButtons === 0 && s.cell.invCell &&
        s.cell.title === 'Продать: Клинок ' + id + ' · цена 5' &&
        !/Купить|Продать|Цена продажи/.test(s.cell.text);
    }),
    JSON.stringify(serviceSale));

  const serviceClicks = [];
  for (const id of ['tavern', 'inn', 'church', 'hall']) {
    const pick = await api.ev(`(()=>{
      window.__mm6Debug.forceShop(${JSON.stringify(id)});
      document.querySelector('#shopTabs [data-shop-tab="sale"]').click();
      const cell=[...document.querySelectorAll('#shopList .shopCell')]
        .find(c=>c.dataset.name===${JSON.stringify('Клинок ' + id)});
      if(!cell) return null;
      const r=cell.getBoundingClientRect();
      return {x:r.left+r.width/2,y:r.top+r.height/2,name:cell.dataset.name,
        price:Number(cell.dataset.price),gold:window.__mm6State().gold};
    })()`);
    if (!pick) { serviceClicks.push({ id, ok: false, why: 'нет плитки' }); continue; }
    await api.click(pick.x, pick.y);
    await api.sleep(80);
    const picked = await api.ev(`(()=>{
      const panel=document.getElementById('shopCategories');
      const rows={};
      panel.querySelectorAll('.sc-row').forEach(r=>{
        const k=r.getAttribute('data-shop-row')||(r.querySelector('span')||{}).textContent||'';
        rows[k]=(r.querySelector('b')||{}).textContent||'';
      });
      const cell=document.querySelector('#shopList .shopCell.sel');
      return {selected:!!cell,selectedName:cell?cell.dataset.name:null,
        pickName:(panel.querySelector('[data-shop-pick-name]')||{}).textContent||'',
        rows};
    })()`);
    await api.dblclick(pick.x, pick.y);
    await api.sleep(180);
    const sold = await api.ev(`(()=>{
      const state=window.__mm6State();
      const panel=document.getElementById('shopCategories');
      const cells=[...document.querySelectorAll('#shopList .shopCell')]
        .filter(c=>c.getClientRects().length)
        .filter(c=>c.dataset.name===${JSON.stringify('Клинок ' + id)});
      return {gold:state.gold,inBag:state.bag.some(i=>i.name===${JSON.stringify('Клинок ' + id)}),
        sameCells:cells.length,panelPick:!!panel.querySelector('[data-shop-selected]'),
        total:panel.querySelector('.sc-total')!==null,
        saleOnly:window.__mm6Debug.shopReport().saleOnly};
    })()`);
    serviceClicks.push({ id, pick, picked, sold,
      ok: picked.selected && picked.selectedName === pick.name &&
        picked.pickName === pick.name &&
        picked.rows['Тип'] !== undefined && picked.rows['Урон'] === '7' &&
        picked.rows['Вес'] !== undefined && picked.rows['Цена'] === String(pick.price) &&
        sold.gold === pick.gold + pick.price && !sold.inBag &&
        sold.sameCells === 0 && !sold.panelPick && sold.total && sold.saleOnly });
  }
  api.check('сервисные здания: одинарный клик на «Продаже» — детали справа, двойной — продажа (золото растёт, предмет исчезает)',
    serviceClicks.length === 4 && serviceClicks.every(x => x.ok),
    JSON.stringify(serviceClicks));

  const cleared = await api.ev(`(()=>{
    window.__mm6Debug.forceShop('tavern');
    document.querySelector('#shopTabs [data-shop-tab="sale"]').click();
    let guard=0;
    while(guard++<200){
      const cell=[...document.querySelectorAll('#shopList .shopCell')]
        .find(c=>c.getClientRects().length);
      if(!cell) break;
      cell.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,cancelable:true}));
    }
    return {guard};
  })()`);
  const empties = await api.ev(`(()=>{
    const out={};
    for(const id of ['tavern','inn','church','hall']){
      window.__mm6Debug.forceShop(id);
      document.querySelector('#shopTabs [data-shop-tab="sale"]').click();
      const list=document.getElementById('shopList');
      const rep=window.__mm6Debug.shopReport();
      out[id]={layout:rep.layout,saleOnly:rep.saleOnly,
        stub:(list.querySelector('.shopEmpty')||{}).textContent||'',
        grid:!!list.querySelector('.invGrid'),cells:list.querySelectorAll('.shopCell').length,
        rows:list.querySelectorAll('.rowItem').length,
        text:list.textContent.trim()};
    }
    return out;
  })()`);
  api.check('пустая продажа в сервисных зданиях — одна заглушка «Нет предметов для продажи», без списка и сетки',
    ['tavern','inn','church','hall'].every(id => empties[id] &&
      empties[id].layout === 'grid' && empties[id].saleOnly &&
      empties[id].stub === 'Нет предметов для продажи' &&
      !empties[id].grid && empties[id].cells === 0 &&
      empties[id].rows === 0 &&
      empties[id].text === 'Нет предметов для продажи'),
    JSON.stringify({ cleared, empties }));

  await api.viewport(1280, 800);
  await api.ev(`window.__mm6Debug.forceShop('tavern');
    window.__mm6Debug.addItemBySpec({id:'svc-shot',type:'weapon',name:'Клинок для скриншота',
      dmg:7,cost:20,sell:10});
    document.querySelector('#shopTabs [data-shop-tab="sale"]').click(); true`);
  await api.sleep(160);
  const tavernShotFile = join(tmpdir(), 'mm6-shop-tavern-sale.png');
  await api.screenshot(tavernShotFile);
  const tavernShot = await api.ev(`(()=>({
    text:document.getElementById('shopList').textContent.trim(),
    cells:document.querySelectorAll('#shopList .shopCell').length,
    rows:document.querySelectorAll('#shopList .rowItem').length,
    grid:!!document.querySelector('#shopList .invGrid')}))()`);
  tavernShot.file = tavernShotFile;
  tavernShot.size = statSync(tavernShotFile).size;
  api.check('скриншот таверны: вкладка «Продажа» — сетка без строки «Цена продажи» и кнопки «Продать N»',
    tavernShot.size > 5000 && tavernShot.cells > 0 && tavernShot.rows === 0 && tavernShot.grid &&
    !/Цена продажи|Продать/.test(tavernShot.text),
    JSON.stringify(tavernShot));

  // --- Баг 2: товары, не влезшие в сетку 15×10, живут на следующих страницах пейджера ---
  const pagerAudit = await api.ev(`(()=>{
    const d=window.__mm6Debug, out=[];
    d.setPartyGold(1000000);
    for(const id of ['weapons','armory','forge','armor','magic','jeweler','market']){
      const rep0=d.forceShop(id);
      for(const tab of rep0.tabs.map(t=>t.id)){
        const tabBtn=document.querySelector('#shopTabs [data-shop-tab="'+tab+'"]');
        if(!tabBtn) continue;
        tabBtn.click();
        const r0=d.shopReport();
        const list=document.getElementById('shopList');
        const pager0=list.querySelector('.shopPager');
        const entry={shop:id,tab:tab.id,total:r0.totalGoods,shown:r0.shownGoods,
          overflow:r0.overflowGoods,pages:r0.pages,page0:r0.page,accessible:r0.overflowAccessible,
          enabled:r0.enabledBuyGoods,pager:!!pager0,
          unplacedNote:!!list.querySelector('.shopOverflow')};
        if(!pager0){ out.push(entry); continue; }
        entry.firstInfo=(pager0.querySelector('.shopPagerInfo')||{}).textContent||'';
        entry.firstGridClip=(()=>{const g=list.querySelector('.invGrid');
          return g?g.scrollHeight>g.clientHeight+1:null;})();
        const seen=[r0.shownGoods];
        let guard=0;
        while(guard++<30){
          const next=list.querySelector('.shopPager [data-shop-page="next"]');
          if(!next||next.disabled) break;
          next.click();
          seen.push(d.shopReport().shownGoods);
        }
        const rLast=d.shopReport();
        entry.seen=seen; entry.sum=seen.reduce((a,b)=>a+b,0);
        entry.pageLast=rLast.page; entry.pagerUsable=rLast.pagerUsable;
        entry.accessibleLast=rLast.overflowAccessible;
        entry.lastInfo=(list.querySelector('.shopPagerInfo')||{}).textContent||'';
        entry.prevDisabled=(list.querySelector('.shopPager [data-shop-page="prev"]')||{}).disabled;
        const cell=list.querySelector('.shopCell');
        if(cell){
          cell.click();
          const panel=document.getElementById('shopCategories');
          entry.panelCats=[...panel.querySelectorAll('.sc-row')]
            .filter(r=>!r.hasAttribute('data-shop-row')).length;
          entry.panelPick=(panel.querySelector('[data-shop-pick-name]')||{}).textContent||'';
          entry.panelTotal=!!panel.querySelector('.sc-total');
          const g=window.__mm6State();
          const goldBefore=g.gold;
          const unitsBefore=g.bag.reduce((s,i)=>s+(Number(i.count)||1),0);
          const price=Number(cell.dataset.price)||0;
          const name=cell.dataset.name||'';
          cell.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,cancelable:true}));
          const goldAfter=g.gold;
          const unitsAfter=g.bag.reduce((s,i)=>s+(Number(i.count)||1),0);
          if(price>0) entry.bought={name,price,goldDelta:goldBefore-goldAfter,
            unitsDelta:unitsAfter-unitsBefore,owned:g.bag.some(i=>i.name===name)};
        }
        out.push(entry);
      }
    }
    d.forceShop('weapons');
    return out;})()`);
  const pagedShops = pagerAudit.filter(x => x.pager);
  api.check('лавки при переполнении сетки 15×10 показывают пейджер: товары всех страниц доступны для покупки',
    pagedShops.length >= 6 &&
    new Set(pagedShops.map(x => x.shop)).size >= 5 &&
    pagedShops.every(x => x.pages > 1 && x.overflow > 0 && x.pagerUsable &&
      x.accessible && x.accessibleLast && x.enabled === x.total &&
      x.sum === x.total && x.seen.length === x.pages &&
      x.seen.every(n => n > 0 && n <= 100) &&
      x.firstGridClip === false && x.unplacedNote === false &&
      x.page0 === 1 && x.pageLast === x.pages && x.prevDisabled === false &&
      /Стр\. 1 \/ \d+/.test(x.firstInfo) &&
      /Стр\. \d+ \/ \d+/.test(x.lastInfo) &&
      x.bought && x.bought.price > 0 && x.bought.goldDelta === x.bought.price &&
      x.bought.unitsDelta === 1 && x.bought.owned &&
      x.panelCats >= 1 && x.panelPick === x.bought.name && x.panelTotal === false),
    JSON.stringify(pagedShops));
  api.check('все 7 товарных лавок: без переполнения весь товар на одной странице, переполнение доступно',
    ['weapons','armory','forge','armor','magic','jeweler','market'].every(id =>
      pagerAudit.some(x => x.shop === id && x.total > 0 && x.overflow === 0 &&
        x.shown === x.total && x.accessible)) &&
    pagerAudit.every(x => x.accessible === true &&
      (x.pager ? x.overflow > 0 : (x.overflow === 0 && x.shown === x.total))),
    JSON.stringify(pagerAudit.filter(x => !x.accessible ||
      (!x.pager && (x.overflow > 0 || x.shown !== x.total)))));

  // --- Баг 3: кнопки «Усилить», «Перековать» и «Зачаровать» срабатывают и меняют предмет ---
  const craft = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    d.forceShop('weapons');
    d.setPartyGold(10000);
    const armorUid=d.addItemBySpec({type:'armor',name:'Тестовый панцирь',armorDef:12,baseArmor:12,
      slot:'body',set:'any',quality:1,upgrades:0,weight:5,armorCategory:'heavy_metal',icon:'🛡'});
    const swordUid=d.addItemBySpec({type:'weapon',name:'Тестовый меч',dmg:10,baseDmg:10,wkind:'sword',
      set:'any',quality:2,reforges:0,weight:3,icon:'⚔'});
    return {armorUid,swordUid,
      equippedArmor:d.equipByUid(armorUid,'body'),equippedSword:d.equipByUid(swordUid,'weapon')};})()`);
  const armorUp = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    d.forceShop('armor');
    document.querySelector('#shopTabs [data-shop-tab="services"]').click();
    const findRow=()=>[...document.querySelectorAll('#shopList .shopActionRow')]
      .find(r=>r.dataset.name==='Тестовый панцирь');
    const row=findRow();
    const btn=row?[...row.querySelectorAll('button.act')].find(b=>/усилить/.test(b.textContent)):null;
    const before={gold:window.__mm6State().gold, stats:d.statsReport()[0]};
    if(!btn) return {ok:false,why:'нет кнопки усиления'};
    const price=Number(btn.dataset.price)||0, disabled=btn.disabled, title=btn.title;
    btn.click();
    const g=window.__mm6State();
    const it=g.bag.find(i=>i.uid===${JSON.stringify(craft.armorUid)});
    const s=d.statsReport()[0];
    const row2=findRow();
    return {ok:true,price,disabled,title,
      goldBefore:before.gold,goldAfter:g.gold,
      armorBefore:before.stats.defenseBreakdown.armor,armorAfter:s.defenseBreakdown.armor,
      defBefore:before.stats.defense,defAfter:s.defense,
      armorDef:it&&it.armorDef,upgrades:it&&it.upgrades,
      sub:row2?row2.dataset.sub:null,
      log:(g.log||[]).slice(-8).map(e=>e.text)};
  })()`);
  api.check('бронница: «Усилить» нажимается, списывает золото, поднимает защиту и пишет «Усилено: …»',
    craft.equippedArmor && armorUp.ok && !armorUp.disabled && armorUp.price > 0 &&
    armorUp.goldAfter === armorUp.goldBefore - armorUp.price &&
    armorUp.armorDef === 15 && armorUp.upgrades === 1 &&
    armorUp.armorAfter === armorUp.armorBefore + 3 &&
    armorUp.defAfter === armorUp.defBefore + 3 &&
    /улучшений 1\/5/.test(armorUp.sub || '') &&
    armorUp.log.includes('Усилено: Тестовый панцирь +3 защиты'),
    JSON.stringify(armorUp));

  const forgeUp = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    d.forceShop('forge');
    document.querySelector('#shopTabs [data-shop-tab="services"]').click();
    const findRow=()=>[...document.querySelectorAll('#shopList .shopActionRow')]
      .find(r=>r.dataset.name==='Тестовый меч');
    const row=findRow();
    const btn=row?[...row.querySelectorAll('button.act')].find(b=>/перековать/.test(b.textContent)):null;
    const before={gold:window.__mm6State().gold, stats:d.statsReport()[0]};
    if(!btn) return {ok:false,why:'нет кнопки перековки'};
    const price=Number(btn.dataset.price)||0;
    btn.click();
    const g=window.__mm6State();
    const it=g.bag.find(i=>i.uid===${JSON.stringify(craft.swordUid)});
    const s=d.statsReport()[0];
    return {ok:true,price,disabled:btn.disabled,title:btn.title,
      goldBefore:before.gold,goldAfter:g.gold,
      dmg:it&&it.dmg,reforges:it&&it.reforges,
      atkBefore:before.stats.attack,atkAfter:s.attack,
      weaponBefore:before.stats.attackBreakdown.weapon,weaponAfter:s.attackBreakdown.weapon,
      log:(g.log||[]).slice(-8).map(e=>e.text)};
  })()`);
  api.check('кузница: «Перековать» нажимается, списывает золото, поднимает урон и пишет «Перековано: …»',
    craft.equippedSword && forgeUp.ok && !forgeUp.disabled && forgeUp.price > 0 &&
    forgeUp.goldAfter === forgeUp.goldBefore - forgeUp.price &&
    forgeUp.dmg === 12 && forgeUp.reforges === 1 &&
    forgeUp.weaponAfter === forgeUp.weaponBefore + 2 &&
    forgeUp.atkAfter === forgeUp.atkBefore + 2 &&
    forgeUp.log.includes('Перековано: Тестовый меч +2 урона'),
    JSON.stringify(forgeUp));

  const enchantReady = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    const crystalUid=d.addItemBySpec({type:'crystal',id:'crystal',name:'Кристалл',icon:'💎',cost:9,sell:4});
    const liquidUid=d.addItemBySpec({type:'liquid',id:'liquid_hp',name:'Жидкость здоровья',icon:'🧴',
      stat:'hp',value:8,color:'#f87171',cost:11,sell:5});
    d.forceShop('jeweler');
    document.querySelector('#shopTabs [data-shop-tab="services"]').click();
    const row=[...document.querySelectorAll('#shopList .shopActionRow')].find(r=>r.dataset.name==='Тестовый меч');
    const btn=row?[...row.querySelectorAll('button.act')].find(b=>/зачаровать/i.test(b.textContent)):null;
    return {crystalUid,liquidUid,hasRow:!!row,hasBtn:!!btn,
      disabled:btn?btn.disabled:null,title:btn?btn.title:null,sub:row?row.dataset.sub:null};})()`);
  const enchantUp = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    const row=[...document.querySelectorAll('#shopList .shopActionRow')].find(r=>r.dataset.name==='Тестовый меч');
    const btn=row?[...row.querySelectorAll('button.act')].find(b=>/зачаровать/i.test(b.textContent)):null;
    if(!btn||btn.disabled) return {ok:false,why:'кнопка зачарования недоступна',disabled:btn?btn.disabled:null,title:btn?btn.title:null};
    const sub=row.dataset.sub||'';
    const m=sub.match(/стоимость (\\d+) монет/);
    const price=m?Number(m[1]):0;
    const g=window.__mm6State();
    const before={gold:g.gold,stats:d.statsReport()[0],
      crystals:g.bag.filter(i=>i.type==='crystal').length,
      liquids:g.bag.filter(i=>i.type==='liquid').length};
    const sw=g.bag.find(i=>i.uid===${JSON.stringify(craft.swordUid)});
    const pre={dmg:sw.dmg,reforges:sw.reforges,enchant:sw.enchant?Object.assign({},sw.enchant):null};
    btn.click();
    const g2=window.__mm6State();
    const it=g2.bag.find(i=>i.uid===${JSON.stringify(craft.swordUid)});
    const s2=d.statsReport()[0];
    return {ok:true,price,before,pre,
      after:{gold:g2.gold,stats:s2,
        crystals:g2.bag.filter(i=>i.type==='crystal').length,
        liquids:g2.bag.filter(i=>i.type==='liquid').length,
        item:{name:it&&it.name,dmg:it&&it.dmg,reforges:it&&it.reforges,
          enchant:it&&it.enchant?Object.assign({},it.enchant):null}},
      log:(g2.log||[]).slice(-8).map(e=>e.text)};
  })()`);
  api.check('ювелир: «Зачаровать» с кристаллом и жидкостью нажимается, списывает золото один раз и пишет «Зачарование: …»',
    enchantReady.hasRow && enchantReady.hasBtn && enchantReady.disabled === false &&
    enchantUp.ok && enchantUp.price > 0 &&
    enchantUp.after.gold === enchantUp.before.gold - enchantUp.price &&
    enchantUp.before.crystals === 1 && enchantUp.after.crystals === 0 &&
    enchantUp.before.liquids === 1 && enchantUp.after.liquids === 0 &&
    enchantUp.after.item.enchant && enchantUp.after.item.enchant.stat === 'hp' &&
    enchantUp.after.item.enchant.value === 8 &&
    enchantUp.after.item.dmg === enchantUp.pre.dmg + 2 &&
    enchantUp.after.item.reforges === enchantUp.pre.reforges + 1 &&
    enchantUp.after.stats.attackBreakdown.weapon === enchantUp.before.stats.attackBreakdown.weapon + 2 &&
    enchantUp.after.stats.attack === enchantUp.before.stats.attack + 2 &&
    enchantUp.log.some(t => /^Зачарование: /.test(t)),
    JSON.stringify({ enchantReady, enchantUp }));
  const enchantBlocked = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    d.forceShop('jeweler');
    document.querySelector('#shopTabs [data-shop-tab="services"]').click();
    // Зачарованный меч после зачарования называется «Тестовый меч здоровья» — ищем по имени.
    const row=[...document.querySelectorAll('#shopList .shopActionRow')]
      .filter(r=>/^Тестовый/.test(r.dataset.name||''))
      .find(r=>/^Зачарование кристаллом/.test(r.dataset.sub||''));
    const btn=row?[...row.querySelectorAll('button.act')].find(b=>/зачаровать/i.test(b.textContent)):null;
    if(!btn) return {found:false,rows:[...document.querySelectorAll('#shopList .shopActionRow')]
      .map(r=>({name:r.dataset.name,sub:r.dataset.sub}))};
    const gold=window.__mm6State().gold;
    btn.click();
    return {found:true,row:row.dataset.name,disabled:btn.disabled,title:btn.title,
      goldSame:window.__mm6State().gold===gold};})()`);
  api.check('ювелир: без кристалла кнопка «Зачаровать» заблокирована с причиной «Нет кристалла» и золото не тратится',
    enchantBlocked.found && enchantBlocked.disabled === true &&
    enchantBlocked.title === 'Нет кристалла' && enchantBlocked.goldSame === true,
    JSON.stringify(enchantBlocked));

  // Регрессия: ржавый молот из оружейной зачаровывается, а в списке жидкостей
  // только реально имеющиеся в сумке (иначе клик брал отсутствующую жидкость).
  const rustyMace = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    d.forceShop('weapons');
    d.setPartyGold(2000);
    const maceUid=d.addCatalogItem('mace_rusty',{});
    d.addItemBySpec({type:'crystal',id:'crystal',name:'Кристалл',icon:'💎',cost:9,sell:4});
    d.addItemBySpec({type:'liquid',id:'liquid_mp',name:'Жидкость маны',icon:'🧴',
      stat:'mp',value:4,color:'#60a5fa',cost:11,sell:5});
    d.equipByUid(maceUid,'weapon');
    d.forceShop('jeweler');
    document.querySelector('#shopTabs [data-shop-tab="services"]').click();
    const row=[...document.querySelectorAll('#shopList .shopActionRow')]
      .find(r=>/молот/i.test(r.dataset.name||'')&&/^Зачарование кристаллом/.test(r.dataset.sub||''));
    const btn=row?[...row.querySelectorAll('button.act')].find(b=>/зачаровать/i.test(b.textContent)):null;
    const sel=row?row.querySelector('select[data-liq]'):null;
    const options=sel?[...sel.options].map(o=>o.value):[];
    if(!btn||btn.disabled) return {ok:false,why:'кнопка недоступна',disabled:btn?btn.disabled:null,
      title:btn?btn.title:null,sub:row?row.dataset.sub:null,options};
    const sub=row.dataset.sub||'', price=Number((sub.match(/стоимость (\\d+) монет/)||[])[1])||0;
    const g=window.__mm6State();
    const before={gold:g.gold,stats:d.statsReport()[0],
      crystals:g.bag.filter(i=>i.type==='crystal').length,
      liquids:g.bag.filter(i=>i.type==='liquid').length};
    const preDmg=g.bag.find(i=>i.uid===maceUid).dmg;
    btn.click();
    const g2=window.__mm6State();
    const it=g2.bag.find(i=>i.uid===maceUid);
    const s2=d.statsReport()[0];
    return {ok:true,price,options,selected:sel?sel.value:null,before,preDmg,
      after:{gold:g2.gold,stats:s2,
        crystals:g2.bag.filter(i=>i.type==='crystal').length,
        liquids:g2.bag.filter(i=>i.type==='liquid').length,
        item:{name:it&&it.name,dmg:it&&it.dmg,reforges:it&&it.reforges,
          enchant:it&&it.enchant?Object.assign({},it.enchant):null}},
      log:(g2.log||[]).slice(-8).map(e=>e.text)};})()`);
  api.check('ювелир: ржавый молот зачаровывается, в списке только имеющаяся жидкость, статы и ресурсы меняются',
    rustyMace.ok && rustyMace.price > 0 &&
    JSON.stringify(rustyMace.options) === JSON.stringify(['liquid_mp']) && rustyMace.selected === 'liquid_mp' &&
    rustyMace.after.gold === rustyMace.before.gold - rustyMace.price &&
    rustyMace.before.crystals === 1 && rustyMace.after.crystals === 0 &&
    rustyMace.before.liquids === 1 && rustyMace.after.liquids === 0 &&
    rustyMace.after.item.enchant && rustyMace.after.item.enchant.id === 'liquid_mp' &&
    Number.isFinite(rustyMace.after.item.dmg) && rustyMace.after.item.dmg > rustyMace.preDmg &&
    rustyMace.after.item.reforges === 1 &&
    rustyMace.after.stats.attackBreakdown.weapon === rustyMace.before.stats.attackBreakdown.weapon +
      (rustyMace.after.item.dmg - rustyMace.preDmg) &&
    rustyMace.after.stats.attack === rustyMace.before.stats.attack +
      (rustyMace.after.item.dmg - rustyMace.preDmg) &&
    rustyMace.log.some(t => /^Зачарование: /.test(t)),
    JSON.stringify(rustyMace));

  // Регрессия: кольцо и посох тоже зачаровываются — ресурсы списываются, стат растёт.
  const ringStaff = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    d.forceShop('weapons');
    d.setPartyGold(2000);
    const ringUid=d.addItemBySpec({type:'weapon',name:'Кольцо (1 ур.)',icon:'◯',dmg:1,baseDmg:1,cost:12,sell:6,
      level:1,wkind:'ring',set:'any',quality:1,reforges:0,enchant:null});
    const staffUid=d.addCatalogItem('staff_sharp',{});
    const eq={ring:d.equipByUid(ringUid,'ring'),staff:d.equipByUid(staffUid,'weapon')};
    const staffName=(window.__mm6State().bag.find(i=>i.uid===staffUid)||{}).name;
    d.addItemBySpec({type:'crystal',id:'crystal',name:'Кристалл',icon:'💎',cost:9,sell:4});
    d.addItemBySpec({type:'crystal',id:'crystal',name:'Кристалл',icon:'💎',cost:9,sell:4});
    d.addItemBySpec({type:'liquid',id:'liquid_atk',name:'Жидкость ярости',icon:'🧴',
      stat:'atk',value:3,color:'#fb923c',cost:11,sell:5});
    d.addItemBySpec({type:'liquid',id:'liquid_hp',name:'Жидкость здоровья',icon:'🧴',
      stat:'hp',value:8,color:'#f87171',cost:11,sell:5});
    d.forceShop('jeweler');
    document.querySelector('#shopTabs [data-shop-tab="services"]').click();
    const enchant=(uid,wantName)=>{
      const row=[...document.querySelectorAll('#shopList .shopActionRow')]
        .find(r=>r.dataset.name===wantName&&/^Зачарование кристаллом/.test(r.dataset.sub||''));
      if(!row) return {ok:false,why:'нет строки'};
      const btn=[...row.querySelectorAll('button.act')].find(b=>/зачаровать/i.test(b.textContent));
      const sel=row.querySelector('select[data-liq]');
      if(!btn||btn.disabled||!sel) return {ok:false,why:'кнопка недоступна',disabled:btn?btn.disabled:null,
        title:btn?btn.title:null,name:row.dataset.name};
      const optCount=sel.options.length;
      // Выбираем нужную жидкость из имеющихся (порядок LIQUIDS: hp раньше atk).
      const want=uid===ringUid?'liquid_atk':'liquid_hp';
      if([...sel.options].some(o=>o.value===want)) sel.value=want;
      const chosen=sel.value;
      const price=Number(((row.dataset.sub||'').match(/стоимость (\\d+) монет/)||[])[1])||0;
      const g=window.__mm6State(), s=d.statsReport()[0];
      const before={gold:g.gold,attack:s.attack,weapon:s.attackBreakdown.weapon,
        crystals:g.bag.filter(i=>i.type==='crystal').length,
        liquids:g.bag.filter(i=>i.type==='liquid').length};
      btn.click();
      const g2=window.__mm6State(), s2=d.statsReport()[0], it=g2.bag.find(i=>i.uid===uid);
      return {ok:true,rowName:row.dataset.name,name:it&&it.name,chosen,optCount,price,before,
        after:{gold:g2.gold,attack:s2.attack,weapon:s2.attackBreakdown.weapon,
          crystals:g2.bag.filter(i=>i.type==='crystal').length,
          liquids:g2.bag.filter(i=>i.type==='liquid').length,
          enchant:it&&it.enchant?Object.assign({},it.enchant):null,dmg:it&&it.dmg}};
    };
    const ring=enchant(ringUid,'Кольцо (1 ур.)');
    const staff=enchant(staffUid,staffName);
    return {eq,staffName,ring,staff};})()`);
  const enchOk = (x,stat,value) => x && x.ok && x.price > 0 &&
    x.after.gold === x.before.gold - x.price &&
    x.after.crystals === x.before.crystals - 1 &&
    x.after.liquids === x.before.liquids - 1 &&
    !!x.after.enchant && x.after.enchant.stat === stat && x.after.enchant.value === value &&
    x.after.attack > x.before.attack;
  api.check('ювелир: кольцо и посох зачаровываются, золото/кристалл/жидкость списаны, атака выросла',
    ringStaff.eq.ring && ringStaff.eq.staff &&
    enchOk(ringStaff.ring,'atk',3) && enchOk(ringStaff.staff,'hp',8) &&
    ringStaff.ring.chosen === 'liquid_atk' && ringStaff.staff.chosen === 'liquid_hp' &&
    ringStaff.ring.name === 'Кольцо (1 ур.) ярости' &&
    ringStaff.staff.name === ringStaff.staffName + ' здоровья' &&
    ringStaff.ring.after.attack === ringStaff.ring.before.attack + 4 &&
    ringStaff.staff.after.attack > ringStaff.staff.before.attack,
    JSON.stringify(ringStaff));
});
