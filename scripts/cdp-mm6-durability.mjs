// Часть 5 новой ПАРТИИ: прочность, износ и починка.
// 10/20/35/50 боёв по качеству; каждый бой снимает единицу; урон и защита
// падают пропорционально; при нуле — «в негодности»; кузнец чинит по тиру.
// Запуск: node scripts/cdp-mm6-durability.mjs
import { runCdp } from './cdp-lib.mjs';

runCdp('DURABILITY PART 5', async api => {
  await api.startGame();
  await api.ev(`Math.random=()=>0.5; window.__mm6Debug.startGame('normal',[0])`);
  await api.waitFor('!!window.__mm6State() && window.__mm6State().world.count>0', 8000);
  await api.sleep(220);

  const setKey = await api.ev(`(()=>{const h=window.__mm6State().party[0];
    return (h&&h.def&&h.def.set)||'warrior';})()`);
  const make = (name, tier, quality, dmg) => ({
    type: 'weapon', name, dmg, baseDmg: dmg, tier, quality, wkind: 'sword',
    set: setKey, weight: 3, cost: 10, sell: 5, icon: '⚔'
  });
  const specs = {
    rusty: make('Тестовый ржавый клинок', 1, 0, 10),
    sharp: make('Тестовый острый клинок', 2, 1, 12),
    gold: make('Тестовый золотой клинок', 4, 2, 14),
    magic: make('Тестовый волшебный клинок', 8, 3, 16)
  };
  const uid = {};
  for (const [key, spec] of Object.entries(specs))
    uid[key] = await api.ev(`window.__mm6Debug.addItemBySpec(${JSON.stringify(spec)})`);

  const report = () => api.ev(`window.__mm6Debug.durabilityReport()`);
  const bagItem = async key => (await report()).bag.find(i => i.uid === uid[key]);
  const base = await report();

  api.check('запас прочности по качеству: 10/20/35/50',
    base.rules.join(',') === '10,20,35,50', JSON.stringify(base.rules));
  const maxes = {};
  for (const key of Object.keys(specs)) maxes[key] = (await bagItem(key)).max;
  api.check('ржавое 10, острое 20, золотое 35, волшебное 50 боёв',
    maxes.rusty === 10 && maxes.sharp === 20 && maxes.gold === 35 && maxes.magic === 50,
    JSON.stringify(maxes));

  // Урон падает вдвое при половине прочности.
  await api.ev(`window.__mm6Debug.equipByUid(${JSON.stringify(uid.rusty)},'weapon')`);
  await api.sleep(150);
  const full = (await report()).heroes[0];
  await api.ev(`window.__mm6Debug.setDurability(${JSON.stringify(uid.rusty)},5)`);
  await api.sleep(120);
  const half = (await report()).heroes[0];
  api.check('половина прочности снижает урон оружия',
    half.attack <= full.attack - 4,
    JSON.stringify({ full: full.attack, half: half.attack, gear: half.gear }));

  // Каждый бой снимает единицу: 10 боёв ломают ржавое оружие.
  await api.ev(`window.__mm6Debug.setDurability(${JSON.stringify(uid.rusty)},10)`);
  for (let i = 0; i < 10; i++) await api.ev(`window.__mm6Debug.wearBattle()`);
  await api.sleep(120);
  const worn = await bagItem('rusty');
  api.check('десять боёв изнашивают ржавое оружие до нуля',
    worn.current === 0 && worn.broken === true, JSON.stringify(worn));
  api.check('при нуле прочности вещь «в негодности»', /в негодности/.test(worn.label || ''),
    JSON.stringify(worn.label));

  // Царапины на ячейке: у наполовину изношенного предмета класс worn.
  await api.ev(`window.__mm6Debug.setDurability(${JSON.stringify(uid.sharp)},10)`);
  await api.ev(`window.__mm6Debug.toggleInventory(true); true`);
  await api.sleep(180);
  const cell = await api.ev(`(()=>{const b=document.querySelector('.invCell[data-uid="${uid.sharp}"]');
    return b?{cls:b.className,wear:b.dataset.wear}:null;})()`);
  api.check('изношенная вещь получает визуальные царапины',
    !!cell && /worn/.test(cell.cls || '') && Number(cell.wear) === 50,
    JSON.stringify(cell));

  // В карточке — полоска прочности.
  await api.ev(`document.querySelector('.invCell[data-uid="${uid.sharp}"]').click()`);
  await api.sleep(120);
  const card = await api.ev(`(()=>{const d=document.querySelector('[data-card-durability]');
    const bar=document.querySelector('[data-card-durability-bar] b');
    return {text:d?d.textContent:null,width:bar?bar.style.width:null};})()`);
  api.check('карточка показывает прочность и полоску 50%',
    !!card && /10\/20/.test(card.text || '') && card.width === '50%', JSON.stringify(card));
  await api.ev(`window.__mm6Debug.toggleInventory(false); true`);
  await api.sleep(100);

  // Починка у кузнеца: раздел, цена по тиру и восстановление.
  await api.ev(`window.__mm6Debug.setPartyGold(1000); true`);
  const beforeGold = await api.ev(`window.__mm6State().gold`);
  await api.ev(`window.__mm6Debug.forceShop('forge'); true`);
  await api.sleep(200);
  // Ремонт — отдельная вкладка услуг кузницы; в сетке кнопка открывается в карточке товара.
  await api.ev(`(()=>{const tab=document.querySelector('#shopTabs [data-shop-tab="services"]');
    if(tab) tab.click(); return true;})()`);
  await api.sleep(80);
  // Починка — действие, поэтому живёт строкой под сеткой, а не ячейкой товара.
  const shop = await api.ev(`(()=>{const l=document.getElementById('shopList');
    const row=[...l.querySelectorAll('.shopActionRow')]
      .find(c=>(c.dataset.name||'').includes('Тестовый ржавый клинок'));
    if(!row) return {found:false,txt:l.textContent.slice(0,200)};
    const btn=[...row.querySelectorAll('button.act')].find(b=>/починить/.test(b.textContent||''));
    return {found:true,text:row.textContent,button:btn?btn.textContent:null,
      disabled:btn?btn.disabled:null,inGrid:!!row.closest('.invGrid')};})()`);
  const repairCat = await api.ev(`window.__mm6Debug.shopReport().categories.some(c=>/Починка/.test(c.title))`);
  api.check('в кузнице есть раздел «Починка», а кнопка починки — в списке действий',
    !!shop.found && repairCat && !shop.inGrid && /починить/.test(shop.button || '') && shop.disabled === false,
    JSON.stringify({ shop, repairCat }));

  const cost = (await bagItem('rusty')).repair;
  const clicked = await api.ev(`(()=>{const row=[...document.querySelectorAll('#shopList .shopActionRow')]
      .find(c=>(c.dataset.name||'').includes('Тестовый ржавый клинок'));
    const btn=row?[...row.querySelectorAll('button.act')].find(b=>/починить/.test(b.textContent||'')):null;
    if(!btn) return false; btn.click(); return true;})()`);
  api.check('кнопка починки нажимается из списка действий', clicked === true, JSON.stringify({ clicked }));
  await api.sleep(220);
  const repaired = await bagItem('rusty');
  const afterGold = await api.ev(`window.__mm6State().gold`);
  api.check('починка возвращает прочность и списывает цену по тиру',
    repaired.current === repaired.max && afterGold === beforeGold - cost && cost > 0,
    JSON.stringify({ cost, beforeGold, afterGold, repaired }));

  api.check('консоль без ошибок', api.consoleErrors.length === 0, JSON.stringify(api.consoleErrors));
  api.check('нет 4xx/5xx', api.badResponses.length === 0, JSON.stringify(api.badResponses));
});
