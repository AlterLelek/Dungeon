// Часть 1 новой ПАРТИИ: эффекты школ оружия поверх формулы max(1, attack − defense) при попадании.
// Огонь поджигает, Тьма высасывает HP, Свет бьёт нежить, Вода замедляет,
// Земля оглушает, Ветер даёт крит. Грейды масштабируют силу, лог и вспышка
// окрашены цветом школы. Запуск: node scripts/cdp-mm6-school-effects.mjs
import { runCdp } from './cdp-lib.mjs';

const FLAME = {
  type: 'weapon', name: 'Волшебный меч огня', damage: 10, dmg: 10, baseDmg: 10,
  tier: 6, grade: 'master', schools: ['flame'], wkind: 'sword', set: 'warrior',
  cost: 12, sell: 7, weight: 4, icon: '⚔', id: 'test_flame_sword'
};
const WEAPONS = {
  flame: FLAME,
  dark: { ...FLAME, name: 'Тёмный топор крови', schools: ['dark'], wkind: 'axe', weight: 6, id: 'test_dark_axe' },
  water: { ...FLAME, name: 'Ледяной топор', schools: ['water'], wkind: 'axe', id: 'test_water_axe' },
  earth: { ...FLAME, name: 'Каменный молот', schools: ['earth'], wkind: 'mace', id: 'test_earth_mace' },
  wind: { ...FLAME, name: 'Ветряной кинжал', schools: ['wind'], wkind: 'dagger', id: 'test_wind_dagger' },
  light: { ...FLAME, name: 'Святой меч', schools: ['light'], wkind: 'sword', id: 'test_light_sword' }
};

