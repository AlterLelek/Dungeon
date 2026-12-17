// Часть 3: имена без знаков качества, вес по тирам, группы товара,
// скрытие пустых вкладок, остаток в состоянии игры и отдельная ячейка на единицу.
// Запуск: node scripts/cdp-mm6-shop-stock.mjs
import { runCdp } from './cdp-lib.mjs';

const QUALITY = ['Ржавое', 'Острое', 'Золотое', 'Волшебное'];
const FORBIDDEN = /[+★]/;

runCdp('SHOP STOCK PART 3', async api => {
  await api.startGame();
  await api.ev(`window.__mm6Debug.setPartyGold(99999); true`);
  const report = await api.ev(`window.__mm6Debug.forceShop('weapons')`);
  await api.sleep(160);
  const shop = await api.ev(`window.__mm6Debug.shopStockReport()`);

  api.check('лавка оружия открывается и показывает товар', !!report && report.ok && !!shop && shop.rows.length >= 3,
    JSON.stringify({ report: report && { ok: report.ok, errors: report.errors }, rows: shop && shop.rows.length }));

  api.check('в именах и сумке нет «++» и «★»',
    !!shop && shop.names.every(n => !FORBIDDEN.test(n)) &&
      shop.bagNames.every(n => !FORBIDDEN.test(n)) &&
      shop.rows.every(r => !FORBIDDEN.test(r.name)),
    JSON.stringify({ names: shop && shop.names.filter(n => FORBIDDEN.test(n)).slice(0, 4),
      bag: shop && shop.bagNames.filter(n => FORBIDDEN.test(n)).slice(0, 4),
      rows: shop && shop.rows.filter(r => FORBIDDEN.test(r.name)).map(r => r.name).slice(0, 4) }));

  api.check('качество подписано словами Ржавое → Острое → Золотое → Волшебное',
    !!shop && shop.rows.filter(r => QUALITY.some(q => r.sub.includes(q))).length >= 3,
    JSON.stringify(shop && shop.rows.slice(0, 6).map(r => r.sub)));

  api.check('товар идёт единым массивом без заголовков групп',
    !!shop && shop.heads.length === 0 && shop.rows.length >= 3,
    JSON.stringify({ heads: shop && shop.heads, rows: shop && shop.rows.length }));

  const sorted = (() => {
    if (!shop) return false;
    let lastFamily = null, lastTier = -1;
    for (const row of shop.rows) {
      if (!row.family) continue;
      if (row.family !== lastFamily) { lastFamily = row.family; lastTier = -1; }
      if (row.tier && row.tier < lastTier) return false;
      if (row.tier) lastTier = row.tier;
    }
    return true;
  })();
  api.check('внутри группы товар отсортирован по тиру', sorted,
    JSON.stringify(shop && shop.rows.map(r => ({ f: r.family, t: r.tier }))));

  const weightOk = !!shop && Object.keys(shop.weightSeries).length > 0 &&
    Object.values(shop.weightSeries).every(w => w.t10 < w.t1);
  api.check('вес оружия падает с тиром', weightOk, JSON.stringify(shop && shop.weightSeries));

  const stockRows = shop ? shop.rows.filter(r => r.key) : [];
  api.check('в плитке нет подписи «в наличии», остатки ведутся в состоянии игры',
    stockRows.length >= 3 &&
    shop.rows.every(r => !/в наличии/.test(r.sub)) &&
    Object.keys(shop.stockLeft).length >= 3,
    JSON.stringify({ rows: stockRows.slice(0, 4).map(r => ({ name: r.name, sub: r.sub, key: r.key })),
      left: shop && shop.stockLeft }));

  // Остаток N разворачивается в N отдельных ячеек: по одной на единицу товара.
  await api.ev(`window.__mm6Debug.forceShop('weapons')`);
  await api.sleep(80);
  const units = await api.ev(`(()=>{
    const state=window.__mm6State(), byKey={};
    for(const c of document.querySelectorAll('#shopList .shopCell')){
      const k=c.dataset.stockKey; if(!k) continue;
      byKey[k]=(byKey[k]||0)+1;
    }
    const key=Object.keys(byKey).find(k=>(state.stockLeft[k]||0)>=2);
    return key?{key,left:state.stockLeft[key],cells:byKey[key],all:byKey}:null;
  })()`);
  api.check('остаток N показан N отдельными ячейками',
    !!units && units.left >= 2 && units.cells === units.left,
    JSON.stringify(units));

  // Покупка одной единицы: остаток −1, ячеек −1; после последней — товара нет.
  if (units) {
    const purchase = await api.ev(`(()=>{
      const key=${JSON.stringify(units.key)};
      const count=()=>[...document.querySelectorAll('#shopList .shopCell')]
        .filter(c=>c.dataset.stockKey===key).length;
      const cell=[...document.querySelectorAll('#shopList .shopCell')]
        .find(c=>c.dataset.stockKey===key);
      const buy=cell&&cell.querySelector('.shopCellBuy');
      if(!buy||buy.disabled) return {ok:false};
      const before=window.__mm6State().stockLeft[key], cellsBefore=count();
      buy.click();
      return {ok:true,before,cellsBefore};
    })()`);
    await api.sleep(140);
    const afterOne = await api.ev(`(()=>{const key=${JSON.stringify(units.key)};
      return {left:window.__mm6State().stockLeft[key],
        cells:[...document.querySelectorAll('#shopList .shopCell')]
          .filter(c=>c.dataset.stockKey===key).length};})()`);
    api.check('покупка убирает одну ячейку и уменьшает остаток на единицу',
      !!purchase && purchase.ok && afterOne.left === purchase.before - 1 &&
      afterOne.cells === purchase.cellsBefore - 1,
      JSON.stringify({ purchase, afterOne }));

    // Докупаем остаток до нуля: ячеек с этим товаром не остаётся.
    for (let i = 0; i < afterOne.left; i++) {
      await api.ev(`(()=>{const key=${JSON.stringify(units.key)};
        const cell=[...document.querySelectorAll('#shopList .shopCell')]
          .find(c=>c.dataset.stockKey===key);
        const buy=cell&&cell.querySelector('.shopCellBuy');
        if(buy&&!buy.disabled) buy.click();
        return true;})()`);
      await api.sleep(90);
    }
    const afterAll = await api.ev(`(()=>{const key=${JSON.stringify(units.key)};
      return {left:window.__mm6State().stockLeft[key],
        cells:[...document.querySelectorAll('#shopList .shopCell')]
          .filter(c=>c.dataset.stockKey===key).length};})()`);
    api.check('после покупки всех единиц товар исчезает из сетки',
      afterAll.left === 0 && afterAll.cells === 0,
      JSON.stringify(afterAll));
  } else {
    api.check('покупка убирает одну ячейку и уменьшает остаток на единицу', false, 'нет товара с остатком >= 2');
    api.check('после покупки всех единиц товар исчезает из сетки', false, 'нет товара с остатком >= 2');
  }

  // Плитка товарной лавки: сверху ТТХ цифрой, снизу полная кнопка «Купить», без «в наличии».
  const visibleShops = ['weapons','armory','forge','armor','magic','jeweler','market'];
  const shopCells = await api.ev(`(()=>{const out={};
    for(const id of ${JSON.stringify(visibleShops)}){
      window.__mm6Debug.forceShop(id);
      const list=document.getElementById('shopList');
      const cells=[...list.querySelectorAll('.shopCell')].filter(c=>c.getClientRects().length);
      const first=cells[0];
      const stat=first&&first.querySelector('.shopCellStat');
      const buy=first&&first.querySelector('.shopCellBuy');
      const price=first&&first.querySelector('.shopCellPrice');
      const cr=first?first.getBoundingClientRect():null;
      const sr=stat?stat.getBoundingClientRect():null;
      const br=buy?buy.getBoundingClientRect():null;
      out[id]={cells:cells.length,
        stockEls:list.querySelectorAll('.shopCellStock').length,
        stockText:/в наличии/.test(list.textContent),
        hasStat:!!stat,statVisible:!!stat&&stat.getClientRects().length>0,
        stat:stat?stat.textContent.trim():'',statDigits:!!stat&&/^\\d+$/.test(stat.textContent.trim()),
        buy:buy?buy.textContent.trim():'',buyVisible:!!buy&&buy.getClientRects().length>0,
        buyFull:!!br&&!!cr&&br.width>=cr.width-8&&Math.abs(br.bottom-cr.bottom)<6,
        hasPrice:!!price,priceInTitle:!!first&&/цена/i.test(first.title||''),
        fieldsOk:!!sr&&!!br&&!!cr&&sr.bottom<=br.top+1&&sr.top<cr.top+14};
    }
    return out;})()`);
  api.check('во всех товарных лавках на плитке: ТТХ цифрой сверху, полная кнопка «Купить» снизу, без «в наличии»',
    visibleShops.every(id => shopCells[id] && shopCells[id].cells > 0 &&
      shopCells[id].stockEls === 0 && !shopCells[id].stockText &&
      shopCells[id].hasStat && shopCells[id].statVisible && shopCells[id].statDigits &&
      shopCells[id].buy === 'Купить' && shopCells[id].buyVisible && shopCells[id].buyFull &&
      (shopCells[id].hasPrice || shopCells[id].priceInTitle) && shopCells[id].fieldsOk),
    JSON.stringify(shopCells));

  // Пустые вкладки не рисуются: в таверне нет оружия и брони.
  const tavern = await api.ev(`window.__mm6Debug.forceShop('tavern')`);
  await api.sleep(120);
  const tavernTabs = (tavern && tavern.tabs || []).map(t => ({ id: t.id, label: t.label }));
  api.check('пустые вкладки лавки не рисуются',
    tavernTabs.length > 0 && tavernTabs.length < 6 &&
      !tavernTabs.some(t => /Оружие|Броня/.test(t.label)),
    JSON.stringify({ tabs: tavernTabs }));

  // Тост висит 10 секунд: через 4 секунды после показа он ещё активен.
  await api.ev(`window.__mm6Debug.toggleShop(false); window.__mm6Debug.showToast('Проверка долгого тоста'); true`);
  await api.sleep(120);
  const toastShown = await api.ev(`document.getElementById('toast').classList.contains('show')`);
  await api.sleep(4100);
  const toastLater = await api.ev(`document.getElementById('toast').classList.contains('show')`);
  api.check('тост не исчезает через 4 секунды (таймер 10 с)',
    toastShown && toastLater, JSON.stringify({ toastShown, toastLater }));
  await api.ev(`(()=>{const t=document.getElementById('toast'); if(t) t.classList.remove('show'); return true;})()`);
});
