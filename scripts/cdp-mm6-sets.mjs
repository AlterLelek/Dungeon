// Часть 4 новой ПАРТИИ: классовые наборы.
// 1/3, 2/3 и 3/3 надетых вещей дают малый, средний и полный бонус к атаке
// и защите героя; прогресс виден в карточке предмета.
// Запуск: node scripts/cdp-mm6-sets.mjs
import { runCdp } from './cdp-lib.mjs';

runCdp('SETS PART 4', async api => {
  await api.startGame();
  await api.ev(`Math.random=()=>0.5; window.__mm6Debug.startGame('normal',[0])`);
  await api.waitFor('!!window.__mm6State() && window.__mm6State().world.count>0', 8000);
  await api.sleep(220);

  const setKey = await api.ev(`(()=>{const h=window.__mm6State().party[0];
    return (h&&h.def&&h.def.set)||'warrior';})()`);
  const gear = {
    weapon: { type: 'weapon', name: 'Наборный меч', dmg: 6, baseDmg: 6, tier: 3,
      wkind: 'sword', set: setKey, weight: 3, quality: 2, cost: 10, sell: 5, icon: '⚔' },
    body: { type: 'armor', name: 'Наборный панцирь', armorDef: 5, baseArmor: 5,
      slot: 'body', set: setKey, weight: 8, quality: 2, cost: 15, sell: 7, icon: '🛡' },
    helmet: { type: 'armor', name: 'Наборный шлем', armorDef: 2, baseArmor: 2,
      slot: 'helmet', set: setKey, weight: 2, quality: 2, cost: 8, sell: 4, icon: '🛡' },
    spare: { type: 'weapon', name: 'Наборный клинок', dmg: 5, baseDmg: 5, tier: 3,
      wkind: 'sword', set: setKey, weight: 3, quality: 2, cost: 9, sell: 4, icon: '⚔' }
  };
  const uid = {};
  for (const [key, spec] of Object.entries(gear))
    uid[key] = await api.ev(`window.__mm6Debug.addItemBySpec(${JSON.stringify(spec)})`);

  const report = () => api.ev(`window.__mm6Debug.setReport()[0]`);
  const rules = await api.ev(`window.__mm6Debug.setRules()`);
  const before = await report();

  api.check('три ступени набора объявлены как 1/3, 2/3 и 3/3',
    rules.total === 3 && rules.steps.map(s => s.count).join(',') === '1,2,3' &&
    rules.steps.map(s => s.atk).join(',') === '1,2,3' &&
    rules.steps.map(s => s.def).join(',') === '1,2,3',
    JSON.stringify(rules));
  api.check('до надевания набор не даёт бонуса',
    before.count === 0 && before.atk === 0 && before.def === 0,
    JSON.stringify(before));

  // В карточке до надевания — 0/3 и «бонус ещё не активен».
  async function openCard(uid) {
    await api.ev(`window.__mm6Debug.toggleInventory(true); true`);
    await api.sleep(150);
    await api.ev(`document.querySelector('.invCell[data-uid="${uid}"]').click()`);
    await api.sleep(120);
  }
  async function cardSet() {
    return api.ev(`(()=>{const c=document.querySelector('#invDetail [data-card-set]');
      return c?c.textContent:null;})()`);
  }
  await openCard(uid.weapon);
  const card0 = await cardSet();
  api.check('карточка показывает прогресс 0/3', /0\/3/.test(card0 || '') &&
    /бонус ещё не активен/.test(card0 || ''), JSON.stringify(card0));
  await api.ev(`document.querySelector('.invCell[data-uid="${uid.weapon}"]').click()`);
  await api.ev(`window.__mm6Debug.toggleInventory(false); true`);
  await api.sleep(120);

  // Надеваем по одной вещи и сверяем ступени.
  const sleep = ms => api.sleep(ms);
  const equips = [
    ['weapon', 'weapon', 1, 'малый', 1],
    ['body', 'body', 2, 'средний', 2],
    ['helmet', 'helmet', 3, 'полный', 3]
  ];
  let prevAtk = before.attack, prevDef = before.defense;
  for (const [slot, key, count, level, bonus] of equips) {
    await api.ev(`window.__mm6Debug.equipByUid(${JSON.stringify(uid[key])},${JSON.stringify(slot)})`);
    await sleep(140);
    const r = await report();
    api.check(`${count}/3 даёт ступень «${level}» +${bonus}/+${bonus}`,
      r.count === count && r.level === level && r.atk === bonus && r.def === bonus &&
      r.attack >= prevAtk && r.defense >= prevDef,
      JSON.stringify({ r, prevAtk, prevDef }));
    prevAtk = r.attack; prevDef = r.defense;
  }

  const full = await report();
  api.check('полный набор 3/3: +3 к атаке и +3 к защите',
    full.count === 3 && full.atk === 3 && full.def === 3 &&
    /3\/3/.test(full.text || '') && /полный/.test(full.level || ''),
    JSON.stringify(full));

  // Карточка четвёртой вещи показывает полный прогресс надетого набора.
  await openCard(uid.spare);
  const card3 = await cardSet();
  api.check('карточка предмета показывает 3/3 и полный бонус',
    /3\/3/.test(card3 || '') && /полный бонус/.test(card3 || ''), JSON.stringify(card3));

  api.check('консоль без ошибок', api.consoleErrors.length === 0, JSON.stringify(api.consoleErrors));
  api.check('нет 4xx/5xx', api.badResponses.length === 0, JSON.stringify(api.badResponses));
});