runCdp('SCHOOL EFFECTS PART 1', async api => {
  await api.startGame();
  await api.ev(`Math.random=()=>0.5; window.__mm6Debug.startGame('normal',[0])`);
  await api.waitFor('!!window.__mm6State() && window.__mm6State().world.count>0', 8000);
  await api.sleep(300);

  async function battle(enemyName, hp = 5000) {
    await api.ev(`window.__mm6Debug.closeBattle(); true`);
    await api.sleep(80);
    await api.ev(`(()=>{window.__mm6Debug.startBattle([{name:${JSON.stringify(enemyName)},
      alive:true,hp:${hp},maxHp:${hp},atk:1,defVal:0,speed:1,def:{},gold:[0,0]}]);
      const b=window.__mm6State().battle;
      if(b){b.battleMode='duel';b.duel={heroIdx:b.heroIdx,enemyIdx:0,initiator:'hero'};}
      return true;})()`);
    await api.waitFor(`(()=>{const b=window.__mm6State()&&window.__mm6State().battle;
      return !!b&&b.turn==='hero'&&!b.busy;})()`, 8000);
    await api.sleep(120);
  }
  async function equip(spec) {
    const uid = await api.ev(`window.__mm6Debug.addItemBySpec(${JSON.stringify(spec)})`);
    const ok = await api.ev(`window.__mm6Debug.equipByUid(${JSON.stringify(uid)},'weapon')`);
    await api.sleep(60);
    return { uid, ok };
  }
  async function attackReport() {
    await api.ev('window.__mm6Debug.heroAttack(); true');
    await api.sleep(220);
    return api.ev('window.__mm6Debug.schoolCombatReport()');
  }

  // Огонь: урон сверх формулы, поджог, лог и вспышка цветом школы.
  const flameEquip = await equip(FLAME);
  await battle('Скелет');
  const flameBefore = await api.ev(`(()=>{const g=window.__mm6State();
    return {hp:g.battle.enemies[0].hp,heroHp:g.party[0].hp};})()`);
  const flame = await attackReport();
  const flameEnemy = flame.enemies[0];
  const flameBase = Math.max(1, flame.attack);
  api.check('Огонь — «Волшебный меч огня» даёт эффект поверх max(1, attack − defense)',
    flameEquip.ok && flame.weapon === 'Волшебный меч огня' &&
    flame.schools.length === 1 && flame.schools[0].id === 'flame' &&
    flame.schools[0].power >= 1 &&
    flame.lastHit && flame.lastHit.base === flameBase &&
    flame.lastHit.schoolBonus === flame.schools[0].power &&
    flame.lastHit.final === flameBase + flame.lastHit.schoolBonus &&
    flameEnemy.hp === Math.round(flameBefore.hp - flame.lastHit.final),
    JSON.stringify({ weapon: flame.weapon, attack: flame.attack, lastHit: flame.lastHit,
      before: flameBefore.hp, after: flameEnemy.hp }));
  api.check('Огонь — цель горит, лог и вспышка окрашены школой',
    flameEnemy.burn > 0 && flameEnemy.burnTurns > 0 &&
    await api.ev(`window.__mm6Debug.audioPart8Report().fx.lastFlash`) === 'flame' &&
    await api.ev(`window.__mm6State().battle.log.some(e=>/Школа Огонь/.test(e.text)&&/поджог/i.test(e.text))`),
    JSON.stringify({ burn: flameEnemy.burn, turns: flameEnemy.burnTurns,
      flash: await api.ev(`window.__mm6Debug.audioPart8Report().fx.lastFlash`) }));

  // Тьма: «Тёмный топор крови» лечит героя на силу эффекта.
  const darkEquip = await equip(WEAPONS.dark);
  await battle('Волк');
  await api.ev('window.__mm6Debug.setHeroHp(0,20)');
  const darkBefore = await api.ev(`window.__mm6State().party[0].hp`);
  const dark = await attackReport();
  const darkHero = await api.ev(`window.__mm6State().party[0].hp`);
  api.check('Тьма — «Тёмный топор крови» высасывает жизнь в HP героя',
    darkEquip.ok && /Тёмный топор крови/.test(dark.weapon || '') &&
    dark.schools.some(s => s.id === 'dark' && s.power >= 1) &&
    dark.lastHit && dark.lastHit.schoolBonus >= 1 &&
    darkHero === darkBefore + dark.lastHit.schoolBonus &&
    await api.ev(`window.__mm6State().battle.log.some(e=>/вытянул/i.test(e.text))`),
    JSON.stringify({ weapon: dark.weapon, before: darkBefore, after: darkHero,
      bonus: dark.lastHit && dark.lastHit.schoolBonus, schools: dark.schools }));

  // Свет: бонус только против нежити.
  await equip(WEAPONS.light);
  await battle('Скелет');
  const lightUndead = await attackReport();
  api.check('Свет — по нежити даёт дополнительный урон',
    lightUndead.schools.some(s => s.id === 'light' && s.power >= 1) &&
    lightUndead.lastHit.schoolBonus >= 1 && lightUndead.enemies[0].undead,
    JSON.stringify({ bonus: lightUndead.lastHit && lightUndead.lastHit.schoolBonus,
      effects: lightUndead.lastHit && lightUndead.lastHit.effects }));
  await battle('Волк');
  const lightLiving = await attackReport();
  api.check('Свет — по живому цель не получает бонусного урона',
    lightLiving.lastHit.schoolBonus === 0 && !lightLiving.enemies[0].undead,
    JSON.stringify({ bonus: lightLiving.lastHit && lightLiving.lastHit.schoolBonus,
      effects: lightLiving.lastHit && lightLiving.lastHit.effects }));

  // Вода: замедление цели.
  await equip(WEAPONS.water);
  await battle('Волк');
  const water = await attackReport();
  api.check('Вода — замедляет цель',
    water.schools.some(s => s.id === 'water' && s.power >= 1) &&
    water.enemies[0].slow > 0,
    JSON.stringify({ schools: water.schools, slow: water.enemies[0].slow }));

  // Земля: отбрасывание и оглушение.
  await equip(WEAPONS.earth);
  await battle('Волк');
  const earth = await attackReport();
  api.check('Земля — отбрасывает и оглушает цель',
    earth.schools.some(s => s.id === 'earth' && s.power >= 1) &&
    earth.enemies[0].stun > 0,
    JSON.stringify({ schools: earth.schools, stun: earth.enemies[0].stun }));

  // Ветер: критический удар.
  await equip(WEAPONS.wind);
  await battle('Волк');
  const wind = await attackReport();
  api.check('Ветер — даёт критический удар поверх формулы',
    wind.schools.some(s => s.id === 'wind' && s.power >= 1) &&
    wind.lastHit.crit === true && wind.lastHit.schoolBonus >= 1,
    JSON.stringify({ schools: wind.schools, crit: wind.lastHit && wind.lastHit.crit,
      bonus: wind.lastHit && wind.lastHit.schoolBonus }));

  // Грейды: ученик слабее мастера, мастер слабее эксперта.
  const grades = await api.ev(`(()=>{const w=t=>({type:'weapon',tier:t,schools:['flame'],damage:100});
    return [3,6,8].map(t=>window.__mm6Debug.schoolPower(w(t),'flame',100));})()`);
  api.check('Грейды — ученик < мастер < эксперт',
    grades.length === 3 && grades[0] < grades[1] && grades[1] < grades[2] &&
    grades[0] >= 10 && grades[0] <= 20 && grades[1] >= 25 && grades[1] <= 35 &&
    grades[2] >= 40 && grades[2] <= 60,
    JSON.stringify(grades));

  // Минимальный урон 1 при попадании: attack > defense — точная разница,
  // attack < defense — 1, школы и крит добавляются поверх минимума 1.
  const PLAIN = { ...FLAME, name: 'Простой меч', schools: [], tier: 1, id: 'test_plain_sword' };
  const plainEquip = await equip(PLAIN);
  await battle('Волк');
  const plainBefore = await api.ev(`window.__mm6State().battle.enemies[0].hp`);
  const plain = await attackReport();
  api.check('попадание attack > defense — урон равен attack − defense',
    plainEquip.ok && plain.lastHit && plain.lastHit.raw > plain.lastHit.defense &&
    plain.lastHit.base === plain.lastHit.raw - plain.lastHit.defense &&
    plain.lastHit.base > 1 && plain.lastHit.final === plain.lastHit.base &&
    plain.lastHit.schoolBonus === 0 &&
    plain.enemies[0].hp === Math.round(plainBefore - plain.lastHit.final),
    JSON.stringify({ attack: plain.attack, lastHit: plain.lastHit,
      before: plainBefore, after: plain.enemies[0].hp }));

  await battle('Волк');
  await api.ev(`(()=>{window.__mm6State().battle.enemies[0].defVal=9999; return true;})()`);
  const minBefore = await api.ev(`window.__mm6State().battle.enemies[0].hp`);
  const minHit = await attackReport();
  const heroAfterHit = await api.ev(`(()=>{const g=window.__mm6State();
    return {hp:g.party[0].hp,defense:window.__mm6Debug.setReport()[0].defense};})()`);
  api.check('попадание attack < defense даёт минимум 1 и уменьшает HP',
    minHit.lastHit && minHit.lastHit.raw < minHit.lastHit.defense &&
    minHit.lastHit.base === 1 && minHit.lastHit.final === 1 &&
    minHit.enemies[0].hp === Math.round(minBefore - 1),
    JSON.stringify({ attack: minHit.attack, lastHit: minHit.lastHit,
      before: minBefore, after: minHit.enemies[0].hp }));

  const armorUid = await api.ev(`window.__mm6Debug.addItemBySpec({type:'armor',name:'Тестовый панцирь',
    armorDef:50,baseArmor:50,slot:'body',dir:'def',quality:1,set:'any',weight:8,icon:'🛡'})`);
  const armorOk = await api.ev(`window.__mm6Debug.equipByUid(${JSON.stringify(armorUid)},'body')`);
  await api.sleep(650);
  const reply = await api.ev(`(()=>{const g=window.__mm6State(),b=g.battle;
    return {hp:g.party[0].hp,defense:window.__mm6Debug.setReport()[0].defense,
      lastHit:b&&b.lastHit?{...b.lastHit}:null};})()`);
  api.check('ответ врага при attack < defense даёт минимум 1 и уменьшает HP героя',
    armorOk && reply.defense > 1 && reply.lastHit &&
    reply.lastHit.attacker === 'Волк' && reply.lastHit.raw < reply.lastHit.defense &&
    reply.lastHit.base === 1 && reply.lastHit.final === 1 &&
    reply.hp === heroAfterHit.hp - 1,
    JSON.stringify({ armorOk, defense: reply.defense, before: heroAfterHit.hp,
      after: reply.hp, lastHit: reply.lastHit }));

  await equip(WEAPONS.wind);
  await battle('Волк');
  await api.ev(`(()=>{window.__mm6State().battle.enemies[0].defVal=9999; return true;})()`);
  const windMin = await attackReport();
  api.check('школы и крит добавляются поверх минимального урона 1',
    windMin.lastHit && windMin.lastHit.base === 1 && windMin.lastHit.crit === true &&
    windMin.lastHit.schoolBonus >= 1 &&
    windMin.lastHit.final === 1 + windMin.lastHit.schoolBonus,
    JSON.stringify({ attack: windMin.attack, lastHit: windMin.lastHit }));

  api.check('консоль без ошибок', api.consoleErrors.length === 0, JSON.stringify(api.consoleErrors));
  api.check('нет 4xx/5xx', api.badResponses.length === 0, JSON.stringify(api.badResponses));
});
