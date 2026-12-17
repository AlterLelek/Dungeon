// Часть 3: покупка в лавке обновляет окно на месте, но не открывает диалог-всплывашку.
// Запуск: node scripts/cdp-mm6-shop-no-popup.mjs
import { runCdp } from './cdp-lib.mjs';

const shopState = `(()=>{
  const dlg=document.getElementById('npcDialogue'), toast=document.getElementById('toast');
  const st=window.__mm6State();
  return {
    open:window.__mm6Debug.windowPersistenceReport().open,
    dialogueShown:!!dlg&&!dlg.classList.contains('hidden'),
    dialogueText:dlg?dlg.textContent.trim():'',
    toastShown:!!toast&&toast.classList.contains('show'),
    log:(st.log||[]).map(x=>x.text||'')
  };
})()`;

runCdp('SHOP NO POPUP PART 3', async api => {
  await api.startGame();
  await api.ev(`window.__mm6Debug.setPartyGold(5000); window.__mm6Debug.forceShop('weapons'); true`);
  // Тост теперь живёт 10 с: снимаем стартовое сообщение вручную, чтобы мерить только покупку.
  await api.ev(`(()=>{const t=document.getElementById('toast'); if(t) t.classList.remove('show'); return true;})()`);
  await api.sleep(120);
  const before = await api.ev(shopState);
  // Кнопка покупки рисует цену SVG-монетой (.coinVal), а не эмодзи 🪙.
  // В сетке витрины она находится в карточке под списком после нажатия на плитку.
  const bought = await api.ev(`(()=>{
    const find=()=>[...document.querySelectorAll('#shopDetail button.act')]
      .find(x=>!x.disabled&&x.querySelector('.coinVal,.coin'));
    for(const cell of document.querySelectorAll('#shopList .shopCell')){
      if(!cell.getClientRects().length) continue;
      cell.click();
      const b=find(); if(b){ b.click(); return true; }
    }
    return false;})()`);
  await api.sleep(150);
  const after = await api.ev(shopState);
  api.check('покупка не открывает диалог и тост поверх лавки',
    before.open && !before.toastShown && bought && after.open && !after.dialogueShown && !after.toastShown &&
    after.log.some(x=>/Куплено|Надето/.test(x)),
    JSON.stringify({ before: { open: before.open, toastShown: before.toastShown }, bought, after: {
      open: after.open, dialogueShown: after.dialogueShown, dialogueText: after.dialogueText,
      toastShown: after.toastShown, lastLog: after.log.slice(-3) } }));

  await api.sleep(400);
  const later = await api.ev(shopState);
  api.check('через полсекунды после покупки всплывашки всё ещё нет',
    later.open && !later.dialogueShown && !later.toastShown,
    JSON.stringify({ open: later.open, dialogueShown: later.dialogueShown, toastShown: later.toastShown }));

  await api.ev(`window.__mm6Debug.forceShop('tavern'); true`);
  const rumor = await api.ev(`(()=>{
    const tab=document.querySelector('#shopTabs [data-shop-tab="rumors"]'); if(tab) tab.click();
    const cell=[...document.querySelectorAll('#shopList .shopCell, #shopList .rowItem')]
      .find(c=>(c.dataset.name||'').includes('Слушать разговоры'));
    if(!cell) return false;
    let b=[...cell.querySelectorAll('button.act')]
      .find(x=>/Слушать/.test(x.textContent||''));
    if(!b){
      cell.click();
      b=[...document.querySelectorAll('#shopDetail button.act')]
        .find(x=>/Слушать/.test(x.textContent||''));
    }
    if(!b) return false;
    b.click(); return true;})()`);
  await api.sleep(150);
  const dialogue = await api.ev(shopState);
  api.check('реплика NPC по-прежнему открывает диалог',
    rumor && dialogue.dialogueShown && /Слух/.test(dialogue.dialogueText),
    JSON.stringify({ rumor, dialogueShown: dialogue.dialogueShown, text: dialogue.dialogueText.slice(0, 80) }));
  const dialogGeo = await api.ev(`(()=>{const d=document.getElementById('npcDialogue').getBoundingClientRect();
    const s=document.getElementById('shopSticky').getBoundingClientRect();
    const b=document.querySelector('#shop .box').getBoundingClientRect();
    return {dlg:{top:+d.top.toFixed(1),bottom:+d.bottom.toFixed(1),left:+d.left.toFixed(1),right:+d.right.toFixed(1)},
      sticky:{bottom:+s.bottom.toFixed(1)},box:{top:+b.top.toFixed(1),bottom:+b.bottom.toFixed(1),
        left:+b.left.toFixed(1),right:+b.right.toFixed(1)}};})()`);
  api.check('диалог в лавке не перекрывает липкую шапку и остаётся внутри окна',
    dialogGeo.dlg.top >= dialogGeo.sticky.bottom - 0.5 &&
    dialogGeo.dlg.left >= dialogGeo.box.left - 0.5 &&
    dialogGeo.dlg.right <= dialogGeo.box.right + 0.5 &&
    dialogGeo.dlg.top >= dialogGeo.box.top - 0.5 &&
    dialogGeo.dlg.bottom <= dialogGeo.box.bottom + 0.5,
    JSON.stringify(dialogGeo));
});
