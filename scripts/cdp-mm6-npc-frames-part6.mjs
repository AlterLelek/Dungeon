// Часть 6: плавность жестов NPC (9–13 кадров вместо двух-трёх), флаг герольда
// и региональные акценты в 20 поселениях. Анимация отдельных SVG-частей идёт
// непрерывно, отключается настройкой и не перекрывает окна.
// Запуск: node scripts/cdp-mm6-npc-frames-part6.mjs
import { runCdp } from './cdp-lib.mjs';

const GESTURES = ['npcIdle', 'npcNod', 'npcHammer', 'npcCast', 'npcPresent', 'npcBeckon',
  'npcToast', 'npcBless', 'npcPoint', 'npcShrug', 'npcFlagArm', 'npcFlag'];
const KINDS = ['weapons', 'forge', 'magic', 'market', 'tavern', 'church', 'hall', 'house'];

await runCdp('NPC FRAMES PART 6', async api => {
  await api.startGame();
  await api.sleep(180);

  const frames = await api.ev('window.__mm6Debug.npcKeyframesReport()');
  api.check('каждый жест описан 9 и более кадрами для плавности',
    GESTURES.every(n => (frames[n] || 0) >= 9),
    JSON.stringify(GESTURES.map(n => [n, frames[n] || 0])));

  const base = await api.ev(`Object.fromEntries(${JSON.stringify(KINDS)}
    .map(k => [k, window.__mm6Debug.npcGestureFor(k)]))`);
  api.check('без указания поселения жесты остаются прежними',
    base.weapons === 'hammer' && base.forge === 'hammer' && base.magic === 'cast' &&
    base.market === 'beckon' && base.tavern === 'toast' && base.church === 'bless' &&
    base.hall === 'point' && base.house === 'shrug',
    JSON.stringify(base));

  const regions = await api.ev(`Array.from({length:20},(_,i)=>window.__mm6Debug.npcRegion(i))`);
  api.check('все 20 поселений разнесены по пять регионам с названиями',
    regions.length === 20 && regions.every(r => r.region && r.name && r.settlement) &&
    new Set(regions.map(r => r.region)).size === 5,
    JSON.stringify(regions.map(r => [r.index, r.settlement, r.region])));

  const hall = await api.ev(`Object.fromEntries([0,1,4,15,17,18].map(i=>[i,{
    region:window.__mm6Debug.npcRegion(i).region,
    gesture:window.__mm6Debug.npcGestureFor('hall',i),
    market:window.__mm6Debug.npcGestureFor('market',i)}]))`);
  api.check('герольд в городе развевает флаг, в деревне жестикулирует по-местному',
    hall[0].gesture === 'flag' && hall[17].gesture === 'flag' &&
    hall[1].gesture === 'point' && hall[4].gesture === 'beckon' &&
    hall[15].gesture === 'shrug' && hall[18].gesture === 'point' &&
    hall[0].market === 'present' && hall[4].market === 'beckon',
    JSON.stringify(hall));

  await api.ev(`window.__mm6Debug.npcSay('Герольд развевает флаг','Герольд','hall',{mapIndex:0});true`);
  await api.sleep(110);
  const first = await api.ev('window.__mm6Debug.npcStageReport()');
  api.check('флаг одновременно анимирует руку и полотнище в диалоге и в сцене',
    first.gesture === 'flag' && first.region === 'central' && first.regionName === 'Центр' &&
    first.flagGroups.length === 3 && first.animationNames.includes('npcFlagArm') &&
    first.flagAnimation === 'npcFlag' && first.world.flagAnimation === 'npcFlag' &&
    first.world.animationNames.includes('npcFlagArm'),
    JSON.stringify({ gesture: first.gesture, region: first.region, groups: first.flagGroups,
      dlg: first.animationNames, flag: first.flagAnimation, world: first.world.animationNames,
      worldFlag: first.world.flagAnimation }));

  await api.sleep(330);
  const second = await api.ev('window.__mm6Debug.npcStageReport()');
  api.check('флаг, как и другие жесты, реально идёт по времени',
    Number.isFinite(first.animationTime) && Number.isFinite(second.animationTime) &&
    second.animationTime > first.animationTime &&
    Number.isFinite(first.world.animationTime) && Number.isFinite(second.world.animationTime) &&
    second.world.animationTime > first.world.animationTime,
    JSON.stringify({ before: [first.animationTime, first.world.animationTime],
      after: [second.animationTime, second.world.animationTime] }));

  await api.ev(`window.__mm6Debug.forceShop('hall');true`);
  await api.sleep(80);
  const seller = await api.ev(`(()=>{const d=window.__mm6Debug;
    return {...d.shopSceneReport(),flag:d.npcStageReport().sellerFlagAnimation};})()`);
  api.check('продавец-герольд в лавке тоже держит развевающийся флаг',
    seller.kind === 'hall' && /gesture-flag/.test(seller.gesture || '') &&
    seller.flag === 'npcFlag',
    JSON.stringify({ kind: seller.kind, gesture: seller.gesture, flag: seller.flag }));

  await api.ev(`window.__mm6Debug.toggleShop(false);
    window.__mm6Debug.npcSay('Герольд указывает дорогу','Герольд','hall',{mapIndex:1});true`);
  await api.sleep(90);
  const village = await api.ev('window.__mm6Debug.npcStageReport()');
  api.check('в северной деревне герольд указывает дорогу без флага',
    village.gesture === 'point' && village.region === 'north' &&
    village.animationNames.includes('npcPoint') && village.flagAnimation === 'none',
    JSON.stringify({ gesture: village.gesture, region: village.region,
      anim: village.animationNames, flag: village.flagAnimation }));

  const overlap = await api.ev(`(()=>{const a=window.__mm6Debug.npcStageReport().rect,
    r=window.__mm6Debug.overlapReport();
    return {a,rects:r.rects.filter(x=>Math.min(a.x+a.w,x.x+x.w)-Math.max(a.x,x.x)>1 &&
      Math.min(a.y+a.h,x.y+x.h)-Math.max(a.y,x.y)>1)};})()`);
  api.check('диалог с плавной анимацией не перекрывает окна и плашки',
    overlap.rects.length === 0, JSON.stringify(overlap));

  await api.ev(`window.__mm6Debug.setSettings({npcGestures:false});
    window.__mm6Debug.npcSay('Жесты выключены','Герольд','hall',{mapIndex:0});true`);
  const off = await api.ev('window.__mm6Debug.npcStageReport()');
  api.check('выключение жестов останавливает и флаг',
    off.gesturesEnabled === false && off.flagAnimation === 'none' &&
    off.animationName === 'none' && off.world.flagAnimation === 'none' &&
    off.world.animationNames.every(n => n === 'none'),
    JSON.stringify({ enabled: off.gesturesEnabled, flag: off.flagAnimation,
      worldFlag: off.world.flagAnimation, anim: off.animationNames }));
  await api.ev('window.__mm6Debug.setSettings({npcGestures:true});true');
});
