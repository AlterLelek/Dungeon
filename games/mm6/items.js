// MM6: пересозданная база предметов по образцу mm6world (6_items.htm).
// Каждая запись хранит тип, ущерб и шанс выпадения; школа — массив, а не имя файла.
// Предмет — базовый SVG, элемент — отдельный слой из assets/items/elements/.
// Комбинации «база + слой» собираются в рендере, отдельных файлов нет.
// Тиры ёмкостей и поле magic продолжают схему PR #24 из games/mm6/rules.js.

import { CONTAINER_TIERS } from './rules.js';

export const ITEM_ASSET_BASE = '../../assets/items/';

/* Инвентарь — фиксированная сетка 15×10; скролла нет, это жёсткий максимум.
   Предмет занимает блок w×h по itemFootprint(), поэтому ячеек ровно 150. */
export const INVENTORY_GRID = { cols: 15, rows: 10, cells: 150 };

/* Шесть школ. genitive — родительный падеж для названия, layer — файл-оверлей. */
export const SCHOOLS = [
  { id: 'flame', name: 'Огонь', genitive: 'пламени', layer: 'flame', color: '#d94a20', effect: 'burn', expert: 'Огненная стрела' },
  { id: 'water', name: 'Вода', genitive: 'воды', layer: 'water', color: '#2f78b5', effect: 'slow', expert: 'Оцепенение' },
  { id: 'earth', name: 'Земля', genitive: 'земли', layer: 'earth', color: '#6b7a3c', effect: 'defense', expert: 'Каменная кожа' },
  { id: 'wind', name: 'Ветер', genitive: 'ветра', layer: 'wind', color: '#d5e0e6', effect: 'dodge', expert: 'Рывок ветра' },
  { id: 'dark', name: 'Тьма', genitive: 'крови', layer: 'dark', color: '#42206e', effect: 'drain', expert: 'усиленный вампиризм' },
  { id: 'light', name: 'Свет', genitive: 'света', layer: 'light', color: '#f2c94c', effect: 'heal', expert: 'Луч света' }
];
export const SCHOOL_IDS = SCHOOLS.map(s => s.id);
export const schoolById = id => SCHOOLS.find(s => s.id === id) || null;

// Токены для id: flame, holy (свет), ice (вода) и т.д.
const SCHOOL_TOKEN = { flame: 'flame', water: 'ice', earth: 'earth', wind: 'wind', dark: 'dark', light: 'holy' };
const QUALITY_NUM = { rusty: 0, sharp: 1, gold: 2, magic: 3 };

/* Качество зафиксировано по тирам и записано в данных + docs/DESIGN.md. */
export const QUALITY_BY_TIER = [
  { id: 'rusty', tiers: [1, 1], adjective: 'Ржавый', token: 'rusty', grade: null },
  { id: 'sharp', tiers: [2, 2], adjective: 'Острый', token: 'sharp', grade: null },
  { id: 'gold', tiers: [3, 5], adjective: 'Золотой', token: 'gold', grade: 'apprentice' },
  { id: 'magic', tiers: [6, 10], adjective: 'Волшебный', token: 'magic', grade: 'master' }
];

/* Грейды магии. primary/secondary — доля от силы удара (оружие) или защиты/уровня
   (броня). Диапазоны зафиксированы, точные значения лежат внутри них. */
export const MAGIC_GRADES = {
  apprentice: { id: 'apprentice', name: 'Ученик', tiers: [3, 4], range: [0.10, 0.20], primary: 0.15, secondary: 0,
    effect: 'один эффект школы' },
  master: { id: 'master', name: 'Мастер', tiers: [5, 7], range: [0.25, 0.35], primary: 0.30, secondary: 0,
    effect: 'тот же эффект сильнее' },
  expert: { id: 'expert', name: 'Эксперт', tiers: [8, 10], range: [0.40, 0.60], primary: 0.45, secondary: 0.15,
    effect: 'сильный эффект и слабый эффект второй школы' }
};

export function clampTier(tier){
  const n = Math.round(Number(tier) || 1);
  return Math.max(1, Math.min(10, n));
}
export function tierQuality(tier){
  const t = clampTier(tier);
  if (t === 1) return QUALITY_BY_TIER[0];
  if (t === 2) return QUALITY_BY_TIER[1];
  if (t <= 5) return QUALITY_BY_TIER[2];
  return QUALITY_BY_TIER[3];
}
export function gradeForTier(tier){
  const t = clampTier(tier);
  if (t <= 2) return null;
  if (t <= 4) return MAGIC_GRADES.apprentice;
  if (t <= 7) return MAGIC_GRADES.master;
  return MAGIC_GRADES.expert;
}

/* Вторая школа — только на тирах 8–10, всего не больше двух различных школ. */
export function schoolsValid(schools, tier){
  const list = Array.isArray(schools) ? schools.filter(Boolean) : [];
  if (list.length > 2) return false;
  if (new Set(list).size !== list.length) return false;
  if (list.some(id => !SCHOOL_IDS.includes(id))) return false;
  if (list.length === 2 && clampTier(tier) < 8) return false;
  return true;
}

/* Сила эффекта: база — удар для оружия, защита/уровень для брони.
   baseOverride позволяет подставить итоговую атаку героя без изменения формулы урона. */
