// Часть 3: имена без знаков качества, вес по тирам, группы товара,
// скрытие пустых вкладок, остаток в состоянии игры и отдельная ячейка на единицу.
// Плитка товара: только цена цифрой сверху слева (золото) и основной стат
// цифрой справа снизу (синий), без кнопок «Купить»/«Продать». Одинарный клик
// выбирает товар и показывает детали в правой панели «Разделы лавки»,
// двойной клик покупает или продаёт.
// Запуск: node scripts/cdp-mm6-shop-stock.mjs
import { runCdp } from './cdp-lib.mjs';
import { readFileSync, statSync } from 'node:fs';
import { inflateSync } from 'node:zlib';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const QUALITY = ['Ржавое', 'Острое', 'Золотое', 'Волшебное'];
const FORBIDDEN = /[+★]/;

// Минимальный декодер PNG для скриншота: 8 бит, RGB/RGBA, без interlace.
function decodePng(file) {
  const buf = readFileSync(file);
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  if (!buf.subarray(0, 8).equals(signature)) throw new Error('не PNG');
  let offset = 8, width = 0, height = 0, bitDepth = 0, colorType = 0, interlace = 0;
  const idat = [];
  while (offset + 12 <= buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.toString('ascii', offset + 4, offset + 8);
    const data = buf.subarray(offset + 8, offset + 8 + length);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0); height = data.readUInt32BE(4);
      bitDepth = data[8]; colorType = data[9]; interlace = data[12];
    } else if (type === 'IDAT') idat.push(data);
    else if (type === 'IEND') break;
    offset += 12 + length;
  }
  const channels = colorType === 6 ? 4 : colorType === 2 ? 3 : 0;
  if (!channels || bitDepth !== 8 || interlace !== 0)
    throw new Error('неподдерживаемый PNG: bit=' + bitDepth + ' color=' + colorType + ' interlace=' + interlace);
  const raw = inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const pixels = Buffer.allocUnsafe(stride * height);
  let pos = 0;
  for (let y = 0; y < height; y += 1) {
    const filter = raw[pos++];
    const rowStart = y * stride, prevStart = rowStart - stride;
    for (let x = 0; x < stride; x += 1) {
      const value = raw[pos++];
      const a = x >= channels ? pixels[rowStart + x - channels] : 0;
      const b = y > 0 ? pixels[prevStart + x] : 0;
      const c = y > 0 && x >= channels ? pixels[prevStart + x - channels] : 0;
      let result;
      switch (filter) {
        case 0: result = value; break;
        case 1: result = value + a; break;
        case 2: result = value + b; break;
        case 3: result = value + ((a + b) >> 1); break;
        case 4: {
          const p = a + b - c;
          const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
          result = value + (pa <= pb && pa <= pc ? a : pb <= pc ? b : c);
          break;
        }
        default: throw new Error('неизвестный PNG-фильтр ' + filter);
      }
      pixels[rowStart + x] = result & 0xff;
    }
  }
  return {
    width, height,
    at(x, y) {
      const i = (y * width + x) * channels;
      return [pixels[i], pixels[i + 1], pixels[i + 2], channels === 4 ? pixels[i + 3] : 255];
    }
  };
}

