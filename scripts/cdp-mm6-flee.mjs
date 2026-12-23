// CDP-проверка бегства из боя: кнопка «Бегство» и клавиша R в режимах grid и duel,
// успешный побег с фейдом и возвратом на карту, неудачный побег с ходом врага.
// Запуск: node scripts/cdp-mm6-flee.mjs
import { runCdp } from './cdp-lib.mjs';

const FLEE_OK_LOG = 'Побег удался';
const FLEE_LEAVE_LOG = 'Отряд отступил. Враги остались на карте.';
const FLEE_FAIL_LOG = 'Не удалось сбежать';
const FLEE_REGEN_LOG = 'Отступил. Реген блокирован на ';
const FLEE_REGEN_TURNS = 10;
const FLEE_REGEN_LOG_TEXT = FLEE_REGEN_LOG + FLEE_REGEN_TURNS + ' ходов.';
const fledMark = n => 'Отступил: реген через ' + n + ' ходов';

const MAP_UI = `(()=>{
  const g=window.__mm6State(), m=window.__fleeMap, e=window.__fleeEnemy;
  const party=document.getElementById('party'), hud=document.getElementById('enemyHud'),
    tq=document.getElementById('turnQueue'), flee=document.getElementById('btnFlee'),
    attack=document.getElementById('btnAttack'), controls=document.getElementById('controls');
  return {battle:!!g.battle, msg:g.msg, pendingXp:Number(g.pendingXp)||0,
    ehp:e?Number(e.hp):null, einMap:!!(m&&e&&m.monsters.includes(e)), ealive:!!(e&&e.alive),
    ex:e?e.x:null, ey:e?e.y:null, exp:g.party.map(h=>Math.floor(h.exp||0)),
    partyClass:party.className, partyCards:party.querySelectorAll('.pcard').length,
    enemyHudClass:hud.className, enemyHudHtml:hud.innerHTML.length,
    queueClass:tq.className, queueHtml:tq.innerHTML.length,
    fleeDisabled:!!flee.disabled, fleeContext:flee.classList.contains('context-on'),
    attackContext:attack.classList.contains('context-on'),
    controlsHidden:controls.classList.contains('hidden'),
    turn:Math.floor(Number(g.world.turn)||0),
    fledUntil:Math.floor(Number(g.fledRegenBlockUntilTurn)||0),
    fledMarks:[...party.querySelectorAll('.pcard .pfled')].map(x=>x.textContent),
    hasFled:[...party.querySelectorAll('.pcard')].map(x=>x.classList.contains('has-fled')),
    historyHasLeave:Array.isArray(g.history)&&g.history.some(x=>String((x&&x.text)||x).includes(${JSON.stringify(FLEE_LEAVE_LOG)}))};
})()`;

