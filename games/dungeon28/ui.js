import { CELL, WORLD, HEROES, MONSTER_SKINS } from './config.js';
import { state, getTotalAtk, getTotalDef } from './state.js';

const spriteCache = {};

export function preloadSprites() {
    const paths = [];
    
    HEROES.forEach(h => {
        if (h.skins) h.skins.forEach(s => paths.push(s));
    });
    
    Object.values(MONSTER_SKINS).forEach(skinsArray => {
        skinsArray.forEach(s => paths.push(s));
    });

    // ПРАВИЛЬНЫЕ ПУТИ: UI отдельно, Предметы (items) отдельно
    paths.push(
        "../../assets/sprites/ui/coin.svg",
        "../../assets/sprites/ui/../../assets/items/quality/gold.svg",
        "../../assets/sprites/ui/../../assets/items/armor/shield.svg",
        "../../assets/sprites/ui/../../assets/items/elements/wind.svg"
    );

    paths.forEach(path => {
        if (path && !spriteCache[path]) {
            const img = new Image();
            img.src = path;
            spriteCache[path] = img;
        }
    });
}

function drawCell(ctx, x, y, emoji, size, alpha = 1.0) { 
  ctx.globalAlpha = alpha;
  ctx.font = (size || 20) + "px sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; 
  ctx.fillText(emoji, x + CELL / 2, y + CELL / 2); 
  ctx.globalAlpha = 1.0;
}

function drawSpriteOrEmoji(ctx, x, y, emoji, spritePath, size = 28, alpha = 1.0) {
    if (spritePath && spriteCache[spritePath] && spriteCache[spritePath].complete && spriteCache[spritePath].naturalWidth > 0) {
        try {
            ctx.globalAlpha = alpha;
            ctx.drawImage(spriteCache[spritePath], x + (CELL - size)/2, y + (CELL - size)/2, size, size);
            ctx.globalAlpha = 1.0;
            return;
        } catch(e) {}
    }
    drawCell(ctx, x, y, emoji, size, alpha);
}

function drawBars(ctx, x, y, hp, maxHp, def, atk) {
  const frac = Math.max(0, Math.min(1, hp / maxHp));
  ctx.fillStyle = "#4b5563"; ctx.fillRect(x + 4, y + 1, 24, 3);
  ctx.fillStyle = frac > 0.5 ? "#22c55e" : "#ef4444"; ctx.fillRect(x + 4, y + 1, 24 * frac, 3);
  ctx.fillStyle = def > 0 ? "#3b82f6" : "#4b5563"; ctx.beginPath(); ctx.arc(x + 7, y + 25, 6, 0, 2 * Math.PI); ctx.fill();
  ctx.strokeStyle = "#1e3a8a"; ctx.lineWidth = 1; ctx.stroke(); ctx.fillStyle = "#fff"; ctx.font = "8px sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(def, x + 7, y + 26);
  ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(x + 25, y + 25, 6, 0, 2 * Math.PI); ctx.fill();
  ctx.strokeStyle = "#7f1d1d"; ctx.stroke(); ctx.fillText(atk, x + 25, y + 26);
}

