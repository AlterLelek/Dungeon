import { HEROES } from './heroes/index.js';
import { VERSION } from '../../version.js';

export { VERSION };
export const GRID = 15;          // поле 15×15 клеток
export const CELL = 32;
export const WORLD = GRID * CELL; // 480px, размер игрового поля

export { HEROES };

export const WARRIOR_WEAPONS = [
  {name:"Кулаки", css:"q-normal", dmg:1, cost:0, sprite:"../../assets/items/weapons/sword.svg"},
  {name:"Кинжал", css:"q-rusty", dmg:2, cost:1, sprite:"../../assets/items/weapons/dagger.svg"},
  {name:"Меч", css:"q-rusty", dmg:3, cost:2, sprite:"../../assets/items/weapons/sword.svg"},
  {name:"Топор", css:"q-rusty", dmg:4, cost:3, sprite:"../../assets/items/weapons/axe.svg"},
  {name:"Молот", css:"q-rusty", dmg:5, cost:4, sprite:"../../assets/items/weapons/axe.svg"},
  {name:"Кинжал+", css:"q-normal", dmg:6, cost:5}, {name:"Меч+", css:"q-normal", dmg:7, cost:6},
  {name:"Топор+", css:"q-normal", dmg:8, cost:7}, {name:"Молот+", css:"q-normal", dmg:9, cost:8},
  {name:"Кинжал++", css:"q-gold", dmg:10, cost:9}, {name:"Меч++", css:"q-gold", dmg:11, cost:10},
  {name:"Топор++", css:"q-gold", dmg:12, cost:11}, {name:"Молот++", css:"q-gold", dmg:13, cost:12},
  {name:"Кинжал★", css:"q-magic", dmg:14, cost:13}, {name:"Меч★", css:"q-magic", dmg:15, cost:14},
  {name:"Топор★", css:"q-magic", dmg:16, cost:15}, {name:"Молот★", css:"q-magic", dmg:17, cost:16}
];

export const MAGE_WEAPONS = [
  {name:"Кулаки", css:"q-normal", dmg:1, cost:0}, {name:"Кольцо", css:"q-rusty", dmg:2, cost:1},
  {name:"Палочка", css:"q-rusty", dmg:3, cost:2, sprite:"../../assets/items/weapons/staff.svg"},
  {name:"Амулет", css:"q-rusty", dmg:4, cost:3}, {name:"Книга", css:"q-rusty", dmg:5, cost:4},
  {name:"Кольцо+", css:"q-normal", dmg:6, cost:5}, {name:"Палочка+", css:"q-normal", dmg:7, cost:6},
  {name:"Амулет+", css:"q-normal", dmg:8, cost:7}, {name:"Книга+", css:"q-normal", dmg:9, cost:8},
  {name:"Кольцо++", css:"q-gold", dmg:10, cost:9}, {name:"Палочка++", css:"q-gold", dmg:11, cost:10},
  {name:"Амулет++", css:"q-gold", dmg:12, cost:11}, {name:"Книга++", css:"q-gold", dmg:13, cost:12},
  {name:"Кольцо★", css:"q-magic", dmg:14, cost:13}, {name:"Палочка★", css:"q-magic", dmg:15, cost:14},
  {name:"Амулет★", css:"q-magic", dmg:16, cost:15}, {name:"Книга★", css:"q-magic", dmg:17, cost:16}
];