export function effectPower(item, schoolId, baseOverride){
  const grade = gradeForTier(item && item.tier);
  if (!grade) return 0;
  const schools = (item && item.schools) || [];
  const index = schools.indexOf(schoolId);
  if (index < 0) return 0;
  const ratio = index === 0 ? grade.primary : grade.secondary;
  const fallback = item && item.type === 'weapon'
    ? Number(item.damage) || 0
    : (Number((item && (item.armorDef || item.def)) || 0) + clampTier(item && item.tier));
  const base = Number.isFinite(baseOverride) ? baseOverride : fallback;
  return Math.max(1, Math.round(Math.abs(base) * ratio));
}

/* Классы 1/2/3 продолжают тиры PR #24: leather → reinforced → enchanted.
   Тир rusty остаётся только для старых сейвов, новые предметы его не получают.
   Вес здесь — надбавка тира из rules.js; полный вес предмета = база + надбавка. */
export const CONTAINER_CLASSES = [
  { id: 'plain', name: 'Простой', number: 1, rank: 'novice', tier: 'leather', slots: 2, weight: 0.6, magic: false },
  { id: 'fine', name: 'Изысканный', number: 2, rank: 'leading', tier: 'reinforced', slots: 4, weight: 0.4, magic: false },
  { id: 'magical', name: 'Волшебный', number: 3, rank: 'expert', tier: 'enchanted', slots: 6, weight: 0.2, magic: true }
];

/* Сундук и мешок живут только в инвентаре и сами занимают клетки; оба носимы
   одновременно. Пояс и мошна надеваются на тело. Объём — число клеток ёмкости. */
export const CONTAINER_PURPOSES = {
  chest: { id: 'chest', name: 'Сундук', purpose: 'снаряжение', accept: 'equipment', worn: false, volume: 12, weight: 0, sprite: 'chest.svg' },
  bag: { id: 'bag', name: 'Мешок', purpose: 'припасы', accept: 'supplies', worn: false, volume: 16, weight: 0, sprite: 'bag.svg' },
  purse: { id: 'purse', name: 'Мошна', purpose: 'монеты и драгоценности', accept: 'jewelry', worn: true, volume: 4, weight: 0.3, sprite: 'pouch.svg' },
  belt: { id: 'belt', name: 'Пояс', purpose: 'зелья, травы и еда', accept: 'potion/herb/food', worn: true, volume: 6, weight: 0.4, sprite: 'belt.svg' }
};

/* Продажа по тирам: ржавое 25%, острое 50%, золотое 65%, волшебное 80%.
   Проценты берутся от цены покупки, чтобы лавка не платила больше, чем берёт. */
