// Часть 2 новой ПАРТИИ: карточка предмета в инвентаре.
// Наведение — краткая карточка (урон/защита, вес, скорость, тир), нажатие — полная
// (школа, набор, прочность, нагрузка и подсказка о провале магии). Кнопка действия
// закрывает карточку, как и использование/надевание.
// Запуск: node scripts/cdp-mm6-item-card.mjs
import { runCdp } from './cdp-lib.mjs';

const SWORD = {
  type: 'weapon', name: 'Карточный меч огня', dmg: 11, baseDmg: 11,
  tier: 5, grade: 'master', schools: ['flame'], wkind: 'sword', set: 'warrior',
  weight: 4, cost: 20, sell: 10, icon: '⚔', quality: 2
};
const ARMOR = {
  type: 'armor', name: 'Карточный тяжёлый панцирь', armorDef: 9, baseArmor: 9,
  slot: 'body', armorCategory: 'heavy', tier: 4, set: 'warrior', weight: 15,
  cost: 40, sell: 20, icon: '🛡', quality: 2
};

runCdp('ITEM CARD PART 2', async api => {
  await api.startGame();
  await api.ev(`Math.random=()=>0.5; window.__mm6Debug.startGame('normal',[0])`);
  await api.waitFor('!!window.__mm6State() && window.__mm6State().world.count>0', 8000);
  await api.sleep(250);

  const swordUid = await api.ev(`window.__mm6Debug.addItemBySpec(${JSON.stringify(SWORD)})`);
  const armorUid = await api.ev(`window.__mm6Debug.addItemBySpec(${JSON.stringify(ARMOR)})`);
  await api.ev(`window.__mm6Debug.toggleInventory(true); true`);
  await api.sleep(220);

  async function cell(uid) {
    return api.ev(`(()=>{const b=document.querySelector('.invCell[data-uid="${uid}"]');
      if(!b) return null; const r=b.getBoundingClientRect();
      return {x:r.left+r.width/2,y:r.top+r.height/2,w:r.width,h:r.height};})()`);
  }
  async function hover(uid) {
    await api.ev(`(()=>{const b=document.querySelector('.invCell[data-uid="${uid}"]');
      b.dispatchEvent(new MouseEvent('mouseenter',{bubbles:false})); return true;})()`);
    await api.sleep(80);
  }
  async function click(uid) {
    const p = await cell(uid);
    if(!p) return false;
    await api.ev(`(()=>{const b=document.querySelector('.invCell[data-uid="${uid}"]');
      b.click(); return true;})()`);
    await api.sleep(100);
    return true;
  }
  async function card() {
    return api.ev(`(()=>{const d=document.getElementById('invDetail');
      const c=d&&d.querySelector('[data-item-card]');
      if(!c) return null;
      return {
        mode:c.dataset.itemCard,
        stats:[...c.querySelectorAll('[data-stat]')].map(s=>s.dataset.stat),
        values:[...c.querySelectorAll('[data-stat] b')].map(s=>s.textContent),
        school:(c.querySelector('[data-card-school]')||{}).textContent||null,
        set:(c.querySelector('[data-card-set]')||{}).textContent||null,
        durability:(c.querySelector('[data-card-durability]')||{}).textContent||null,
        load:(c.querySelector('[data-card-load]')||{}).textContent||null,
        note:(c.querySelector('[data-card-note]')||{}).textContent||null,
        action:(c.querySelector('[data-card-action]')||{}).textContent||null,
        text:d.textContent
      };})()`);
  }

  api.check('в инвентаре две карточки-цели', !!swordUid && !!armorUid && !!(await cell(swordUid)) && !!(await cell(armorUid)),
    JSON.stringify({ swordUid, armorUid }));

  // Наведение — краткая карточка с четырьмя основными строками.
  await hover(swordUid);
  const hint = await card();
  api.check('наведение даёт краткую карточку', !!hint && hint.mode === 'hint', JSON.stringify(hint));
  api.check('основные строки: Урон, Вес, Скорость, Тир',
    !!hint && ['Урон', 'Вес', 'Скорость', 'Тир'].every(k => hint.stats.includes(k)),
    JSON.stringify(hint && hint.stats));
  api.check('краткая карточка не показывает второстепенные строки',
    !!hint && !hint.school && !hint.set && !hint.durability && !hint.load,
    JSON.stringify(hint && { school: hint.school, set: hint.set, durability: hint.durability, load: hint.load }));

  // Нажатие — полная карточка со школой, набором, прочностью и нагрузкой.
  await click(swordUid);
  const full = await card();
  api.check('нажатие открывает полную карточку', !!full && full.mode === 'full', JSON.stringify(full));
  api.check('полная карточка: школа, набор и прочность',
    !!full && /Огонь/.test(full.school || '') && /Огонь/.test(full.school || '') &&
    !!full.set && /./.test(full.set) && !!full.durability && /./.test(full.durability),
    JSON.stringify(full && { school: full.school, set: full.set, durability: full.durability }));
  api.check('нагрузка подписана «нагрузка X/Y», без «после надевания»',
    !!full && /^нагрузка\s+\d+(?:[.,]\d+)?\/\d+/.test(full.load || '') &&
    !/после надевания/.test(full.text || ''),
    JSON.stringify(full && { load: full.load, text: full.text }));
  api.check('полная карточка предлагает действие «Надеть»', !!full && full.action === 'Надеть',
    JSON.stringify(full && full.action));

  // Повторное нажатие закрывает карточку.
  await click(swordUid);
  api.check('повторное нажатие скрывает карточку', !(await card()), JSON.stringify(await card()));

  // Кнопка «Надеть» надевает предмет и закрывает карточку.
  await click(swordUid);
  await api.ev(`document.querySelector('#invDetail [data-card-action="Надеть"]').click()`);
  await api.sleep(160);
  const equipped = await api.ev(`window.__mm6State().party[0].equip.weapon===${JSON.stringify(swordUid)}`);
  api.check('кнопка «Надеть» экипирует предмет и закрывает карточку',
    equipped === true && !(await card()), JSON.stringify({ equipped, card: await card() }));

  // Тяжёлая броня: в полной карточке есть предупреждение о провале магии.
  await click(armorUid);
  const armorCard = await card();
  api.check('полная карточка брони показывает защиту, вес, скорость и тир',
    !!armorCard && ['Защита', 'Вес', 'Скорость', 'Тир'].every(k => armorCard.stats.includes(k)) &&
    /^\+?9$/.test(armorCard.values[armorCard.stats.indexOf('Защита')] || ''),
    JSON.stringify(armorCard && { stats: armorCard.stats, values: armorCard.values }));
  api.check('подсказка о провале магии в металле видна в карточке',
    !!armorCard && /Провал магии в металле:\s*\d+%/.test(armorCard.note || ''),
    JSON.stringify(armorCard && armorCard.note));
  await click(armorUid);

  // Использование травы закрывает карточку и убирает предмет.
  const herbUid = await api.ev(`window.__mm6Debug.addItemBySpec({type:'herb',name:'Карточная трава',
    icon:'🌿',effect:'hp',value:5,count:1,cost:0,sell:0})`);
  await api.ev(`window.__mm6Debug.toggleInventory(true); true`);
  await api.sleep(150);
  await click(herbUid);
  const herbCard = await card();
  api.check('карточка травы открывается и предлагает «Использовать»',
    !!herbCard && herbCard.action === 'Использовать', JSON.stringify(herbCard));
  await api.ev(`document.querySelector('#invDetail [data-card-action="Использовать"]').click()`);
  await api.sleep(160);
  const herbGone = await api.ev(`!window.__mm6State().bag.some(i=>i.uid===${JSON.stringify(herbUid)})`);
  api.check('использование закрывает карточку и убирает предмет',
    herbGone === true && !(await card()), JSON.stringify({ herbGone, card: await card() }));

  api.check('консоль без ошибок', api.consoleErrors.length === 0, JSON.stringify(api.consoleErrors));
  api.check('нет 4xx/5xx', api.badResponses.length === 0, JSON.stringify(api.badResponses));
});