export const ARCHER_WEAPONS = [
  {name:"Кулаки", css:"q-normal", dmg:1, cost:0},
  {name:"Лук", css:"q-rusty", dmg:2, cost:1, sprite:"../../assets/items/weapons/bow.svg"},
  {name:"Арбалет", css:"q-rusty", dmg:3, cost:2, sprite:"../../assets/items/weapons/bow.svg"},
  {name:"Длинный лук", css:"q-rusty", dmg:4, cost:3}, {name:"Тяж. арбалет", css:"q-rusty", dmg:5, cost:4}, 
  {name:"Лук+", css:"q-normal", dmg:6, cost:5}, {name:"Арбалет+", css:"q-normal", dmg:7, cost:6}, 
  {name:"Длинный лук+", css:"q-normal", dmg:8, cost:7}, {name:"Тяж. арбалет+", css:"q-normal", dmg:9, cost:8}, 
  {name:"Лук++", css:"q-gold", dmg:10, cost:9}, {name:"Арбалет++", css:"q-gold", dmg:11, cost:10}, 
  {name:"Длинный лук++", css:"q-gold", dmg:12, cost:11}, {name:"Тяж. арбалет++", css:"q-gold", dmg:13, cost:12}, 
  {name:"Лук★", css:"q-magic", dmg:14, cost:13}, {name:"Арбалет★", css:"q-magic", dmg:15, cost:14}, 
  {name:"Длинный лук★", css:"q-magic", dmg:16, cost:15}, {name:"Тяж. арбалет★", css:"q-magic", dmg:17, cost:16}
];

export const ENEMY_TYPES = [
  "💀","👻","🐭","🕷","👺","🧟","🐢","😈","🧙‍♂️","🦹",
  "🐺","👹","🪓","🧌","🗿","🧛","🧟‍♀️","🧜‍♀️","🐉","🧙"
];
export const ENEMY_NAMES = {
  "💀": "Скелет", "👻": "Призрак", "🐭": "Мышь", "🕷": "Паук",
  "👺": "Огр", "🧟": "Зомби", "🐢": "Черепаха", "😈": "Черт",
  "🧙‍♂️": "Некромант", "🦹": "Тёмный арбалетчик",
  "🐺": "Волк", "👹": "Гоблин", "🪓": "Орк", "🧌": "Тролль", "🗿": "Голем",
  "🧛": "Вампир", "🧟‍♀️": "Мумия", "🧜‍♀️": "Сирена", "🐉": "Виверна", "🧙": "Лич"
};

// Причины смерти: все монстры, их магия (яд) и прочее.
export const ENEMY_KILLER_NAMES = {
  "💀": "убит скелетом", "👻": "убит призраком", "🐭": "убит мышью", "🕷": "убит пауком",
  "👺": "убит огром", "🧟": "убит зомби", "🐢": "убит черепахой", "😈": "убит чертом",
  "🧙‍♂️": "убит некромантом", "🦹": "убит тёмным арбалетчиком",
  "🐺": "убит волком", "👹": "убит гоблином", "🪓": "убит орком", "🧌": "убит троллем",
  "🗿": "убит големом", "🧛": "убит вампиром", "🧟‍♀️": "убит мумией",
  "🧜‍♀️": "убит сиреной", "🐉": "убит виверной", "🧙": "убит личем"
};

export const DEATH_CAUSES = [
  ...ENEMY_TYPES.map(t => ({ key: t, icon: t, label: ENEMY_KILLER_NAMES[t] })),
  { key: 'poison', icon: '☠️', label: 'убит ядом' },
  { key: 'unknown', icon: '❓', label: 'другая причина' }
];