export const SELL_RATES = [0.25, 0.5, 0.65, 0.8];
export function sellRate(item){
  if (!item) return 0;
  const raw = item.quality;
  if (typeof raw === 'string') {
    const named = { rusty: 0, sharp: 1, gold: 2, magic: 3 }[raw];
    if (named !== undefined) return SELL_RATES[named];
  }
  const q = Number(raw);
  if (Number.isInteger(q) && q >= 0 && q <= 3) return SELL_RATES[q];
  const tier = clampTier(item.tier);
  return SELL_RATES[tierQuality(tier).id] || SELL_RATES[0];
}
export function sellPriceFor(item){
  if (!item) return 0;
  if (item.type !== 'weapon' && item.type !== 'armor')
    return Math.max(1, Math.round(Number(item.sell) || 0));
  const base = Number(item.cost) || 0;
  return Math.max(1, Math.round(base * sellRate(item)));
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const round = (v, digits = 1) => Number(Number(v).toFixed(digits));

/* Вес падает с тиром: каждая ступень облегчает предмет на 5% базы, но не
   ниже одного килограмма. Решение владельца от 2026-12-03, часть 3. */
function weightForTier(base, tier){
  const weight = Number(base) * (1 - (clampTier(tier) - 1) * 0.05);
  return Math.max(1, round(weight, 2));
}

// ── Базовые виды: тип, ущерб, вес, шанс выпадения ──────────────────────
/* gender нужен для согласования слова качества: Ржавый меч, Ржавая кольчуга,
   Ржавое копьё, Ржавые сапоги. */
const WEAPON_BASES = [
  { base: 'dagger', name: 'Кинжал', gender: 'm', damage: 2, weight: 3, drop: 42, sets: ['warrior', 'mage'] },
  { base: 'sword', name: 'Меч', gender: 'm', damage: 3, weight: 4, drop: 38, sets: ['warrior'] },
  { base: 'axe', name: 'Топор', gender: 'm', damage: 4, weight: 6, drop: 34, sets: ['warrior'] },
  { base: 'mace', name: 'Молот', gender: 'm', damage: 5, weight: 7, drop: 30, sets: ['warrior'] },
  { base: 'staff', name: 'Посох', gender: 'm', damage: 3, weight: 2, drop: 36, sets: ['mage'] },
  { base: 'spear', name: 'Копьё', gender: 'n', damage: 4, weight: 5, drop: 32, sets: ['archer'] },
  { base: 'bow', name: 'Лук', gender: 'm', damage: 3, weight: 4, drop: 40, sets: ['archer'] }
];

const ARMOR_BASES = [
  { base: 'breastplate', name: 'Панцирь', gender: 'm', defense: 3, weight: 8, drop: 30, folder: 'armor', sprite: 'breastplate.svg', slot: 'body', categories: ['light_metal', 'heavy'] },
  { base: 'chainmail', name: 'Кольчуга', gender: 'f', defense: 2, weight: 6, drop: 34, folder: 'armor', sprite: 'chainmail.svg', slot: 'body', categories: ['light_metal'] },
  { base: 'robe', name: 'Роба', gender: 'f', defense: 1, weight: 2, drop: 38, folder: 'armor', sprite: 'robe.svg', slot: 'cloak', categories: ['robe', 'cloth'] },
  { base: 'shield', name: 'Щит', gender: 'm', defense: 2, weight: 5, drop: 36, folder: 'armor', sprite: 'shield.svg', slot: 'shield', categories: ['cloth', 'leather', 'light_metal'] },
  { base: 'helmet', name: 'Шлем', gender: 'm', defense: 2, weight: 5, drop: 36, folder: 'head', sprite: 'helmet.svg', slot: 'helmet', categories: ['cloth', 'leather', 'light_metal'] },
  { base: 'hood', name: 'Капюшон', gender: 'm', defense: 1, weight: 1, drop: 40, folder: 'head', sprite: 'hood.svg', slot: 'helmet', categories: ['cloth', 'robe'] },
  { base: 'crown', name: 'Корона', gender: 'f', defense: 2, weight: 1, drop: 8, folder: 'head', sprite: 'crown.svg', slot: 'helmet', categories: ['cloth', 'light_metal'] },
  { base: 'greaves', name: 'Поножи', gender: 'p', defense: 2, weight: 5, drop: 34, folder: 'boots', sprite: 'greaves.svg', slot: 'legs', categories: ['cloth', 'leather', 'light_metal'] },
  { base: 'boots', name: 'Сапоги', gender: 'p', defense: 1, weight: 3, drop: 40, folder: 'boots', sprite: 'boots.svg', slot: 'boots', categories: ['cloth', 'leather', 'light_metal'] },
  { base: 'sandals', name: 'Сандалии', gender: 'p', defense: 1, weight: 1, drop: 42, folder: 'boots', sprite: 'sandals.svg', slot: 'boots', categories: ['cloth', 'leather'] },
  { base: 'bracers', name: 'Поручи', gender: 'p', defense: 1, weight: 2, drop: 38, folder: 'armor', sprite: 'bracers.svg', slot: 'bracers', categories: ['cloth', 'leather', 'light_metal'] },
  { base: 'gloves', name: 'Перчатки', gender: 'p', defense: 1, weight: 2, drop: 38, folder: 'armor', sprite: 'gloves.svg', slot: 'hands', categories: ['cloth', 'leather', 'light_metal'] }
];

// Фиксированные образцы из задания: id на английском, имя на русском.
const OVERRIDES = {
  'dagger|3': { schools: ['flame'], variant: 'flame' },
  'sword|3': { schools: ['light'], variant: 'holy' },
  'sword|6': { schools: ['dark'], variant: 'dark' },
  'sword|8': { schools: ['dark', 'water'], variant: 'dark_ice' },
  'breastplate|3': { schools: ['flame'], variant: 'flame' }
};

function variantFor(tier, schools, forced){
  if (forced) return forced;
  if (tier === 1) return 'rusty';
  if (tier === 2) return 'sharp';
  const primary = SCHOOL_TOKEN[schools[0]] || 'plain';
  if (tier === 3) return primary;
  return schools[1] ? primary + '_' + SCHOOL_TOKEN[schools[1]] + '_' + tier : primary + '_' + tier;
}

/* Слово качества всегда стоит первым: Ржавый → Острый → Золотой → Волшебный.
   Дальше идёт элемент в родительном падеже; тьма даёт «… крови»,
   двухшкольные перечисляются («Волшебный тёмный ледяной меч»). */
const QUALITY_ADJ = [
  { m: 'Ржавый', f: 'Ржавая', n: 'Ржавое', p: 'Ржавые' },
  { m: 'Острый', f: 'Острая', n: 'Острое', p: 'Острые' },
  { m: 'Золотой', f: 'Золотая', n: 'Золотое', p: 'Золотые' },
  { m: 'Волшебный', f: 'Волшебная', n: 'Волшебное', p: 'Волшебные' }
];
function agreeWord(word, gender){
  const end = ({ f: 'ая', n: 'ое', p: 'ые' })[gender];
  if (!end) return word;
  if (word.endsWith('ый')) return word.slice(0, -2) + end;
  if (word.endsWith('ой')) return word.slice(0, -2) + end;
  return word;
}
function nameFor(baseName, tier, schools, gender){
  const quality = tier === 1 ? 0 : tier === 2 ? 1 : tier <= 5 ? 2 : 3;
  const adj = QUALITY_ADJ[quality][gender] || QUALITY_ADJ[quality].m;
  const base = baseName.toLowerCase();
  if (!schools.length) return adj + ' ' + base;
  const primary = schools[0], secondary = schools[1];
  const dark = agreeWord('тёмный', gender), water = agreeWord('ледяной', gender);
  if (secondary) {
    const parts = [adj];
    if (schools.includes('dark')) parts.push(dark);
    if (schools.includes('water')) parts.push(water);
    parts.push(base);
    if (schools.includes('dark') && !schools.includes('water')) parts.push('крови');
    else if (!schools.includes('dark')) schools.forEach(id => parts.push(schoolById(id).genitive));
    return parts.join(' ');
  }
  if (primary === 'dark') return adj + ' ' + dark + ' ' + base + ' крови';
  if (primary === 'water') return adj + ' ' + water + ' ' + base;
  return adj + ' ' + base + ' ' + schoolById(primary).genitive;
}

function schoolPair(tier, baseIndex, itemIndex){
  if (tier <= 2) return [];
  const primary = SCHOOL_IDS[(baseIndex + tier) % SCHOOL_IDS.length];
  if (tier >= 8 && (itemIndex + tier) % 4 === 0) {
    const secondary = SCHOOL_IDS[(SCHOOL_IDS.indexOf(primary) + 2) % SCHOOL_IDS.length];
    return [primary, secondary];
  }
  return [primary];
}

function makeEntry(entry){
  /* Контейнеры продолжили строковые тиры PR #24; у оружия и брони тир 1–10. */
  if (entry.type === 'container') {
    const cls = CONTAINER_CLASSES.find(c => c.id === entry.containerClass) || CONTAINER_CLASSES[0];
    return Object.assign({}, entry, {
      tier: cls.tier, containerClass: cls.id, classNumber: cls.number,
      schools: [], grade: null, quality: QUALITY_NUM.rusty, qualityId: 'rusty',
      magic: cls.magic ? { slots: cls.slots } : {}, tierWeight: cls.weight,
      name: entry.name || cls.name + ' ' + entry.baseName.toLowerCase() + ' (' + entry.purpose + ')'
    });
  }
  const tier = clampTier(entry.tier);
  const schools = schoolsValid(entry.schools, tier) && Array.isArray(entry.schools) ? entry.schools.slice() : [];
  const grade = gradeForTier(tier);
  return Object.assign({}, entry, {
    tier, schools, grade: grade ? grade.id : null,
    quality: QUALITY_NUM[tierQuality(tier).id],
    qualityId: tierQuality(tier).id,
    name: entry.name || nameFor(entry.baseName, tier, schools, entry.gender)
  });
}

const catalog = [];

WEAPON_BASES.forEach((b, bi) => {
  for (let tier = 1; tier <= 10; tier++) {
    const override = OVERRIDES[b.base + '|' + tier];
    const schools = override ? override.schools.slice() : schoolPair(tier, bi + 1, bi);
    const variant = variantFor(tier, schools, override && override.variant);
    catalog.push(makeEntry({
      id: b.base + '_' + variant,
      type: 'weapon', base: b.base, baseName: b.name, gender: b.gender, tier, schools, damage: b.damage + tier * 2,
      drop: clamp(b.drop - (tier - 1) * 3, 4, 45), weight: weightForTier(b.weight, tier), volume: 1,
      wkind: b.base, sets: b.sets.slice(), icon: '⚔',
      sprite: ITEM_ASSET_BASE + 'weapons/' + b.base + '.svg'
    }));
  }
});

ARMOR_BASES.forEach((b, bi) => {
  for (let tier = 1; tier <= 10; tier++) {
    const override = OVERRIDES[b.base + '|' + tier];
    const schools = override ? override.schools.slice() : schoolPair(tier, bi + 2, bi + 3);
    const variant = variantFor(tier, schools, override && override.variant);
    const defense = b.defense + Math.ceil(tier / 2);
    catalog.push(makeEntry({
      id: b.base + '_' + variant,
      type: 'armor', base: b.base, baseName: b.name, gender: b.gender, tier, schools, damage: 0,
      defense, armorDef: defense, drop: clamp(b.drop - (tier - 1) * 3, 3, 42),
      weight: weightForTier(b.weight, tier), volume: round(1 + tier * 0.2),
      slot: b.slot, armorCategory: b.categories[clamp(tier - 1, 0, b.categories.length - 1)],
      icon: '🛡', sprite: ITEM_ASSET_BASE + b.folder + '/' + b.sprite
    }));
  }
});

Object.keys(CONTAINER_PURPOSES).forEach(kind => {
  const p = CONTAINER_PURPOSES[kind];
  CONTAINER_CLASSES.forEach(cls => {
    catalog.push(makeEntry({
      id: kind + '_' + cls.id,
      type: 'container', base: kind, baseName: p.name,
      name: cls.name + ' ' + p.name.toLowerCase() + ' (' + p.purpose + ')',
      damage: 0, drop: cls.id === 'plain' ? 35 : cls.id === 'fine' ? 12 : 3,
      weight: round(p.weight + cls.weight, 2), volume: p.volume,
      capacity: p.volume + cls.slots, containerKind: kind, purpose: p.purpose,
      accept: p.accept, worn: p.worn, mastery: cls.rank, containerClass: cls.id,
      classNumber: cls.number, tierWeight: cls.weight,
      icon: '🎒', sprite: ITEM_ASSET_BASE + 'containers/' + p.sprite
    }));
  });
});

/* Две ступени одного качества могут получить одну школу. Чтобы строки лавки
   и ключи остатка не сливались, повторное имя получает номер тира. */
const usedNames = new Set();
catalog.forEach(it => {
  if (it.type !== 'weapon' && it.type !== 'armor') return;
  if (usedNames.has(it.name)) it.name += ' (тир ' + it.tier + ')';
  usedNames.add(it.name);
});

/** Полная база: 70 оружий + 120 доспехов + 12 ёмкостей = 202 записи. */
export const ITEM_DB = catalog;
export const ITEM_IDS = ITEM_DB.map(i => i.id);
export const ITEM_BY_ID = new Map(ITEM_DB.map(i => [i.id, i]));
export const ITEM_ID_SET = new Set(ITEM_IDS);
/* Дополнительные записи (например, свитки) живут отдельно от базовых 202,
   но доступны тем же itemById/itemInstance и генератору каталога. */
const EXTRA_BY_ID = new Map();
export function registerCatalogItems(defs){
  (Array.isArray(defs) ? defs : []).forEach(def => {
    if (def && def.id) EXTRA_BY_ID.set(def.id, def);
  });
  return EXTRA_BY_ID.size;
}
export function itemById(id){
  return ITEM_BY_ID.get(id) || EXTRA_BY_ID.get(id) || null;
}

/* Локальный «mm6world-style» генератор: тип, урон и шанс выпадения уже лежат
   в записи; сеть не используется. Тир добычи задаёт вызывающая сторона. */
export function catalogItems(type, tier){
  const numeric = tier !== null && tier !== undefined && (typeof tier === 'number' || /^\d+$/.test(String(tier)));
  const wanted = numeric ? clampTier(tier) : tier;
  const pool = EXTRA_BY_ID.size ? ITEM_DB.concat([...EXTRA_BY_ID.values()]) : ITEM_DB;
  return pool.filter(i => (!type || i.type === type) &&
    (wanted === null || wanted === undefined || i.tier === wanted));
}
export function rollCatalogItem(type, tier, rng = Math.random){
  const pool = catalogItems(type, tier);
  if (!pool.length) return null;
  const total = pool.reduce((s, i) => s + Math.max(1, Number(i.drop) || 1), 0);
  let roll = Math.max(0, Math.min(1, Number(rng()) || 0)) * total;
  for (const item of pool) {
    roll -= Math.max(1, Number(item.drop) || 1);
    if (roll <= 0) return item;
  }
  return pool[pool.length - 1];
}

/** Слои элемента хранятся в данных schools, а не в имени файла. */
export function elementLayerPaths(item){
  const schools = (item && item.schools) || [];
  return schools.map(id => {
    const s = schoolById(id);
    return s ? ITEM_ASSET_BASE + 'elements/' + s.layer + '.svg' : null;
  }).filter(Boolean);
}
export function elementLayers(item){
  return ((item && item.schools) || []).map(id => {
    const s = schoolById(id);
    return s ? { id, name: s.name, src: ITEM_ASSET_BASE + 'elements/' + s.layer + '.svg' } : null;
  }).filter(Boolean);
}

/* Качество — отдельный SVG-слой; рендер маскирует его силуэтом базового предмета. */
export const QUALITY_IDS = QUALITY_BY_TIER.map(q => q.id);
export function qualityLayerPath(id){
  return QUALITY_IDS.includes(id) ? ITEM_ASSET_BASE + 'quality/' + id + '.svg' : null;
}
export function qualityLayer(item){
  if (!item) return null;
  const id = item.qualityId;
  if (QUALITY_IDS.includes(id)) return { id, src: qualityLayerPath(id) };
  const n = Number(item.quality);
  return Number.isInteger(n) && n >= 0 && n < QUALITY_IDS.length
    ? { id: QUALITY_IDS[n], src: qualityLayerPath(QUALITY_IDS[n]) } : null;
}
/* Старые имена D28 несут «++» и «★» вместо слов о качестве. В MM6 качество
   подписано словами (ржавое → острое → золотое → волшебное), поэтому знаки
   качества из отображаемого имени убираются. */
export function cleanItemName(name){
  return String(name || '').replace(/\s*[+★]+\s*/g, ' ').replace(/\s+/g, ' ').trim();
}
export function itemDisplayName(item){
  if (!item) return '';
  return cleanItemName(item.name || item.baseName || String(item.id || 'Предмет'));
}

export function weaponDefsForSet(set){
  const families = set === 'mage' ? ['staff', 'dagger', 'mace']
    : set === 'archer' ? ['bow', 'spear', 'dagger']
    : ['sword', 'dagger', 'axe', 'mace'];
  const defs = ITEM_DB.filter(i => i.type === 'weapon' && families.includes(i.base));
  const step = Math.max(1, Math.floor(defs.length / 16));
  return defs.filter((_, i) => i % step === 0).slice(0, 16).map(it => ({
    id: it.id, name: it.name, dmg: it.damage, cost: 1 + it.tier, kind: it.wkind,
    quality: it.quality, tier: it.tier, schools: it.schools.slice(), weight: it.weight, sprite: it.sprite
  }));
}

export function armorDefs(){
  return ITEM_DB.filter(i => i.type === 'armor').map(it => ({
    id: it.id, base: it.base, group: it.id, name: it.name, def: it.defense, cost: 2 + it.tier * 2,
    set: it.tier <= 3 ? 'mage' : it.tier <= 6 ? 'archer' : 'warrior',
    slot: it.slot, dir: 'def', sprite: it.sprite, icon: it.icon,
    weight: it.weight, armorCategory: it.armorCategory, tier: it.tier,
    schools: it.schools.slice(), grade: it.grade, quality: it.quality
  }));
}

export function tieredEquipmentDefs(){
  return ITEM_DB.filter(i => i.type === 'armor' && ['greaves', 'boots', 'bracers', 'gloves'].includes(i.base)).map(it => ({
    id: it.id, base: it.base, group: it.base, tier: it.tier, name: it.name, def: it.defense,
    cost: 2 + it.tier * 5, set: it.tier <= 3 ? 'mage' : it.tier <= 6 ? 'archer' : 'warrior',
    slot: it.slot, dir: 'def', shops: it.tier <= 3 ? ['magic'] : ['armory', 'armor'],
    sprite: it.sprite, icon: '🛡', weight: it.weight, armorCategory: it.armorCategory,
    schools: it.schools.slice(), grade: it.grade
  }));
}

export const STARTING_RAGS = {
  name: 'Тряпичная одежда', weight: 1, armorCategory: 'cloth', def: 0, cost: 0,
  set: 'any', slot: 'body', dir: 'def', sprite: ITEM_ASSET_BASE + 'armor/robe.svg',
  unsellable: true, unequippable: true, starting: true
};

/* Механики школ фиксируются здесь и в docs/DESIGN.md; урон идёт мимо формулы
   max(0, attack − defense), как и стихийный урон гранат. */
export const SCHOOL_MECHANICS = {
  flame: { ordinary: 'доп. урон и поджог', expert: 'Огненная стрела при ударе' },
  water: { ordinary: 'замедление цели', expert: 'Оцепенение' },
  earth: { ordinary: 'бонус защиты носителю', expert: 'Каменная кожа' },
  wind: { ordinary: 'бонус скорости и уклонения', expert: 'Рывок ветра' },
  dark: { ordinary: 'вытягивание жизни и кровотечение', expert: 'усиленный вампиризм' },
  light: { ordinary: 'лечение носителя при ударе, доп. урон нежити', expert: 'Луч света' }
};

/* ── Прочность ─────────────────────────────────────────────────────────
   Запас прочности зависит от качества: ржавое ~10 боёв, острое ~20,
   золотое ~35, волшебное ~50. Каждый бой снимает единицу; урон и защита
   падают пропорционально остатку, при нуле вещь «в негодности». */
export const DURABILITY_BY_QUALITY = [10, 20, 35, 50];
export function durabilityQuality(item){
  const q = Number(item && item.quality);
  if (Number.isInteger(q) && q >= 0 && q <= 3) return q;
  const tier = Number(item && item.tier);
  if (tier >= 6) return 3;
  if (tier >= 3) return 2;
  if (tier === 2) return 1;
  return 0;
}
export function durabilityMax(item){
  return DURABILITY_BY_QUALITY[durabilityQuality(item)] || DURABILITY_BY_QUALITY[0];
}
export function isWearable(item){
  return !!(item && (item.type === 'weapon' || item.type === 'armor'));
}
export function initDurability(item){
  if (!isWearable(item)) return item;
  if (!Number.isFinite(item.maxDurability)) item.maxDurability = durabilityMax(item);
  if (!Number.isFinite(item.durability)) item.durability = item.maxDurability;
  item.durability = Math.max(0, Math.min(item.maxDurability, Math.trunc(item.durability)));
  return item;
}
export function durabilityState(item){
  if (!isWearable(item)) return null;
  const max = Number.isFinite(item.maxDurability) ? item.maxDurability : durabilityMax(item);
  const current = Number.isFinite(item.durability) ? Math.max(0, Math.min(max, item.durability)) : max;
  const pct = max > 0 ? Math.round(current / max * 100) : 0;
  return {
    current, max, pct, broken: current <= 0,
    label: current <= 0 ? 'в негодности' : current + '/' + max + ' · ' + pct + '%'
  };
}
/* 0…1: при нуле прочности вещь не даёт ни урона, ни защиты. */
export function durabilityMultiplier(item){
  const st = durabilityState(item);
  return st && st.max > 0 ? st.current / st.max : 1;
}
export function wearDurability(item, amount = 1){
  if (!isWearable(item)) return null;
  initDurability(item);
  item.durability = Math.max(0, Math.min(item.maxDurability, item.durability - Math.max(0, amount)));
  return durabilityState(item);
}
/* Цена починки растёт с тиром: недостающая прочность × (1 + тир/2). */
export function repairCost(item){
  const st = durabilityState(item);
  if (!st || st.current >= st.max) return 0;
  const tier = Math.max(1, Math.min(10, Math.trunc(Number(item.tier) || 1)));
  return Math.max(1, Math.ceil((st.max - st.current) * (1 + tier / 2)));
}
export function repairItem(item){
  if (!isWearable(item)) return false;
  initDurability(item);
  const needed = item.durability < item.maxDurability;
  item.durability = item.maxDurability;
  return needed;
}

/* ── Наборы ────────────────────────────────────────────────────────────
   Классовый набор собирается из надетых вещей одного «set». Три ступени
   дают малый, средний и полный бонус к атаке и защите героя. */
export const SET_TOTAL = 3;
export const SET_NAMES = { warrior: 'Воитель', mage: 'Маг', archer: 'Лучник', any: 'Любой' };
export const SET_BONUS_STEPS = [
  { count: 1, level: 'малый', atk: 1, def: 1 },
  { count: 2, level: 'средний', atk: 2, def: 2 },
  { count: 3, level: 'полный', atk: 3, def: 3 }
];
export function itemSetKey(item){
  if (!item) return null;
  const own = item.set && SET_NAMES[item.set] && item.set !== 'any' ? item.set : null;
  if (own) return own;
  const list = Array.isArray(item.sets) ? item.sets : [];
  return list.find(key => SET_NAMES[key] && key !== 'any') || null;
}
export function itemInSet(item, setKey){
  if (!setKey || !SET_NAMES[setKey] || setKey === 'any') return false;
  if (item && item.set === setKey) return true;
  return !!(item && Array.isArray(item.sets) && item.sets.includes(setKey));
}
function setStepFor(count){
  const capped = Math.max(0, Math.min(SET_TOTAL, Math.trunc(Number(count) || 0)));
  return SET_BONUS_STEPS.find(s => s.count === capped) || null;
}
export function setBonusText(step){
  if (!step) return 'бонус ещё не активен';
  return '+' + step.atk + ' к атаке, +' + step.def + ' к защите';
}
/* Надетые вещи одного набора → бонус. Принимает массив надетых предметов. */
export function setBonus(equipped, setKey){
  const key = SET_NAMES[setKey] && setKey !== 'any' ? setKey : null;
  const worn = (Array.isArray(equipped) ? equipped : []).filter(it => itemInSet(it, key));
  const count = Math.min(SET_TOTAL, worn.length);
  const step = setStepFor(count);
  const bonusText = step ? setBonusText(step) : 'бонус ещё не активен';
  return {
    set: key, name: key ? SET_NAMES[key] : 'без набора',
    count, total: SET_TOTAL, level: step ? step.level : 'нет',
    atk: step ? step.atk : 0, def: step ? step.def : 0,
    bonusText,
    text: (key ? SET_NAMES[key] : 'набор') + ' · ' + count + '/' + SET_TOTAL + ' · ' + bonusText,
    next: count < SET_TOTAL ? SET_TOTAL - count : 0,
    items: worn.map(it => it.name || it.id)
  };
}
/* Прогресс конкретной вещи в наборе: сколько всего надето и какой бонус. */
export function setProgress(item, equipped, setKey){
  const key = itemSetKey(item) || (SET_NAMES[setKey] && setKey !== 'any' ? setKey : null);
  if (!key) return null;
  const info = setBonus(equipped, key);
  return Object.assign({}, info, {
    name: SET_NAMES[key],
    text: SET_NAMES[key] + ' · ' + info.count + '/' + SET_TOTAL + ' · ' + info.bonusText +
      (info.next ? ' · ещё ' + info.next + ' до полного' : ' · полный бонус')
  });
}

/* Готовый предмет для инвентаря: поля приведены к формату Games/mm6 index.html. */
export function itemInstance(id, extra){
  const def = itemById(id);
  if (!def) return null;
  const it = Object.assign({}, def);
  delete it.drop;
  delete it.baseName;
  if (it.type === 'weapon') {
    it.dmg = it.damage; it.baseDmg = it.damage;
    it.cost = 1 + it.tier; it.sell = sellPriceFor(it);
    it.reforges = 0; it.enchant = null;
  } else if (it.type === 'armor') {
    it.def = it.defense; it.cost = 2 + it.tier * 2;
    it.sell = sellPriceFor(it); it.dir = 'def';
  } else if (it.type === 'container') {
    it.magic = it.magic && typeof it.magic === 'object' ? Object.assign({}, it.magic) : {};
  }
  if (isWearable(it)) initDurability(it);
  return Object.assign(it, extra || {});
}

/** Сводка для CDP-проверок: правила, образцы, слои и валидация базы. */
export function itemReport(){
  const errors = [];
  if (ITEM_DB.length !== 202) errors.push('Ожидается 202 записи каталога');
  ITEM_DB.forEach(it => {
    if (!/^[a-z0-9_]+$/.test(it.id)) errors.push('Не-English id: ' + it.id);
    if (typeof it.damage !== 'number') errors.push('Нет ущерба: ' + it.id);
    if (!Number.isFinite(it.drop)) errors.push('Нет шанса выпадения: ' + it.id);
    if (it.type === 'container') {
      if (it.schools.length) errors.push('Слой на контейнере: ' + it.id);
      if (!CONTAINER_TIERS.some(t => t.id === it.tier)) errors.push('Неизвестный тир ёмкости: ' + it.id);
      if (!it.worn && !['chest', 'bag'].includes(it.containerKind)) errors.push('Не носится и не в инвентаре: ' + it.id);
      if (it.worn && !['belt', 'purse'].includes(it.containerKind)) errors.push('Сундук/мешок нельзя надевать: ' + it.id);
    } else {
      if (!schoolsValid(it.schools, it.tier)) errors.push('Неверные школы: ' + it.id);
      if (it.tier <= 2 && (it.schools.length || it.grade)) errors.push('Магия на тире 1–2: ' + it.id);
    }
  });
  if (INVENTORY_GRID.cols !== 15 || INVENTORY_GRID.rows !== 10 || INVENTORY_GRID.cells !== 150)
    errors.push('Сетка инвентаря должна быть 15×10');
  if (CONTAINER_CLASSES.length !== 3 || CONTAINER_CLASSES.map(c => c.slots).join(',') !== '2,4,6')
    errors.push('Классы ёмкостей 1/2/3 должны давать +2/+4/+6');
  ['chest', 'bag'].forEach(kind => { if (CONTAINER_PURPOSES[kind].worn) errors.push(kind + ' нельзя надевать'); });
  ['belt', 'purse'].forEach(kind => { if (!CONTAINER_PURPOSES[kind].worn) errors.push(kind + ' должен надеваться'); });
  const itemNames = ITEM_DB.map(it => it.name);
  if (new Set(itemNames).size !== itemNames.length) errors.push('Имена предметов повторяются');
  if (itemNames.some(name => /[+★]/.test(String(name)))) errors.push('В имени остался знак качества');
  const examples = {
    dagger_rusty: (itemById('dagger_rusty') || {}).name,
    dagger_flame: (itemById('dagger_flame') || {}).name,
    sword_holy: (itemById('sword_holy') || {}).name,
    sword_dark: (itemById('sword_dark') || {}).name,
    sword_dark_ice: (itemById('sword_dark_ice') || {}).name,
    breastplate_flame: (itemById('breastplate_flame') || {}).name
  };
  Object.entries({ dagger_rusty: 'Ржавый кинжал', dagger_flame: 'Золотой кинжал пламени',
    sword_holy: 'Золотой меч света', sword_dark: 'Волшебный тёмный меч крови',
    sword_dark_ice: 'Волшебный тёмный ледяной меч',
    breastplate_flame: 'Золотой панцирь пламени' })
    .forEach(([id, name]) => { if (examples[id] !== name) errors.push(id + ' → ' + examples[id]); });
  const secondSchoolTiers = [...new Set(ITEM_DB.filter(i => i.schools.length === 2).map(i => i.tier))].sort((a, b) => a - b);
  const magicTiers1_2 = ITEM_DB.filter(i => i.type !== 'container' && i.tier <= 2 &&
    (i.schools.length || i.grade)).map(i => i.id);
  const layers = elementLayerPaths({ schools: SCHOOL_IDS });
  if (layers.length !== 6) errors.push('Ожидается шесть слоёв');
  const qualityPaths = QUALITY_IDS.map(qualityLayerPath);
  if (qualityPaths.length !== 4 || qualityPaths.some(p => !p || !p.includes('/quality/'))) errors.push('Ожидается четыре слоя качества');
  const noQuality = ITEM_DB.filter(it => !qualityLayer(it)).map(it => it.id);
  if (noQuality.length) errors.push('Нет слоя качества: ' + noQuality.join(', '));
  const noSprite = ITEM_DB.filter(it => !it.sprite).map(it => it.id);
  if (noSprite.length) errors.push('Нет базового SVG: ' + noSprite.join(', '));
  const novice = effectPower({ tier: 3, schools: ['flame'], damage: 100 }, 'flame', 100);
  const master = effectPower({ tier: 6, schools: ['flame'], damage: 100 }, 'flame', 100);
  const expert = effectPower({ tier: 8, schools: ['flame', 'water'], damage: 100 }, 'flame', 100);
  const second = effectPower({ tier: 8, schools: ['flame', 'water'], damage: 100 }, 'water', 100);
  /* Броня считает силу эффекта от защиты + тир, а не от атаки. */
  const armor = effectPower({ type: 'armor', tier: 6, schools: ['flame'], def: 10 }, 'flame');
  if (novice < 10 || novice > 20 || master < 25 || master > 35 || expert < 40 || second < 5 || second > 20)
    errors.push('Проценты грейдов вне диапазона');
  if (armor !== 5) errors.push('Броня должна использовать защиту и тир как базу эффекта: ' + armor);
  if (!secondSchoolTiers.length || secondSchoolTiers.some(t => t < 8))
    errors.push('Вторая школа возможна только на тирах 8–10');
  if (magicTiers1_2.length) errors.push('На тирах 1–2 нет магии: ' + magicTiers1_2.join(', '));
  const setSample = setBonus([
    { name: 'a', set: 'warrior' }, { name: 'b', set: 'warrior' }, { name: 'c', set: 'warrior' }
  ], 'warrior');
  if (setSample.count !== 3 || setSample.atk !== 3 || setSample.def !== 3)
    errors.push('Полный набор из трёх вещей должен давать +3/+3');
  if (SET_BONUS_STEPS.map(s => s.count).join(',') !== '1,2,3')
    errors.push('Ступени набора должны быть 1/3, 2/3, 3/3');
  if (DURABILITY_BY_QUALITY.join(',') !== '10,20,35,50')
    errors.push('Прочность по качеству должна быть 10/20/35/50');
  const wornSample = initDurability({ type: 'weapon', name: 'x', quality: 3 });
  if (wornSample.maxDurability !== 50 || wornSample.durability !== 50)
    errors.push('Волшебная вещь должна иметь 50 прочности');
  const brokenSample = initDurability({ type: 'weapon', name: 'y', quality: 0, durability: 0 });
  if (durabilityState(brokenSample).label !== 'в негодности')
    errors.push('Нулевая прочность должна быть «в негодности»');
  if (repairCost({ type: 'weapon', name: 'z', tier: 1, quality: 0, durability: 0, maxDurability: 10 }) <= 0)
    errors.push('Починка должна стоить золото');
  if (SELL_RATES.join(',') !== '0.25,0.5,0.65,0.8')
    errors.push('Продажа по тирам должна быть 25/50/65/80%');
  const sellSample = sellPriceFor({ type: 'weapon', cost: 100, quality: 0 });
  if (sellSample !== 25) errors.push('Ржавое оружие должно продаваться за 25% цены');
  if (CONTAINER_PURPOSES.purse.purpose !== 'монеты и драгоценности')
    errors.push('Мошна должна хранить монеты и драгоценности');
  if (CONTAINER_PURPOSES.belt.purpose !== 'зелья, травы и еда')
    errors.push('Пояс должен хранить зелья, травы и еду');
  return {
    ok: !errors.length, errors, count: ITEM_DB.length, examples,
    secondSchoolTiers, magicTiers1_2,
    types: { weapon: ITEM_DB.filter(i => i.type === 'weapon').length,
      armor: ITEM_DB.filter(i => i.type === 'armor').length,
      container: ITEM_DB.filter(i => i.type === 'container').length },
    elements: SCHOOL_IDS.slice(), layers, qualityPaths, grades: MAGIC_GRADES,
    mechanics: SCHOOL_MECHANICS, grid: INVENTORY_GRID,
    quality: QUALITY_BY_TIER, containers: CONTAINER_PURPOSES,
    sellRates: SELL_RATES, sellSample,
    containerClasses: CONTAINER_CLASSES,
    sets: SET_BONUS_STEPS, setSample,
    durability: { byQuality: DURABILITY_BY_QUALITY, wornSample, brokenSample },
    powers: { novice, master, expert, second, armor }
  };
}