runCdp('BATTLE FLEE', async api => {
  await api.viewport(1280, 860);
  await api.startGame();
  await api.ev(`window.__mm6Debug.startGame('normal',[0,1,2]); true`);
  await api.waitFor(`(()=>{const g=window.__mm6State();return !!g&&!!g.world&&g.party.length===3&&!g.battle;})()`, 10000);
  await api.sleep(120);

  const base = await api.ev(`(()=>{
    const g=window.__mm6State(), m=g.world.maps[g.world.current];
    const e=m.monsters.find(x=>x&&x.alive);
    if(!e) return {error:'нет живого врага на карте'};
    window.__fleeMap=m; window.__fleeEnemy=e;
    window.__fleeBase={x:e.x,y:e.y,name:e.name,hp:e.hp,
      party:g.party.map(h=>({name:h.def.name,exp:Math.floor(h.exp||0),level:h.level||1}))};
    return {ok:true,name:e.name,x:e.x,y:e.y,hp:e.hp,maxHp:e.maxHp,
      mapLength:m.monsters.length,party:g.party.map(h=>h.def.name)};
  })()`);
  api.check('на карте есть враг, отряд из трёх героев готов к бою',
    base.ok && base.party.length === 3 && base.mapLength >= 1,
    JSON.stringify(base));
  const baseExp = (await api.ev(`window.__fleeBase.party.map(h=>h.exp)`)) || [];

  async function setupBattle(mode) {
    const setup = await api.ev(`(()=>{
      const g=window.__mm6State(), d=window.__mm6Debug, e=window.__fleeEnemy, m=window.__fleeMap;
      if(!e||!m) return {error:'враг для проверки не найден'};
      if(g.battle) d.closeBattle();
      e.alive=true;
      const maxHp=Math.max(1,Number(e.maxHp)||100);
      e.maxHp=maxHp; e.hp=maxHp;
      const b=d.startBattle([e]);
      if(!b) return {error:'бой не начался'};
      window.__fleeBattle=b;
      g.party.forEach(h=>{h.hp=h.maxHp=100000;h.mp=h.maxMp=999;});
      return {ok:true,enemyIsMap:b.enemies[0]===e,name:e.name,party:g.party.map(h=>h.def.name)};
    })()`);
    if (!setup.ok) return setup;
    await api.waitFor(`(()=>{const b=window.__mm6State().battle;
      return !!b&&b===window.__fleeBattle&&!b.end&&b.turn==='hero'&&b.phase==='idle'&&
        !b.busy&&!b.attacking;})()`, 12000);
    const ready = await api.ev(`(()=>{
      const g=window.__mm6State(), b=g.battle;
      b.battleMode=${JSON.stringify(mode)};
      b.duel=${mode === 'duel' ? '{heroIdx:b.heroIdx,enemyIdx:0,initiator:"hero"}' : 'null'};
      b.phase='idle'; b.busy=false; b.attacking=false; b.targetIdx=0;
      b.pendingXp=500; g.pendingXp=500;
      const el=document.getElementById('btnFlee');
      return {ok:true,mode:b.battleMode,phase:b.phase,turn:b.turn,heroIdx:b.heroIdx,
        duel:!!b.duel,target:b.targetIdx,enemyHudShown:!document.getElementById('enemyHud').classList.contains('hidden'),
        queueShown:!document.getElementById('turnQueue').classList.contains('hidden'),
        partyInBattle:document.getElementById('party').classList.contains('in-battle'),
        fleeDisabled:!!el.disabled,fleeContext:el.classList.contains('context-on'),
        exp:g.party.map(h=>Math.floor(h.exp||0))};
    })()`);
    return Object.assign(setup, ready);
  }

  async function observeFade() {
    await api.ev(`(()=>{
      window.__fleeTrace=[]; window.__fleeObserve=true; window.__fleeT0=performance.now();
      const tick=()=>{
        if(!window.__fleeObserve) return;
        const g=window.__mm6State(), f=window.__mm6Debug.fadeReport();
        window.__fleeTrace.push({t:Math.round(performance.now()-window.__fleeT0),
          battle:!!(g&&g.battle),end:g&&g.battle?g.battle.end:null,
          alpha:f.alpha,dir:f.dir});
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick); return true;
    })()`);
  }

  async function trigger(control) {
    if (control === 'button') {
      const hit = await api.ev(`(()=>{const e=document.getElementById('btnFlee'),r=e.getBoundingClientRect();
        const x=r.left+r.width/2,y=r.top+r.height/2,t=document.elementFromPoint(x,y);
        return {x,y,hit:!!(t&&(t===e||e.contains(t))),disabled:!!e.disabled};})()`);
      await api.click(hit.x, hit.y);
      return hit;
    }
    await api.key('r');
    return {key:true};
  }

  async function runSuccess(mode, control) {
    const label = `побег (${mode}, ${control === 'button' ? 'кнопка «Бегство»' : 'клавиша R'})`;
    const ready = await setupBattle(mode);
    api.check(`${label}: бой готов, кнопка «Бегство» активна, вид ${mode}`,
      ready.ok && ready.mode === mode && ready.phase === 'idle' && ready.turn === 'hero' &&
      ready.duel === (mode === 'duel') && ready.enemyHudShown && ready.queueShown &&
      ready.partyInBattle && !ready.fleeDisabled && ready.fleeContext &&
      ready.exp.every((v, i) => v === baseExp[i]),
      JSON.stringify(ready));

    await observeFade();
    // Снимок состояния сразу после обработчика клика или клавиши — в том же событии,
    // чтобы проверка не зависела от скорости следующего кадра анимации.
    await api.ev(`(()=>{
      const snap=()=>{
        const g=window.__mm6State(), b=window.__fleeBattle;
        const turn=Math.floor(Number(g.world.turn)||0);
        const until=Math.floor(Number(g.fledRegenBlockUntilTurn)||0);
        window.__fleeImmediate={end:b.end,phase:b.phase,mode:b.battleMode,duel:b.duel,
          busy:!!b.busy,attacking:!!b.attacking,
          phaseTimerNull:b.phaseTimer==null,attackTimerNull:b.attackTimer==null,
          pendingXp:b.pendingXp,gamePendingXp:Number(g.pendingXp)||0,
          hp:g.party.map(h=>h.hp),hpMax:g.party.map(h=>h.maxHp),
          turn,until,regenLog:b.log.some(x=>x.text===${JSON.stringify(FLEE_REGEN_LOG_TEXT)}),
          logs:b.log.map(x=>x.text),fade:window.__mm6Debug.fadeReport(),
          enemyHudHidden:document.getElementById('enemyHud').classList.contains('hidden'),
          queueHidden:document.getElementById('turnQueue').classList.contains('hidden')};
      };
      window.__fleeImmediate=null;
      window.__fleeSnapAfter=()=>{ snap(); };
      if(${JSON.stringify(control)}==='button')
        document.getElementById('btnFlee').addEventListener('click',window.__fleeSnapAfter,{once:true});
      else window.addEventListener('keydown',window.__fleeSnapAfter,{once:true});
      return true;
    })()`);
    await api.ev(`window.__origRandom=Math.random; Math.random=()=>0.1; true`);
    const hit = await trigger(control);
    const immediate = await api.ev(`(()=>{
      Math.random=window.__origRandom;
      window.removeEventListener('keydown',window.__fleeSnapAfter);
      return window.__fleeImmediate;
    })()`);
    const clickedOk = control !== 'button' || (hit.hit && !hit.disabled);
    api.check(`${label}: b.end = flee, фаза idle, режим grid, таймеры очищены, опыт обнулён,
        штраф 30% и блок регена на 10 ходов`,
      clickedOk && !!immediate && immediate.end === 'flee' && immediate.phase === 'idle' &&
      immediate.mode === 'grid' && immediate.duel === null &&
      immediate.phaseTimerNull && immediate.attackTimerNull &&
      immediate.pendingXp === 0 && immediate.gamePendingXp === 0 &&
      immediate.hp.some((v, i) => v < immediate.hpMax[i]) &&
      immediate.until === immediate.turn + FLEE_REGEN_TURNS && immediate.regenLog === true &&
      immediate.fade.dir === 1 && immediate.fade.pendingBlack,
      JSON.stringify({hit, immediate}));
    api.check(`${label}: в логе «${FLEE_OK_LOG}», «${FLEE_LEAVE_LOG}» и «${FLEE_REGEN_LOG_TEXT}»`,
      !!immediate && immediate.logs.some(x => x.includes(FLEE_OK_LOG)) &&
      immediate.logs.some(x => x.includes(FLEE_LEAVE_LOG)) &&
      immediate.logs.some(x => x === FLEE_REGEN_LOG_TEXT) &&
      immediate.enemyHudHidden && immediate.queueHidden,
      JSON.stringify(immediate && immediate.logs));

    await api.waitFor(`(()=>{const g=window.__mm6State(),f=window.__mm6Debug.fadeReport();
      return !g.battle&&f.dir===0&&f.alpha===0;})()`, 5000);
    const trace = await api.ev(`(()=>{window.__fleeObserve=false;
      const t=window.__fleeTrace.slice(); window.__fleeTrace=[]; return t;})()`);
    const fadeIn = trace.some(p => p.battle && p.end === 'flee' && p.dir === 1 && p.alpha > 0 && p.alpha < 1);
    const firstMap = trace.find(p => !p.battle);
    const fadeOut = trace.some(p => !p.battle && p.dir === -1 && p.alpha > 0);
    const last = trace[trace.length - 1] || {};
    const tBlack = firstMap ? firstMap.t : -1;
    const tDone = last.t == null ? -1 : last.t;
    api.check(`${label}: фейд в чёрный 300 мс → карта → фейд из чёрного 300 мс`,
      fadeIn && fadeOut && last.battle === false && last.dir === 0 && last.alpha === 0 &&
      tBlack >= 180 && tBlack <= 1100 && tDone - tBlack >= 140 && tDone - tBlack <= 1100,
      JSON.stringify({fadeIn, fadeOut, tBlack, tDone, frames: trace.length,
        tail: trace.slice(-6)}));

    const map = await api.ev(MAP_UI);
    api.check(`${label}: после побега карта, HUD как на карте, враг на месте, опыт не начислен,
        отметка «${fledMark(FLEE_REGEN_TURNS)}» видна`,
      map.battle === false && map.msg === FLEE_LEAVE_LOG && map.pendingXp === 0 &&
      map.einMap && map.ealive && map.ex === base.x && map.ey === base.y &&
      map.exp.every((v, i) => v === baseExp[i]) &&
      !map.partyClass.includes('in-battle') && map.partyCards === 3 &&
      map.enemyHudClass.includes('hidden') && map.enemyHudHtml === 0 &&
      map.queueClass.includes('hidden') && map.queueHtml === 0 &&
      map.fleeDisabled && !map.fleeContext && !map.attackContext &&
      !map.controlsHidden && map.historyHasLeave &&
      !!immediate && map.fledUntil === immediate.until &&
      map.turn === immediate.turn &&
      map.fledUntil - map.turn === FLEE_REGEN_TURNS &&
      map.fledMarks.length === 3 &&
      map.fledMarks.every(x => x === fledMark(map.fledUntil - map.turn)) &&
      map.hasFled.every(Boolean),
      JSON.stringify(map));
  }

  async function runFailure(mode, control) {
    const label = `неудачный побег (${mode}, ${control === 'button' ? 'кнопка «Бегство»' : 'клавиша R'})`;
    const ready = await setupBattle(mode);
    api.check(`${label}: бой готов, кнопка «Бегство» активна, вид ${mode}`,
      ready.ok && ready.mode === mode && ready.phase === 'idle' && ready.turn === 'hero' &&
      ready.duel === (mode === 'duel') && !ready.fleeDisabled && ready.fleeContext,
      JSON.stringify(ready));
    const before = await api.ev(`(()=>{
      const g=window.__mm6State(), b=g.battle;
      b.enemies[0].atk=500;
      return {hp:g.party.map(h=>h.hp),heroIdx:b.heroIdx,logCount:b.log.length,
        enemyAlive:!!b.enemies[0].alive};
    })()`);
    await api.ev(`window.__origRandom=Math.random; Math.random=()=>0.9; true`);
    const hit = await trigger(control);
    const immediate = await api.ev(`(()=>{
      Math.random=window.__origRandom;
      const g=window.__mm6State(), b=g.battle;
      return {end:b.end,turn:b.turn,phase:b.phase,mode:b.battleMode,
        busy:!!b.busy,attacking:!!b.attacking,hp:g.party.map(h=>h.hp),
        logs:b.log.map(x=>x.text),logCount:b.log.length,
        fade:window.__mm6Debug.fadeReport(),enemyAlive:!!(b.enemies[0]&&b.enemies[0].alive)};
    })()`);
    const clickedOk = control !== 'button' || (hit.hit && !hit.disabled);
    api.check(`${label}: бой не завершён, ход перешёл врагу, в логе «${FLEE_FAIL_LOG}»`,
      clickedOk && immediate.end === null && immediate.turn === 'enemy' &&
      immediate.phase === 'enemy_reply' && immediate.logCount > before.logCount &&
      immediate.logs.some(x => x.includes(FLEE_FAIL_LOG)) &&
      immediate.hp.some((v, i) => v < before.hp[i]) && immediate.enemyAlive &&
      immediate.fade.dir === 0,
      JSON.stringify({hit, immediate}));
    await api.waitFor(`(()=>{const b=window.__mm6State().battle;
      return !!b&&b===window.__fleeBattle&&!b.end&&b.turn==='hero'&&b.phase==='idle'&&
        !b.busy&&!b.attacking;})()`, 8000);
    const after = await api.ev(`(()=>{
      const g=window.__mm6State(), b=g.battle;
      const rows=[...document.querySelectorAll('#turnQueue .tq-row')];
      const active=rows.find(r=>r.classList.contains('active'));
      return {end:b.end,turn:b.turn,phase:b.phase,mode:b.battleMode,duel:b.duel,
        busy:!!b.busy,attacking:!!b.attacking,heroIdx:b.heroIdx,
        activeHero:active&&active.dataset.hero!=null?Number(active.dataset.hero):-1,
        activeName:active?active.querySelector('.tq-name').textContent:null,
        queueShown:!document.getElementById('turnQueue').classList.contains('hidden'),
        phaseTimerNull:b.phaseTimer==null,attackTimerNull:b.attackTimer==null,
        logs:b.log.map(x=>x.text),hp:g.party.map(h=>h.hp)};
    })()`);
    api.check(`${label}: после хода врага бой возвращается в grid и к ходу героя, фазы не залипли`,
      after.end === null && after.turn === 'hero' && after.phase === 'idle' &&
      after.mode === 'grid' && after.duel === null && !after.busy && !after.attacking &&
      after.heroIdx !== before.heroIdx && after.activeHero === after.heroIdx &&
      after.queueShown && after.phaseTimerNull && after.attackTimerNull &&
      after.hp.some((v, i) => v < before.hp[i]),
      JSON.stringify(after));
  }

  async function runPenaltyAndRegen() {
    const label = 'штраф 30% и блок регена';
    const ready = await setupBattle('grid');
    api.check(`${label}: бой готов к проверке штрафа`,
      ready.ok && ready.phase === 'idle' && ready.turn === 'hero', JSON.stringify(ready));
    const base = await api.ev(`(()=>{
      const g=window.__mm6State();
      g.party[0].hp=g.party[0].maxHp=100;
      g.party[1].hp=g.party[1].maxHp=60;
      g.party[2].hp=g.party[2].maxHp=40;
      g.party.forEach(h=>{ h.mp=10; h.maxMp=999; });
      return {turn:Math.floor(Number(g.world.turn)||0),
        hp:g.party.map(h=>h.hp),maxHp:g.party.map(h=>h.maxHp),mp:g.party.map(h=>h.mp)};
    })()`);
    await api.ev(`(()=>{
      window.__fleeImmediate=null;
      window.__fleeSnapAfter=()=>{
        const g=window.__mm6State(), b=window.__fleeBattle;
        const cards=[...document.querySelectorAll('#party .pcard')];
        window.__fleeImmediate={
          end:b.end,hp:g.party.map(h=>h.hp),maxHp:g.party.map(h=>h.maxHp),mp:g.party.map(h=>h.mp),
          turn:Math.floor(Number(g.world.turn)||0),
          until:Math.floor(Number(g.fledRegenBlockUntilTurn)||0),
          logs:b.log.map(x=>x.text),
          marks:cards.map(c=>{const m=c.querySelector('.pfled');return m?m.textContent:null;}),
          hasFled:cards.map(c=>c.classList.contains('has-fled')),
          fade:window.__mm6Debug.fadeReport()};
      };
      document.getElementById('btnFlee').addEventListener('click',window.__fleeSnapAfter,{once:true});
      return true;
    })()`);
    await api.ev(`window.__origRandom=Math.random; Math.random=()=>0.1; true`);
    const hit = await api.ev(`(()=>{const e=document.getElementById('btnFlee'),r=e.getBoundingClientRect();
      return {x:r.left+r.width/2,y:r.top+r.height/2,disabled:!!e.disabled};})()`);
    await api.click(hit.x, hit.y);
    const snap = await api.ev(`(()=>{Math.random=window.__origRandom;
      return window.__fleeImmediate;})()`);
    const until = base.turn + FLEE_REGEN_TURNS;
    api.check(`${label}: побег снял ровно 30% суммарного HP (200 → 140, минус 60)`,
      !!snap && snap.end === 'flee' && !hit.disabled &&
      snap.turn === base.turn && snap.until === until &&
      snap.hp.reduce((s, v) => s + v, 0) === 140 &&
      snap.maxHp.reduce((s, v) => s + v, 0) === 200 &&
      snap.hp.join(',') === '70,42,28' && snap.mp.join(',') === '10,10,10',
      JSON.stringify({base, hit, snap}));
    api.check(`${label}: в логе «${FLEE_REGEN_LOG_TEXT}» и в карточках отметка «${fledMark(FLEE_REGEN_TURNS)}»`,
      !!snap && snap.logs.some(x => x === FLEE_REGEN_LOG_TEXT) &&
      snap.marks.length === 3 && snap.marks.every(x => x === fledMark(FLEE_REGEN_TURNS)) &&
      snap.hasFled.every(Boolean) &&
      snap.fade.dir === 1 && snap.fade.pendingBlack,
      JSON.stringify(snap));
    await api.waitFor(`(()=>{const g=window.__mm6State(), f=window.__mm6Debug.fadeReport();
      return !g.battle && f.dir === 0 && f.alpha === 0;})()`, 5000);

    const attemptRegen = async () => {
      await api.ev(`(()=>{const g=window.__mm6State(); g.lastRegen=performance.now()-1600; return true;})()`);
      await api.sleep(170);
      return api.ev(`(()=>{
        const g=window.__mm6State(), cards=[...document.querySelectorAll('#party .pcard')];
        return {battle:!!g.battle, turn:Math.floor(Number(g.world.turn)||0),
          until:Math.floor(Number(g.fledRegenBlockUntilTurn)||0),
          hp:g.party.map(h=>h.hp), mp:g.party.map(h=>h.mp),
          marks:[...document.querySelectorAll('#party .pcard .pfled')].map(x=>x.textContent),
          hasFled:cards.map(c=>c.classList.contains('has-fled'))};})()`);
    };

    const atFleeTurn = await attemptRegen();
    api.check(`${label}: после побега на карте ход ${base.turn}, HP 70/42/28, отметка «${fledMark(FLEE_REGEN_TURNS)}», реген не лечит`,
      atFleeTurn.battle === false && atFleeTurn.turn === base.turn &&
      atFleeTurn.until === until &&
      atFleeTurn.hp.join(',') === '70,42,28' && atFleeTurn.mp.join(',') === '10,10,10' &&
      atFleeTurn.marks.length === 3 &&
      atFleeTurn.marks.every(x => x === fledMark(until - base.turn)) &&
      atFleeTurn.hasFled.every(Boolean),
      JSON.stringify(atFleeTurn));

    // Блок длится ровно 10 ходов: на каждом следующем ходу N уменьшается с 9 до 1,
    // реген не лечит, а на ходу until блок снимается.
    const steps = [];
    for (let t = base.turn + 1; t < until; t++) {
      await api.ev(`window.__mm6Debug.setTurn(${t}); true`);
      const rep = await attemptRegen();
      steps.push({ expectedLeft: until - t, rep });
    }
    const stepsOk = steps.length === FLEE_REGEN_TURNS - 1 &&
      steps.every(({ expectedLeft, rep }, idx) =>
        rep.turn === base.turn + 1 + idx && rep.until === until &&
        rep.hp.join(',') === '70,42,28' && rep.mp.join(',') === '10,10,10' &&
        rep.marks.length === 3 && rep.marks.every(x => x === fledMark(expectedLeft)) &&
        rep.hasFled.every(Boolean));
    api.check(`${label}: с каждым ходом отметка меняется «${fledMark(9)}» … «${fledMark(1)}», реген всё ещё не лечит`,
      stepsOk,
      JSON.stringify(steps));
    const beforeEnd = steps.length ? steps[steps.length - 1].rep : null;
    api.check(`${label}: на ходе ${until - 1} (последний ход блока) отметка «${fledMark(1)}» видна`,
      !!beforeEnd && beforeEnd.turn === until - 1 && beforeEnd.until === until &&
      beforeEnd.hp.join(',') === '70,42,28' && beforeEnd.mp.join(',') === '10,10,10' &&
      beforeEnd.marks.length === 3 && beforeEnd.hasFled.every(Boolean),
      JSON.stringify(beforeEnd));

    await api.ev(`window.__mm6Debug.setTurn(${until}); true`);
    await api.sleep(140);
    const afterEnd = await attemptRegen();
    api.check(`${label}: с хода ${until} блок снят ровно через ${FLEE_REGEN_TURNS} ходов, отметка исчезла, обычный реген восстанавливает HP и MP`,
      !!beforeEnd && afterEnd.turn === until && afterEnd.until === 0 &&
      afterEnd.hp.every((v, i) => v > beforeEnd.hp[i]) &&
      afterEnd.mp.every((v, i) => v > beforeEnd.mp[i]) &&
      afterEnd.marks.length === 0 && afterEnd.hasFled.every(x => !x),
      JSON.stringify({before: beforeEnd, after: afterEnd}));
  }

  await runSuccess('grid', 'button');
  await runSuccess('grid', 'key');
  await runSuccess('duel', 'button');
  await runSuccess('duel', 'key');
  await runFailure('grid', 'button');
  await runFailure('duel', 'key');
  await runPenaltyAndRegen();

  await api.ev(`(()=>{const g=window.__mm6State();if(g.battle)window.__mm6Debug.closeBattle();return true;})()`);
});