export const ENEMY_BASE = {
  "💀": {hp:100, atk:5, def:0, speed:1, interest1:"Герой", interest2:"Атака", special:"Вампиризм"},
  "👻": {hp:75, atk:4, def:0, speed:1, interest1:"Герой", interest2:"Мана", special:"Сжигание маны"},
  "🐭": {hp:50, atk:3, def:0, speed:2, interest1:"Жизнь", interest2:"Герой", special:"Деление 1/3"},
  "🕷": {hp:60, atk:4, def:0, speed:2, interest1:"Герой", interest2:"-", special:"Замедление"},
  "👺": {hp:130, atk:6, def:1, speed:1, interest1:"Герой", interest2:"Бонусы", special:"Съедание бонусов"},
  "🧟": {hp:150, atk:6, def:1, speed:1, interest1:"Герой", interest2:"-", special:"Яд"},
  "🐢": {hp:200, atk:3, def:8, speed:1, interest1:"Герой", interest2:"Защита", special:"Толстая защита"},
  "😈": {hp:85, atk:7, def:2, speed:1, interest1:"Герой", interest2:"-", special:"Регенерация"},
  "🧙‍♂️": {hp:90, atk:5, def:2, speed:1, interest1:"Трупы", interest2:"-", special:"Поднятие"},
  "🦹": {hp:85, atk:8, def:1, speed:1, interest1:"Герой", interest2:"-", special:"Стрельба 2 + Вампиризм"},
  "🐺": {hp:70, atk:6, def:1, speed:2, interest1:"Герой", interest2:"-", special:"Быстрая атака"},
  "👹": {hp:65, atk:5, def:1, speed:2, interest1:"Герой", interest2:"Монеты", special:"Находка монет"},
  "🪓": {hp:120, atk:7, def:2, speed:1, interest1:"Герой", interest2:"-", special:"Тяжёлый топор"},
  "🧌": {hp:175, atk:9, def:3, speed:1, interest1:"Герой", interest2:"-", special:"Долгое восстановление"},
  "🗿": {hp:240, atk:8, def:7, speed:1, interest1:"Герой", interest2:"Защита", special:"Каменная броня"},
  "🧛": {hp:145, atk:11, def:3, speed:2, interest1:"Герой", interest2:"Жизнь", special:"Вампиризм + магия"},
  "🧟‍♀️": {hp:160, atk:8, def:4, speed:1, interest1:"Герой", interest2:"-", special:"Яд"},
  "🧜‍♀️": {hp:105, atk:9, def:2, speed:2, interest1:"Герой", interest2:"Мана", special:"Магическая песнь"},
  "🐉": {hp:210, atk:12, def:4, speed:2, interest1:"Герой", interest2:"-", special:"Огненный выдох + магия"},
  "🧙": {hp:190, atk:14, def:5, speed:1, interest1:"Герой", interest2:"Мана", special:"Мощная магия"}
};

export const MONSTER_SKINS = {
  "💀": ["skeleton_0","skeleton_1","skeleton_2","skeleton_3","skeleton_4","skeleton_5","skeleton_6","skeleton_7","skeleton_8","skeleton_9"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "👻": ["ghost_0","ghost_1","ghost_2","ghost_3"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🐭": ["rat_0"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🕷": ["spider_0","spider_1","spider_2","spider_3"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "👺": ["orge_0","orge_1","orge_2","orge_3"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🧟": ["undead_0","undead_1","undead_2","undead_3","undead_4","undead_5","undead_6"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🐢": ["turtle_0","turtle_1","turtle_2","turtle_3"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "😈": ["demon_0","demon_1","demon_2","demon_3","imp_0","imp_1","imp_2","imp_3"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🧙‍♂️": ["necromancer_0","necromancer_1","necromancer_2","necromancer_3","necromancer_4","necromancer_5","necromancer_6","necromancer_7"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🦹": ["dark_archer_0","dark_archer_1","dark_archer_2","dark_archer_3"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🐺": ["rat_0"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "👹": ["imp_0","imp_1","imp_2","imp_3"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🪓": ["orc"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🧌": ["orge_0","orge_1","orge_2","orge_3"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🗿": ["turtle_0","turtle_1","turtle_2","turtle_3"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🧛": ["demon_0","demon_1","demon_2","demon_3"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🧟‍♀️": ["undead_0","undead_1","undead_2","undead_3","undead_4","undead_5","undead_6"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🧜‍♀️": ["ghost_0","ghost_1","ghost_2","ghost_3"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🐉": ["skeleton_7","skeleton_8","skeleton_9"].map(n => `../../assets/sprites/generated/${n}.svg`),
  "🧙": ["necromancer_5","necromancer_6","necromancer_7"].map(n => `../../assets/sprites/generated/${n}.svg`)
};

export const ITEM_TYPES = ['coin', 'star', 'shield', 'heart', 'mana', 'lightning', 'heal', 'stun', 'hurricane'];