// Часть 4: слоистые SVG-сцены лавок. У каждого типа 10–20 деталей, витрина с
// настоящими SVG-иконками каталога и никакой средней панели описания предмета.
// Запуск: node scripts/cdp-mm6-shop-scenes.mjs
import { runCdp } from './cdp-lib.mjs';

const KINDS = ['weapons', 'armory', 'forge', 'armor', 'magic', 'jeweler', 'market',
  'tavern', 'inn', 'church', 'hall'];

await runCdp('SHOP SCENES PART 4', async api => {
  await api.startGame();
  await api.sleep(180);

  const rows = [];
  for (const kind of KINDS) {
    const row = await api.ev(`(()=>{window.__mm6Debug.forceShop(${JSON.stringify(kind)});
      const r=window.__mm6Debug.shopSceneReport();
      const scene=document.querySelector('.shopScene');
      return {...r,sellerKind:r.kind,canvas:!!scene.querySelector('canvas'),
        grads:!!document.getElementById('shopArt').querySelector('linearGradient,filter'),
        svgGoods:r.goods.every(g=>/\\.svg$/i.test(g.src||''))};})()`);
    rows.push({ ...row, kind });
  }

  api.check('все 11 лавок рисуют SVG-сцену 640×150, а не canvas',
    rows.every(r => r.tag === 'svg' && r.viewBox === '0 0 640 150' && !r.canvas),
    JSON.stringify(rows.filter(r => r.tag !== 'svg' || r.viewBox !== '0 0 640 150' || r.canvas)
      .map(r => ({ kind: r.kind, tag: r.tag, viewBox: r.viewBox, canvas: r.canvas }))));

  api.check('у каждого типа 10–20 отдельных деталей сцены без градиентов и фильтров',
    rows.every(r => r.parts.length >= 10 && r.parts.length <= 20 &&
      new Set(r.parts).size === r.parts.length && !r.grads),
    JSON.stringify(rows.map(r => ({ kind: r.kind, parts: r.parts.length, grads: r.grads }))));

  const badGoods = rows.filter(r => r.goods.length < 3 || !r.svgGoods ||
    r.goods.some(g => !g.href || g.href !== g.src));
  api.check('витрина собрана из SVG каталога и ссылается на те же файлы',
    badGoods.length === 0,
    JSON.stringify(badGoods.map(r => ({ kind: r.kind, goods: r.goods }))));

  const withList = rows.filter(r => r.listIcons.length > 0);
  api.check('товары витрины совпадают с иконками списка покупки',
    withList.length >= 5 && withList.every(r =>
      r.goods.filter(g => r.listIcons.includes(g.src)).length >= 2),
    JSON.stringify(withList.map(r => ({ kind: r.kind, matched: r.goods.filter(g => r.listIcons.includes(g.src)).length }))));

  const forge = rows.find(r => r.kind === 'forge');
  api.check('кузница/detail-набор: наковальня, меха, свечи, горн и инструменты',
    !!forge && ['anvil', 'bellows', 'forgeFire', 'chimney', 'tongs', 'hammer', 'toolRack']
      .every(part => forge.parts.includes(part)) &&
    forge.parts.filter(part => part.indexOf('candle') === 0).length >= 2,
    JSON.stringify(forge && forge.parts));

  api.check('средней панели описания предмета нет: только список и разделы',
    rows.every(r => r.bodyChildren.join(',') === 'shopList,shopCategories'),
    JSON.stringify(rows.map(r => ({ kind: r.kind, body: r.bodyChildren }))));

  api.check('продавец сохраняет тип и жест при смене сцены',
    rows.every(r => r.kind === r.sellerKind && /^gesture-/.test(r.gesture || '') && !!r.title),
    JSON.stringify(rows.map(r => ({ kind: r.kind, seller: r.sellerKind, gesture: r.gesture }))));
});
