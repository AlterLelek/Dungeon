// Часть 5: транзакции в лавке обновляют DOM на месте. Окно, список, сцена,
// её <g data-part> и продавец остаются теми же узлами во всех 11 типах лавок;
// витрина меняется только при реальной смене набора видимых SVG-иконок.
// Запуск: node scripts/cdp-mm6-shop-inplace.mjs
import { runCdp } from './cdp-lib.mjs';

const KINDS = ['weapons', 'armory', 'forge', 'armor', 'magic', 'jeweler', 'market',
  'tavern', 'inn', 'church', 'hall'];

const mark = `(()=>{
  ['shop','shopList','shopArt','shopSeller','shopGoods'].forEach((id,i)=>{
    const el=document.getElementById(id); if(el) el.dataset.inplaceMark='n'+i;
  });
  [...document.querySelectorAll('#shopArt [data-part]')].slice(0,4).forEach((el,i)=>{
    el.dataset.inplaceMark='p'+i;
  });
  return true;
})()`;

const report = `(()=>{
  const g=id=>{const e=document.getElementById(id);return e?(e.dataset.inplaceMark||null):null;};
  const parts=[...document.querySelectorAll('#shopArt [data-part]')].slice(0,4)
    .map(e=>e.dataset.inplaceMark||null);
  const r=window.__mm6Debug.shopSceneReport();
  const box=document.getElementById('shop');
  const gold=document.getElementById('shopGold');
  return {open:!!box&&!box.classList.contains('hidden'),
    marks:{shop:g('shop'),list:g('shopList'),art:g('shopArt'),seller:g('shopSeller'),
      goods:g('shopGoods'),parts},
    sceneKey:r.sceneKey,goodsKey:r.goodsKey,
    goods:r.goods.map(x=>x.src),partsCount:r.parts.length,
    gold:gold?gold.textContent:null};
})()`;

const sameMarks = (b, a) => b.open && a.open &&
  ['shop', 'list', 'art', 'seller', 'goods'].every(k => b.marks[k] && b.marks[k] === a.marks[k]) &&
  b.marks.parts.length === 4 && b.marks.parts.every((m, i) => m && m === a.marks.parts[i]) &&
  b.sceneKey === a.sceneKey;

