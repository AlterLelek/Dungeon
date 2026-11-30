// Часть 1 [ГОБОРЕНО]: перерисованный бой — враги слева, три портрета героев внизу,
// одинаковые компактные плашки, без сводной панели и без самонаведения цели.
// Запуск: node scripts/cdp-mm6-battle-hud-part1.mjs
import { runCdp } from './cdp-lib.mjs';

runCdp('BATTLE HUD PART 1', async api => {
  await api.startGame();
  await api.sleep(150);
  await api.ev(`(()=>{const list=['Солдат Мыши','Волшебница Мыши','Король Мыши'].map(name=>({
    name,alive:true,hp:43,maxHp:43,atk:5,defVal:2,speed:3,def:{},gold:[0,0]}));
    window.__mm6Debug.startBattle(list); return true;})()`);
  await api.waitFor(`(()=>{const b=window.__mm6State()&&window.__mm6State().battle;
    return !!b&&b.turn==='hero'&&!b.busy;})()`, 8000);
  await api.sleep(150);

  const hud = await api.ev('window.__mm6Debug.battleHudReport()');
  const queue = await api.ev('window.__mm6Debug.turnQueueReport()');
  const target = await api.ev(`(()=>{const b=window.__mm6State()&&window.__mm6State().battle;
    return b?b.targetIdx:null;})()`);
  const queueWidth = await api.ev(`document.getElementById('turnQueue').getBoundingClientRect().width`);
  const ids = JSON.parse(await api.ev(`JSON.stringify({
    enemies:[...document.querySelectorAll('#enemyHud .ecard')].map(e=>({
      enemy:Number(e.dataset.enemy),bars:e.querySelectorAll('.pbar').length,
      hp:!!e.querySelector('.pbar i'),mp:!!e.querySelector('.pbar.mp i')})),
    heroes:[...document.querySelectorAll('#party.in-battle .pcard')].map(e=>{
      const card=e.getBoundingClientRect(), f=e.querySelector('.pface').getBoundingClientRect();
      return {bars:e.querySelectorAll('.pbar').length,faceRight:f.x>=card.x+card.width/2,
        hp:!!e.querySelector('.pbar i'),mp:!!e.querySelector('.pbar.mp i')};})
  })`));

  api.check('сводной панели врага больше нет, каждый враг получил свою плашку',
    hud.enemyCards.length === 3 && ids.enemies.length === 3 && hud.panel && hud.panel.w < 270,
    JSON.stringify({ cards: hud.enemyCards.length, panel: hud.panel }));
  api.check('враги и герои одинакового размера и меньше старых плашек',
    hud.party.length === 3 && hud.enemyCards.length === 3 &&
    hud.party.every(c => c.w >= 80 && c.w <= 90 && c.h >= 36 && c.h <= 44) &&
    hud.enemyCards.every(c => c.w >= 80 && c.w <= 90 && c.h >= 36 && c.h <= 44) &&
    hud.party[0].w === hud.enemyCards[0].w && hud.party[0].h === hud.enemyCards[0].h,
    JSON.stringify({ heroes: hud.party.map(c => [c.w, c.h]), enemies: hud.enemyCards.map(c => [c.w, c.h]) }));
  api.check('в плашке врага — SVG-портрет, полное имя и HP/MP с полосами',
    hud.enemyCards.every((c, i) => c.face && c.name && c.name.length >= 3 && !c.nameClipped &&
      /^\d+\/\d+$/.test(String(c.hpText)) && /^\d+\/\d+$/.test(String(c.mpText)) && c.name ===
        ['Солдат Мыши', 'Волшебница Мыши', 'Король Мыши'][i]) &&
    ids.enemies.every(e => e.bars === 2 && e.hp && e.mp),
    JSON.stringify(hud.enemyCards));
  api.check('три портрета героев стоят внизу, лицо справа, имя не обрезается',
    hud.party.every(c => !!c.name && c.name.length >= 3 && !c.name.includes('…') && !c.nameClipped) &&
    ids.heroes.every(h => h.bars === 2 && h.faceRight && h.hp && h.mp),
    JSON.stringify({ party: hud.party, heroes: ids.heroes }));
  api.check('очередь — компактный вертикальный список до пяти строк под врагами',
    queue.visible && queue.rows.length <= 5 && queue.rows.every(r => !!r.name) &&
    queueWidth <= 96 && queue.rows.every((r, i) => !i || r.y >= queue.rows[i - 1].y),
    JSON.stringify({ rows: queue.rows.length, y: queue.rows.map(r => r.y) }));
  api.check('новый бой и после смерти врага не выбирают цель автоматически',
    target === -1, JSON.stringify({ target }));

  for (const [vw, vh] of [[800, 600], [1280, 720], [1024, 768], [640, 900]]) {
    await api.viewport(vw, vh); await api.sleep(120);
    const report = await api.ev('window.__mm6Debug.overlapReport()');
    api.check('перерисованный HUD без наложений при ' + vw + '×' + vh,
      report.overlaps.length === 0 &&
      ['enemyPanel', 'turnBadge', 'logWindow', 'turnQueue', 'party'].every(n =>
        report.rects.some(r => r.name === n)),
      JSON.stringify(report.overlaps));
  }
});