function drawTombstone(ctx, x, y) {
    ctx.fillStyle = "rgba(0,0,0,0.6)"; ctx.beginPath(); ctx.ellipse(x + 16, y + 28, 10, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#9ca3af"; ctx.beginPath(); ctx.moveTo(x + 8, y + 26); ctx.lineTo(x + 8, y + 14); ctx.arc(x + 16, y + 14, 8, Math.PI, 0); ctx.lineTo(x + 24, y + 26); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "#111827"; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = "#111827"; ctx.fillRect(x + 14, y + 9, 4, 14); ctx.fillRect(x + 9, y + 14, 14, 4); 
}

// Горсть пепла вместо могилы: скелет, дух и зомби рассыпаются.
function drawAshes(ctx, x, y) {
    ctx.fillStyle = "rgba(0,0,0,0.5)";
    ctx.beginPath(); ctx.ellipse(x + 16, y + 27, 11, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#6b7280";
    ctx.beginPath();
    ctx.moveTo(x + 6, y + 26);
    ctx.quadraticCurveTo(x + 9, y + 15, x + 13, y + 20);
    ctx.quadraticCurveTo(x + 16, y + 11, x + 20, y + 20);
    ctx.quadraticCurveTo(x + 25, y + 16, x + 26, y + 26);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#9ca3af";
    [[11,22,1.5],[17,24,2],[22,21,1.2],[15,18,1]].forEach(([ox, oy, r]) => {
        ctx.beginPath(); ctx.arc(x + ox, y + oy, r, 0, Math.PI * 2); ctx.fill();
    });
}

function drawStairs(ctx) {
    if (state.stairs.active) {
        ctx.fillStyle = "#f59e0b"; ctx.fillRect(state.stairs.x + 4, state.stairs.y + 4, 24, 24);
        ctx.fillStyle = "#1e1e24"; ctx.beginPath(); ctx.moveTo(state.stairs.x + 16, state.stairs.y + 24); ctx.lineTo(state.stairs.x + 8, state.stairs.y + 10); ctx.lineTo(state.stairs.x + 24, state.stairs.y + 10); ctx.closePath(); ctx.fill();
    } else {
        ctx.fillStyle = "#4b5563"; ctx.fillRect(state.stairs.x + 4, state.stairs.y + 4, 24, 24);
        ctx.strokeStyle = "#111827"; ctx.lineWidth = 2; ctx.strokeRect(state.stairs.x + 4, state.stairs.y + 4, 24, 24);
        ctx.fillStyle = "#9ca3af"; ctx.fillRect(state.stairs.x + 11, state.stairs.y + 14, 10, 8); ctx.beginPath(); ctx.arc(state.stairs.x + 16, state.stairs.y + 14, 4, Math.PI, 0); ctx.strokeStyle = "#9ca3af"; ctx.lineWidth = 2; ctx.stroke();
    }
}

// Активные эффекты героя. Возвращается и для карты, и для HUD.
// Только временные эффекты. Постоянная броня и оружие эффектом не считаются.
export function getActiveEffects() {
  return [
    { icon: '☠️', color: '#22c55e', name: 'яд', on: state.poisonTurns > 0 },
    { icon: '⚡', color: '#fbbf24', name: 'электричество', on: state.elementFx.lightning > 0 },
    { icon: '💧', color: '#38bdf8', name: 'вода', on: state.elementFx.water > 0 },
    { icon: '⛰️', color: '#a78bfa', name: 'земля', on: state.elementFx.earth > 0 },
    { icon: '🔥', color: '#ef4444', name: 'огонь', on: state.elementFx.fire > 0 },
    { icon: '🌪️', color: '#c084fc', name: 'ветер', on: state.elementFx.wind > 0 || state.abilityTurns > 0 }
  ].filter(e => e.on);
}

// Один красный знак в ячейке героя: есть эффект — виден, нет — исчез.
function drawHeroEffects(ctx) {
  if (getActiveEffects().length === 0) return;

  const cx = state.player.px + CELL / 2, cy = state.player.py + CELL / 2;
  ctx.save();
  ctx.shadowColor = '#ef4444'; ctx.shadowBlur = 8;
  ctx.fillStyle = '#dc2626';
  ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill();
  ctx.shadowBlur = 0;
  ctx.strokeStyle = '#fecaca'; ctx.lineWidth = 1; ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 10px sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('!', cx, cy + 0.5);
  ctx.restore();
}

function drawItem(ctx, x, y, type) {
  const cx = x + CELL / 2, cy = y + CELL / 2;
  let spritePath = null;
  
  // ИСПРАВЛЕНО: предметы из папки items
  if (type === 'coin') spritePath = "../../assets/sprites/ui/coin.svg"; 
  if (type === 'star') spritePath = "../../assets/sprites/ui/../../assets/items/quality/gold.svg";
  if (type === 'shield') spritePath = "../../assets/sprites/ui/../../assets/items/armor/shield.svg";
  if (type === 'lightning') spritePath = "../../assets/sprites/ui/../../assets/items/elements/wind.svg";

  if (spritePath && spriteCache[spritePath] && spriteCache[spritePath].complete && spriteCache[spritePath].naturalWidth > 0) {
      try { ctx.drawImage(spriteCache[spritePath], x + 4, y + 4, 24, 24); return; } catch(e) {}
  }

  if (type === 'coin') { ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, 2 * Math.PI); ctx.fill(); } 
  else if (type === 'star') { ctx.fillStyle = "#fbbf24"; ctx.beginPath(); for (let k = 0; k < 5; k++) { const a1 = -Math.PI/2 + k*2*Math.PI/5, a2 = a1 + Math.PI/5; ctx.lineTo(cx + Math.cos(a1)*9, cy + Math.sin(a1)*9); ctx.lineTo(cx + Math.cos(a2)*4, cy + Math.sin(a2)*4); } ctx.closePath(); ctx.fill(); } 
  else if (type === 'shield') { ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.moveTo(cx-7, cy-8); ctx.lineTo(cx+7, cy-8); ctx.lineTo(cx+7, cy+2); ctx.quadraticCurveTo(cx, cy+10, cx, cy+10); ctx.quadraticCurveTo(cx-7, cy+2, cx-7, cy+2); ctx.closePath(); ctx.fill(); } 
  else if (type === 'heart') { ctx.fillStyle = "#ef4444"; ctx.beginPath(); ctx.moveTo(cx, cy+7); ctx.bezierCurveTo(cx-11, cy-2, cx-7, cy-10, cx, cy-4); ctx.bezierCurveTo(cx+7, cy-10, cx+11, cy-2, cx, cy+7); ctx.fill(); } 
  else if (type === 'mana') { ctx.fillStyle = "#3b82f6"; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, 2 * Math.PI); ctx.fill(); ctx.strokeStyle = "#93c5fd"; ctx.lineWidth = 2; ctx.stroke(); } 
  else if (type === 'heal') { ctx.fillStyle = "#22c55e"; ctx.fillRect(cx-2, cy-7, 4, 14); ctx.fillRect(cx-7, cy-2, 14, 4); } 
  else if (type === 'lightning') { ctx.fillStyle = "#fbbf24"; ctx.beginPath(); ctx.moveTo(cx+2, cy-10); ctx.lineTo(cx-5, cy+2); ctx.lineTo(cx-1, cy+2); ctx.lineTo(cx-2, cy+10); ctx.lineTo(cx+6, cy-2); ctx.lineTo(cx+2, cy-2); ctx.closePath(); ctx.fill(); } 
  else if (type === 'stun') { ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 7, 0, 2 * Math.PI); ctx.stroke(); } 
  else if (type === 'hurricane') { ctx.strokeStyle = "#a855f7"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, 1.5*Math.PI); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, 4, Math.PI, 2.5*Math.PI); ctx.stroke(); }
}