function countColor(png, rect, scale, test) {
  const inset = 2;
  const x0 = Math.max(0, Math.floor((rect.x + inset) * scale));
  const y0 = Math.max(0, Math.floor((rect.y + inset) * scale));
  const x1 = Math.min(png.width, Math.ceil((rect.x + rect.w - inset) * scale));
  const y1 = Math.min(png.height, Math.ceil((rect.y + rect.h - inset) * scale));
  let count = 0;
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const [r, g, b, a] = png.at(x, y);
      if (a > 20 && test(r, g, b)) count++;
    }
  }
  return {count, w: Math.max(1, x1 - x0), h: Math.max(1, y1 - y0)};
}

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

  // Покупка одной единицы двойным кликом: остаток −1, ячеек −1; после последней — товара нет.
  if (units) {
    const purchase = await api.ev(`(()=>{
      const key=${JSON.stringify(units.key)};
      const count=()=>[...document.querySelectorAll('#shopList .shopCell')]
        .filter(c=>c.dataset.stockKey===key).length;
      const cell=[...document.querySelectorAll('#shopList .shopCell')]
        .find(c=>c.dataset.stockKey===key);
      if(!cell) return {ok:false};
      const before=window.__mm6State().stockLeft[key], cellsBefore=count();
      cell.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,cancelable:true}));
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
        if(cell) cell.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,cancelable:true}));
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

  // Плитка товарной лавки: цена цифрой сверху слева (золото), стат цифрой
  // справа снизу (синий), без кнопок и без слов «Купить»/«Продать»/«Защита»/«Урон»/«в наличии».
  const visibleShops = ['weapons', 'armory', 'forge', 'armor', 'magic', 'jeweler', 'market'];
  const shopCells = await api.ev(`(()=>{const out={};
    const shops=${JSON.stringify(visibleShops)};
    for(const id of shops){
      window.__mm6Debug.forceShop(id);
      const list=document.getElementById('shopList');
      const cells=[...list.querySelectorAll('.shopCell')].filter(c=>c.getClientRects().length);
      const bad=[]; let withStat=0, withoutStat=0, sample=null;
      for(const cell of cells){
        const price=cell.querySelector('.shopCellPrice');
        const stat=cell.querySelector('.shopCellStat');
        const cr=cell.getBoundingClientRect();
        const pr=price?price.getBoundingClientRect():null;
        const sr=stat?stat.getBoundingClientRect():null;
        const priceText=price?price.textContent.trim():'';
        const statText=stat?stat.textContent.trim():'';
        const priceCs=price?getComputedStyle(price):null;
        const statCs=stat?getComputedStyle(stat):null;
        const sale=cell.dataset.mode==='ПРОДАЖА';
        const name=cell.dataset.name||((cell.querySelector('.shopCellLabel b')||{}).textContent||'');
        const errs=[];
        if(!price) errs.push('нет цены');
        if(cell.querySelector('button,.shopCellBuy')) errs.push('есть кнопка');
        if(/Купить|Продать|Защита|Урон|в наличии/i.test(cell.textContent))
          errs.push('запрещённое слово: '+cell.textContent.trim());
        if(!price||!/^\\d+$/.test(priceText)) errs.push('цена не цифра: '+priceText);
        if(price&&priceCs.color!=='rgb(251, 191, 36)') errs.push('цвет цены: '+priceCs.color);
        if(pr&&(pr.left-cr.left>12||pr.top-cr.top>12||pr.right>cr.right+0.5||pr.bottom>cr.bottom+0.5))
          errs.push('цена не сверху слева');
        if(stat){
          withStat++;
          if(!/^\\d+$/.test(statText)) errs.push('стат не цифра: '+statText);
          if(statCs.color!=='rgb(147, 197, 253)') errs.push('цвет стата: '+statCs.color);
          if(sr&&(cr.right-sr.right>12||cr.bottom-sr.bottom>12||sr.left<cr.left-0.5||sr.top<cr.top-0.5))
            errs.push('стат не справа снизу');
          if(sr&&pr&&sr.top<pr.bottom-1) errs.push('стат наезжает на цену');
        } else withoutStat++;
        const titleOk=sale
          ?cell.title==='Продать: '+name+' · цена '+priceText
          :cell.title.startsWith('Купить: '+name+' · ')&&cell.title.endsWith(' · цена '+priceText);
        if(!titleOk) errs.push('формат title: '+cell.title);
        if(/Купить товар|Продать товар/.test(cell.title)) errs.push('общий тултип: '+cell.title);
        if(errs.length) bad.push({name,errs,title:cell.title,text:cell.textContent.trim()});
        if(!sample&&price&&stat) sample={name,price:priceText,stat:statText,title:cell.title};
      }
      out[id]={cells:cells.length,withStat,withoutStat,bad:bad.slice(0,4),badCount:bad.length,sample,
        stockEls:list.querySelectorAll('.shopCellStock').length,
        stockText:/в наличии/.test(list.textContent)};
    }
    return out;})()`);
  api.check('во всех товарных лавках на плитке: цена цифрой сверху слева, стат цифрой справа снизу, без кнопок и запрещённых слов',
    visibleShops.every(id => shopCells[id] && shopCells[id].cells > 0 &&
      shopCells[id].badCount === 0 && shopCells[id].stockEls === 0 && !shopCells[id].stockText &&
      shopCells[id].withStat > 0),
    JSON.stringify(shopCells));

  // Типы: оружие/броня — стат, зелья — эффект, кристалл/материал — пусто.
  const typeStats = await api.ev(`(()=>{
    const out={};
    const bump=(t,stat)=>{ if(!out[t]) out[t]={total:0,withStat:0}; out[t].total++; if(stat) out[t].withStat++; };
    for(const id of ${JSON.stringify(visibleShops)}){
      window.__mm6Debug.forceShop(id);
      for(const cell of document.querySelectorAll('#shopList .shopCell')){
        if(!cell.getClientRects().length) continue;
        bump(cell.dataset.itemType||'',!!cell.querySelector('.shopCellStat'));
      }
    }
    return out;})()`);
  api.check('стат по типу: оружие/броня/зелья — цифра, кристалл и материал — пусто',
    typeStats.weapon && typeStats.weapon.total > 0 && typeStats.weapon.withStat === typeStats.weapon.total &&
    typeStats.armor && typeStats.armor.total > 0 && typeStats.armor.withStat === typeStats.armor.total &&
    typeStats.potion && typeStats.potion.total > 0 && typeStats.potion.withStat === typeStats.potion.total &&
    typeStats.crystal && typeStats.crystal.total > 0 && typeStats.crystal.withStat === 0 &&
    typeStats.material && typeStats.material.total > 0 && typeStats.material.withStat === 0,
    JSON.stringify(typeStats));

  // Тултипы: «Купить: имя · стат · цена N» (оружие — Урон, броня — Защита,
  // свиток — MP), кристалл/материал — без стата, без общих «Купить товар».
  const titles = await api.ev(`(()=>{
    const grab=shop=>{ window.__mm6Debug.forceShop(shop);
      return [...document.querySelectorAll('#shopList .shopCell')].filter(c=>c.getClientRects().length)
        .map(c=>({name:c.dataset.name||'',type:c.dataset.itemType||'',title:c.title,
          stat:(c.querySelector('.shopCellStat')||{}).textContent||''})); };
    return {weapons:grab('weapons'),armory:grab('armory'),magic:grab('magic'),
      market:grab('market'),jeweler:grab('jeweler')};})()`);
  const allCells = [].concat(titles.weapons, titles.armory, titles.magic, titles.market, titles.jeweler);
  api.check('title: «Купить: имя · стат · цена N» и «Продать: имя · цена N», без общих тултипов',
    allCells.length > 0 &&
    allCells.every(c => /^Купить: .+ · цена \d+$/.test(c.title) ||
      /^Купить: .+ · .+ · цена \d+$/.test(c.title)) &&
    titles.weapons.some(c => /^Купить: .+ · Урон \d+ · цена \d+$/.test(c.title)) &&
    titles.armory.some(c => /^Купить: .+ · Защита \+\d+ · цена \d+$/.test(c.title)) &&
    titles.magic.some(c => / · MP \d+ · цена \d+$/.test(c.title)) &&
    titles.market.some(c => c.type === 'material' && !c.stat && /^Купить: .+ · цена \d+$/.test(c.title)) &&
    titles.jeweler.some(c => c.type === 'crystal' && !c.stat && /^Купить: .+ · цена \d+$/.test(c.title)),
    JSON.stringify({ weapons: titles.weapons.slice(0, 3), armory: titles.armory.slice(0, 2),
      magic: titles.magic.slice(0, 3), material: titles.market.find(c => c.type === 'material'),
      crystal: titles.jeweler.find(c => c.type === 'crystal') }));

  // Одинарный клик: подсветка выбранной плитки и детали в правой панели «Разделы лавки».
  await api.ev(`window.__mm6Debug.setPartyGold(5000); window.__mm6Debug.forceShop('weapons'); true`);
  await api.sleep(100);
  const pick = await api.ev(`(()=>{
    const cells=[...document.querySelectorAll('#shopList .shopCell')]
      .filter(c=>c.getClientRects().length&&c.querySelector('.shopCellStat'));
    const cell=cells.find(c=>c.dataset.itemType==='weapon')||cells[0];
    const r=cell.getBoundingClientRect();
    return {x:r.left+r.width/2,y:r.top+r.height/2,name:cell.dataset.name,price:cell.dataset.price,
      stat:cell.dataset.stat,key:cell.dataset.shopKey};
  })()`);
  await api.click(pick.x, pick.y);
  await api.sleep(100);
  const detail = await api.ev(`(()=>{
    const cell=document.querySelector('#shopList .shopCell.sel');
    const panel=document.getElementById('shopCategories');
    const rows={};
    panel.querySelectorAll('.sc-row').forEach(r=>{
      const k=r.getAttribute('data-shop-row')||(r.querySelector('span')||{}).textContent||'';
      rows[k]=(r.querySelector('b')||{}).textContent||'';
    });
    const detail=document.getElementById('shopDetail');
    return {selected:!!cell,selectedName:cell?cell.dataset.name:null,selectedKey:cell?cell.dataset.shopKey:null,
      pickName:(panel.querySelector('[data-shop-pick-name]')||{}).textContent||'',
      selectedAttr:(panel.querySelector('[data-shop-selected]')||{getAttribute:()=>null}).getAttribute('data-shop-selected'),
      rows,panelVisible:!!panel.getClientRects().length,
      detailDisplay:detail?getComputedStyle(detail).display:null};
  })()`);
  api.check('одинарный клик выбирает плитку (подсветка .sel) и показывает имя, тип, статы, вес, цену и наличие в правой панели',
    detail.selected && detail.selectedName === pick.name && detail.selectedKey === pick.key &&
    detail.pickName === pick.name && detail.selectedAttr === pick.key &&
    detail.rows['Урон'] === pick.stat && detail.rows['Вес'] !== undefined &&
    detail.rows['Цена'] === pick.price && detail.rows['Наличие'] !== undefined &&
    /Оружие/.test(detail.rows['Тип'] || '') && detail.panelVisible && detail.detailDisplay === 'none',
    JSON.stringify({ pick, detail }));
  await api.click(pick.x, pick.y);
  await api.sleep(80);
  const stillSelected = await api.ev(`(()=>{const c=document.querySelector('#shopList .shopCell.sel');
    return !!c&&c.dataset.shopKey===${JSON.stringify(pick.key)};})()`);
  api.check('повторный одинарный клик оставляет товар выбранным', stillSelected === true, JSON.stringify({ stillSelected }));

  // Двойной клик мышью: покупка. Товар того же имени остаётся (остаток >= 2),
  // золото уменьшается на цену, ячеек становится на одну меньше, панель обновляет наличие.
  const buyPick = await api.ev(`(()=>{
    const cells=[...document.querySelectorAll('#shopList .shopCell')].filter(c=>c.getClientRects().length);
    const byName={}; cells.forEach(c=>{const n=c.dataset.name||''; byName[n]=(byName[n]||0)+1;});
    const cell=cells.find(c=>(byName[c.dataset.name]||0)>=2)||cells[0];
    const r=cell.getBoundingClientRect();
    return {x:r.left+r.width/2,y:r.top+r.height/2,name:cell.dataset.name,
      price:Number(cell.dataset.price),gold:window.__mm6State().gold,
      sameName:byName[cell.dataset.name]||1,key:cell.dataset.shopKey};
  })()`);
  await api.click(buyPick.x, buyPick.y);
  await api.sleep(80);
  const stockBefore = await api.ev(`(()=>{const r=document.querySelector('#shopCategories [data-shop-row="Наличие"] b');
    return r?Number(r.textContent):null;})()`);
  await api.dblclick(buyPick.x, buyPick.y);
  await api.sleep(200);
  const afterBuy = await api.ev(`(()=>{
    const cells=[...document.querySelectorAll('#shopList .shopCell')].filter(c=>c.getClientRects().length);
    const name=${JSON.stringify(buyPick.name)};
    const same=cells.filter(c=>c.dataset.name===name).length;
    const panel=document.getElementById('shopCategories');
    const sel=cells.find(c=>c.classList.contains('sel'));
    const stockEl=panel.querySelector('[data-shop-row="Наличие"] b');
    return {gold:window.__mm6State().gold,same,selName:sel?sel.dataset.name:null,
      panelPick:!!panel.querySelector('[data-shop-selected]'),
      stock:stockEl?Number(stockEl.textContent):null,
      buyButtons:document.querySelectorAll('#shopList .shopCellBuy').length,
      visibleButtons:document.querySelectorAll('#shopList .shopCell button').length};
  })()`);
  api.check('двойной клик по плитке покупает: золото уменьшается на цену, ячеек на одну меньше',
    afterBuy.gold === buyPick.gold - buyPick.price && afterBuy.same === buyPick.sameName - 1 &&
    afterBuy.buyButtons === 0 && afterBuy.visibleButtons === 0,
    JSON.stringify({ buyPick, afterBuy }));
  api.check('после покупки панель обновляет наличие или сбрасывается, если товар исчез',
    (afterBuy.same > 0 && afterBuy.panelPick && afterBuy.selName === buyPick.name &&
      stockBefore !== null && afterBuy.stock === stockBefore - 1) ||
    (afterBuy.same === 0 && !afterBuy.panelPick),
    JSON.stringify({ stockBefore, afterBuy }));

  // Двойной клик мышью: продажа. Одинарный клик показывает детали, двойной —
  // продаёт: золото растёт, товар исчезает, панель сбрасывается к разделам.
  await api.ev(`window.__mm6Debug.setPartyGold(5000); window.__mm6Debug.forceShop('weapons');
    window.__mm6Debug.addItemBySpec({id:'shop-sell-check',type:'misc',name:'Проверочная вещь',
      icon:'•',cost:10,sell:5}); true`);
  await api.sleep(100);
  await api.ev(`document.querySelector('#shopTabs [data-shop-tab="sale"]').click(); true`);
  await api.sleep(100);
  const sellPick = await api.ev(`(()=>{
    const cells=[...document.querySelectorAll('#shopList .shopCell')].filter(c=>c.getClientRects().length);
    const cell=cells.find(c=>(c.dataset.name||'').includes('Проверочная вещь'));
    if(!cell) return null;
    const r=cell.getBoundingClientRect();
    return {x:r.left+r.width/2,y:r.top+r.height/2,name:cell.dataset.name,
      price:Number(cell.dataset.price),gold:window.__mm6State().gold,title:cell.title,
      text:cell.textContent.trim(),kind:document.getElementById('shopCategories').textContent};
  })()`);
  api.check('вкладка «Продажа»: плитка без кнопки, title «Продать: имя · цена N», без запрещённых слов',
    !!sellPick && sellPick.price > 0 &&
    sellPick.title === 'Продать: ' + sellPick.name + ' · цена ' + sellPick.price &&
    !/Купить|Продать|Защита|Урон|в наличии/i.test(sellPick.text.replace(/^[×\d\s]+$/, '')),
    JSON.stringify(sellPick));
  if (sellPick) {
    await api.click(sellPick.x, sellPick.y);
    await api.sleep(90);
    const saleDetail = await api.ev(`(()=>{
      const panel=document.getElementById('shopCategories');
      const rows={};
      panel.querySelectorAll('.sc-row').forEach(r=>{
        const k=r.getAttribute('data-shop-row')||(r.querySelector('span')||{}).textContent||'';
        rows[k]=(r.querySelector('b')||{}).textContent||'';
      });
      const cell=document.querySelector('#shopList .shopCell.sel');
      return {pickName:(panel.querySelector('[data-shop-pick-name]')||{}).textContent||'',
        rows,selected:!!cell,selectedName:cell?cell.dataset.name:null,
        hasStock:panel.querySelector('[data-shop-row="Наличие"]')!==null};
    })()`);
    api.check('одинарный клик на «Продаже» показывает детали товара в правой панели',
      saleDetail.selected && saleDetail.selectedName === sellPick.name &&
      saleDetail.pickName === sellPick.name && saleDetail.rows['Вес'] !== undefined &&
      saleDetail.rows['Цена'] === String(sellPick.price) && saleDetail.rows['Тип'] !== undefined &&
      !saleDetail.hasStock, JSON.stringify(saleDetail));
    await api.dblclick(sellPick.x, sellPick.y);
    await api.sleep(200);
    const afterSell = await api.ev(`(()=>{
      const state=window.__mm6State();
      const cells=[...document.querySelectorAll('#shopList .shopCell')].filter(c=>c.getClientRects().length);
      const panel=document.getElementById('shopCategories');
      return {gold:state.gold,inBag:state.bag.some(i=>i.name==='Проверочная вещь'),
        sameCells:cells.filter(c=>c.dataset.name==='Проверочная вещь').length,
        panelPick:!!panel.querySelector('[data-shop-selected]'),
        sections:panel.querySelectorAll('.sc-row').length,
        total:panel.querySelector('.sc-total')!==null};
    })()`);
    api.check('двойной клик на «Продаже» продаёт: золото растёт, товар исчезает, панель сбрасывается к разделам',
      afterSell.gold === sellPick.gold + sellPick.price && !afterSell.inBag &&
      afterSell.sameCells === 0 && !afterSell.panelPick && afterSell.total && afterSell.sections >= 2,
      JSON.stringify({ sellPick, afterSell }));
  } else {
    api.check('одинарный клик на «Продаже» показывает детали товара в правой панели', false, 'нет плитки продажи');
    api.check('двойной клик на «Продаже» продаёт: золото растёт, товар исчезает, панель сбрасывается к разделам',
      false, 'нет плитки продажи');
  }

  // Скриншот и пиксели: в области цены есть золотые пиксели (#fbbf24) сверху слева,
  // в области стата — синие (#93c5fd) справа снизу; сами области лежат в нужных углах.
  await api.viewport(1280, 800);
  await api.sleep(120);
  await api.ev(`window.__mm6Debug.setPartyGold(5000); window.__mm6Debug.forceShop('weapons'); true`);
  await api.sleep(140);
  const pix = await api.ev(`(()=>{
    const cells=[...document.querySelectorAll('#shopList .shopCell')].filter(c=>c.getClientRects().length);
    let chosen=null;
    for(const c of cells){
      const p=c.querySelector('.shopCellPrice'), s=c.querySelector('.shopCellStat');
      if(!p||!s) continue;
      const cr=c.getBoundingClientRect(), pr=p.getBoundingClientRect(), sr=s.getBoundingClientRect();
      if(pr.width>0&&sr.width>0&&cr.top>=0&&cr.bottom<=innerHeight){ chosen={c,cr,pr,sr}; break; }
    }
    if(!chosen) return null;
    const {c,cr,pr,sr}=chosen;
    const box=r=>({x:+r.x.toFixed(1),y:+r.y.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)});
    return {vw:innerWidth,vh:innerHeight,
      cell:box(cr),price:box(pr),stat:box(sr),
      priceText:c.querySelector('.shopCellPrice').textContent.trim(),
      statText:c.querySelector('.shopCellStat').textContent.trim(),
      name:c.dataset.name,title:c.title,
      priceTopLeft:pr.left+pr.width/2<cr.left+cr.width/2&&pr.top+pr.height/2<cr.top+cr.height/2,
      statBottomRight:sr.left+sr.width/2>cr.left+cr.width/2&&sr.top+sr.height/2>cr.top+cr.height/2,
      noButtons:c.querySelectorAll('button,.shopCellBuy').length===0};
  })()`);
  const shotFile = join(tmpdir(), 'mm6-shop-cell.png');
  await api.screenshot(shotFile);
  const shotSize = statSync(shotFile).size;
  const png = decodePng(shotFile);
  const scale = pix ? png.width / pix.vw : 1;
  const gold = pix ? countColor(png, pix.price, scale,
    (r, g, b) => r >= 170 && g >= 110 && g <= 215 && b <= 120 && r >= g && g >= b) : {count: 0, w: 0, h: 0};
  const blue = pix ? countColor(png, pix.stat, scale,
    (r, g, b) => b >= 170 && g >= 130 && r <= 190 && b >= r + 40 && b >= g) : {count: 0, w: 0, h: 0};
  api.check('скриншот: цена золотом сверху слева, стат синим справа снизу, кнопок на плитке нет',
    !!pix && shotSize > 5000 && png.width > 0 && png.height > 0 &&
    /^\d+$/.test(pix.priceText) && /^\d+$/.test(pix.statText) &&
    pix.priceTopLeft && pix.statBottomRight && pix.noButtons &&
    gold.count >= 4 && blue.count >= 3,
    JSON.stringify({ file: shotFile, size: shotSize, png: [png.width, png.height], scale,
      pix, gold, blue }));

  // «Продажа» в сервисных зданиях — та же сетка 15×10, что в товарных лавках.
  const serviceSale = await api.ev(`(()=>{
    const out={};
    for(const id of ['tavern','inn','church','hall']){
      window.__mm6Debug.forceShop(id);
      window.__mm6Debug.addItemBySpec({id:'svc-check-'+id,type:'weapon',
        name:'Клинок '+id,dmg:7,cost:20,sell:10});
      document.querySelector('#shopTabs [data-shop-tab="sale"]').click();
      const list=document.getElementById('shopList');
      const grid=list.querySelector('.invGrid');
      const gs=grid?getComputedStyle(grid):null;
      const cells=[...list.querySelectorAll('.shopCell')].filter(c=>c.getClientRects().length);
      const cell=cells.find(c=>c.dataset.name==='Клинок '+id);
      const price=cell?cell.querySelector('.shopCellPrice'):null;
      const stat=cell?cell.querySelector('.shopCellStat'):null;
      const cr=cell?cell.getBoundingClientRect():null;
      const pr=price?price.getBoundingClientRect():null;
      const sr=stat?stat.getBoundingClientRect():null;
      const rep=window.__mm6Debug.shopReport();
      out[id]={layout:rep.layout,saleOnly:rep.saleOnly,category:rep.category,
        grid:!!grid,display:gs?gs.display:null,
        columns:gs&&gs.gridTemplateColumns!=='none'?gs.gridTemplateColumns.split(' ').length:0,
        rowTracks:gs&&gs.gridTemplateRows!=='none'?gs.gridTemplateRows.split(' ').length:0,
        cells:cells.length,rows:list.querySelectorAll('.rowItem').length,
        invCells:list.querySelectorAll('.invCell.shopCell').length,
        text:list.textContent.trim(),
        hasPrice:!!price,hasStat:!!stat,
        priceText:price?price.textContent.trim():'',statText:stat?stat.textContent.trim():'',
        priceColor:price?getComputedStyle(price).color:null,
        statColor:stat?getComputedStyle(stat).color:null,
        priceTopLeft:!!pr&&pr.left-cr.left<12&&pr.top-cr.top<12,
        statBottomRight:!!sr&&cr.right-sr.right<12&&cr.bottom-sr.bottom<12,
        cellButtons:cell?cell.querySelectorAll('button').length:-1,
        title:cell?cell.title:''};
    }
    return out;
  })()`);
  api.check('сервисные здания: «Продажа» — сетка 15×10 с плитками, без «Цена продажи» и кнопки «Продать N»',
    ['tavern','inn','church','hall'].every(id => {
      const s = serviceSale[id];
      return s && s.layout === 'grid' && s.saleOnly && s.category === 'sale' &&
        s.grid && s.display === 'grid' && s.columns === 15 && s.rowTracks === 10 &&
        s.cells > 0 && s.invCells === s.cells && s.rows === 0 &&
        !/Цена продажи|Продать/.test(s.text) &&
        s.hasPrice && s.hasStat && /^\d+$/.test(s.priceText) && /^\d+$/.test(s.statText) &&
        s.priceColor === 'rgb(251, 191, 36)' && s.statColor === 'rgb(147, 197, 253)' &&
        s.priceTopLeft && s.statBottomRight && s.cellButtons === 0 &&
        s.title === 'Продать: Клинок ' + id + ' · цена ' + s.priceText;
    }),
    JSON.stringify(serviceSale));

  // Скриншот таверны → «Продажа»: сетка, цена золотом сверху слева, стат синим справа снизу.
  await api.ev(`window.__mm6Debug.forceShop('tavern');
    document.querySelector('#shopTabs [data-shop-tab="sale"]').click(); true`);
  await api.sleep(160);
  const tavernPix = await api.ev(`(()=>{
    const list=document.getElementById('shopList');
    const cell=[...list.querySelectorAll('.shopCell')]
      .find(c=>c.dataset.name==='Клинок tavern');
    if(!cell) return null;
    const price=cell.querySelector('.shopCellPrice'), stat=cell.querySelector('.shopCellStat');
    if(!price||!stat) return null;
    const cr=cell.getBoundingClientRect(), pr=price.getBoundingClientRect(), sr=stat.getBoundingClientRect();
    const box=r=>({x:+r.x.toFixed(1),y:+r.y.toFixed(1),w:+r.width.toFixed(1),h:+r.height.toFixed(1)});
    return {vw:innerWidth,vh:innerHeight,cell:box(cr),price:box(pr),stat:box(sr),
      priceText:price.textContent.trim(),statText:stat.textContent.trim(),
      grid:!!list.querySelector('.invGrid'),rows:list.querySelectorAll('.rowItem').length,
      text:list.textContent.trim(),
      corners:{priceTopLeft:pr.left+pr.width/2<cr.left+cr.width/2&&pr.top+pr.height/2<cr.top+cr.height/2,
        statBottomRight:sr.left+sr.width/2>cr.left+cr.width/2&&sr.top+sr.height/2>cr.top+cr.height/2}};
  })()`);
  const tavernShotFile = join(tmpdir(), 'mm6-shop-tavern-sale.png');
  await api.screenshot(tavernShotFile);
  const tavernShotSize = statSync(tavernShotFile).size;
  const tavernPng = decodePng(tavernShotFile);
  const tScale = tavernPix ? tavernPng.width / tavernPix.vw : 1;
  const tGold = tavernPix ? countColor(tavernPng, tavernPix.price, tScale,
    (r, g, b) => r >= 170 && g >= 110 && g <= 215 && b <= 120 && r >= g && g >= b) : {count: 0};
  const tBlue = tavernPix ? countColor(tavernPng, tavernPix.stat, tScale,
    (r, g, b) => b >= 170 && g >= 130 && r <= 190 && b >= r + 40 && b >= g) : {count: 0};
  api.check('скриншот таверны → «Продажа»: сетка, цена золотом сверху слева, стат синим справа снизу, без «Продать N»',
    !!tavernPix && tavernShotSize > 5000 && tavernPix.grid && tavernPix.rows === 0 &&
    !/Цена продажи|Продать/.test(tavernPix.text) &&
    /^\d+$/.test(tavernPix.priceText) && /^\d+$/.test(tavernPix.statText) &&
    tavernPix.corners.priceTopLeft && tavernPix.corners.statBottomRight &&
    tGold.count >= 4 && tBlue.count >= 3,
    JSON.stringify({ file: tavernShotFile, size: tavernShotSize,
      png: [tavernPng.width, tavernPng.height], tavernPix, gold: tGold, blue: tBlue }));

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
