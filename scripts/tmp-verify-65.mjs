import { runCdp } from './cdp-lib.mjs';

runCdp('PART 6.5 MANUAL VERIFY', async api => {
  await api.startGame();

  // 1. Equipment: add sword, equip hero 0, open inventory, select slot, click Снять, transfer to hero 1.
  const setup = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    const uid=d.addItemBySpec({id:'verify_sword',type:'weapon',name:'Проверочный меч',icon:'⚔',dmg:7,baseDmg:7,cost:20,sell:10,wkind:'sword',quality:0,weight:2});
    d.equipByUid(uid,'weapon');
    d.toggleInventory(true);
    return {uid,state:window.__mm6State()};
  })()`);
  await api.sleep(150);
  const ui = await api.ev(`(()=>{
    const hero0=document.querySelector('#mannequin [data-h="0"]');
    if(hero0) hero0.click();
    const slot=document.querySelector('#mannequin [data-slot="weapon"]');
    if(slot) slot.click();
    return {slot:!!slot,btn:!!document.querySelector('#mannequin [data-unequip]'),
      btnText:(document.querySelector('#mannequin [data-unequip]')||{}).textContent||''};
  })()`);
  api.check('1a. В описании надетого оружия есть кнопка «Снять»', ui.btn && /Снять/.test(ui.btnText), JSON.stringify(ui));

  const afterUnequip = await api.ev(`(()=>{
    const b=document.querySelector('#mannequin [data-unequip]'); if(b) b.click();
    const s=window.__mm6State();
    const h=s.party[0];
    return {bag:s.bag.some(i=>i.id==='verify_sword'), weapon:h.equip&&h.equip.weapon||null,
      inGrid:!!document.querySelector('.invCell img')};
  })()`);
  api.check('1b. «Снять» возвращает вещь в сетку и освобождает слот', afterUnequip.bag && !afterUnequip.weapon && afterUnequip.inGrid, JSON.stringify(afterUnequip));

  const transfer = await api.ev(`(()=>{
    const d=window.__mm6Debug, g=window.__mm6State();
    const it=g.bag.find(i=>i.id==='verify_sword');
    d.setHeroIndex ? d.setHeroIndex(1) : null;
    // выбираем второго героя через DOM, как игрок
    const b=document.querySelector('#mannequin [data-h="1"]'); if(b) b.click();
    const uid=it&&it.uid;
    const ok=d.equipByUid(uid,'weapon');
    const s=window.__mm6State();
    return {ok,hero0:s.party[0].equip&&s.party[0].equip.weapon||null,
      hero1:s.party[1].equip&&s.party[1].equip.weapon||null,
      hero1name:s.party[1].name};
  })()`);
  api.check('1c. Вещь переносится с первого героя на второго', transfer.ok && !transfer.hero0 && !!transfer.hero1, JSON.stringify(transfer));

  // 2. Consumable effect row in card.
  const effect = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    const uid=d.addItemBySpec({id:'verify_potion',type:'potion',name:'Проверочное зелье',icon:'🧪',heal:12,mp:6,cost:5,sell:2});
    d.toggleInventory(true);
    const cell=document.querySelector('.invCell[data-uid="'+uid+'"]');
    if(cell) cell.click();
    const row=document.querySelector('.icardStat[data-stat="Эффект"]');
    return {cell:!!cell,row:!!row,text:row?row.textContent:document.querySelector('.icard')?.textContent||''};
  })()`);
  api.check('2. Карточка расходника показывает строку «Эффект +12 HP · +6 MP»',
    effect.row && /\+12 HP/.test(effect.text) && /\+6 MP/.test(effect.text), JSON.stringify(effect));

  // 3. Coin SVG in shop prices, buy and sale tabs.
  const coin = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    d.forceShop('weapons');
    const cell=document.querySelector('#shopList .shopCell');
    if(cell) cell.click();
    const shopBtns=[...document.querySelectorAll('#shopDetail button.act')].filter(b=>b.dataset.price);
    const imgs=[...document.querySelectorAll('#shopDetail .coin')];
    const res=document.querySelector('#shopRes .coin');
    const report=d.shopReport();
    return {prices:shopBtns.length,reportPrices:report.buyButtons,imgs:imgs.length,res:!!res,ok:report.ok,
      sample:shopBtns[0]?{price:shopBtns[0].dataset.price,text:shopBtns[0].textContent,img:!!shopBtns[0].querySelector('img.coin')}:null};
  })()`);
  api.check('3a. Цены покупки рисуют SVG-монету и data-price',
    coin.prices > 0 && coin.reportPrices > 0 && coin.imgs >= coin.prices && coin.res && coin.ok,
    JSON.stringify(coin));

  const sale = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    // положим предмет в сумку и откроем продажу
    d.addItemBySpec({id:'sale_junk',type:'misc',name:'Хлам на продажу',icon:'•',cost:10,sell:5});
    const tab=document.querySelector('#shopTabs [data-shop-tab="sale"]');
    if(tab) tab.click();
    const cell=document.querySelector('#shopList .shopCell');
    if(cell) cell.click();
    const detail=document.getElementById('shopDetail');
    const btn=detail.querySelector('button.act.sell');
    const sub=detail.querySelector('[data-card-sub]');
    return {tab:!!tab,cell:!!cell,sell:!!btn,coin:!!(sub&&sub.querySelector('.coin')),
      subText:sub?sub.textContent:'',text:detail?detail.textContent.slice(0,160):''};
  })()`);
  api.check('3b. Вкладка «Продажа» показывает цену с SVG-монетой',
    sale.tab && sale.cell && sale.sell && sale.coin && /Цена продажи/.test(sale.subText), JSON.stringify(sale));

  // 4. Dialog clipping at narrow widths.
  const widths = [];
  for (const w of [521, 560, 620]) {
    await api.viewport(w, 800);
    await api.ev(`window.__mm6Debug.npcSay('Проверка длинной реплики: сундук открывается только после босса.','Тавернщик','tavern'); true`);
    await api.sleep(120);
    const r = await api.ev(`(()=>{const el=document.getElementById('npcDialogue');
      const b=el.getBoundingClientRect();
      return {hidden:el.classList.contains('hidden'),left:+b.left.toFixed(1),right:+b.right.toFixed(1),width:+b.width.toFixed(1),vw:innerWidth,text:el.textContent.slice(0,80)};})()`);
    widths.push(r);
    api.check('4. Диалог не обрезан слева при ширине ' + w + 'px', !r.hidden && r.left >= 0 && r.right <= r.vw && r.width > 0, JSON.stringify(r));
  }
  await api.viewport(1280, 800);

  // 6. Coins go straight to the treasury instead of occupying bag cells.
  const stacks = await api.ev(`(()=>{
    const d=window.__mm6Debug;
    const before=window.__mm6State().gold;
    for(let i=0;i<3;i++) d.addItemBySpec({id:'coin',type:'coin',name:'Монеты',icon:'🪙',count:10,cost:1,sell:1});
    const g=window.__mm6State();
    const cells=g.bag.filter(i=>i.type==='coin').map(i=>i.count);
    return {before,gold:g.gold,delta:g.gold-before,cells};
  })()`);
  api.check('6. Монеты сразу уходят в казну, а не занимают клетки сумки',
    stacks.delta === 30 && stacks.cells.length === 0, JSON.stringify(stacks));

  // 6. Herb coverage.
  const herbs = await api.ev(`(()=>window.__mm6Debug.herbReport())()`).catch(()=>null);
  if (herbs) api.check('6b. Все травы набора имеют источник', herbs.ok && herbs.count >= 20, JSON.stringify({ok:herbs.ok,count:herbs.count,scarce:herbs.scarce,errors:herbs.errors}));
});