export function draw(ctx, bgCanvas) {
  ctx.globalAlpha = 1.0; ctx.clearRect(0, 0, WORLD, WORLD);
  if (bgCanvas) ctx.drawImage(bgCanvas, 0, 0); else { ctx.fillStyle = "#241f1d"; ctx.fillRect(0, 0, WORLD, WORLD); }
  
  ctx.strokeStyle = "rgba(90,80,70,0.4)"; ctx.lineWidth = 1;
  for (let i = 0; i <= WORLD; i += CELL) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, WORLD); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(WORLD, i); ctx.stroke(); }

  drawStairs(ctx);
  state.corpses.forEach(c => { if (c.kind === 'ash') drawAshes(ctx, c.x, c.y); else drawTombstone(ctx, c.x, c.y); });
  
  state.items.forEach(i => {
      let alpha = 1.0;
      if (i.life !== undefined && i.life <= 5) alpha = (Math.floor(i.life) % 2 === 0) ? 0.4 : 1.0;
      ctx.globalAlpha = alpha;
      drawItem(ctx, i.x, i.y, i.type);
      ctx.globalAlpha = 1.0;
  });

  if (state.skeletonAlly) {
      drawCell(ctx, state.skeletonAlly.x, state.skeletonAlly.y, "💀", 22);
      drawBars(ctx, state.skeletonAlly.x, state.skeletonAlly.y, state.skeletonAlly.hp, state.skeletonAlly.maxHp, 0, 0);
  }

  const now = performance.now();

  ctx.globalAlpha = 1.0;
  state.monsters.forEach(m => {
    if (m.isStunned) { ctx.fillStyle = "rgba(56,189,248,0.3)"; ctx.beginPath(); ctx.arc(m.px + CELL/2, m.py + CELL/2, 14, 0, Math.PI*2); ctx.fill(); }
    
    const bobY = Math.sin(now / 260 + (m.bobPhase || 0)) * 2;
    
    if (m.spinFx > 0) {
        ctx.save(); ctx.translate(m.px + CELL/2, m.py + CELL/2); ctx.rotate(m.spinFx * Math.PI * 4); ctx.translate(-(m.px + CELL/2), -(m.py + CELL/2));
        drawSpriteOrEmoji(ctx, m.px, m.py + bobY, m.type, m.sprite, 28); 
        ctx.restore(); m.spinFx -= 0.05; 
    } else {
        drawSpriteOrEmoji(ctx, m.px, m.py + bobY, m.type, m.sprite, 28); 
    }
    
    if (m.lightningFx > 0) {
        ctx.strokeStyle = "#fbbf24"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(m.px + 10, m.py - 10); ctx.lineTo(m.px + 22, m.py + 8); ctx.lineTo(m.px + 12, m.py + 16); ctx.lineTo(m.px + 20, m.py + 32); ctx.stroke();
        ctx.fillStyle = "rgba(251,191,36,0.4)"; ctx.fillRect(m.px, m.py, CELL, CELL); m.lightningFx -= 0.05;
    }
    drawBars(ctx, m.px, m.py, m.hp, m.maxHp, m.def, m.atk);
    if (m.actionState === 2 && m.restTimer > 0) drawCell(ctx, m.px, m.py - 8, "💤", 12);
  });

  ctx.globalAlpha = 1.0;
  const currentHero = HEROES[state.heroIdx];
  const heroSprite = currentHero.skins ? currentHero.skins[0] : null;
  const heroBobY = Math.sin(now / 300) * 2;

  drawSpriteOrEmoji(ctx, state.player.px, state.player.py + heroBobY, currentHero.emoji, heroSprite, 30);
  drawBars(ctx, state.player.px, state.player.py, state.playerHp, state.devSettings.heroes[state.heroIdx].maxHp, getTotalDef(), getTotalAtk());

  if (state.player.healFx > 0) {
      ctx.strokeStyle = "rgba(34,197,94," + state.player.healFx + ")"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(state.player.px + CELL/2, state.player.py + CELL/2, (1.0 - state.player.healFx) * 30, 0, Math.PI*2); ctx.stroke();
      state.player.healFx -= 0.03;
  }

  drawHeroEffects(ctx);

  state.floaters.forEach(f => {
    ctx.globalAlpha = f.life / f.maxLife; ctx.fillStyle = f.color; ctx.font = "bold 16px sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.strokeStyle = "#000"; ctx.lineWidth = 3;
    ctx.strokeText(f.text, f.x, f.y); ctx.fillText(f.text, f.x, f.y);
  });
  ctx.globalAlpha = 1.0; 
}