// Часть 3: имена без знаков качества, вес по тирам, группы товара,
// скрытие пустых вкладок и остаток «в наличии N» в состоянии игры.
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
  api.check('у товара показан остаток «в наличии N»', stockRows.length >= 3 &&
    stockRows.every(r => /в наличии|нет в наличии/.test(r.sub)) &&
    Object.keys(shop.stockLeft).length >= 3,
    JSON.stringify({ rows: stockRows.slice(0, 4).map(r => ({ name: r.name, sub: r.sub, key: r.key })),
      left: shop && shop.stockLeft }));

  // Покупка первого доступного товара уменьшает остаток ровно на единицу.
  // В сетке кнопка покупки живёт в карточке под витриной: сначала нажимаем плитку товара.
  const beforeKey = await api.ev(`(()=>{
    const candidates=[...document.querySelectorAll('#shopList .rowItem[data-stock-key], #shopList .shopCell[data-stock-key]')]
      .filter(r=>r.getClientRects().length>0);
    for(const r of candidates){
      let b=null;
      if(r.classList.contains('shopCell')){
        r.click();
        const detail=document.getElementById('shopDetail');
        b=[...detail.querySelectorAll('button.act')].find(x=>!x.disabled);
      }else{
        b=[...r.querySelectorAll('button.act')].find(x=>!x.disabled);
      }
      if(!b) continue;
      const key=r.dataset.stockKey, before=window.__mm6State().stockLeft[key];
      b.click(); return {key,before};
    }
    return null;})()`);
  await api.sleep(180);
  const after = beforeKey ? await api.ev(`window.__mm6State().stockLeft[${JSON.stringify(beforeKey.key)}]`) : null;
  api.check('покупка уменьшает остаток в состоянии игры',
    !!beforeKey && after === beforeKey.before - 1,
    JSON.stringify({ beforeKey, after }));

  // Кнопка «Купить» и строка «в наличии N» видны прямо на плитках товарных лавок.
  const visibleShops = ['weapons','armory','forge','armor','magic','jeweler','market'];
  const shopCells = await api.ev(`(()=>{const out={};
    for(const id of ${JSON.stringify(visibleShops)}){
      window.__mm6Debug.forceShop(id);
      const cells=[...document.querySelectorAll('#shopList .shopCell')];
      const first=cells[0];
      const stock=first&&first.querySelector('.shopCellStock');
      const buy=first&&first.querySelector('.shopCellBuy');
      out[id]={cells:cells.length,stock:stock&&stock.textContent||'',
        buy:buy&&buy.textContent||'',disabled:buy?!!buy.disabled:null,
        stockVisible:!!stock&&stock.getClientRects().length>0,
        buyVisible:!!buy&&buy.getClientRects().length>0};
    }
    return out;})()`);
  api.check('во всех товарных лавках на плитке видны «в наличии N» и кнопка «Купить»',
    visibleShops.every(id => shopCells[id] && shopCells[id].cells > 0 &&
      /в наличии|нет в наличии/.test(shopCells[id].stock) && shopCells[id].stockVisible &&
      shopCells[id].buy === 'Купить' && shopCells[id].buyVisible),
    JSON.stringify(shopCells));

  // Пустые вкладки не рисуются: в таверне нет оружия и брони.
  const tavern = await api.ev(`window.__mm6Debug.forceShop('tavern')`);
  await api.sleep(120);
  const tavernTabs = (tavern && tavern.tabs || []).map(t => ({ id: t.id, label: t.label }));
  api.check('пустые вкладки лавки не рисуются',
    tavernTabs.length > 0 && tavernTabs.length < 6 &&
      !tavernTabs.some(t => /Оружие|Броня/.test(t.label)),
    JSON.stringify({ tabs: tavernTabs }));
});
