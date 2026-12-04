// Часть 1 [ОБНОВЛЕНО]: прежняя сводная панель врага на canvas, но с расширенными
// данными; крупные портреты отряда стоят справа внизу; первый враг выбирается целью сразу.
// Запуск: node scripts/cdp-mm6-battle-hud-part1.mjs
import { runCdp } from './cdp-lib.mjs';

runCdp('BATTLE HUD PART 1', async api => {
  await api.startGame();
  await api.sleep(150);
  await api.ev(`(()=>{const list=['Солдат Мыши','Волшебница Мыши','Король Мыши'].map(name=>({
    name,alive:true,hp:43,maxHp:43,atk:5,defVal:2,speed:3,level:2,def:{},gold:[0,0]}));
    window.__mm6Debug.startBattle(list); return true;})()`);
  await api.waitFor(`(()=>{const b=window.__mm6State()&&window.__mm6State().battle;
    return !!b&&b.turn==='hero'&&!b.busy;})()`, 8000);
  await api.sleep(180);

  const hud = await api.ev('window.__mm6Debug.battleHudReport()');
  const queue = await api.ev('window.__mm6Debug.turnQueueReport()');
  const target = await api.ev(`(()=>{const b=window.__mm6State()&&window.__mm6State().battle;
    return b?b.targetIdx:null;})()`);
  const ids = JSON.parse(await api.ev(`JSON.stringify({
    heroes:[...document.querySelectorAll('#party.in-battle .pcard')].map(e=>{
      const card=e.getBoundingClientRect(), f=e.querySelector('.pface').getBoundingClientRect();
      return {bars:e.querySelectorAll('.pbar').length,faceRight:f.x>=card.x+card.width/2,
        faceW:+f.width.toFixed(1),hp:!!e.querySelector('.pbar i'),mp:!!e.querySelector('.pbar.mp i')};})
  })`));

  api.check('карточки врагов — по одной на монстра, слева от бейджа хода',
    hud.enemyCards.length === 3 &&
    hud.enemyCards.every(c => c.w >= 140 && c.w <= 152 && c.h >= 80 && c.h <= 90 &&
      !!c.name && c.face) &&
    hud.panel.x + hud.panel.w < hud.badge.x && hud.enemyRect.w > 0,
    JSON.stringify({ cards: hud.enemyCards.map(c => [c.w, c.h, c.name]), panel: hud.panel,
      badge: hud.badge, enemyRect: hud.enemyRect }));
  api.check('имя и HP в панели не перекрываются и показывают всю группу',
    hud.nameHp && /Солдат Мыши/.test(String(hud.nameHp.fullName)) &&
    /Волшебница Мыши/.test(String(hud.nameHp.fullName)) &&
    /Король Мыши/.test(String(hud.nameHp.fullName)) &&
    /^\d+\/\d+$/.test(String(hud.nameHp.hp)) && !hud.nameHp.overlap && hud.label === hud.nameHp.fullName,
    JSON.stringify(hud.nameHp));
  api.check('панель показывает атаку, защиту, скорость, уровень и живых',
    /АТК\s*\d+/.test(hud.details) && /ЗАЩ\s*\d+/.test(hud.details) &&
    /СКОР\s*\d+/.test(hud.details) && /Ур\s*\d+/.test(hud.summary) &&
    /Живых\s*3\/3/.test(hud.summary) && /Резерв/.test(hud.summary),
    JSON.stringify({ details: hud.details, summary: hud.summary }));
  api.check('по каждому врагу есть имя и полоса HP',
    hud.enemyRows.length === 3 && hud.enemyRows.every(r =>
      !!r.name && /^\d+\/\d+$/.test(String(r.hp + '/' + r.maxHp)) && r.atk > 0 && r.def >= 0),
    JSON.stringify(hud.enemyRows));
  api.check('три крупных портрета героев стоят внизу, лицо справа',
    hud.party.length === 3 && hud.party.every(c => c.w >= 140 && c.w <= 152 &&
      c.h >= 80 && c.h <= 90 && !!c.name && !c.nameClipped) &&
    ids.heroes.every(h => h.bars === 2 && h.faceRight && h.faceW >= 40 && h.hp && h.mp),
    JSON.stringify({ party: hud.party.map(c => [c.w, c.h]), heroes: ids.heroes }));
  api.check('очередь — компактный вертикальный список до пяти строк под панелью',
    queue.visible && queue.rows.length <= 5 && queue.rows.every(r => !!r.name) &&
    queueWidthOk(await api.ev(`document.getElementById('turnQueue').getBoundingClientRect().width`)) &&
    queue.rows.every((r, i) => !i || r.y >= queue.rows[i - 1].y),
    JSON.stringify({ rows: queue.rows.length, y: queue.rows.map(r => r.y) }));
  api.check('новый бой сразу выбирает первого врага целью',
    target === 0, JSON.stringify({ target }));

  const layout = await api.ev(`(()=>{const m=window.__mm6Debug.mechanicsReport(),
    h=window.__mm6Debug.battleHudReport();
    return {heroes:m.heroPoints,msg:h.msg};})()`);
  const heroX = layout.heroes.map(p => p.x), heroY = layout.heroes.map(p => p.y);
  const rise = Math.max(...heroY) - Math.min(...heroY);
  api.check('отряд идёт от центра низа к правому краю вверх на 20–30% высоты',
    Math.abs(heroX[0] - 320) < 1 && heroX[2] > heroX[0] + 150 &&
    heroY[0] > heroY[1] && heroY[1] > heroY[2] &&
    rise >= 72 && rise <= 108,
    JSON.stringify({ heroX, heroY, rise }));
  api.check('окно лога ниже фигур и опущено больше четверти поля',
    layout.msg.y >= Math.max(...heroY) + 6 && layout.msg.y - 178 >= 90,
    JSON.stringify({ msgY: layout.msg.y, lowestHeroY: Math.max(...heroY) }));

  // На узком экране карточки отряда занимают нижнюю полосу, поэтому наложение
  // тоста и Dock-панелей допустимо только если оно не задевает панель врага/очередь.
  await api.viewport(800, 600); await api.sleep(120);
  const narrow = await api.ev('window.__mm6Debug.overlapReport()');
  api.check('основные окна HUD стоят без наложений при 800×600',
    narrow.overlaps.every(o => !(o.a in { turnQueue: 1, turnBadge: 1, logWindow: 1 }) &&
      !(o.b in { turnQueue: 1, turnBadge: 1, logWindow: 1 })) &&
    ['enemyPanel', 'turnBadge', 'logWindow', 'turnQueue', 'party'].every(n =>
      narrow.rects.some(r => r.name === n)),
    JSON.stringify(narrow.overlaps));
  for (const [vw, vh] of [[1280, 720], [1024, 768]]) {
    await api.viewport(vw, vh); await api.sleep(120);
    const report = await api.ev('window.__mm6Debug.overlapReport()');
    api.check('возвращённый HUD без наложений при ' + vw + '×' + vh,
      report.overlaps.length === 0 &&
      ['enemyPanel', 'turnBadge', 'logWindow', 'turnQueue', 'party'].every(n =>
        report.rects.some(r => r.name === n)),
      JSON.stringify(report.overlaps));
  }

  // Портрет: лог поднят над карточками отряда, но стоит слева и не наезжает
  // на поднятую линию героев и очередь ходов.
  await api.touchViewport(390, 844); await api.sleep(180);
  const portrait = await api.ev(`(()=>{const m=window.__mm6Debug.mechanicsReport(),
    h=window.__mm6Debug.battleHudReport(),r=window.__mm6Debug.overlapReport();
    return {heroes:m.heroPoints,msg:h.msg,overlaps:r.overlaps};})()`);
  const heroBoxes = portrait.heroes.map(p => ({
    left: p.x - 28 * 0.7125, right: p.x + 28 * 0.7125,
    top: p.y - 76 * 0.7125, bottom: p.y }));
  const log = portrait.msg;
  const logHitsHero = heroBoxes.some(b =>
    b.right > log.x && b.left < log.x + log.w &&
    b.bottom > log.y && b.top < log.y + log.h);
  api.check('в портрете лог слева от героев и окна HUD не пересекаются',
    !logHitsHero && portrait.overlaps.length === 0 &&
    log.x + log.w < heroBoxes[0].left,
    JSON.stringify({ log, firstHeroLeft: heroBoxes[0].left, overlaps: portrait.overlaps }));
});

function queueWidthOk(width) { return width <= 120; }
