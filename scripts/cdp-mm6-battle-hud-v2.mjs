// Часть 2: компактное окно состояния игры и возвращённая сводная панель врага.
// Одна панель слева, три крупных портрета героев внизу справа, очередь под панелью.
// Запуск: node scripts/cdp-mm6-battle-hud-v2.mjs
import { runCdp } from './cdp-lib.mjs';

runCdp('BATTLE HUD PART 2', async api => {
  await api.startGame();
  await api.sleep(200);

  const state = await api.ev(`(()=>{const w=window.__mm6Debug.mapStateWindowReport(),g=window.__mm6State();
    return {w,turn:g.world.turn,gold:g.gold,hero:document.getElementById('heroName').value};})()`);
  api.check('вместо окна героя слева — окно состояния 214×56',
    !!state.w && state.w.panel.w === 214 && state.w.panel.h === 56 && state.w.panel.x === 10,
    JSON.stringify(state.w && state.w.panel));
  api.check('в окне состояния есть локация, ход, золото отряда и цель',
    !!state.w && !!state.w.place && /\d+\/\d+/.test(state.w.place) &&
    state.w.turn === state.turn && state.w.gold === state.gold &&
    !!state.w.objective && !state.w.place.includes(state.hero),
    JSON.stringify(state));

  await api.ev(`(()=>{const list=['Черт','Скелет','Зелёный Паук'].map(name=>({name,alive:true,hp:100,maxHp:100,
    atk:3,defVal:2,speed:3,def:{},gold:[0,0]}));
    window.__mm6Debug.startBattle(list);return true;})()`);
  await api.waitFor(`(()=>{const b=window.__mm6State()&&window.__mm6State().battle;
    return !!b&&b.turn==='hero'&&!b.busy;})()`, 8000);
  await api.sleep(200);

  const hud = await api.ev('window.__mm6Debug.battleHudReport()');
  const queue = await api.ev('window.__mm6Debug.turnQueueReport()');
  const queueWidth = await api.ev(`document.getElementById('turnQueue').getBoundingClientRect().width`);
  api.check('карточки врагов слева не заходят на бейдж и показывают каждую группу',
    hud.enemyCards.length === 3 && hud.panel.x + hud.panel.w < hud.badge.x &&
    hud.enemyCards.every(c => c.w >= 108 && c.w <= 112 && c.h >= 82 && c.h <= 86 &&
      !!c.name && c.face) &&
    hud.enemyRows.length === 3 &&
    hud.enemyRows.every(r => !!r.name && /^\d+\/\d+$/.test(String(r.hp + '/' + r.maxHp))),
    JSON.stringify({ rows: hud.enemyRows, cards: hud.enemyCards.map(c => [c.w, c.h]),
      panel: hud.panel, badge: hud.badge }));
  api.check('очередь компактная, не более пяти строк и ниже окна врагов',
    queue.visible && queue.rows.length <= 5 && !!queue.more &&
    queue.rows.every(r => !!r.name) && queueWidth <= 96,
    JSON.stringify({ rows: queue.rows.length, more: queue.more, width: queueWidth }));

  const cards = await api.ev(`(()=>[...document.querySelectorAll('#party.in-battle .pcard')].map(c=>{
    const r=c.getBoundingClientRect(), q=n=>c.querySelector(n);
    return {hero:c.dataset.hero,class:c.dataset.class,
      face:q('.pface')?{src:q('.pface').getAttribute('src'),w:+q('.pface').getBoundingClientRect().width.toFixed(1)}:null,
      badge:q('.pemoji')?q('.pemoji').textContent:null,name:q('.pname')?q('.pname').textContent:null,
      nums:q('.nums')?q('.nums').textContent:null,bars:c.querySelectorAll('.pbar').length,
      h:+r.height.toFixed(1),bottom:+r.bottom.toFixed(1)};}))()`);
  api.check('три карточки: компактный портрет справа, значок класса, имя, HP/MP и полосы',
    cards.length === 3 && cards.every(c => c.face && /\/assets\/sprites\/portraits\//.test(c.face.src) &&
      c.face.w >= 18 && !!c.badge && !!c.name && /^\d+\/\d+\d+\/\d+$/.test(c.nums.replace(/\s/g,'')) &&
      c.bars === 2 && !!c.class),
    JSON.stringify(cards.map(c => ({ hero: c.hero, face: c.face, badge: c.badge, bars: c.bars, class: c.class }))));
  api.check('плашки героев 110×84px и прижаты к низу',
    cards.every(c => c.h >= 82 && c.h <= 86 && Math.abs(c.bottom - hud.party[0].bottom) <= 1),
    JSON.stringify(cards.map(c => ({ h: c.h, bottom: c.bottom }))));

  const statuses = await api.ev(`window.__mm6Debug.portraitReport().cards.map(c=>c.status)`);
  api.check('строка состояния содержит только состояние, без имени и класса',
    statuses.length === 3 && statuses.every(s => /^(Хорошее|Ранен|Тяжёло|Без сознания)$/.test(s || '')),
    JSON.stringify(statuses));
  api.check('имена героев отображаются в компактных карточках',
    hud.party.length === 3 && hud.party.every(c => !!c.name && c.name.length >= 3 &&
      !c.name.includes('…')),
    JSON.stringify(hud.party.map(c => ({ name: c.name, nameClipped: c.nameClipped,
      cardW: c.w, nameW: c.nameW, nameScroll: c.nameScroll }))));

  for (const [vw, vh] of [[800, 600], [1280, 720], [1024, 768]]) {
    await api.viewport(vw, vh); await api.sleep(120);
    const report = await api.ev('window.__mm6Debug.overlapReport()');
    const guarded = { turnQueue: 1, turnBadge: 1, logWindow: 1 };
    api.check('очередь не перекрывает врагов и HUD без наложений при ' + vw + '×' + vh,
      report.overlaps.every(o => !(o.a in guarded) && !(o.b in guarded)) &&
      ['enemyPanel', 'turnBadge', 'logWindow', 'turnQueue', 'party'].every(n =>
        report.rects.some(r => r.name === n)),
      JSON.stringify(report.overlaps));
  }
});