await runCdp('SHOP IN-PLACE PART 5', async api => {
  await api.startGame();
  await api.sleep(180);

  const rows = [];
  for (const kind of KINDS) {
    const dead = kind === 'church' ? 'window.__mm6Debug.setHeroHp(0,0);' : '';
    await api.ev(`window.__mm6Debug.setPartyGold(5000);${dead}window.__mm6Debug.forceShop(${JSON.stringify(kind)});true`);
    await api.ev(mark);
    const before = await api.ev(report);
    // В лавках-сетках на плитке кнопок нет: покупка — двойной клик по плитке,
    // в списках-услугах действия по-прежнему кнопками в строках.
    const clicked = await api.ev(`(()=>{
      const direct=[...document.querySelectorAll('#shopList button.act')].find(x=>!x.disabled);
      if(direct){ const t=direct.textContent.trim().slice(0,28); direct.click(); return t; }
      const cells=[...document.querySelectorAll('#shopList .shopCell')]
        .filter(c=>c.getClientRects().length&&c.dataset.price)
        .sort((a,b)=>Number(a.dataset.price)-Number(b.dataset.price));
      const cell=cells[0]; if(!cell) return null;
      const before=window.__mm6State().gold;
      cell.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,cancelable:true}));
      if(!(window.__mm6State().gold<before)) return null;
      return 'dblclick '+cell.dataset.name+' '+cell.dataset.price;})()`);
    await api.sleep(140);
    const after = await api.ev(report);
    rows.push({ kind, clicked, before, after });
  }

  api.check('все 11 лавок: транзакция не пересоздаёт окно, список, сцену, её детали и продавца',
    rows.every(r => !!r.clicked && sameMarks(r.before, r.after) && r.after.partsCount >= 10),
    JSON.stringify(rows.map(r => ({ kind: r.kind, clicked: r.clicked, ok: !!r.clicked && sameMarks(r.before, r.after),
      before: r.before.marks, after: r.after.marks, scene: [r.before.sceneKey, r.after.sceneKey] }))));

  // Витрина обновляется на месте, когда меняется набор видимых иконок списка.
  await api.ev(`window.__mm6Debug.setPartyGold(5000);window.__mm6Debug.forceShop('weapons');
    window.__mm6Debug.addItemBySpec({type:'weapon',name:'Проверочный топор',icon:'🪓',
      sprite:'../../assets/items/weapons/axe.svg',cost:5,sell:2});true`);
  await api.ev(mark);
  const goodsBefore = await api.ev(report);
  const toggled = await api.ev(`window.__mm6Debug.toggleShopSale()`);
  await api.sleep(140);
  const goodsAfter = await api.ev(report);
  api.check('смена раздела: витрина обновляется внутри того же узла #shopGoods',
    toggled === true && sameMarks(goodsBefore, goodsAfter) &&
    goodsBefore.goodsKey !== goodsAfter.goodsKey &&
    goodsAfter.goods.includes('../../assets/items/weapons/axe.svg'),
    JSON.stringify({ toggled, before: goodsBefore.goodsKey, after: goodsAfter.goodsKey,
      goods: goodsAfter.goods, marks: [goodsBefore.marks, goodsAfter.marks] }));

  // Возврат к покупкам тоже не пересоздаёт сцену.
  await api.ev(`window.__mm6Debug.toggleShopSale()`);
  await api.sleep(140);
  const goodsBack = await api.ev(report);
  api.check('возврат к покупкам сохраняет сцену и витрину как узлы',
    sameMarks(goodsBefore, goodsBack) && goodsBack.goodsKey === goodsBefore.goodsKey,
    JSON.stringify({ before: goodsBefore.goodsKey, back: goodsBack.goodsKey, marks: goodsBack.marks }));

  // Вкладка «Продажа» сервисных зданий — сетка, продажа двойным кликом
  // обновляет список внутри тех же узлов окна, сцены и продавца.
  const saleRows = [];
  for (const kind of ['tavern', 'inn', 'church', 'hall']) {
    await api.ev(`window.__mm6Debug.setPartyGold(5000);
      window.__mm6Debug.addItemBySpec({id:'inplace-${kind}',type:'weapon',
        name:'Клинок inplace ${kind}',dmg:7,cost:20,sell:10});
      window.__mm6Debug.forceShop(${JSON.stringify(kind)}); true`);
    await api.ev(mark);
    const before = await api.ev(report);
    const clicked = await api.ev(`(()=>{
      document.querySelector('#shopTabs [data-shop-tab="sale"]').click();
      const list=document.getElementById('shopList');
      const grid=list.querySelector('.invGrid');
      const cell=[...list.querySelectorAll('.shopCell')]
        .filter(c=>c.getClientRects().length)
        .find(c=>c.dataset.name===${JSON.stringify('Клинок inplace ' + kind)});
      if(!cell||!grid) return null;
      const gold=window.__mm6State().gold;
      cell.dispatchEvent(new MouseEvent('dblclick',{bubbles:true,cancelable:true}));
      const ok=window.__mm6State().gold>gold;
      const after=document.getElementById('shopList');
      return ok&&after.querySelector('.invGrid')&&after.querySelectorAll('.rowItem').length===0
        ? 'dblclick sale '+cell.dataset.name : null;})()`);
    await api.sleep(140);
    const after = await api.ev(report);
    saleRows.push({ kind, clicked, before, after });
  }
  api.check('сервисные здания: «Продажа» — сетка, продажа двойным кликом обновляет список внутри тех же узлов',
    saleRows.every(r => !!r.clicked && sameMarks(r.before, r.after) && r.after.partsCount >= 10),
    JSON.stringify(saleRows.map(r => ({ kind: r.kind, clicked: r.clicked,
      ok: !!r.clicked && sameMarks(r.before, r.after), scene: [r.before.sceneKey, r.after.sceneKey] }))));
});
