# Передача ассетов в другой чат

Таблица для работы с графикой проекта: все SVG и все PNG с обозначениями,
иерархией, привязкой к играм и превью. Формат повторяет каталог ассетов
на хабе (`index.html`), но добавлены колонки «Обозначение», «Иерархия» и «Пара».

Всего: **1066 SVG** и **275 PNG**. Из них SVG в каталоге хаба — 757,
мастер-SVG (`shared/assets/master`) — 305, остальные — локальные копии и обёртки.

## Как читать колонки

- **Название файла** — имя в репозитории; путь указан в превью-картинке.
- **Обозначение** — пиктограмма и подпись. Для зданий канонические `sign_icon`/`sign_text`
  из `assets/buildings-batch.json`; для остальных — навигационная пиктограмма по категории.
- **Иерархия** — группа › тип › подкатегория (для зданий — `Здания › категории`).
- **Привязка** — игры из `assets/manifest.json` (`+` используется, `−` нет, `дин.` — путь собирается
  динамически) и файлы, где найдено имя. Для мастер-обёток указан статус векторизации из `registry.json`.
- **Пара** — одноимённый PNG для SVG (или SVG для PNG), если существует.
- **Картинка** — встроенное превью с относительным путём; работает в просмотрщике Markdown репозитория.

> Источники: `assets/manifest.json`, `shared/assets/master/registry.json`,
> `assets/buildings-batch.json` и полный обход `.svg`/`.png` в репозитории.
> Обновить после добавления файлов: `node scripts/build-asset-handoff.js`.

## SVG

### 🧙 Персонажи (26)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| angel_0.svg | 🧙 Персонажи · `angel` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/angel.js, games/dungeon28/shared-data.js, games/labyrinth/index.html, games/sf2_battles/index.html | `shared/assets/master/heroes/angel_0.png` | ![angel_0.svg](../assets/sprites/generated/angel_0.svg) |
| angel_1.svg | 🧙 Персонажи · `angel` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/angel.js | `shared/assets/master/heroes/angel_1.png` | ![angel_1.svg](../assets/sprites/generated/angel_1.svg) |
| angel_2.svg | 🧙 Персонажи · `angel` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/angel.js | `shared/assets/master/heroes/angel_2.png` | ![angel_2.svg](../assets/sprites/generated/angel_2.svg) |
| angel_3.svg | 🧙 Персонажи · `angel` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/angel.js, games/mm6/index.html | `shared/assets/master/heroes/angel_3.png` | ![angel_3.svg](../assets/sprites/generated/angel_3.svg) |
| archer.svg | 🧙 Персонажи · `archer` | Персонажи › generated | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/heroes/archer.js, games/dungeon28/heroes/index.js | `shared/assets/master/heroes/archer.png` | ![archer.svg](../assets/sprites/generated/archer.svg) |
| battle_angel_0.svg | 🧙 Персонажи · `battle` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/angel.js, games/dungeon28/shared-data.js, games/labyrinth/index.html, games/sf2_battles/index.html | `shared/assets/master/heroes/battle_angel_0.png` | ![battle_angel_0.svg](../assets/sprites/generated/battle_angel_0.svg) |
| battle_angel_1.svg | 🧙 Персонажи · `battle` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/angel.js | `shared/assets/master/heroes/battle_angel_1.png` | ![battle_angel_1.svg](../assets/sprites/generated/battle_angel_1.svg) |
| battle_angel_2.svg | 🧙 Персонажи · `battle` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/angel.js | `shared/assets/master/heroes/battle_angel_2.png` | ![battle_angel_2.svg](../assets/sprites/generated/battle_angel_2.svg) |
| battle_angel_3.svg | 🧙 Персонажи · `battle` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/angel.js | `shared/assets/master/heroes/battle_angel_3.png` | ![battle_angel_3.svg](../assets/sprites/generated/battle_angel_3.svg) |
| elf_archer_0.svg | 🧙 Персонажи · `elf` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/archer.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | `shared/assets/master/heroes/elf_archer_0.png` | ![elf_archer_0.svg](../assets/sprites/generated/elf_archer_0.svg) |
| elf_archer_1.svg | 🧙 Персонажи · `elf` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/archer.js | `shared/assets/master/heroes/elf_archer_1.png` | ![elf_archer_1.svg](../assets/sprites/generated/elf_archer_1.svg) |
| elf_archer_2.svg | 🧙 Персонажи · `elf` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/archer.js | `shared/assets/master/heroes/elf_archer_2.png` | ![elf_archer_2.svg](../assets/sprites/generated/elf_archer_2.svg) |
| elf_archer_3.svg | 🧙 Персонажи · `elf` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/archer.js | `shared/assets/master/heroes/elf_archer_3.png` | ![elf_archer_3.svg](../assets/sprites/generated/elf_archer_3.svg) |
| knight_0.svg | 🧙 Персонажи · `knight` | Персонажи › generated | −, упоминания: config/dungeon28.json, games/dungeon28/heroes/warrior.js, games/labyrinth/index.html, games/mm6/data.js | — | ![knight_0.svg](../assets/sprites/generated/knight_0.svg) |
| knight_1.svg | 🧙 Персонажи · `knight` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/warrior.js | `shared/assets/master/heroes/knight_1.png` | ![knight_1.svg](../assets/sprites/generated/knight_1.svg) |
| knight_2.svg | 🧙 Персонажи · `knight` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/warrior.js | `shared/assets/master/heroes/knight_2.png` | ![knight_2.svg](../assets/sprites/generated/knight_2.svg) |
| knight_3.svg | 🧙 Персонажи · `knight` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/warrior.js | `shared/assets/master/heroes/knight_3.png` | ![knight_3.svg](../assets/sprites/generated/knight_3.svg) |
| mage.svg | 🧙 Персонажи · `mage` | Персонажи › generated | −, упоминания: games/dungeon28/game.js, games/dungeon28/heroes/angel.js, games/dungeon28/heroes/index.js, games/dungeon28/heroes/mage.js | `shared/assets/master/heroes/mage.png` | ![mage.svg](../assets/sprites/generated/mage.svg) |
| paladin_0.svg | 🧙 Персонажи · `paladin` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/paladin.js, games/labyrinth/index.html, games/mm6/index.html, games/sf2_battles/index.html | `shared/assets/master/heroes/paladin_0.png` | ![paladin_0.svg](../assets/sprites/generated/paladin_0.svg) |
| paladin_1.svg | 🧙 Персонажи · `paladin` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/paladin.js | `shared/assets/master/heroes/paladin_1.png` | ![paladin_1.svg](../assets/sprites/generated/paladin_1.svg) |
| paladin_2.svg | 🧙 Персонажи · `paladin` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/paladin.js | `shared/assets/master/heroes/paladin_2.png` | ![paladin_2.svg](../assets/sprites/generated/paladin_2.svg) |
| paladin_3.svg | 🧙 Персонажи · `paladin` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/paladin.js | `shared/assets/master/heroes/paladin_3.png` | ![paladin_3.svg](../assets/sprites/generated/paladin_3.svg) |
| wizard_0.svg | 🧙 Персонажи · `wizard` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/mage.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | `shared/assets/master/heroes/wizard_0.png` | ![wizard_0.svg](../assets/sprites/generated/wizard_0.svg) |
| wizard_1.svg | 🧙 Персонажи · `wizard` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/mage.js | `shared/assets/master/heroes/wizard_1.png` | ![wizard_1.svg](../assets/sprites/generated/wizard_1.svg) |
| wizard_2.svg | 🧙 Персонажи · `wizard` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/mage.js | `shared/assets/master/heroes/wizard_2.png` | ![wizard_2.svg](../assets/sprites/generated/wizard_2.svg) |
| wizard_3.svg | 🧙 Персонажи · `wizard` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/mage.js | `shared/assets/master/heroes/wizard_3.png` | ![wizard_3.svg](../assets/sprites/generated/wizard_3.svg) |

### 👹 Враги (55)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| dark_archer_0.svg | 👹 Враги · `dark` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html | `shared/assets/master/monsters/dark_archer_0.png` | ![dark_archer_0.svg](../assets/sprites/generated/dark_archer_0.svg) |
| dark_archer_1.svg | 👹 Враги · `dark` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/dark_archer_1.png` | ![dark_archer_1.svg](../assets/sprites/generated/dark_archer_1.svg) |
| dark_archer_2.svg | 👹 Враги · `dark` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/dark_archer_2.png` | ![dark_archer_2.svg](../assets/sprites/generated/dark_archer_2.svg) |
| dark_archer_3.svg | 👹 Враги · `dark` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/dark_archer_3.png` | ![dark_archer_3.svg](../assets/sprites/generated/dark_archer_3.svg) |
| demon_0.svg | 👹 Враги · `demon` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html | `shared/assets/master/monsters/demon_0.png` | ![demon_0.svg](../assets/sprites/generated/demon_0.svg) |
| demon_1.svg | 👹 Враги · `demon` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/demon_1.png` | ![demon_1.svg](../assets/sprites/generated/demon_1.svg) |
| demon_2.svg | 👹 Враги · `demon` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/demon_2.png` | ![demon_2.svg](../assets/sprites/generated/demon_2.svg) |
| demon_3.svg | 👹 Враги · `demon` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/demon_3.png` | ![demon_3.svg](../assets/sprites/generated/demon_3.svg) |
| ghost_0.svg | 👹 Враги · `ghost` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | `shared/assets/master/monsters/ghost_0.png` | ![ghost_0.svg](../assets/sprites/generated/ghost_0.svg) |
| ghost_1.svg | 👹 Враги · `ghost` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/ghost_1.png` | ![ghost_1.svg](../assets/sprites/generated/ghost_1.svg) |
| ghost_2.svg | 👹 Враги · `ghost` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/ghost_2.png` | ![ghost_2.svg](../assets/sprites/generated/ghost_2.svg) |
| ghost_3.svg | 👹 Враги · `ghost` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/ghost_3.png` | ![ghost_3.svg](../assets/sprites/generated/ghost_3.svg) |
| imp_0.svg | 👹 Враги · `imp` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js | `shared/assets/master/monsters/imp_0.png` | ![imp_0.svg](../assets/sprites/generated/imp_0.svg) |
| imp_1.svg | 👹 Враги · `imp` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/imp_1.png` | ![imp_1.svg](../assets/sprites/generated/imp_1.svg) |
| imp_2.svg | 👹 Враги · `imp` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/imp_2.png` | ![imp_2.svg](../assets/sprites/generated/imp_2.svg) |
| imp_3.svg | 👹 Враги · `imp` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/imp_3.png` | ![imp_3.svg](../assets/sprites/generated/imp_3.svg) |
| necromancer_0.svg | 👹 Враги · `necromancer` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/dungeon28/index.html, games/labyrinth/index.html, games/mm6/data.js | `shared/assets/master/monsters/necromancer_0.png` | ![necromancer_0.svg](../assets/sprites/generated/necromancer_0.svg) |
| necromancer_1.svg | 👹 Враги · `necromancer` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/necromancer_1.png` | ![necromancer_1.svg](../assets/sprites/generated/necromancer_1.svg) |
| necromancer_2.svg | 👹 Враги · `necromancer` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/necromancer_2.png` | ![necromancer_2.svg](../assets/sprites/generated/necromancer_2.svg) |
| necromancer_3.svg | 👹 Враги · `necromancer` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/necromancer_3.png` | ![necromancer_3.svg](../assets/sprites/generated/necromancer_3.svg) |
| necromancer_4.svg | 👹 Враги · `necromancer` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/mm6/data.js | `shared/assets/master/monsters/necromancer_4.png` | ![necromancer_4.svg](../assets/sprites/generated/necromancer_4.svg) |
| necromancer_5.svg | 👹 Враги · `necromancer` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/necromancer_5.png` | ![necromancer_5.svg](../assets/sprites/generated/necromancer_5.svg) |
| necromancer_6.svg | 👹 Враги · `necromancer` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/necromancer_6.png` | ![necromancer_6.svg](../assets/sprites/generated/necromancer_6.svg) |
| necromancer_7.svg | 👹 Враги · `necromancer` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html | `shared/assets/master/monsters/necromancer_7.png` | ![necromancer_7.svg](../assets/sprites/generated/necromancer_7.svg) |
| orc.svg | 👹 Враги · `orc` | Враги › generated | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/main.js, games/dungeon28/map.js | `shared/assets/master/monsters/orc.png` | ![orc.svg](../assets/sprites/generated/orc.svg) |
| orge_0.svg | 👹 Враги · `orge` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | `shared/assets/master/monsters/orge_0.png` | ![orge_0.svg](../assets/sprites/generated/orge_0.svg) |
| orge_1.svg | 👹 Враги · `orge` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/mm6/data.js | `shared/assets/master/monsters/orge_1.png` | ![orge_1.svg](../assets/sprites/generated/orge_1.svg) |
| orge_2.svg | 👹 Враги · `orge` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/orge_2.png` | ![orge_2.svg](../assets/sprites/generated/orge_2.svg) |
| orge_3.svg | 👹 Враги · `orge` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/orge_3.png` | ![orge_3.svg](../assets/sprites/generated/orge_3.svg) |
| rat_0.svg | 👹 Враги · `rat` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | `shared/assets/master/monsters/rat_0.png` | ![rat_0.svg](../assets/sprites/generated/rat_0.svg) |
| skeleton_0.svg | 👹 Враги · `skeleton` | Враги › generated | −, упоминания: config/dungeon28.json, games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js | — | ![skeleton_0.svg](../assets/sprites/generated/skeleton_0.svg) |
| skeleton_1.svg | 👹 Враги · `skeleton` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/skeleton_1.png` | ![skeleton_1.svg](../assets/sprites/generated/skeleton_1.svg) |
| skeleton_2.svg | 👹 Враги · `skeleton` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/skeleton_2.png` | ![skeleton_2.svg](../assets/sprites/generated/skeleton_2.svg) |
| skeleton_3.svg | 👹 Враги · `skeleton` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/skeleton_3.png` | ![skeleton_3.svg](../assets/sprites/generated/skeleton_3.svg) |
| skeleton_4.svg | 👹 Враги · `skeleton` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/skeleton_4.png` | ![skeleton_4.svg](../assets/sprites/generated/skeleton_4.svg) |
| skeleton_5.svg | 👹 Враги · `skeleton` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/skeleton_5.png` | ![skeleton_5.svg](../assets/sprites/generated/skeleton_5.svg) |
| skeleton_6.svg | 👹 Враги · `skeleton` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/skeleton_6.png` | ![skeleton_6.svg](../assets/sprites/generated/skeleton_6.svg) |
| skeleton_7.svg | 👹 Враги · `skeleton` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/skeleton_7.png` | ![skeleton_7.svg](../assets/sprites/generated/skeleton_7.svg) |
| skeleton_8.svg | 👹 Враги · `skeleton` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/skeleton_8.png` | ![skeleton_8.svg](../assets/sprites/generated/skeleton_8.svg) |
| skeleton_9.svg | 👹 Враги · `skeleton` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html | `shared/assets/master/monsters/skeleton_9.png` | ![skeleton_9.svg](../assets/sprites/generated/skeleton_9.svg) |
| spider_0.svg | 👹 Враги · `spider` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | `shared/assets/master/monsters/spider_0.png` | ![spider_0.svg](../assets/sprites/generated/spider_0.svg) |
| spider_1.svg | 👹 Враги · `spider` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/spider_1.png` | ![spider_1.svg](../assets/sprites/generated/spider_1.svg) |
| spider_2.svg | 👹 Враги · `spider` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/spider_2.png` | ![spider_2.svg](../assets/sprites/generated/spider_2.svg) |
| spider_3.svg | 👹 Враги · `spider` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/spider_3.png` | ![spider_3.svg](../assets/sprites/generated/spider_3.svg) |
| turtle_0.svg | 👹 Враги · `turtle` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html | `shared/assets/master/monsters/turtle_0.png` | ![turtle_0.svg](../assets/sprites/generated/turtle_0.svg) |
| turtle_1.svg | 👹 Враги · `turtle` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/turtle_1.png` | ![turtle_1.svg](../assets/sprites/generated/turtle_1.svg) |
| turtle_2.svg | 👹 Враги · `turtle` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/turtle_2.png` | ![turtle_2.svg](../assets/sprites/generated/turtle_2.svg) |
| turtle_3.svg | 👹 Враги · `turtle` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/turtle_3.png` | ![turtle_3.svg](../assets/sprites/generated/turtle_3.svg) |
| undead_0.svg | 👹 Враги · `undead` | Враги › generated | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | `shared/assets/master/monsters/undead_0.png` | ![undead_0.svg](../assets/sprites/generated/undead_0.svg) |
| undead_1.svg | 👹 Враги · `undead` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/undead_1.png` | ![undead_1.svg](../assets/sprites/generated/undead_1.svg) |
| undead_2.svg | 👹 Враги · `undead` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/undead_2.png` | ![undead_2.svg](../assets/sprites/generated/undead_2.svg) |
| undead_3.svg | 👹 Враги · `undead` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/undead_3.png` | ![undead_3.svg](../assets/sprites/generated/undead_3.svg) |
| undead_4.svg | 👹 Враги · `undead` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/undead_4.png` | ![undead_4.svg](../assets/sprites/generated/undead_4.svg) |
| undead_5.svg | 👹 Враги · `undead` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/undead_5.png` | ![undead_5.svg](../assets/sprites/generated/undead_5.svg) |
| undead_6.svg | 👹 Враги · `undead` | Враги › generated | −, упоминания: games/dungeon28/config.js | `shared/assets/master/monsters/undead_6.png` | ![undead_6.svg](../assets/sprites/generated/undead_6.svg) |

### ⚔ Оружие (67)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| axe.svg | ⚔ Оружие · `axe` | Оружие › weapons | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![axe.svg](../assets/items/weapons/axe.svg) |
| bow.svg | ⚔ Оружие · `bow` | Оружие › weapons | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow.svg](../assets/items/weapons/bow.svg) |
| dagger.svg | ⚔ Оружие · `dagger` | Оружие › weapons | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dagger.svg](../assets/items/weapons/dagger.svg) |
| mace.svg | ⚔ Оружие · `mace` | Оружие › weapons | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![mace.svg](../assets/items/weapons/mace.svg) |
| spear.svg | ⚔ Оружие · `spear` | Оружие › weapons | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![spear.svg](../assets/items/weapons/spear.svg) |
| staff.svg | ⚔ Оружие · `staff` | Оружие › weapons | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![staff.svg](../assets/items/weapons/staff.svg) |
| sword.svg | ⚔ Оружие · `sword` | Оружие › weapons | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![sword.svg](../assets/items/weapons/sword.svg) |
| arrow_1.svg | ⚔ Оружие · `arrow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![arrow_1.svg](../assets/sprites/items/arrow_1.svg) |
| arrow_10.svg | ⚔ Оружие · `arrow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![arrow_10.svg](../assets/sprites/items/arrow_10.svg) |
| arrow_2.svg | ⚔ Оружие · `arrow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![arrow_2.svg](../assets/sprites/items/arrow_2.svg) |
| arrow_3.svg | ⚔ Оружие · `arrow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![arrow_3.svg](../assets/sprites/items/arrow_3.svg) |
| arrow_4.svg | ⚔ Оружие · `arrow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![arrow_4.svg](../assets/sprites/items/arrow_4.svg) |
| arrow_5.svg | ⚔ Оружие · `arrow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![arrow_5.svg](../assets/sprites/items/arrow_5.svg) |
| arrow_6.svg | ⚔ Оружие · `arrow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![arrow_6.svg](../assets/sprites/items/arrow_6.svg) |
| arrow_7.svg | ⚔ Оружие · `arrow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![arrow_7.svg](../assets/sprites/items/arrow_7.svg) |
| arrow_8.svg | ⚔ Оружие · `arrow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![arrow_8.svg](../assets/sprites/items/arrow_8.svg) |
| arrow_9.svg | ⚔ Оружие · `arrow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![arrow_9.svg](../assets/sprites/items/arrow_9.svg) |
| bow_1.svg | ⚔ Оружие · `bow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow_1.svg](../assets/sprites/items/bow_1.svg) |
| bow_10.svg | ⚔ Оружие · `bow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow_10.svg](../assets/sprites/items/bow_10.svg) |
| bow_2.svg | ⚔ Оружие · `bow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow_2.svg](../assets/sprites/items/bow_2.svg) |
| bow_3.svg | ⚔ Оружие · `bow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow_3.svg](../assets/sprites/items/bow_3.svg) |
| bow_4.svg | ⚔ Оружие · `bow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow_4.svg](../assets/sprites/items/bow_4.svg) |
| bow_5.svg | ⚔ Оружие · `bow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow_5.svg](../assets/sprites/items/bow_5.svg) |
| bow_6.svg | ⚔ Оружие · `bow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow_6.svg](../assets/sprites/items/bow_6.svg) |
| bow_7.svg | ⚔ Оружие · `bow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow_7.svg](../assets/sprites/items/bow_7.svg) |
| bow_8.svg | ⚔ Оружие · `bow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow_8.svg](../assets/sprites/items/bow_8.svg) |
| bow_9.svg | ⚔ Оружие · `bow` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow_9.svg](../assets/sprites/items/bow_9.svg) |
| dagger_1.svg | ⚔ Оружие · `dagger` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dagger_1.svg](../assets/sprites/items/dagger_1.svg) |
| dagger_10.svg | ⚔ Оружие · `dagger` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dagger_10.svg](../assets/sprites/items/dagger_10.svg) |
| dagger_2.svg | ⚔ Оружие · `dagger` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dagger_2.svg](../assets/sprites/items/dagger_2.svg) |
| dagger_3.svg | ⚔ Оружие · `dagger` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dagger_3.svg](../assets/sprites/items/dagger_3.svg) |
| dagger_4.svg | ⚔ Оружие · `dagger` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dagger_4.svg](../assets/sprites/items/dagger_4.svg) |
| dagger_5.svg | ⚔ Оружие · `dagger` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dagger_5.svg](../assets/sprites/items/dagger_5.svg) |
| dagger_6.svg | ⚔ Оружие · `dagger` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dagger_6.svg](../assets/sprites/items/dagger_6.svg) |
| dagger_7.svg | ⚔ Оружие · `dagger` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dagger_7.svg](../assets/sprites/items/dagger_7.svg) |
| dagger_8.svg | ⚔ Оружие · `dagger` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dagger_8.svg](../assets/sprites/items/dagger_8.svg) |
| dagger_9.svg | ⚔ Оружие · `dagger` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dagger_9.svg](../assets/sprites/items/dagger_9.svg) |
| mace_1.svg | ⚔ Оружие · `mace` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![mace_1.svg](../assets/sprites/items/mace_1.svg) |
| mace_10.svg | ⚔ Оружие · `mace` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![mace_10.svg](../assets/sprites/items/mace_10.svg) |
| mace_2.svg | ⚔ Оружие · `mace` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![mace_2.svg](../assets/sprites/items/mace_2.svg) |
| mace_3.svg | ⚔ Оружие · `mace` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![mace_3.svg](../assets/sprites/items/mace_3.svg) |
| mace_4.svg | ⚔ Оружие · `mace` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![mace_4.svg](../assets/sprites/items/mace_4.svg) |
| mace_5.svg | ⚔ Оружие · `mace` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![mace_5.svg](../assets/sprites/items/mace_5.svg) |
| mace_6.svg | ⚔ Оружие · `mace` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![mace_6.svg](../assets/sprites/items/mace_6.svg) |
| mace_7.svg | ⚔ Оружие · `mace` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![mace_7.svg](../assets/sprites/items/mace_7.svg) |
| mace_8.svg | ⚔ Оружие · `mace` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![mace_8.svg](../assets/sprites/items/mace_8.svg) |
| mace_9.svg | ⚔ Оружие · `mace` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![mace_9.svg](../assets/sprites/items/mace_9.svg) |
| quiver_1.svg | ⚔ Оружие · `quiver` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![quiver_1.svg](../assets/sprites/items/quiver_1.svg) |
| quiver_10.svg | ⚔ Оружие · `quiver` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![quiver_10.svg](../assets/sprites/items/quiver_10.svg) |
| quiver_2.svg | ⚔ Оружие · `quiver` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![quiver_2.svg](../assets/sprites/items/quiver_2.svg) |
| quiver_3.svg | ⚔ Оружие · `quiver` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![quiver_3.svg](../assets/sprites/items/quiver_3.svg) |
| quiver_4.svg | ⚔ Оружие · `quiver` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![quiver_4.svg](../assets/sprites/items/quiver_4.svg) |
| quiver_5.svg | ⚔ Оружие · `quiver` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![quiver_5.svg](../assets/sprites/items/quiver_5.svg) |
| quiver_6.svg | ⚔ Оружие · `quiver` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![quiver_6.svg](../assets/sprites/items/quiver_6.svg) |
| quiver_7.svg | ⚔ Оружие · `quiver` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![quiver_7.svg](../assets/sprites/items/quiver_7.svg) |
| quiver_8.svg | ⚔ Оружие · `quiver` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![quiver_8.svg](../assets/sprites/items/quiver_8.svg) |
| quiver_9.svg | ⚔ Оружие · `quiver` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![quiver_9.svg](../assets/sprites/items/quiver_9.svg) |
| staff_1.svg | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | `assets/sprites/items/staff_1.png` | ![staff_1.svg](../assets/sprites/items/staff_1.svg) |
| staff_10.svg | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![staff_10.svg](../assets/sprites/items/staff_10.svg) |
| staff_2.svg | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | `assets/sprites/items/staff_2.png` | ![staff_2.svg](../assets/sprites/items/staff_2.svg) |
| staff_3.svg | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | `assets/sprites/items/staff_3.png` | ![staff_3.svg](../assets/sprites/items/staff_3.svg) |
| staff_4.svg | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![staff_4.svg](../assets/sprites/items/staff_4.svg) |
| staff_5.svg | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![staff_5.svg](../assets/sprites/items/staff_5.svg) |
| staff_6.svg | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![staff_6.svg](../assets/sprites/items/staff_6.svg) |
| staff_7.svg | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![staff_7.svg](../assets/sprites/items/staff_7.svg) |
| staff_8.svg | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![staff_8.svg](../assets/sprites/items/staff_8.svg) |
| staff_9.svg | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![staff_9.svg](../assets/sprites/items/staff_9.svg) |

### 🛡 Броня (67)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| bracers.svg | 🛡 Броня · `bracers` | Броня › armor | + Авантюрист · дин.<br>games/mm6/data.js, games/mm6/index.html, games/mm6/items.js | — | ![bracers.svg](../assets/items/armor/bracers.svg) |
| gloves.svg | 🛡 Броня · `gloves` | Броня › armor | + Авантюрист · дин.<br>games/mm6/data.js, games/mm6/index.html, games/mm6/items.js | — | ![gloves.svg](../assets/items/armor/gloves.svg) |
| robe.svg | 🛡 Броня · `robe` | Броня › armor | + Авантюрист · дин.<br>games/mm6/data.js, games/mm6/index.html, games/mm6/items.js | — | ![robe.svg](../assets/items/armor/robe.svg) |
| shield.svg | 🛡 Броня · `shield` | Броня › armor | + Авантюрист · дин.<br>games/mm6/data.js, games/mm6/index.html, games/mm6/items.js | — | ![shield.svg](../assets/items/armor/shield.svg) |
| boots.svg | 🛡 Броня · `boots` | Броня › boots | + Авантюрист · дин.<br>games/mm6/data.js, games/mm6/index.html, games/mm6/items.js | — | ![boots.svg](../assets/items/boots/boots.svg) |
| greaves.svg | 🛡 Броня · `greaves` | Броня › boots | + Авантюрист · дин.<br>games/mm6/data.js, games/mm6/index.html, games/mm6/items.js | — | ![greaves.svg](../assets/items/boots/greaves.svg) |
| helmet.svg | 🛡 Броня · `helmet` | Броня › head | + Авантюрист · дин.<br>games/mm6/data.js, games/mm6/index.html, games/mm6/items.js | — | ![helmet.svg](../assets/items/head/helmet.svg) |
| boots_1.svg | 🛡 Броня · `boots` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![boots_1.svg](../assets/sprites/items/boots_1.svg) |
| boots_10.svg | 🛡 Броня · `boots` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![boots_10.svg](../assets/sprites/items/boots_10.svg) |
| boots_2.svg | 🛡 Броня · `boots` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![boots_2.svg](../assets/sprites/items/boots_2.svg) |
| boots_3.svg | 🛡 Броня · `boots` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![boots_3.svg](../assets/sprites/items/boots_3.svg) |
| boots_4.svg | 🛡 Броня · `boots` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![boots_4.svg](../assets/sprites/items/boots_4.svg) |
| boots_5.svg | 🛡 Броня · `boots` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![boots_5.svg](../assets/sprites/items/boots_5.svg) |
| boots_6.svg | 🛡 Броня · `boots` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![boots_6.svg](../assets/sprites/items/boots_6.svg) |
| boots_7.svg | 🛡 Броня · `boots` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![boots_7.svg](../assets/sprites/items/boots_7.svg) |
| boots_8.svg | 🛡 Броня · `boots` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![boots_8.svg](../assets/sprites/items/boots_8.svg) |
| boots_9.svg | 🛡 Броня · `boots` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![boots_9.svg](../assets/sprites/items/boots_9.svg) |
| bracers_1.svg | 🛡 Броня · `bracers` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bracers_1.svg](../assets/sprites/items/bracers_1.svg) |
| bracers_10.svg | 🛡 Броня · `bracers` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bracers_10.svg](../assets/sprites/items/bracers_10.svg) |
| bracers_2.svg | 🛡 Броня · `bracers` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bracers_2.svg](../assets/sprites/items/bracers_2.svg) |
| bracers_3.svg | 🛡 Броня · `bracers` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bracers_3.svg](../assets/sprites/items/bracers_3.svg) |
| bracers_4.svg | 🛡 Броня · `bracers` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bracers_4.svg](../assets/sprites/items/bracers_4.svg) |
| bracers_5.svg | 🛡 Броня · `bracers` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bracers_5.svg](../assets/sprites/items/bracers_5.svg) |
| bracers_6.svg | 🛡 Броня · `bracers` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bracers_6.svg](../assets/sprites/items/bracers_6.svg) |
| bracers_7.svg | 🛡 Броня · `bracers` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bracers_7.svg](../assets/sprites/items/bracers_7.svg) |
| bracers_8.svg | 🛡 Броня · `bracers` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bracers_8.svg](../assets/sprites/items/bracers_8.svg) |
| bracers_9.svg | 🛡 Броня · `bracers` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bracers_9.svg](../assets/sprites/items/bracers_9.svg) |
| gloves_1.svg | 🛡 Броня · `gloves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![gloves_1.svg](../assets/sprites/items/gloves_1.svg) |
| gloves_10.svg | 🛡 Броня · `gloves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![gloves_10.svg](../assets/sprites/items/gloves_10.svg) |
| gloves_2.svg | 🛡 Броня · `gloves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![gloves_2.svg](../assets/sprites/items/gloves_2.svg) |
| gloves_3.svg | 🛡 Броня · `gloves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![gloves_3.svg](../assets/sprites/items/gloves_3.svg) |
| gloves_4.svg | 🛡 Броня · `gloves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![gloves_4.svg](../assets/sprites/items/gloves_4.svg) |
| gloves_5.svg | 🛡 Броня · `gloves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![gloves_5.svg](../assets/sprites/items/gloves_5.svg) |
| gloves_6.svg | 🛡 Броня · `gloves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![gloves_6.svg](../assets/sprites/items/gloves_6.svg) |
| gloves_7.svg | 🛡 Броня · `gloves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![gloves_7.svg](../assets/sprites/items/gloves_7.svg) |
| gloves_8.svg | 🛡 Броня · `gloves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![gloves_8.svg](../assets/sprites/items/gloves_8.svg) |
| gloves_9.svg | 🛡 Броня · `gloves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![gloves_9.svg](../assets/sprites/items/gloves_9.svg) |
| greaves_1.svg | 🛡 Броня · `greaves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![greaves_1.svg](../assets/sprites/items/greaves_1.svg) |
| greaves_10.svg | 🛡 Броня · `greaves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![greaves_10.svg](../assets/sprites/items/greaves_10.svg) |
| greaves_2.svg | 🛡 Броня · `greaves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![greaves_2.svg](../assets/sprites/items/greaves_2.svg) |
| greaves_3.svg | 🛡 Броня · `greaves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![greaves_3.svg](../assets/sprites/items/greaves_3.svg) |
| greaves_4.svg | 🛡 Броня · `greaves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![greaves_4.svg](../assets/sprites/items/greaves_4.svg) |
| greaves_5.svg | 🛡 Броня · `greaves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![greaves_5.svg](../assets/sprites/items/greaves_5.svg) |
| greaves_6.svg | 🛡 Броня · `greaves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![greaves_6.svg](../assets/sprites/items/greaves_6.svg) |
| greaves_7.svg | 🛡 Броня · `greaves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![greaves_7.svg](../assets/sprites/items/greaves_7.svg) |
| greaves_8.svg | 🛡 Броня · `greaves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![greaves_8.svg](../assets/sprites/items/greaves_8.svg) |
| greaves_9.svg | 🛡 Броня · `greaves` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![greaves_9.svg](../assets/sprites/items/greaves_9.svg) |
| robe_1.svg | 🛡 Броня · `robe` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![robe_1.svg](../assets/sprites/items/robe_1.svg) |
| robe_10.svg | 🛡 Броня · `robe` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![robe_10.svg](../assets/sprites/items/robe_10.svg) |
| robe_2.svg | 🛡 Броня · `robe` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![robe_2.svg](../assets/sprites/items/robe_2.svg) |
| robe_3.svg | 🛡 Броня · `robe` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![robe_3.svg](../assets/sprites/items/robe_3.svg) |
| robe_4.svg | 🛡 Броня · `robe` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![robe_4.svg](../assets/sprites/items/robe_4.svg) |
| robe_5.svg | 🛡 Броня · `robe` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![robe_5.svg](../assets/sprites/items/robe_5.svg) |
| robe_6.svg | 🛡 Броня · `robe` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![robe_6.svg](../assets/sprites/items/robe_6.svg) |
| robe_7.svg | 🛡 Броня · `robe` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![robe_7.svg](../assets/sprites/items/robe_7.svg) |
| robe_8.svg | 🛡 Броня · `robe` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![robe_8.svg](../assets/sprites/items/robe_8.svg) |
| robe_9.svg | 🛡 Броня · `robe` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![robe_9.svg](../assets/sprites/items/robe_9.svg) |
| shield_1.svg | 🛡 Броня · `shield` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![shield_1.svg](../assets/sprites/items/shield_1.svg) |
| shield_10.svg | 🛡 Броня · `shield` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![shield_10.svg](../assets/sprites/items/shield_10.svg) |
| shield_2.svg | 🛡 Броня · `shield` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![shield_2.svg](../assets/sprites/items/shield_2.svg) |
| shield_3.svg | 🛡 Броня · `shield` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![shield_3.svg](../assets/sprites/items/shield_3.svg) |
| shield_4.svg | 🛡 Броня · `shield` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![shield_4.svg](../assets/sprites/items/shield_4.svg) |
| shield_5.svg | 🛡 Броня · `shield` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![shield_5.svg](../assets/sprites/items/shield_5.svg) |
| shield_6.svg | 🛡 Броня · `shield` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![shield_6.svg](../assets/sprites/items/shield_6.svg) |
| shield_7.svg | 🛡 Броня · `shield` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![shield_7.svg](../assets/sprites/items/shield_7.svg) |
| shield_8.svg | 🛡 Броня · `shield` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![shield_8.svg](../assets/sprites/items/shield_8.svg) |
| shield_9.svg | 🛡 Броня · `shield` | Броня › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![shield_9.svg](../assets/sprites/items/shield_9.svg) |

### 🎒 Предметы (59)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| breastplate.svg | 🎒 Предметы · `breastplate` | Предметы › armor | + Авантюрист · дин.<br>games/mm6/data.js, games/mm6/index.html, games/mm6/items.js | — | ![breastplate.svg](../assets/items/armor/breastplate.svg) |
| chainmail.svg | 🎒 Предметы · `chainmail` | Предметы › armor | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![chainmail.svg](../assets/items/armor/chainmail.svg) |
| sandals.svg | 🎒 Предметы · `sandals` | Предметы › boots | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![sandals.svg](../assets/items/boots/sandals.svg) |
| bag.svg | 🎒 Предметы · `bag` | Предметы › containers | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bag.svg](../assets/items/containers/bag.svg) |
| belt.svg | 🎒 Предметы · `belt` | Предметы › containers | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![belt.svg](../assets/items/containers/belt.svg) |
| chest.svg | 🎒 Предметы · `chest` | Предметы › containers | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![chest.svg](../assets/items/containers/chest.svg) |
| pouch.svg | 🎒 Предметы · `pouch` | Предметы › containers | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![pouch.svg](../assets/items/containers/pouch.svg) |
| dark.svg | 🎒 Предметы · `dark` | Предметы › elements | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![dark.svg](../assets/items/elements/dark.svg) |
| earth.svg | 🎒 Предметы · `earth` | Предметы › elements | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![earth.svg](../assets/items/elements/earth.svg) |
| flame.svg | 🎒 Предметы · `flame` | Предметы › elements | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![flame.svg](../assets/items/elements/flame.svg) |
| light.svg | 🎒 Предметы · `light` | Предметы › elements | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![light.svg](../assets/items/elements/light.svg) |
| water.svg | 🎒 Предметы · `water` | Предметы › elements | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![water.svg](../assets/items/elements/water.svg) |
| wind.svg | 🎒 Предметы · `wind` | Предметы › elements | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![wind.svg](../assets/items/elements/wind.svg) |
| crown.svg | 🎒 Предметы · `crown` | Предметы › head | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![crown.svg](../assets/items/head/crown.svg) |
| hood.svg | 🎒 Предметы · `hood` | Предметы › head | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![hood.svg](../assets/items/head/hood.svg) |
| gold.svg | 🎒 Предметы · `gold` | Предметы › quality | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![gold.svg](../assets/items/quality/gold.svg) |
| magic.svg | 🎒 Предметы · `magic` | Предметы › quality | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![magic.svg](../assets/items/quality/magic.svg) |
| rusty.svg | 🎒 Предметы · `rusty` | Предметы › quality | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![rusty.svg](../assets/items/quality/rusty.svg) |
| sharp.svg | 🎒 Предметы · `sharp` | Предметы › quality | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![sharp.svg](../assets/items/quality/sharp.svg) |
| amazon_0.svg | 🎒 Предметы · `amazon` | Предметы › portraits | − | — | ![amazon_0.svg](../assets/sprites/portraits/amazon_0.svg) |
| amazon_1.svg | 🎒 Предметы · `amazon` | Предметы › portraits | −, упоминания: games/mm6/index.html | — | ![amazon_1.svg](../assets/sprites/portraits/amazon_1.svg) |
| amazon_2.svg | 🎒 Предметы · `amazon` | Предметы › portraits | − | — | ![amazon_2.svg](../assets/sprites/portraits/amazon_2.svg) |
| amazon_3.svg | 🎒 Предметы · `amazon` | Предметы › portraits | − | — | ![amazon_3.svg](../assets/sprites/portraits/amazon_3.svg) |
| angel_0.svg | 🎒 Предметы · `angel` | Предметы › portraits | −, упоминания: games/dungeon28/heroes/angel.js, games/dungeon28/shared-data.js, games/labyrinth/index.html, games/sf2_battles/index.html | — | ![angel_0.svg](../assets/sprites/portraits/angel_0.svg) |
| angel_1.svg | 🎒 Предметы · `angel` | Предметы › portraits | −, упоминания: games/dungeon28/heroes/angel.js | — | ![angel_1.svg](../assets/sprites/portraits/angel_1.svg) |
| angel_2.svg | 🎒 Предметы · `angel` | Предметы › portraits | −, упоминания: games/dungeon28/heroes/angel.js | — | ![angel_2.svg](../assets/sprites/portraits/angel_2.svg) |
| angel_3.svg | 🎒 Предметы · `angel` | Предметы › portraits | −, упоминания: games/dungeon28/heroes/angel.js, games/mm6/index.html | — | ![angel_3.svg](../assets/sprites/portraits/angel_3.svg) |
| archer_0.svg | 🎒 Предметы · `archer` | Предметы › portraits | −, упоминания: games/dungeon28/config.js, games/dungeon28/heroes/archer.js, games/labyrinth/index.html, games/mm6/data.js | — | ![archer_0.svg](../assets/sprites/portraits/archer_0.svg) |
| archer_1.svg | 🎒 Предметы · `archer` | Предметы › portraits | −, упоминания: games/dungeon28/config.js, games/dungeon28/heroes/archer.js | — | ![archer_1.svg](../assets/sprites/portraits/archer_1.svg) |
| archer_2.svg | 🎒 Предметы · `archer` | Предметы › portraits | −, упоминания: games/dungeon28/config.js, games/dungeon28/heroes/archer.js | — | ![archer_2.svg](../assets/sprites/portraits/archer_2.svg) |
| archer_3.svg | 🎒 Предметы · `archer` | Предметы › portraits | −, упоминания: games/dungeon28/config.js, games/dungeon28/heroes/archer.js, games/mm6/index.html | — | ![archer_3.svg](../assets/sprites/portraits/archer_3.svg) |
| druid_0.svg | 🎒 Предметы · `druid` | Предметы › portraits | − | — | ![druid_0.svg](../assets/sprites/portraits/druid_0.svg) |
| druid_1.svg | 🎒 Предметы · `druid` | Предметы › portraits | − | — | ![druid_1.svg](../assets/sprites/portraits/druid_1.svg) |
| druid_2.svg | 🎒 Предметы · `druid` | Предметы › portraits | −, упоминания: games/mm6/index.html | — | ![druid_2.svg](../assets/sprites/portraits/druid_2.svg) |
| druid_3.svg | 🎒 Предметы · `druid` | Предметы › portraits | − | — | ![druid_3.svg](../assets/sprites/portraits/druid_3.svg) |
| dwarfmage_0.svg | 🎒 Предметы · `dwarfmage` | Предметы › portraits | − | — | ![dwarfmage_0.svg](../assets/sprites/portraits/dwarfmage_0.svg) |
| dwarfmage_1.svg | 🎒 Предметы · `dwarfmage` | Предметы › portraits | − | — | ![dwarfmage_1.svg](../assets/sprites/portraits/dwarfmage_1.svg) |
| dwarfmage_2.svg | 🎒 Предметы · `dwarfmage` | Предметы › portraits | −, упоминания: games/mm6/index.html | — | ![dwarfmage_2.svg](../assets/sprites/portraits/dwarfmage_2.svg) |
| dwarfmage_3.svg | 🎒 Предметы · `dwarfmage` | Предметы › portraits | − | — | ![dwarfmage_3.svg](../assets/sprites/portraits/dwarfmage_3.svg) |
| dwarf_0.svg | 🎒 Предметы · `dwarf` | Предметы › portraits | − | — | ![dwarf_0.svg](../assets/sprites/portraits/dwarf_0.svg) |
| dwarf_1.svg | 🎒 Предметы · `dwarf` | Предметы › portraits | −, упоминания: games/mm6/index.html | — | ![dwarf_1.svg](../assets/sprites/portraits/dwarf_1.svg) |
| dwarf_2.svg | 🎒 Предметы · `dwarf` | Предметы › portraits | −, упоминания: games/mm6/index.html | — | ![dwarf_2.svg](../assets/sprites/portraits/dwarf_2.svg) |
| dwarf_3.svg | 🎒 Предметы · `dwarf` | Предметы › portraits | − | — | ![dwarf_3.svg](../assets/sprites/portraits/dwarf_3.svg) |
| mage_0.svg | 🎒 Предметы · `mage` | Предметы › portraits | −, упоминания: games/mm6/index.html | — | ![mage_0.svg](../assets/sprites/portraits/mage_0.svg) |
| mage_1.svg | 🎒 Предметы · `mage` | Предметы › portraits | − | — | ![mage_1.svg](../assets/sprites/portraits/mage_1.svg) |
| mage_2.svg | 🎒 Предметы · `mage` | Предметы › portraits | −, упоминания: games/mm6/index.html | — | ![mage_2.svg](../assets/sprites/portraits/mage_2.svg) |
| mage_3.svg | 🎒 Предметы · `mage` | Предметы › portraits | − | — | ![mage_3.svg](../assets/sprites/portraits/mage_3.svg) |
| paladin_0.svg | 🎒 Предметы · `paladin` | Предметы › portraits | −, упоминания: games/dungeon28/heroes/paladin.js, games/labyrinth/index.html, games/mm6/index.html, games/sf2_battles/index.html | — | ![paladin_0.svg](../assets/sprites/portraits/paladin_0.svg) |
| paladin_1.svg | 🎒 Предметы · `paladin` | Предметы › portraits | −, упоминания: games/dungeon28/heroes/paladin.js | — | ![paladin_1.svg](../assets/sprites/portraits/paladin_1.svg) |
| paladin_2.svg | 🎒 Предметы · `paladin` | Предметы › portraits | −, упоминания: games/dungeon28/heroes/paladin.js | — | ![paladin_2.svg](../assets/sprites/portraits/paladin_2.svg) |
| paladin_3.svg | 🎒 Предметы · `paladin` | Предметы › portraits | −, упоминания: games/dungeon28/heroes/paladin.js | — | ![paladin_3.svg](../assets/sprites/portraits/paladin_3.svg) |
| rogue_0.svg | 🎒 Предметы · `rogue` | Предметы › portraits | − | — | ![rogue_0.svg](../assets/sprites/portraits/rogue_0.svg) |
| rogue_1.svg | 🎒 Предметы · `rogue` | Предметы › portraits | − | — | ![rogue_1.svg](../assets/sprites/portraits/rogue_1.svg) |
| rogue_2.svg | 🎒 Предметы · `rogue` | Предметы › portraits | −, упоминания: games/mm6/index.html | — | ![rogue_2.svg](../assets/sprites/portraits/rogue_2.svg) |
| rogue_3.svg | 🎒 Предметы · `rogue` | Предметы › portraits | − | — | ![rogue_3.svg](../assets/sprites/portraits/rogue_3.svg) |
| warrior_0.svg | 🎒 Предметы · `warrior` | Предметы › portraits | −, упоминания: games/mm6/index.html | — | ![warrior_0.svg](../assets/sprites/portraits/warrior_0.svg) |
| warrior_1.svg | 🎒 Предметы · `warrior` | Предметы › portraits | −, упоминания: games/mm6/index.html | — | ![warrior_1.svg](../assets/sprites/portraits/warrior_1.svg) |
| warrior_2.svg | 🎒 Предметы · `warrior` | Предметы › portraits | − | — | ![warrior_2.svg](../assets/sprites/portraits/warrior_2.svg) |
| warrior_3.svg | 🎒 Предметы · `warrior` | Предметы › portraits | −, упоминания: games/mm6/index.html | — | ![warrior_3.svg](../assets/sprites/portraits/warrior_3.svg) |

### 🌿 Травы (20)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| herb_1.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_1.svg](../assets/sprites/items/herb_1.svg) |
| herb_10.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_10.svg](../assets/sprites/items/herb_10.svg) |
| herb_11.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_11.svg](../assets/sprites/items/herb_11.svg) |
| herb_12.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_12.svg](../assets/sprites/items/herb_12.svg) |
| herb_13.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_13.svg](../assets/sprites/items/herb_13.svg) |
| herb_14.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_14.svg](../assets/sprites/items/herb_14.svg) |
| herb_15.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_15.svg](../assets/sprites/items/herb_15.svg) |
| herb_16.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_16.svg](../assets/sprites/items/herb_16.svg) |
| herb_17.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_17.svg](../assets/sprites/items/herb_17.svg) |
| herb_18.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_18.svg](../assets/sprites/items/herb_18.svg) |
| herb_19.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_19.svg](../assets/sprites/items/herb_19.svg) |
| herb_2.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_2.svg](../assets/sprites/items/herb_2.svg) |
| herb_20.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_20.svg](../assets/sprites/items/herb_20.svg) |
| herb_3.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_3.svg](../assets/sprites/items/herb_3.svg) |
| herb_4.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_4.svg](../assets/sprites/items/herb_4.svg) |
| herb_5.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_5.svg](../assets/sprites/items/herb_5.svg) |
| herb_6.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_6.svg](../assets/sprites/items/herb_6.svg) |
| herb_7.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_7.svg](../assets/sprites/items/herb_7.svg) |
| herb_8.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_8.svg](../assets/sprites/items/herb_8.svg) |
| herb_9.svg | 🌿 Травы · `herb` | Травы › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![herb_9.svg](../assets/sprites/items/herb_9.svg) |

### 🌸 Флора (30)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| grass_dark_1.svg | 🌸 Флора · `grass` | Флора › flora › grass_dark | − | — | ![grass_dark_1.svg](../assets/flora/grass_dark_1.svg) |
| grass_dark_2.svg | 🌸 Флора · `grass` | Флора › flora › grass_dark | − | — | ![grass_dark_2.svg](../assets/flora/grass_dark_2.svg) |
| grass_dark_3.svg | 🌸 Флора · `grass` | Флора › flora › grass_dark | − | — | ![grass_dark_3.svg](../assets/flora/grass_dark_3.svg) |
| grass_dark_4.svg | 🌸 Флора · `grass` | Флора › flora › grass_dark | − | — | ![grass_dark_4.svg](../assets/flora/grass_dark_4.svg) |
| grass_dark_5.svg | 🌸 Флора · `grass` | Флора › flora › grass_dark | − | — | ![grass_dark_5.svg](../assets/flora/grass_dark_5.svg) |
| grass_light_1.svg | 🌸 Флора · `grass` | Флора › flora › grass_light | − | — | ![grass_light_1.svg](../assets/flora/grass_light_1.svg) |
| grass_light_2.svg | 🌸 Флора · `grass` | Флора › flora › grass_light | − | — | ![grass_light_2.svg](../assets/flora/grass_light_2.svg) |
| grass_light_3.svg | 🌸 Флора · `grass` | Флора › flora › grass_light | − | — | ![grass_light_3.svg](../assets/flora/grass_light_3.svg) |
| grass_light_4.svg | 🌸 Флора · `grass` | Флора › flora › grass_light | − | — | ![grass_light_4.svg](../assets/flora/grass_light_4.svg) |
| grass_light_5.svg | 🌸 Флора · `grass` | Флора › flora › grass_light | − | — | ![grass_light_5.svg](../assets/flora/grass_light_5.svg) |
| grass_mid_1.svg | 🌸 Флора · `grass` | Флора › flora › grass_mid | − | — | ![grass_mid_1.svg](../assets/flora/grass_mid_1.svg) |
| grass_mid_2.svg | 🌸 Флора · `grass` | Флора › flora › grass_mid | − | — | ![grass_mid_2.svg](../assets/flora/grass_mid_2.svg) |
| grass_mid_3.svg | 🌸 Флора · `grass` | Флора › flora › grass_mid | − | — | ![grass_mid_3.svg](../assets/flora/grass_mid_3.svg) |
| grass_mid_4.svg | 🌸 Флора · `grass` | Флора › flora › grass_mid | − | — | ![grass_mid_4.svg](../assets/flora/grass_mid_4.svg) |
| grass_mid_5.svg | 🌸 Флора · `grass` | Флора › flora › grass_mid | − | — | ![grass_mid_5.svg](../assets/flora/grass_mid_5.svg) |
| grass_olive_1.svg | 🌸 Флора · `grass` | Флора › flora › grass_olive | − | — | ![grass_olive_1.svg](../assets/flora/grass_olive_1.svg) |
| grass_olive_2.svg | 🌸 Флора · `grass` | Флора › flora › grass_olive | − | — | ![grass_olive_2.svg](../assets/flora/grass_olive_2.svg) |
| grass_olive_3.svg | 🌸 Флора · `grass` | Флора › flora › grass_olive | − | — | ![grass_olive_3.svg](../assets/flora/grass_olive_3.svg) |
| grass_olive_4.svg | 🌸 Флора · `grass` | Флора › flora › grass_olive | − | — | ![grass_olive_4.svg](../assets/flora/grass_olive_4.svg) |
| grass_olive_5.svg | 🌸 Флора · `grass` | Флора › flora › grass_olive | − | — | ![grass_olive_5.svg](../assets/flora/grass_olive_5.svg) |
| moss_bright_1.svg | 🌸 Флора · `moss` | Флора › flora › moss_bright | − | — | ![moss_bright_1.svg](../assets/flora/moss_bright_1.svg) |
| moss_bright_2.svg | 🌸 Флора · `moss` | Флора › flora › moss_bright | − | — | ![moss_bright_2.svg](../assets/flora/moss_bright_2.svg) |
| moss_bright_3.svg | 🌸 Флора · `moss` | Флора › flora › moss_bright | − | — | ![moss_bright_3.svg](../assets/flora/moss_bright_3.svg) |
| moss_shadow_1.svg | 🌸 Флора · `moss` | Флора › flora › moss_shadow | − | — | ![moss_shadow_1.svg](../assets/flora/moss_shadow_1.svg) |
| moss_shadow_2.svg | 🌸 Флора · `moss` | Флора › flora › moss_shadow | − | — | ![moss_shadow_2.svg](../assets/flora/moss_shadow_2.svg) |
| moss_shadow_3.svg | 🌸 Флора · `moss` | Флора › flora › moss_shadow | − | — | ![moss_shadow_3.svg](../assets/flora/moss_shadow_3.svg) |
| pebble_gray_1.svg | 🌸 Флора · `pebble` | Флора › flora › pebble_gray | − | — | ![pebble_gray_1.svg](../assets/flora/pebble_gray_1.svg) |
| pebble_gray_2.svg | 🌸 Флора · `pebble` | Флора › flora › pebble_gray | − | — | ![pebble_gray_2.svg](../assets/flora/pebble_gray_2.svg) |
| pebble_warm_1.svg | 🌸 Флора · `pebble` | Флора › flora › pebble_warm | − | — | ![pebble_warm_1.svg](../assets/flora/pebble_warm_1.svg) |
| pebble_warm_2.svg | 🌸 Флора · `pebble` | Флора › flora › pebble_warm | − | — | ![pebble_warm_2.svg](../assets/flora/pebble_warm_2.svg) |

### 🐾 Животные (7)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| deer.svg | 🐾 Животные · `deer` | Животные › wildlife | + Авантюрист<br>games/mm6/index.html | — | ![deer.svg](../assets/wildlife/deer.svg) |
| eagle.svg | 🐾 Животные · `eagle` | Животные › wildlife | + Авантюрист<br>games/mm6/index.html | — | ![eagle.svg](../assets/wildlife/eagle.svg) |
| fox.svg | 🐾 Животные · `fox` | Животные › wildlife | + Авантюрист<br>games/mm6/index.html | — | ![fox.svg](../assets/wildlife/fox.svg) |
| hedgehog.svg | 🐾 Животные · `hedgehog` | Животные › wildlife | + Авантюрист<br>games/mm6/index.html | — | ![hedgehog.svg](../assets/wildlife/hedgehog.svg) |
| rabbit.svg | 🐾 Животные · `rabbit` | Животные › wildlife | + Авантюрист<br>games/mm6/index.html | — | ![rabbit.svg](../assets/wildlife/rabbit.svg) |
| sparrow.svg | 🐾 Животные · `sparrow` | Животные › wildlife | + Авантюрист<br>games/mm6/index.html | — | ![sparrow.svg](../assets/wildlife/sparrow.svg) |
| squirrel.svg | 🐾 Животные · `squirrel` | Животные › wildlife | + Авантюрист<br>games/mm6/index.html | — | ![squirrel.svg](../assets/wildlife/squirrel.svg) |

### ⛰ Горы (10)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| mountain_1.svg | ⛰ Горы · `mountain` | Горы › mountains › silhouette | − | — | ![mountain_1.svg](../assets/mountains/mountain_1.svg) |
| mountain_10.svg | ⛰ Горы · `mountain` | Горы › mountains › silhouette | − | — | ![mountain_10.svg](../assets/mountains/mountain_10.svg) |
| mountain_2.svg | ⛰ Горы · `mountain` | Горы › mountains › silhouette | − | — | ![mountain_2.svg](../assets/mountains/mountain_2.svg) |
| mountain_3.svg | ⛰ Горы · `mountain` | Горы › mountains › silhouette | − | — | ![mountain_3.svg](../assets/mountains/mountain_3.svg) |
| mountain_4.svg | ⛰ Горы · `mountain` | Горы › mountains › silhouette | − | — | ![mountain_4.svg](../assets/mountains/mountain_4.svg) |
| mountain_5.svg | ⛰ Горы · `mountain` | Горы › mountains › silhouette | − | — | ![mountain_5.svg](../assets/mountains/mountain_5.svg) |
| mountain_6.svg | ⛰ Горы · `mountain` | Горы › mountains › silhouette | − | — | ![mountain_6.svg](../assets/mountains/mountain_6.svg) |
| mountain_7.svg | ⛰ Горы · `mountain` | Горы › mountains › silhouette | − | — | ![mountain_7.svg](../assets/mountains/mountain_7.svg) |
| mountain_8.svg | ⛰ Горы · `mountain` | Горы › mountains › silhouette | − | — | ![mountain_8.svg](../assets/mountains/mountain_8.svg) |
| mountain_9.svg | ⛰ Горы · `mountain` | Горы › mountains › silhouette | − | — | ![mountain_9.svg](../assets/mountains/mountain_9.svg) |

### 🌳 Деревья — Лето (100)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| bushy_pine_1.svg | 🌳 Деревья — Лето · `bushy` | Деревья — Лето › summer › bushy_pine | − | — | ![bushy_pine_1.svg](../assets/trees/summer/bushy_pine_1.svg) |
| bushy_pine_10.svg | 🌳 Деревья — Лето · `bushy` | Деревья — Лето › summer › bushy_pine | − | — | ![bushy_pine_10.svg](../assets/trees/summer/bushy_pine_10.svg) |
| bushy_pine_2.svg | 🌳 Деревья — Лето · `bushy` | Деревья — Лето › summer › bushy_pine | − | — | ![bushy_pine_2.svg](../assets/trees/summer/bushy_pine_2.svg) |
| bushy_pine_3.svg | 🌳 Деревья — Лето · `bushy` | Деревья — Лето › summer › bushy_pine | − | — | ![bushy_pine_3.svg](../assets/trees/summer/bushy_pine_3.svg) |
| bushy_pine_4.svg | 🌳 Деревья — Лето · `bushy` | Деревья — Лето › summer › bushy_pine | − | — | ![bushy_pine_4.svg](../assets/trees/summer/bushy_pine_4.svg) |
| bushy_pine_5.svg | 🌳 Деревья — Лето · `bushy` | Деревья — Лето › summer › bushy_pine | − | — | ![bushy_pine_5.svg](../assets/trees/summer/bushy_pine_5.svg) |
| bushy_pine_6.svg | 🌳 Деревья — Лето · `bushy` | Деревья — Лето › summer › bushy_pine | − | — | ![bushy_pine_6.svg](../assets/trees/summer/bushy_pine_6.svg) |
| bushy_pine_7.svg | 🌳 Деревья — Лето · `bushy` | Деревья — Лето › summer › bushy_pine | − | — | ![bushy_pine_7.svg](../assets/trees/summer/bushy_pine_7.svg) |
| bushy_pine_8.svg | 🌳 Деревья — Лето · `bushy` | Деревья — Лето › summer › bushy_pine | − | — | ![bushy_pine_8.svg](../assets/trees/summer/bushy_pine_8.svg) |
| bushy_pine_9.svg | 🌳 Деревья — Лето · `bushy` | Деревья — Лето › summer › bushy_pine | − | — | ![bushy_pine_9.svg](../assets/trees/summer/bushy_pine_9.svg) |
| cluster_rowan_1.svg | 🌳 Деревья — Лето · `cluster` | Деревья — Лето › summer › cluster_rowan | − | — | ![cluster_rowan_1.svg](../assets/trees/summer/cluster_rowan_1.svg) |
| cluster_rowan_10.svg | 🌳 Деревья — Лето · `cluster` | Деревья — Лето › summer › cluster_rowan | − | — | ![cluster_rowan_10.svg](../assets/trees/summer/cluster_rowan_10.svg) |
| cluster_rowan_2.svg | 🌳 Деревья — Лето · `cluster` | Деревья — Лето › summer › cluster_rowan | − | — | ![cluster_rowan_2.svg](../assets/trees/summer/cluster_rowan_2.svg) |
| cluster_rowan_3.svg | 🌳 Деревья — Лето · `cluster` | Деревья — Лето › summer › cluster_rowan | − | — | ![cluster_rowan_3.svg](../assets/trees/summer/cluster_rowan_3.svg) |
| cluster_rowan_4.svg | 🌳 Деревья — Лето · `cluster` | Деревья — Лето › summer › cluster_rowan | − | — | ![cluster_rowan_4.svg](../assets/trees/summer/cluster_rowan_4.svg) |
| cluster_rowan_5.svg | 🌳 Деревья — Лето · `cluster` | Деревья — Лето › summer › cluster_rowan | − | — | ![cluster_rowan_5.svg](../assets/trees/summer/cluster_rowan_5.svg) |
| cluster_rowan_6.svg | 🌳 Деревья — Лето · `cluster` | Деревья — Лето › summer › cluster_rowan | − | — | ![cluster_rowan_6.svg](../assets/trees/summer/cluster_rowan_6.svg) |
| cluster_rowan_7.svg | 🌳 Деревья — Лето · `cluster` | Деревья — Лето › summer › cluster_rowan | − | — | ![cluster_rowan_7.svg](../assets/trees/summer/cluster_rowan_7.svg) |
| cluster_rowan_8.svg | 🌳 Деревья — Лето · `cluster` | Деревья — Лето › summer › cluster_rowan | − | — | ![cluster_rowan_8.svg](../assets/trees/summer/cluster_rowan_8.svg) |
| cluster_rowan_9.svg | 🌳 Деревья — Лето · `cluster` | Деревья — Лето › summer › cluster_rowan | − | — | ![cluster_rowan_9.svg](../assets/trees/summer/cluster_rowan_9.svg) |
| curved_willow_1.svg | 🌳 Деревья — Лето · `curved` | Деревья — Лето › summer › curved_willow | − | — | ![curved_willow_1.svg](../assets/trees/summer/curved_willow_1.svg) |
| curved_willow_10.svg | 🌳 Деревья — Лето · `curved` | Деревья — Лето › summer › curved_willow | − | — | ![curved_willow_10.svg](../assets/trees/summer/curved_willow_10.svg) |
| curved_willow_2.svg | 🌳 Деревья — Лето · `curved` | Деревья — Лето › summer › curved_willow | − | — | ![curved_willow_2.svg](../assets/trees/summer/curved_willow_2.svg) |
| curved_willow_3.svg | 🌳 Деревья — Лето · `curved` | Деревья — Лето › summer › curved_willow | − | — | ![curved_willow_3.svg](../assets/trees/summer/curved_willow_3.svg) |
| curved_willow_4.svg | 🌳 Деревья — Лето · `curved` | Деревья — Лето › summer › curved_willow | − | — | ![curved_willow_4.svg](../assets/trees/summer/curved_willow_4.svg) |
| curved_willow_5.svg | 🌳 Деревья — Лето · `curved` | Деревья — Лето › summer › curved_willow | − | — | ![curved_willow_5.svg](../assets/trees/summer/curved_willow_5.svg) |
| curved_willow_6.svg | 🌳 Деревья — Лето · `curved` | Деревья — Лето › summer › curved_willow | − | — | ![curved_willow_6.svg](../assets/trees/summer/curved_willow_6.svg) |
| curved_willow_7.svg | 🌳 Деревья — Лето · `curved` | Деревья — Лето › summer › curved_willow | − | — | ![curved_willow_7.svg](../assets/trees/summer/curved_willow_7.svg) |
| curved_willow_8.svg | 🌳 Деревья — Лето · `curved` | Деревья — Лето › summer › curved_willow | − | — | ![curved_willow_8.svg](../assets/trees/summer/curved_willow_8.svg) |
| curved_willow_9.svg | 🌳 Деревья — Лето · `curved` | Деревья — Лето › summer › curved_willow | − | — | ![curved_willow_9.svg](../assets/trees/summer/curved_willow_9.svg) |
| dense_chestnut_1.svg | 🌳 Деревья — Лето · `dense` | Деревья — Лето › summer › dense_chestnut | − | — | ![dense_chestnut_1.svg](../assets/trees/summer/dense_chestnut_1.svg) |
| dense_chestnut_10.svg | 🌳 Деревья — Лето · `dense` | Деревья — Лето › summer › dense_chestnut | − | — | ![dense_chestnut_10.svg](../assets/trees/summer/dense_chestnut_10.svg) |
| dense_chestnut_2.svg | 🌳 Деревья — Лето · `dense` | Деревья — Лето › summer › dense_chestnut | − | — | ![dense_chestnut_2.svg](../assets/trees/summer/dense_chestnut_2.svg) |
| dense_chestnut_3.svg | 🌳 Деревья — Лето · `dense` | Деревья — Лето › summer › dense_chestnut | − | — | ![dense_chestnut_3.svg](../assets/trees/summer/dense_chestnut_3.svg) |
| dense_chestnut_4.svg | 🌳 Деревья — Лето · `dense` | Деревья — Лето › summer › dense_chestnut | − | — | ![dense_chestnut_4.svg](../assets/trees/summer/dense_chestnut_4.svg) |
| dense_chestnut_5.svg | 🌳 Деревья — Лето · `dense` | Деревья — Лето › summer › dense_chestnut | − | — | ![dense_chestnut_5.svg](../assets/trees/summer/dense_chestnut_5.svg) |
| dense_chestnut_6.svg | 🌳 Деревья — Лето · `dense` | Деревья — Лето › summer › dense_chestnut | − | — | ![dense_chestnut_6.svg](../assets/trees/summer/dense_chestnut_6.svg) |
| dense_chestnut_7.svg | 🌳 Деревья — Лето · `dense` | Деревья — Лето › summer › dense_chestnut | − | — | ![dense_chestnut_7.svg](../assets/trees/summer/dense_chestnut_7.svg) |
| dense_chestnut_8.svg | 🌳 Деревья — Лето · `dense` | Деревья — Лето › summer › dense_chestnut | − | — | ![dense_chestnut_8.svg](../assets/trees/summer/dense_chestnut_8.svg) |
| dense_chestnut_9.svg | 🌳 Деревья — Лето · `dense` | Деревья — Лето › summer › dense_chestnut | − | — | ![dense_chestnut_9.svg](../assets/trees/summer/dense_chestnut_9.svg) |
| drooping_larch_1.svg | 🌳 Деревья — Лето · `drooping` | Деревья — Лето › summer › drooping_larch | − | — | ![drooping_larch_1.svg](../assets/trees/summer/drooping_larch_1.svg) |
| drooping_larch_10.svg | 🌳 Деревья — Лето · `drooping` | Деревья — Лето › summer › drooping_larch | − | — | ![drooping_larch_10.svg](../assets/trees/summer/drooping_larch_10.svg) |
| drooping_larch_2.svg | 🌳 Деревья — Лето · `drooping` | Деревья — Лето › summer › drooping_larch | − | — | ![drooping_larch_2.svg](../assets/trees/summer/drooping_larch_2.svg) |
| drooping_larch_3.svg | 🌳 Деревья — Лето · `drooping` | Деревья — Лето › summer › drooping_larch | − | — | ![drooping_larch_3.svg](../assets/trees/summer/drooping_larch_3.svg) |
| drooping_larch_4.svg | 🌳 Деревья — Лето · `drooping` | Деревья — Лето › summer › drooping_larch | − | — | ![drooping_larch_4.svg](../assets/trees/summer/drooping_larch_4.svg) |
| drooping_larch_5.svg | 🌳 Деревья — Лето · `drooping` | Деревья — Лето › summer › drooping_larch | − | — | ![drooping_larch_5.svg](../assets/trees/summer/drooping_larch_5.svg) |
| drooping_larch_6.svg | 🌳 Деревья — Лето · `drooping` | Деревья — Лето › summer › drooping_larch | − | — | ![drooping_larch_6.svg](../assets/trees/summer/drooping_larch_6.svg) |
| drooping_larch_7.svg | 🌳 Деревья — Лето · `drooping` | Деревья — Лето › summer › drooping_larch | − | — | ![drooping_larch_7.svg](../assets/trees/summer/drooping_larch_7.svg) |
| drooping_larch_8.svg | 🌳 Деревья — Лето · `drooping` | Деревья — Лето › summer › drooping_larch | − | — | ![drooping_larch_8.svg](../assets/trees/summer/drooping_larch_8.svg) |
| drooping_larch_9.svg | 🌳 Деревья — Лето · `drooping` | Деревья — Лето › summer › drooping_larch | − | — | ![drooping_larch_9.svg](../assets/trees/summer/drooping_larch_9.svg) |
| gnarled_elm_1.svg | 🌳 Деревья — Лето · `gnarled` | Деревья — Лето › summer › gnarled_elm | − | — | ![gnarled_elm_1.svg](../assets/trees/summer/gnarled_elm_1.svg) |
| gnarled_elm_10.svg | 🌳 Деревья — Лето · `gnarled` | Деревья — Лето › summer › gnarled_elm | − | — | ![gnarled_elm_10.svg](../assets/trees/summer/gnarled_elm_10.svg) |
| gnarled_elm_2.svg | 🌳 Деревья — Лето · `gnarled` | Деревья — Лето › summer › gnarled_elm | − | — | ![gnarled_elm_2.svg](../assets/trees/summer/gnarled_elm_2.svg) |
| gnarled_elm_3.svg | 🌳 Деревья — Лето · `gnarled` | Деревья — Лето › summer › gnarled_elm | − | — | ![gnarled_elm_3.svg](../assets/trees/summer/gnarled_elm_3.svg) |
| gnarled_elm_4.svg | 🌳 Деревья — Лето · `gnarled` | Деревья — Лето › summer › gnarled_elm | − | — | ![gnarled_elm_4.svg](../assets/trees/summer/gnarled_elm_4.svg) |
| gnarled_elm_5.svg | 🌳 Деревья — Лето · `gnarled` | Деревья — Лето › summer › gnarled_elm | − | — | ![gnarled_elm_5.svg](../assets/trees/summer/gnarled_elm_5.svg) |
| gnarled_elm_6.svg | 🌳 Деревья — Лето · `gnarled` | Деревья — Лето › summer › gnarled_elm | − | — | ![gnarled_elm_6.svg](../assets/trees/summer/gnarled_elm_6.svg) |
| gnarled_elm_7.svg | 🌳 Деревья — Лето · `gnarled` | Деревья — Лето › summer › gnarled_elm | − | — | ![gnarled_elm_7.svg](../assets/trees/summer/gnarled_elm_7.svg) |
| gnarled_elm_8.svg | 🌳 Деревья — Лето · `gnarled` | Деревья — Лето › summer › gnarled_elm | − | — | ![gnarled_elm_8.svg](../assets/trees/summer/gnarled_elm_8.svg) |
| gnarled_elm_9.svg | 🌳 Деревья — Лето · `gnarled` | Деревья — Лето › summer › gnarled_elm | − | — | ![gnarled_elm_9.svg](../assets/trees/summer/gnarled_elm_9.svg) |
| slender_birch_1.svg | 🌳 Деревья — Лето · `slender` | Деревья — Лето › summer › slender_birch | − | — | ![slender_birch_1.svg](../assets/trees/summer/slender_birch_1.svg) |
| slender_birch_10.svg | 🌳 Деревья — Лето · `slender` | Деревья — Лето › summer › slender_birch | − | — | ![slender_birch_10.svg](../assets/trees/summer/slender_birch_10.svg) |
| slender_birch_2.svg | 🌳 Деревья — Лето · `slender` | Деревья — Лето › summer › slender_birch | − | — | ![slender_birch_2.svg](../assets/trees/summer/slender_birch_2.svg) |
| slender_birch_3.svg | 🌳 Деревья — Лето · `slender` | Деревья — Лето › summer › slender_birch | − | — | ![slender_birch_3.svg](../assets/trees/summer/slender_birch_3.svg) |
| slender_birch_4.svg | 🌳 Деревья — Лето · `slender` | Деревья — Лето › summer › slender_birch | − | — | ![slender_birch_4.svg](../assets/trees/summer/slender_birch_4.svg) |
| slender_birch_5.svg | 🌳 Деревья — Лето · `slender` | Деревья — Лето › summer › slender_birch | − | — | ![slender_birch_5.svg](../assets/trees/summer/slender_birch_5.svg) |
| slender_birch_6.svg | 🌳 Деревья — Лето · `slender` | Деревья — Лето › summer › slender_birch | − | — | ![slender_birch_6.svg](../assets/trees/summer/slender_birch_6.svg) |
| slender_birch_7.svg | 🌳 Деревья — Лето · `slender` | Деревья — Лето › summer › slender_birch | − | — | ![slender_birch_7.svg](../assets/trees/summer/slender_birch_7.svg) |
| slender_birch_8.svg | 🌳 Деревья — Лето · `slender` | Деревья — Лето › summer › slender_birch | − | — | ![slender_birch_8.svg](../assets/trees/summer/slender_birch_8.svg) |
| slender_birch_9.svg | 🌳 Деревья — Лето · `slender` | Деревья — Лето › summer › slender_birch | − | — | ![slender_birch_9.svg](../assets/trees/summer/slender_birch_9.svg) |
| spiky_fir_1.svg | 🌳 Деревья — Лето · `spiky` | Деревья — Лето › summer › spiky_fir | − | — | ![spiky_fir_1.svg](../assets/trees/summer/spiky_fir_1.svg) |
| spiky_fir_10.svg | 🌳 Деревья — Лето · `spiky` | Деревья — Лето › summer › spiky_fir | − | — | ![spiky_fir_10.svg](../assets/trees/summer/spiky_fir_10.svg) |
| spiky_fir_2.svg | 🌳 Деревья — Лето · `spiky` | Деревья — Лето › summer › spiky_fir | − | — | ![spiky_fir_2.svg](../assets/trees/summer/spiky_fir_2.svg) |
| spiky_fir_3.svg | 🌳 Деревья — Лето · `spiky` | Деревья — Лето › summer › spiky_fir | − | — | ![spiky_fir_3.svg](../assets/trees/summer/spiky_fir_3.svg) |
| spiky_fir_4.svg | 🌳 Деревья — Лето · `spiky` | Деревья — Лето › summer › spiky_fir | − | — | ![spiky_fir_4.svg](../assets/trees/summer/spiky_fir_4.svg) |
| spiky_fir_5.svg | 🌳 Деревья — Лето · `spiky` | Деревья — Лето › summer › spiky_fir | − | — | ![spiky_fir_5.svg](../assets/trees/summer/spiky_fir_5.svg) |
| spiky_fir_6.svg | 🌳 Деревья — Лето · `spiky` | Деревья — Лето › summer › spiky_fir | − | — | ![spiky_fir_6.svg](../assets/trees/summer/spiky_fir_6.svg) |
| spiky_fir_7.svg | 🌳 Деревья — Лето · `spiky` | Деревья — Лето › summer › spiky_fir | − | — | ![spiky_fir_7.svg](../assets/trees/summer/spiky_fir_7.svg) |
| spiky_fir_8.svg | 🌳 Деревья — Лето · `spiky` | Деревья — Лето › summer › spiky_fir | − | — | ![spiky_fir_8.svg](../assets/trees/summer/spiky_fir_8.svg) |
| spiky_fir_9.svg | 🌳 Деревья — Лето · `spiky` | Деревья — Лето › summer › spiky_fir | − | — | ![spiky_fir_9.svg](../assets/trees/summer/spiky_fir_9.svg) |
| tall_cedar_1.svg | 🌳 Деревья — Лето · `tall` | Деревья — Лето › summer › tall_cedar | − | — | ![tall_cedar_1.svg](../assets/trees/summer/tall_cedar_1.svg) |
| tall_cedar_10.svg | 🌳 Деревья — Лето · `tall` | Деревья — Лето › summer › tall_cedar | − | — | ![tall_cedar_10.svg](../assets/trees/summer/tall_cedar_10.svg) |
| tall_cedar_2.svg | 🌳 Деревья — Лето · `tall` | Деревья — Лето › summer › tall_cedar | − | — | ![tall_cedar_2.svg](../assets/trees/summer/tall_cedar_2.svg) |
| tall_cedar_3.svg | 🌳 Деревья — Лето · `tall` | Деревья — Лето › summer › tall_cedar | − | — | ![tall_cedar_3.svg](../assets/trees/summer/tall_cedar_3.svg) |
| tall_cedar_4.svg | 🌳 Деревья — Лето · `tall` | Деревья — Лето › summer › tall_cedar | − | — | ![tall_cedar_4.svg](../assets/trees/summer/tall_cedar_4.svg) |
| tall_cedar_5.svg | 🌳 Деревья — Лето · `tall` | Деревья — Лето › summer › tall_cedar | − | — | ![tall_cedar_5.svg](../assets/trees/summer/tall_cedar_5.svg) |
| tall_cedar_6.svg | 🌳 Деревья — Лето · `tall` | Деревья — Лето › summer › tall_cedar | − | — | ![tall_cedar_6.svg](../assets/trees/summer/tall_cedar_6.svg) |
| tall_cedar_7.svg | 🌳 Деревья — Лето · `tall` | Деревья — Лето › summer › tall_cedar | − | — | ![tall_cedar_7.svg](../assets/trees/summer/tall_cedar_7.svg) |
| tall_cedar_8.svg | 🌳 Деревья — Лето · `tall` | Деревья — Лето › summer › tall_cedar | − | — | ![tall_cedar_8.svg](../assets/trees/summer/tall_cedar_8.svg) |
| tall_cedar_9.svg | 🌳 Деревья — Лето · `tall` | Деревья — Лето › summer › tall_cedar | − | — | ![tall_cedar_9.svg](../assets/trees/summer/tall_cedar_9.svg) |
| wide_oak_1.svg | 🌳 Деревья — Лето · `wide` | Деревья — Лето › summer › wide_oak | − | — | ![wide_oak_1.svg](../assets/trees/summer/wide_oak_1.svg) |
| wide_oak_10.svg | 🌳 Деревья — Лето · `wide` | Деревья — Лето › summer › wide_oak | − | — | ![wide_oak_10.svg](../assets/trees/summer/wide_oak_10.svg) |
| wide_oak_2.svg | 🌳 Деревья — Лето · `wide` | Деревья — Лето › summer › wide_oak | − | — | ![wide_oak_2.svg](../assets/trees/summer/wide_oak_2.svg) |
| wide_oak_3.svg | 🌳 Деревья — Лето · `wide` | Деревья — Лето › summer › wide_oak | − | — | ![wide_oak_3.svg](../assets/trees/summer/wide_oak_3.svg) |
| wide_oak_4.svg | 🌳 Деревья — Лето · `wide` | Деревья — Лето › summer › wide_oak | − | — | ![wide_oak_4.svg](../assets/trees/summer/wide_oak_4.svg) |
| wide_oak_5.svg | 🌳 Деревья — Лето · `wide` | Деревья — Лето › summer › wide_oak | − | — | ![wide_oak_5.svg](../assets/trees/summer/wide_oak_5.svg) |
| wide_oak_6.svg | 🌳 Деревья — Лето · `wide` | Деревья — Лето › summer › wide_oak | − | — | ![wide_oak_6.svg](../assets/trees/summer/wide_oak_6.svg) |
| wide_oak_7.svg | 🌳 Деревья — Лето · `wide` | Деревья — Лето › summer › wide_oak | − | — | ![wide_oak_7.svg](../assets/trees/summer/wide_oak_7.svg) |
| wide_oak_8.svg | 🌳 Деревья — Лето · `wide` | Деревья — Лето › summer › wide_oak | − | — | ![wide_oak_8.svg](../assets/trees/summer/wide_oak_8.svg) |
| wide_oak_9.svg | 🌳 Деревья — Лето · `wide` | Деревья — Лето › summer › wide_oak | − | — | ![wide_oak_9.svg](../assets/trees/summer/wide_oak_9.svg) |

### 🍂 Деревья — Осень (100)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| bushy_pine_1.svg | 🍂 Деревья — Осень · `bushy` | Деревья — Осень › autumn › bushy_pine | − | — | ![bushy_pine_1.svg](../assets/trees/autumn/bushy_pine_1.svg) |
| bushy_pine_10.svg | 🍂 Деревья — Осень · `bushy` | Деревья — Осень › autumn › bushy_pine | − | — | ![bushy_pine_10.svg](../assets/trees/autumn/bushy_pine_10.svg) |
| bushy_pine_2.svg | 🍂 Деревья — Осень · `bushy` | Деревья — Осень › autumn › bushy_pine | − | — | ![bushy_pine_2.svg](../assets/trees/autumn/bushy_pine_2.svg) |
| bushy_pine_3.svg | 🍂 Деревья — Осень · `bushy` | Деревья — Осень › autumn › bushy_pine | − | — | ![bushy_pine_3.svg](../assets/trees/autumn/bushy_pine_3.svg) |
| bushy_pine_4.svg | 🍂 Деревья — Осень · `bushy` | Деревья — Осень › autumn › bushy_pine | − | — | ![bushy_pine_4.svg](../assets/trees/autumn/bushy_pine_4.svg) |
| bushy_pine_5.svg | 🍂 Деревья — Осень · `bushy` | Деревья — Осень › autumn › bushy_pine | − | — | ![bushy_pine_5.svg](../assets/trees/autumn/bushy_pine_5.svg) |
| bushy_pine_6.svg | 🍂 Деревья — Осень · `bushy` | Деревья — Осень › autumn › bushy_pine | − | — | ![bushy_pine_6.svg](../assets/trees/autumn/bushy_pine_6.svg) |
| bushy_pine_7.svg | 🍂 Деревья — Осень · `bushy` | Деревья — Осень › autumn › bushy_pine | − | — | ![bushy_pine_7.svg](../assets/trees/autumn/bushy_pine_7.svg) |
| bushy_pine_8.svg | 🍂 Деревья — Осень · `bushy` | Деревья — Осень › autumn › bushy_pine | − | — | ![bushy_pine_8.svg](../assets/trees/autumn/bushy_pine_8.svg) |
| bushy_pine_9.svg | 🍂 Деревья — Осень · `bushy` | Деревья — Осень › autumn › bushy_pine | − | — | ![bushy_pine_9.svg](../assets/trees/autumn/bushy_pine_9.svg) |
| cluster_rowan_1.svg | 🍂 Деревья — Осень · `cluster` | Деревья — Осень › autumn › cluster_rowan | − | — | ![cluster_rowan_1.svg](../assets/trees/autumn/cluster_rowan_1.svg) |
| cluster_rowan_10.svg | 🍂 Деревья — Осень · `cluster` | Деревья — Осень › autumn › cluster_rowan | − | — | ![cluster_rowan_10.svg](../assets/trees/autumn/cluster_rowan_10.svg) |
| cluster_rowan_2.svg | 🍂 Деревья — Осень · `cluster` | Деревья — Осень › autumn › cluster_rowan | − | — | ![cluster_rowan_2.svg](../assets/trees/autumn/cluster_rowan_2.svg) |
| cluster_rowan_3.svg | 🍂 Деревья — Осень · `cluster` | Деревья — Осень › autumn › cluster_rowan | − | — | ![cluster_rowan_3.svg](../assets/trees/autumn/cluster_rowan_3.svg) |
| cluster_rowan_4.svg | 🍂 Деревья — Осень · `cluster` | Деревья — Осень › autumn › cluster_rowan | − | — | ![cluster_rowan_4.svg](../assets/trees/autumn/cluster_rowan_4.svg) |
| cluster_rowan_5.svg | 🍂 Деревья — Осень · `cluster` | Деревья — Осень › autumn › cluster_rowan | − | — | ![cluster_rowan_5.svg](../assets/trees/autumn/cluster_rowan_5.svg) |
| cluster_rowan_6.svg | 🍂 Деревья — Осень · `cluster` | Деревья — Осень › autumn › cluster_rowan | − | — | ![cluster_rowan_6.svg](../assets/trees/autumn/cluster_rowan_6.svg) |
| cluster_rowan_7.svg | 🍂 Деревья — Осень · `cluster` | Деревья — Осень › autumn › cluster_rowan | − | — | ![cluster_rowan_7.svg](../assets/trees/autumn/cluster_rowan_7.svg) |
| cluster_rowan_8.svg | 🍂 Деревья — Осень · `cluster` | Деревья — Осень › autumn › cluster_rowan | − | — | ![cluster_rowan_8.svg](../assets/trees/autumn/cluster_rowan_8.svg) |
| cluster_rowan_9.svg | 🍂 Деревья — Осень · `cluster` | Деревья — Осень › autumn › cluster_rowan | − | — | ![cluster_rowan_9.svg](../assets/trees/autumn/cluster_rowan_9.svg) |
| curved_willow_1.svg | 🍂 Деревья — Осень · `curved` | Деревья — Осень › autumn › curved_willow | − | — | ![curved_willow_1.svg](../assets/trees/autumn/curved_willow_1.svg) |
| curved_willow_10.svg | 🍂 Деревья — Осень · `curved` | Деревья — Осень › autumn › curved_willow | − | — | ![curved_willow_10.svg](../assets/trees/autumn/curved_willow_10.svg) |
| curved_willow_2.svg | 🍂 Деревья — Осень · `curved` | Деревья — Осень › autumn › curved_willow | − | — | ![curved_willow_2.svg](../assets/trees/autumn/curved_willow_2.svg) |
| curved_willow_3.svg | 🍂 Деревья — Осень · `curved` | Деревья — Осень › autumn › curved_willow | − | — | ![curved_willow_3.svg](../assets/trees/autumn/curved_willow_3.svg) |
| curved_willow_4.svg | 🍂 Деревья — Осень · `curved` | Деревья — Осень › autumn › curved_willow | − | — | ![curved_willow_4.svg](../assets/trees/autumn/curved_willow_4.svg) |
| curved_willow_5.svg | 🍂 Деревья — Осень · `curved` | Деревья — Осень › autumn › curved_willow | − | — | ![curved_willow_5.svg](../assets/trees/autumn/curved_willow_5.svg) |
| curved_willow_6.svg | 🍂 Деревья — Осень · `curved` | Деревья — Осень › autumn › curved_willow | − | — | ![curved_willow_6.svg](../assets/trees/autumn/curved_willow_6.svg) |
| curved_willow_7.svg | 🍂 Деревья — Осень · `curved` | Деревья — Осень › autumn › curved_willow | − | — | ![curved_willow_7.svg](../assets/trees/autumn/curved_willow_7.svg) |
| curved_willow_8.svg | 🍂 Деревья — Осень · `curved` | Деревья — Осень › autumn › curved_willow | − | — | ![curved_willow_8.svg](../assets/trees/autumn/curved_willow_8.svg) |
| curved_willow_9.svg | 🍂 Деревья — Осень · `curved` | Деревья — Осень › autumn › curved_willow | − | — | ![curved_willow_9.svg](../assets/trees/autumn/curved_willow_9.svg) |
| dense_chestnut_1.svg | 🍂 Деревья — Осень · `dense` | Деревья — Осень › autumn › dense_chestnut | − | — | ![dense_chestnut_1.svg](../assets/trees/autumn/dense_chestnut_1.svg) |
| dense_chestnut_10.svg | 🍂 Деревья — Осень · `dense` | Деревья — Осень › autumn › dense_chestnut | − | — | ![dense_chestnut_10.svg](../assets/trees/autumn/dense_chestnut_10.svg) |
| dense_chestnut_2.svg | 🍂 Деревья — Осень · `dense` | Деревья — Осень › autumn › dense_chestnut | − | — | ![dense_chestnut_2.svg](../assets/trees/autumn/dense_chestnut_2.svg) |
| dense_chestnut_3.svg | 🍂 Деревья — Осень · `dense` | Деревья — Осень › autumn › dense_chestnut | − | — | ![dense_chestnut_3.svg](../assets/trees/autumn/dense_chestnut_3.svg) |
| dense_chestnut_4.svg | 🍂 Деревья — Осень · `dense` | Деревья — Осень › autumn › dense_chestnut | − | — | ![dense_chestnut_4.svg](../assets/trees/autumn/dense_chestnut_4.svg) |
| dense_chestnut_5.svg | 🍂 Деревья — Осень · `dense` | Деревья — Осень › autumn › dense_chestnut | − | — | ![dense_chestnut_5.svg](../assets/trees/autumn/dense_chestnut_5.svg) |
| dense_chestnut_6.svg | 🍂 Деревья — Осень · `dense` | Деревья — Осень › autumn › dense_chestnut | − | — | ![dense_chestnut_6.svg](../assets/trees/autumn/dense_chestnut_6.svg) |
| dense_chestnut_7.svg | 🍂 Деревья — Осень · `dense` | Деревья — Осень › autumn › dense_chestnut | − | — | ![dense_chestnut_7.svg](../assets/trees/autumn/dense_chestnut_7.svg) |
| dense_chestnut_8.svg | 🍂 Деревья — Осень · `dense` | Деревья — Осень › autumn › dense_chestnut | − | — | ![dense_chestnut_8.svg](../assets/trees/autumn/dense_chestnut_8.svg) |
| dense_chestnut_9.svg | 🍂 Деревья — Осень · `dense` | Деревья — Осень › autumn › dense_chestnut | − | — | ![dense_chestnut_9.svg](../assets/trees/autumn/dense_chestnut_9.svg) |
| drooping_larch_1.svg | 🍂 Деревья — Осень · `drooping` | Деревья — Осень › autumn › drooping_larch | − | — | ![drooping_larch_1.svg](../assets/trees/autumn/drooping_larch_1.svg) |
| drooping_larch_10.svg | 🍂 Деревья — Осень · `drooping` | Деревья — Осень › autumn › drooping_larch | − | — | ![drooping_larch_10.svg](../assets/trees/autumn/drooping_larch_10.svg) |
| drooping_larch_2.svg | 🍂 Деревья — Осень · `drooping` | Деревья — Осень › autumn › drooping_larch | − | — | ![drooping_larch_2.svg](../assets/trees/autumn/drooping_larch_2.svg) |
| drooping_larch_3.svg | 🍂 Деревья — Осень · `drooping` | Деревья — Осень › autumn › drooping_larch | − | — | ![drooping_larch_3.svg](../assets/trees/autumn/drooping_larch_3.svg) |
| drooping_larch_4.svg | 🍂 Деревья — Осень · `drooping` | Деревья — Осень › autumn › drooping_larch | − | — | ![drooping_larch_4.svg](../assets/trees/autumn/drooping_larch_4.svg) |
| drooping_larch_5.svg | 🍂 Деревья — Осень · `drooping` | Деревья — Осень › autumn › drooping_larch | − | — | ![drooping_larch_5.svg](../assets/trees/autumn/drooping_larch_5.svg) |
| drooping_larch_6.svg | 🍂 Деревья — Осень · `drooping` | Деревья — Осень › autumn › drooping_larch | − | — | ![drooping_larch_6.svg](../assets/trees/autumn/drooping_larch_6.svg) |
| drooping_larch_7.svg | 🍂 Деревья — Осень · `drooping` | Деревья — Осень › autumn › drooping_larch | − | — | ![drooping_larch_7.svg](../assets/trees/autumn/drooping_larch_7.svg) |
| drooping_larch_8.svg | 🍂 Деревья — Осень · `drooping` | Деревья — Осень › autumn › drooping_larch | − | — | ![drooping_larch_8.svg](../assets/trees/autumn/drooping_larch_8.svg) |
| drooping_larch_9.svg | 🍂 Деревья — Осень · `drooping` | Деревья — Осень › autumn › drooping_larch | − | — | ![drooping_larch_9.svg](../assets/trees/autumn/drooping_larch_9.svg) |
| gnarled_elm_1.svg | 🍂 Деревья — Осень · `gnarled` | Деревья — Осень › autumn › gnarled_elm | − | — | ![gnarled_elm_1.svg](../assets/trees/autumn/gnarled_elm_1.svg) |
| gnarled_elm_10.svg | 🍂 Деревья — Осень · `gnarled` | Деревья — Осень › autumn › gnarled_elm | − | — | ![gnarled_elm_10.svg](../assets/trees/autumn/gnarled_elm_10.svg) |
| gnarled_elm_2.svg | 🍂 Деревья — Осень · `gnarled` | Деревья — Осень › autumn › gnarled_elm | − | — | ![gnarled_elm_2.svg](../assets/trees/autumn/gnarled_elm_2.svg) |
| gnarled_elm_3.svg | 🍂 Деревья — Осень · `gnarled` | Деревья — Осень › autumn › gnarled_elm | − | — | ![gnarled_elm_3.svg](../assets/trees/autumn/gnarled_elm_3.svg) |
| gnarled_elm_4.svg | 🍂 Деревья — Осень · `gnarled` | Деревья — Осень › autumn › gnarled_elm | − | — | ![gnarled_elm_4.svg](../assets/trees/autumn/gnarled_elm_4.svg) |
| gnarled_elm_5.svg | 🍂 Деревья — Осень · `gnarled` | Деревья — Осень › autumn › gnarled_elm | − | — | ![gnarled_elm_5.svg](../assets/trees/autumn/gnarled_elm_5.svg) |
| gnarled_elm_6.svg | 🍂 Деревья — Осень · `gnarled` | Деревья — Осень › autumn › gnarled_elm | − | — | ![gnarled_elm_6.svg](../assets/trees/autumn/gnarled_elm_6.svg) |
| gnarled_elm_7.svg | 🍂 Деревья — Осень · `gnarled` | Деревья — Осень › autumn › gnarled_elm | − | — | ![gnarled_elm_7.svg](../assets/trees/autumn/gnarled_elm_7.svg) |
| gnarled_elm_8.svg | 🍂 Деревья — Осень · `gnarled` | Деревья — Осень › autumn › gnarled_elm | − | — | ![gnarled_elm_8.svg](../assets/trees/autumn/gnarled_elm_8.svg) |
| gnarled_elm_9.svg | 🍂 Деревья — Осень · `gnarled` | Деревья — Осень › autumn › gnarled_elm | − | — | ![gnarled_elm_9.svg](../assets/trees/autumn/gnarled_elm_9.svg) |
| slender_birch_1.svg | 🍂 Деревья — Осень · `slender` | Деревья — Осень › autumn › slender_birch | − | — | ![slender_birch_1.svg](../assets/trees/autumn/slender_birch_1.svg) |
| slender_birch_10.svg | 🍂 Деревья — Осень · `slender` | Деревья — Осень › autumn › slender_birch | − | — | ![slender_birch_10.svg](../assets/trees/autumn/slender_birch_10.svg) |
| slender_birch_2.svg | 🍂 Деревья — Осень · `slender` | Деревья — Осень › autumn › slender_birch | − | — | ![slender_birch_2.svg](../assets/trees/autumn/slender_birch_2.svg) |
| slender_birch_3.svg | 🍂 Деревья — Осень · `slender` | Деревья — Осень › autumn › slender_birch | − | — | ![slender_birch_3.svg](../assets/trees/autumn/slender_birch_3.svg) |
| slender_birch_4.svg | 🍂 Деревья — Осень · `slender` | Деревья — Осень › autumn › slender_birch | − | — | ![slender_birch_4.svg](../assets/trees/autumn/slender_birch_4.svg) |
| slender_birch_5.svg | 🍂 Деревья — Осень · `slender` | Деревья — Осень › autumn › slender_birch | − | — | ![slender_birch_5.svg](../assets/trees/autumn/slender_birch_5.svg) |
| slender_birch_6.svg | 🍂 Деревья — Осень · `slender` | Деревья — Осень › autumn › slender_birch | − | — | ![slender_birch_6.svg](../assets/trees/autumn/slender_birch_6.svg) |
| slender_birch_7.svg | 🍂 Деревья — Осень · `slender` | Деревья — Осень › autumn › slender_birch | − | — | ![slender_birch_7.svg](../assets/trees/autumn/slender_birch_7.svg) |
| slender_birch_8.svg | 🍂 Деревья — Осень · `slender` | Деревья — Осень › autumn › slender_birch | − | — | ![slender_birch_8.svg](../assets/trees/autumn/slender_birch_8.svg) |
| slender_birch_9.svg | 🍂 Деревья — Осень · `slender` | Деревья — Осень › autumn › slender_birch | − | — | ![slender_birch_9.svg](../assets/trees/autumn/slender_birch_9.svg) |
| spiky_fir_1.svg | 🍂 Деревья — Осень · `spiky` | Деревья — Осень › autumn › spiky_fir | − | — | ![spiky_fir_1.svg](../assets/trees/autumn/spiky_fir_1.svg) |
| spiky_fir_10.svg | 🍂 Деревья — Осень · `spiky` | Деревья — Осень › autumn › spiky_fir | − | — | ![spiky_fir_10.svg](../assets/trees/autumn/spiky_fir_10.svg) |
| spiky_fir_2.svg | 🍂 Деревья — Осень · `spiky` | Деревья — Осень › autumn › spiky_fir | − | — | ![spiky_fir_2.svg](../assets/trees/autumn/spiky_fir_2.svg) |
| spiky_fir_3.svg | 🍂 Деревья — Осень · `spiky` | Деревья — Осень › autumn › spiky_fir | − | — | ![spiky_fir_3.svg](../assets/trees/autumn/spiky_fir_3.svg) |
| spiky_fir_4.svg | 🍂 Деревья — Осень · `spiky` | Деревья — Осень › autumn › spiky_fir | − | — | ![spiky_fir_4.svg](../assets/trees/autumn/spiky_fir_4.svg) |
| spiky_fir_5.svg | 🍂 Деревья — Осень · `spiky` | Деревья — Осень › autumn › spiky_fir | − | — | ![spiky_fir_5.svg](../assets/trees/autumn/spiky_fir_5.svg) |
| spiky_fir_6.svg | 🍂 Деревья — Осень · `spiky` | Деревья — Осень › autumn › spiky_fir | − | — | ![spiky_fir_6.svg](../assets/trees/autumn/spiky_fir_6.svg) |
| spiky_fir_7.svg | 🍂 Деревья — Осень · `spiky` | Деревья — Осень › autumn › spiky_fir | − | — | ![spiky_fir_7.svg](../assets/trees/autumn/spiky_fir_7.svg) |
| spiky_fir_8.svg | 🍂 Деревья — Осень · `spiky` | Деревья — Осень › autumn › spiky_fir | − | — | ![spiky_fir_8.svg](../assets/trees/autumn/spiky_fir_8.svg) |
| spiky_fir_9.svg | 🍂 Деревья — Осень · `spiky` | Деревья — Осень › autumn › spiky_fir | − | — | ![spiky_fir_9.svg](../assets/trees/autumn/spiky_fir_9.svg) |
| tall_cedar_1.svg | 🍂 Деревья — Осень · `tall` | Деревья — Осень › autumn › tall_cedar | − | — | ![tall_cedar_1.svg](../assets/trees/autumn/tall_cedar_1.svg) |
| tall_cedar_10.svg | 🍂 Деревья — Осень · `tall` | Деревья — Осень › autumn › tall_cedar | − | — | ![tall_cedar_10.svg](../assets/trees/autumn/tall_cedar_10.svg) |
| tall_cedar_2.svg | 🍂 Деревья — Осень · `tall` | Деревья — Осень › autumn › tall_cedar | − | — | ![tall_cedar_2.svg](../assets/trees/autumn/tall_cedar_2.svg) |
| tall_cedar_3.svg | 🍂 Деревья — Осень · `tall` | Деревья — Осень › autumn › tall_cedar | − | — | ![tall_cedar_3.svg](../assets/trees/autumn/tall_cedar_3.svg) |
| tall_cedar_4.svg | 🍂 Деревья — Осень · `tall` | Деревья — Осень › autumn › tall_cedar | − | — | ![tall_cedar_4.svg](../assets/trees/autumn/tall_cedar_4.svg) |
| tall_cedar_5.svg | 🍂 Деревья — Осень · `tall` | Деревья — Осень › autumn › tall_cedar | − | — | ![tall_cedar_5.svg](../assets/trees/autumn/tall_cedar_5.svg) |
| tall_cedar_6.svg | 🍂 Деревья — Осень · `tall` | Деревья — Осень › autumn › tall_cedar | − | — | ![tall_cedar_6.svg](../assets/trees/autumn/tall_cedar_6.svg) |
| tall_cedar_7.svg | 🍂 Деревья — Осень · `tall` | Деревья — Осень › autumn › tall_cedar | − | — | ![tall_cedar_7.svg](../assets/trees/autumn/tall_cedar_7.svg) |
| tall_cedar_8.svg | 🍂 Деревья — Осень · `tall` | Деревья — Осень › autumn › tall_cedar | − | — | ![tall_cedar_8.svg](../assets/trees/autumn/tall_cedar_8.svg) |
| tall_cedar_9.svg | 🍂 Деревья — Осень · `tall` | Деревья — Осень › autumn › tall_cedar | − | — | ![tall_cedar_9.svg](../assets/trees/autumn/tall_cedar_9.svg) |
| wide_oak_1.svg | 🍂 Деревья — Осень · `wide` | Деревья — Осень › autumn › wide_oak | − | — | ![wide_oak_1.svg](../assets/trees/autumn/wide_oak_1.svg) |
| wide_oak_10.svg | 🍂 Деревья — Осень · `wide` | Деревья — Осень › autumn › wide_oak | − | — | ![wide_oak_10.svg](../assets/trees/autumn/wide_oak_10.svg) |
| wide_oak_2.svg | 🍂 Деревья — Осень · `wide` | Деревья — Осень › autumn › wide_oak | − | — | ![wide_oak_2.svg](../assets/trees/autumn/wide_oak_2.svg) |
| wide_oak_3.svg | 🍂 Деревья — Осень · `wide` | Деревья — Осень › autumn › wide_oak | − | — | ![wide_oak_3.svg](../assets/trees/autumn/wide_oak_3.svg) |
| wide_oak_4.svg | 🍂 Деревья — Осень · `wide` | Деревья — Осень › autumn › wide_oak | − | — | ![wide_oak_4.svg](../assets/trees/autumn/wide_oak_4.svg) |
| wide_oak_5.svg | 🍂 Деревья — Осень · `wide` | Деревья — Осень › autumn › wide_oak | − | — | ![wide_oak_5.svg](../assets/trees/autumn/wide_oak_5.svg) |
| wide_oak_6.svg | 🍂 Деревья — Осень · `wide` | Деревья — Осень › autumn › wide_oak | − | — | ![wide_oak_6.svg](../assets/trees/autumn/wide_oak_6.svg) |
| wide_oak_7.svg | 🍂 Деревья — Осень · `wide` | Деревья — Осень › autumn › wide_oak | − | — | ![wide_oak_7.svg](../assets/trees/autumn/wide_oak_7.svg) |
| wide_oak_8.svg | 🍂 Деревья — Осень · `wide` | Деревья — Осень › autumn › wide_oak | − | — | ![wide_oak_8.svg](../assets/trees/autumn/wide_oak_8.svg) |
| wide_oak_9.svg | 🍂 Деревья — Осень · `wide` | Деревья — Осень › autumn › wide_oak | − | — | ![wide_oak_9.svg](../assets/trees/autumn/wide_oak_9.svg) |

### ❄ Деревья — Зима (100)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| bushy_pine_1.svg | ❄ Деревья — Зима · `bushy` | Деревья — Зима › winter › bushy_pine | − | — | ![bushy_pine_1.svg](../assets/trees/winter/bushy_pine_1.svg) |
| bushy_pine_10.svg | ❄ Деревья — Зима · `bushy` | Деревья — Зима › winter › bushy_pine | − | — | ![bushy_pine_10.svg](../assets/trees/winter/bushy_pine_10.svg) |
| bushy_pine_2.svg | ❄ Деревья — Зима · `bushy` | Деревья — Зима › winter › bushy_pine | − | — | ![bushy_pine_2.svg](../assets/trees/winter/bushy_pine_2.svg) |
| bushy_pine_3.svg | ❄ Деревья — Зима · `bushy` | Деревья — Зима › winter › bushy_pine | − | — | ![bushy_pine_3.svg](../assets/trees/winter/bushy_pine_3.svg) |
| bushy_pine_4.svg | ❄ Деревья — Зима · `bushy` | Деревья — Зима › winter › bushy_pine | − | — | ![bushy_pine_4.svg](../assets/trees/winter/bushy_pine_4.svg) |
| bushy_pine_5.svg | ❄ Деревья — Зима · `bushy` | Деревья — Зима › winter › bushy_pine | − | — | ![bushy_pine_5.svg](../assets/trees/winter/bushy_pine_5.svg) |
| bushy_pine_6.svg | ❄ Деревья — Зима · `bushy` | Деревья — Зима › winter › bushy_pine | − | — | ![bushy_pine_6.svg](../assets/trees/winter/bushy_pine_6.svg) |
| bushy_pine_7.svg | ❄ Деревья — Зима · `bushy` | Деревья — Зима › winter › bushy_pine | − | — | ![bushy_pine_7.svg](../assets/trees/winter/bushy_pine_7.svg) |
| bushy_pine_8.svg | ❄ Деревья — Зима · `bushy` | Деревья — Зима › winter › bushy_pine | − | — | ![bushy_pine_8.svg](../assets/trees/winter/bushy_pine_8.svg) |
| bushy_pine_9.svg | ❄ Деревья — Зима · `bushy` | Деревья — Зима › winter › bushy_pine | − | — | ![bushy_pine_9.svg](../assets/trees/winter/bushy_pine_9.svg) |
| cluster_rowan_1.svg | ❄ Деревья — Зима · `cluster` | Деревья — Зима › winter › cluster_rowan | − | — | ![cluster_rowan_1.svg](../assets/trees/winter/cluster_rowan_1.svg) |
| cluster_rowan_10.svg | ❄ Деревья — Зима · `cluster` | Деревья — Зима › winter › cluster_rowan | − | — | ![cluster_rowan_10.svg](../assets/trees/winter/cluster_rowan_10.svg) |
| cluster_rowan_2.svg | ❄ Деревья — Зима · `cluster` | Деревья — Зима › winter › cluster_rowan | − | — | ![cluster_rowan_2.svg](../assets/trees/winter/cluster_rowan_2.svg) |
| cluster_rowan_3.svg | ❄ Деревья — Зима · `cluster` | Деревья — Зима › winter › cluster_rowan | − | — | ![cluster_rowan_3.svg](../assets/trees/winter/cluster_rowan_3.svg) |
| cluster_rowan_4.svg | ❄ Деревья — Зима · `cluster` | Деревья — Зима › winter › cluster_rowan | − | — | ![cluster_rowan_4.svg](../assets/trees/winter/cluster_rowan_4.svg) |
| cluster_rowan_5.svg | ❄ Деревья — Зима · `cluster` | Деревья — Зима › winter › cluster_rowan | − | — | ![cluster_rowan_5.svg](../assets/trees/winter/cluster_rowan_5.svg) |
| cluster_rowan_6.svg | ❄ Деревья — Зима · `cluster` | Деревья — Зима › winter › cluster_rowan | − | — | ![cluster_rowan_6.svg](../assets/trees/winter/cluster_rowan_6.svg) |
| cluster_rowan_7.svg | ❄ Деревья — Зима · `cluster` | Деревья — Зима › winter › cluster_rowan | − | — | ![cluster_rowan_7.svg](../assets/trees/winter/cluster_rowan_7.svg) |
| cluster_rowan_8.svg | ❄ Деревья — Зима · `cluster` | Деревья — Зима › winter › cluster_rowan | − | — | ![cluster_rowan_8.svg](../assets/trees/winter/cluster_rowan_8.svg) |
| cluster_rowan_9.svg | ❄ Деревья — Зима · `cluster` | Деревья — Зима › winter › cluster_rowan | − | — | ![cluster_rowan_9.svg](../assets/trees/winter/cluster_rowan_9.svg) |
| curved_willow_1.svg | ❄ Деревья — Зима · `curved` | Деревья — Зима › winter › curved_willow | − | — | ![curved_willow_1.svg](../assets/trees/winter/curved_willow_1.svg) |
| curved_willow_10.svg | ❄ Деревья — Зима · `curved` | Деревья — Зима › winter › curved_willow | − | — | ![curved_willow_10.svg](../assets/trees/winter/curved_willow_10.svg) |
| curved_willow_2.svg | ❄ Деревья — Зима · `curved` | Деревья — Зима › winter › curved_willow | − | — | ![curved_willow_2.svg](../assets/trees/winter/curved_willow_2.svg) |
| curved_willow_3.svg | ❄ Деревья — Зима · `curved` | Деревья — Зима › winter › curved_willow | − | — | ![curved_willow_3.svg](../assets/trees/winter/curved_willow_3.svg) |
| curved_willow_4.svg | ❄ Деревья — Зима · `curved` | Деревья — Зима › winter › curved_willow | − | — | ![curved_willow_4.svg](../assets/trees/winter/curved_willow_4.svg) |
| curved_willow_5.svg | ❄ Деревья — Зима · `curved` | Деревья — Зима › winter › curved_willow | − | — | ![curved_willow_5.svg](../assets/trees/winter/curved_willow_5.svg) |
| curved_willow_6.svg | ❄ Деревья — Зима · `curved` | Деревья — Зима › winter › curved_willow | − | — | ![curved_willow_6.svg](../assets/trees/winter/curved_willow_6.svg) |
| curved_willow_7.svg | ❄ Деревья — Зима · `curved` | Деревья — Зима › winter › curved_willow | − | — | ![curved_willow_7.svg](../assets/trees/winter/curved_willow_7.svg) |
| curved_willow_8.svg | ❄ Деревья — Зима · `curved` | Деревья — Зима › winter › curved_willow | − | — | ![curved_willow_8.svg](../assets/trees/winter/curved_willow_8.svg) |
| curved_willow_9.svg | ❄ Деревья — Зима · `curved` | Деревья — Зима › winter › curved_willow | − | — | ![curved_willow_9.svg](../assets/trees/winter/curved_willow_9.svg) |
| dense_chestnut_1.svg | ❄ Деревья — Зима · `dense` | Деревья — Зима › winter › dense_chestnut | − | — | ![dense_chestnut_1.svg](../assets/trees/winter/dense_chestnut_1.svg) |
| dense_chestnut_10.svg | ❄ Деревья — Зима · `dense` | Деревья — Зима › winter › dense_chestnut | − | — | ![dense_chestnut_10.svg](../assets/trees/winter/dense_chestnut_10.svg) |
| dense_chestnut_2.svg | ❄ Деревья — Зима · `dense` | Деревья — Зима › winter › dense_chestnut | − | — | ![dense_chestnut_2.svg](../assets/trees/winter/dense_chestnut_2.svg) |
| dense_chestnut_3.svg | ❄ Деревья — Зима · `dense` | Деревья — Зима › winter › dense_chestnut | − | — | ![dense_chestnut_3.svg](../assets/trees/winter/dense_chestnut_3.svg) |
| dense_chestnut_4.svg | ❄ Деревья — Зима · `dense` | Деревья — Зима › winter › dense_chestnut | − | — | ![dense_chestnut_4.svg](../assets/trees/winter/dense_chestnut_4.svg) |
| dense_chestnut_5.svg | ❄ Деревья — Зима · `dense` | Деревья — Зима › winter › dense_chestnut | − | — | ![dense_chestnut_5.svg](../assets/trees/winter/dense_chestnut_5.svg) |
| dense_chestnut_6.svg | ❄ Деревья — Зима · `dense` | Деревья — Зима › winter › dense_chestnut | − | — | ![dense_chestnut_6.svg](../assets/trees/winter/dense_chestnut_6.svg) |
| dense_chestnut_7.svg | ❄ Деревья — Зима · `dense` | Деревья — Зима › winter › dense_chestnut | − | — | ![dense_chestnut_7.svg](../assets/trees/winter/dense_chestnut_7.svg) |
| dense_chestnut_8.svg | ❄ Деревья — Зима · `dense` | Деревья — Зима › winter › dense_chestnut | − | — | ![dense_chestnut_8.svg](../assets/trees/winter/dense_chestnut_8.svg) |
| dense_chestnut_9.svg | ❄ Деревья — Зима · `dense` | Деревья — Зима › winter › dense_chestnut | − | — | ![dense_chestnut_9.svg](../assets/trees/winter/dense_chestnut_9.svg) |
| drooping_larch_1.svg | ❄ Деревья — Зима · `drooping` | Деревья — Зима › winter › drooping_larch | − | — | ![drooping_larch_1.svg](../assets/trees/winter/drooping_larch_1.svg) |
| drooping_larch_10.svg | ❄ Деревья — Зима · `drooping` | Деревья — Зима › winter › drooping_larch | − | — | ![drooping_larch_10.svg](../assets/trees/winter/drooping_larch_10.svg) |
| drooping_larch_2.svg | ❄ Деревья — Зима · `drooping` | Деревья — Зима › winter › drooping_larch | − | — | ![drooping_larch_2.svg](../assets/trees/winter/drooping_larch_2.svg) |
| drooping_larch_3.svg | ❄ Деревья — Зима · `drooping` | Деревья — Зима › winter › drooping_larch | − | — | ![drooping_larch_3.svg](../assets/trees/winter/drooping_larch_3.svg) |
| drooping_larch_4.svg | ❄ Деревья — Зима · `drooping` | Деревья — Зима › winter › drooping_larch | − | — | ![drooping_larch_4.svg](../assets/trees/winter/drooping_larch_4.svg) |
| drooping_larch_5.svg | ❄ Деревья — Зима · `drooping` | Деревья — Зима › winter › drooping_larch | − | — | ![drooping_larch_5.svg](../assets/trees/winter/drooping_larch_5.svg) |
| drooping_larch_6.svg | ❄ Деревья — Зима · `drooping` | Деревья — Зима › winter › drooping_larch | − | — | ![drooping_larch_6.svg](../assets/trees/winter/drooping_larch_6.svg) |
| drooping_larch_7.svg | ❄ Деревья — Зима · `drooping` | Деревья — Зима › winter › drooping_larch | − | — | ![drooping_larch_7.svg](../assets/trees/winter/drooping_larch_7.svg) |
| drooping_larch_8.svg | ❄ Деревья — Зима · `drooping` | Деревья — Зима › winter › drooping_larch | − | — | ![drooping_larch_8.svg](../assets/trees/winter/drooping_larch_8.svg) |
| drooping_larch_9.svg | ❄ Деревья — Зима · `drooping` | Деревья — Зима › winter › drooping_larch | − | — | ![drooping_larch_9.svg](../assets/trees/winter/drooping_larch_9.svg) |
| gnarled_elm_1.svg | ❄ Деревья — Зима · `gnarled` | Деревья — Зима › winter › gnarled_elm | − | — | ![gnarled_elm_1.svg](../assets/trees/winter/gnarled_elm_1.svg) |
| gnarled_elm_10.svg | ❄ Деревья — Зима · `gnarled` | Деревья — Зима › winter › gnarled_elm | − | — | ![gnarled_elm_10.svg](../assets/trees/winter/gnarled_elm_10.svg) |
| gnarled_elm_2.svg | ❄ Деревья — Зима · `gnarled` | Деревья — Зима › winter › gnarled_elm | − | — | ![gnarled_elm_2.svg](../assets/trees/winter/gnarled_elm_2.svg) |
| gnarled_elm_3.svg | ❄ Деревья — Зима · `gnarled` | Деревья — Зима › winter › gnarled_elm | − | — | ![gnarled_elm_3.svg](../assets/trees/winter/gnarled_elm_3.svg) |
| gnarled_elm_4.svg | ❄ Деревья — Зима · `gnarled` | Деревья — Зима › winter › gnarled_elm | − | — | ![gnarled_elm_4.svg](../assets/trees/winter/gnarled_elm_4.svg) |
| gnarled_elm_5.svg | ❄ Деревья — Зима · `gnarled` | Деревья — Зима › winter › gnarled_elm | − | — | ![gnarled_elm_5.svg](../assets/trees/winter/gnarled_elm_5.svg) |
| gnarled_elm_6.svg | ❄ Деревья — Зима · `gnarled` | Деревья — Зима › winter › gnarled_elm | − | — | ![gnarled_elm_6.svg](../assets/trees/winter/gnarled_elm_6.svg) |
| gnarled_elm_7.svg | ❄ Деревья — Зима · `gnarled` | Деревья — Зима › winter › gnarled_elm | − | — | ![gnarled_elm_7.svg](../assets/trees/winter/gnarled_elm_7.svg) |
| gnarled_elm_8.svg | ❄ Деревья — Зима · `gnarled` | Деревья — Зима › winter › gnarled_elm | − | — | ![gnarled_elm_8.svg](../assets/trees/winter/gnarled_elm_8.svg) |
| gnarled_elm_9.svg | ❄ Деревья — Зима · `gnarled` | Деревья — Зима › winter › gnarled_elm | − | — | ![gnarled_elm_9.svg](../assets/trees/winter/gnarled_elm_9.svg) |
| slender_birch_1.svg | ❄ Деревья — Зима · `slender` | Деревья — Зима › winter › slender_birch | − | — | ![slender_birch_1.svg](../assets/trees/winter/slender_birch_1.svg) |
| slender_birch_10.svg | ❄ Деревья — Зима · `slender` | Деревья — Зима › winter › slender_birch | − | — | ![slender_birch_10.svg](../assets/trees/winter/slender_birch_10.svg) |
| slender_birch_2.svg | ❄ Деревья — Зима · `slender` | Деревья — Зима › winter › slender_birch | − | — | ![slender_birch_2.svg](../assets/trees/winter/slender_birch_2.svg) |
| slender_birch_3.svg | ❄ Деревья — Зима · `slender` | Деревья — Зима › winter › slender_birch | − | — | ![slender_birch_3.svg](../assets/trees/winter/slender_birch_3.svg) |
| slender_birch_4.svg | ❄ Деревья — Зима · `slender` | Деревья — Зима › winter › slender_birch | − | — | ![slender_birch_4.svg](../assets/trees/winter/slender_birch_4.svg) |
| slender_birch_5.svg | ❄ Деревья — Зима · `slender` | Деревья — Зима › winter › slender_birch | − | — | ![slender_birch_5.svg](../assets/trees/winter/slender_birch_5.svg) |
| slender_birch_6.svg | ❄ Деревья — Зима · `slender` | Деревья — Зима › winter › slender_birch | − | — | ![slender_birch_6.svg](../assets/trees/winter/slender_birch_6.svg) |
| slender_birch_7.svg | ❄ Деревья — Зима · `slender` | Деревья — Зима › winter › slender_birch | − | — | ![slender_birch_7.svg](../assets/trees/winter/slender_birch_7.svg) |
| slender_birch_8.svg | ❄ Деревья — Зима · `slender` | Деревья — Зима › winter › slender_birch | − | — | ![slender_birch_8.svg](../assets/trees/winter/slender_birch_8.svg) |
| slender_birch_9.svg | ❄ Деревья — Зима · `slender` | Деревья — Зима › winter › slender_birch | − | — | ![slender_birch_9.svg](../assets/trees/winter/slender_birch_9.svg) |
| spiky_fir_1.svg | ❄ Деревья — Зима · `spiky` | Деревья — Зима › winter › spiky_fir | − | — | ![spiky_fir_1.svg](../assets/trees/winter/spiky_fir_1.svg) |
| spiky_fir_10.svg | ❄ Деревья — Зима · `spiky` | Деревья — Зима › winter › spiky_fir | − | — | ![spiky_fir_10.svg](../assets/trees/winter/spiky_fir_10.svg) |
| spiky_fir_2.svg | ❄ Деревья — Зима · `spiky` | Деревья — Зима › winter › spiky_fir | − | — | ![spiky_fir_2.svg](../assets/trees/winter/spiky_fir_2.svg) |
| spiky_fir_3.svg | ❄ Деревья — Зима · `spiky` | Деревья — Зима › winter › spiky_fir | − | — | ![spiky_fir_3.svg](../assets/trees/winter/spiky_fir_3.svg) |
| spiky_fir_4.svg | ❄ Деревья — Зима · `spiky` | Деревья — Зима › winter › spiky_fir | − | — | ![spiky_fir_4.svg](../assets/trees/winter/spiky_fir_4.svg) |
| spiky_fir_5.svg | ❄ Деревья — Зима · `spiky` | Деревья — Зима › winter › spiky_fir | − | — | ![spiky_fir_5.svg](../assets/trees/winter/spiky_fir_5.svg) |
| spiky_fir_6.svg | ❄ Деревья — Зима · `spiky` | Деревья — Зима › winter › spiky_fir | − | — | ![spiky_fir_6.svg](../assets/trees/winter/spiky_fir_6.svg) |
| spiky_fir_7.svg | ❄ Деревья — Зима · `spiky` | Деревья — Зима › winter › spiky_fir | − | — | ![spiky_fir_7.svg](../assets/trees/winter/spiky_fir_7.svg) |
| spiky_fir_8.svg | ❄ Деревья — Зима · `spiky` | Деревья — Зима › winter › spiky_fir | − | — | ![spiky_fir_8.svg](../assets/trees/winter/spiky_fir_8.svg) |
| spiky_fir_9.svg | ❄ Деревья — Зима · `spiky` | Деревья — Зима › winter › spiky_fir | − | — | ![spiky_fir_9.svg](../assets/trees/winter/spiky_fir_9.svg) |
| tall_cedar_1.svg | ❄ Деревья — Зима · `tall` | Деревья — Зима › winter › tall_cedar | − | — | ![tall_cedar_1.svg](../assets/trees/winter/tall_cedar_1.svg) |
| tall_cedar_10.svg | ❄ Деревья — Зима · `tall` | Деревья — Зима › winter › tall_cedar | − | — | ![tall_cedar_10.svg](../assets/trees/winter/tall_cedar_10.svg) |
| tall_cedar_2.svg | ❄ Деревья — Зима · `tall` | Деревья — Зима › winter › tall_cedar | − | — | ![tall_cedar_2.svg](../assets/trees/winter/tall_cedar_2.svg) |
| tall_cedar_3.svg | ❄ Деревья — Зима · `tall` | Деревья — Зима › winter › tall_cedar | − | — | ![tall_cedar_3.svg](../assets/trees/winter/tall_cedar_3.svg) |
| tall_cedar_4.svg | ❄ Деревья — Зима · `tall` | Деревья — Зима › winter › tall_cedar | − | — | ![tall_cedar_4.svg](../assets/trees/winter/tall_cedar_4.svg) |
| tall_cedar_5.svg | ❄ Деревья — Зима · `tall` | Деревья — Зима › winter › tall_cedar | − | — | ![tall_cedar_5.svg](../assets/trees/winter/tall_cedar_5.svg) |
| tall_cedar_6.svg | ❄ Деревья — Зима · `tall` | Деревья — Зима › winter › tall_cedar | − | — | ![tall_cedar_6.svg](../assets/trees/winter/tall_cedar_6.svg) |
| tall_cedar_7.svg | ❄ Деревья — Зима · `tall` | Деревья — Зима › winter › tall_cedar | − | — | ![tall_cedar_7.svg](../assets/trees/winter/tall_cedar_7.svg) |
| tall_cedar_8.svg | ❄ Деревья — Зима · `tall` | Деревья — Зима › winter › tall_cedar | − | — | ![tall_cedar_8.svg](../assets/trees/winter/tall_cedar_8.svg) |
| tall_cedar_9.svg | ❄ Деревья — Зима · `tall` | Деревья — Зима › winter › tall_cedar | − | — | ![tall_cedar_9.svg](../assets/trees/winter/tall_cedar_9.svg) |
| wide_oak_1.svg | ❄ Деревья — Зима · `wide` | Деревья — Зима › winter › wide_oak | − | — | ![wide_oak_1.svg](../assets/trees/winter/wide_oak_1.svg) |
| wide_oak_10.svg | ❄ Деревья — Зима · `wide` | Деревья — Зима › winter › wide_oak | − | — | ![wide_oak_10.svg](../assets/trees/winter/wide_oak_10.svg) |
| wide_oak_2.svg | ❄ Деревья — Зима · `wide` | Деревья — Зима › winter › wide_oak | − | — | ![wide_oak_2.svg](../assets/trees/winter/wide_oak_2.svg) |
| wide_oak_3.svg | ❄ Деревья — Зима · `wide` | Деревья — Зима › winter › wide_oak | − | — | ![wide_oak_3.svg](../assets/trees/winter/wide_oak_3.svg) |
| wide_oak_4.svg | ❄ Деревья — Зима · `wide` | Деревья — Зима › winter › wide_oak | − | — | ![wide_oak_4.svg](../assets/trees/winter/wide_oak_4.svg) |
| wide_oak_5.svg | ❄ Деревья — Зима · `wide` | Деревья — Зима › winter › wide_oak | − | — | ![wide_oak_5.svg](../assets/trees/winter/wide_oak_5.svg) |
| wide_oak_6.svg | ❄ Деревья — Зима · `wide` | Деревья — Зима › winter › wide_oak | − | — | ![wide_oak_6.svg](../assets/trees/winter/wide_oak_6.svg) |
| wide_oak_7.svg | ❄ Деревья — Зима · `wide` | Деревья — Зима › winter › wide_oak | − | — | ![wide_oak_7.svg](../assets/trees/winter/wide_oak_7.svg) |
| wide_oak_8.svg | ❄ Деревья — Зима · `wide` | Деревья — Зима › winter › wide_oak | − | — | ![wide_oak_8.svg](../assets/trees/winter/wide_oak_8.svg) |
| wide_oak_9.svg | ❄ Деревья — Зима · `wide` | Деревья — Зима › winter › wide_oak | − | — | ![wide_oak_9.svg](../assets/trees/winter/wide_oak_9.svg) |

### 🌱 Деревья — Весна (100)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| bushy_pine_1.svg | 🌱 Деревья — Весна · `bushy` | Деревья — Весна › spring › bushy_pine | − | — | ![bushy_pine_1.svg](../assets/trees/spring/bushy_pine_1.svg) |
| bushy_pine_10.svg | 🌱 Деревья — Весна · `bushy` | Деревья — Весна › spring › bushy_pine | − | — | ![bushy_pine_10.svg](../assets/trees/spring/bushy_pine_10.svg) |
| bushy_pine_2.svg | 🌱 Деревья — Весна · `bushy` | Деревья — Весна › spring › bushy_pine | − | — | ![bushy_pine_2.svg](../assets/trees/spring/bushy_pine_2.svg) |
| bushy_pine_3.svg | 🌱 Деревья — Весна · `bushy` | Деревья — Весна › spring › bushy_pine | − | — | ![bushy_pine_3.svg](../assets/trees/spring/bushy_pine_3.svg) |
| bushy_pine_4.svg | 🌱 Деревья — Весна · `bushy` | Деревья — Весна › spring › bushy_pine | − | — | ![bushy_pine_4.svg](../assets/trees/spring/bushy_pine_4.svg) |
| bushy_pine_5.svg | 🌱 Деревья — Весна · `bushy` | Деревья — Весна › spring › bushy_pine | − | — | ![bushy_pine_5.svg](../assets/trees/spring/bushy_pine_5.svg) |
| bushy_pine_6.svg | 🌱 Деревья — Весна · `bushy` | Деревья — Весна › spring › bushy_pine | − | — | ![bushy_pine_6.svg](../assets/trees/spring/bushy_pine_6.svg) |
| bushy_pine_7.svg | 🌱 Деревья — Весна · `bushy` | Деревья — Весна › spring › bushy_pine | − | — | ![bushy_pine_7.svg](../assets/trees/spring/bushy_pine_7.svg) |
| bushy_pine_8.svg | 🌱 Деревья — Весна · `bushy` | Деревья — Весна › spring › bushy_pine | − | — | ![bushy_pine_8.svg](../assets/trees/spring/bushy_pine_8.svg) |
| bushy_pine_9.svg | 🌱 Деревья — Весна · `bushy` | Деревья — Весна › spring › bushy_pine | − | — | ![bushy_pine_9.svg](../assets/trees/spring/bushy_pine_9.svg) |
| cluster_rowan_1.svg | 🌱 Деревья — Весна · `cluster` | Деревья — Весна › spring › cluster_rowan | − | — | ![cluster_rowan_1.svg](../assets/trees/spring/cluster_rowan_1.svg) |
| cluster_rowan_10.svg | 🌱 Деревья — Весна · `cluster` | Деревья — Весна › spring › cluster_rowan | − | — | ![cluster_rowan_10.svg](../assets/trees/spring/cluster_rowan_10.svg) |
| cluster_rowan_2.svg | 🌱 Деревья — Весна · `cluster` | Деревья — Весна › spring › cluster_rowan | − | — | ![cluster_rowan_2.svg](../assets/trees/spring/cluster_rowan_2.svg) |
| cluster_rowan_3.svg | 🌱 Деревья — Весна · `cluster` | Деревья — Весна › spring › cluster_rowan | − | — | ![cluster_rowan_3.svg](../assets/trees/spring/cluster_rowan_3.svg) |
| cluster_rowan_4.svg | 🌱 Деревья — Весна · `cluster` | Деревья — Весна › spring › cluster_rowan | − | — | ![cluster_rowan_4.svg](../assets/trees/spring/cluster_rowan_4.svg) |
| cluster_rowan_5.svg | 🌱 Деревья — Весна · `cluster` | Деревья — Весна › spring › cluster_rowan | − | — | ![cluster_rowan_5.svg](../assets/trees/spring/cluster_rowan_5.svg) |
| cluster_rowan_6.svg | 🌱 Деревья — Весна · `cluster` | Деревья — Весна › spring › cluster_rowan | − | — | ![cluster_rowan_6.svg](../assets/trees/spring/cluster_rowan_6.svg) |
| cluster_rowan_7.svg | 🌱 Деревья — Весна · `cluster` | Деревья — Весна › spring › cluster_rowan | − | — | ![cluster_rowan_7.svg](../assets/trees/spring/cluster_rowan_7.svg) |
| cluster_rowan_8.svg | 🌱 Деревья — Весна · `cluster` | Деревья — Весна › spring › cluster_rowan | − | — | ![cluster_rowan_8.svg](../assets/trees/spring/cluster_rowan_8.svg) |
| cluster_rowan_9.svg | 🌱 Деревья — Весна · `cluster` | Деревья — Весна › spring › cluster_rowan | − | — | ![cluster_rowan_9.svg](../assets/trees/spring/cluster_rowan_9.svg) |
| curved_willow_1.svg | 🌱 Деревья — Весна · `curved` | Деревья — Весна › spring › curved_willow | − | — | ![curved_willow_1.svg](../assets/trees/spring/curved_willow_1.svg) |
| curved_willow_10.svg | 🌱 Деревья — Весна · `curved` | Деревья — Весна › spring › curved_willow | − | — | ![curved_willow_10.svg](../assets/trees/spring/curved_willow_10.svg) |
| curved_willow_2.svg | 🌱 Деревья — Весна · `curved` | Деревья — Весна › spring › curved_willow | − | — | ![curved_willow_2.svg](../assets/trees/spring/curved_willow_2.svg) |
| curved_willow_3.svg | 🌱 Деревья — Весна · `curved` | Деревья — Весна › spring › curved_willow | − | — | ![curved_willow_3.svg](../assets/trees/spring/curved_willow_3.svg) |
| curved_willow_4.svg | 🌱 Деревья — Весна · `curved` | Деревья — Весна › spring › curved_willow | − | — | ![curved_willow_4.svg](../assets/trees/spring/curved_willow_4.svg) |
| curved_willow_5.svg | 🌱 Деревья — Весна · `curved` | Деревья — Весна › spring › curved_willow | − | — | ![curved_willow_5.svg](../assets/trees/spring/curved_willow_5.svg) |
| curved_willow_6.svg | 🌱 Деревья — Весна · `curved` | Деревья — Весна › spring › curved_willow | − | — | ![curved_willow_6.svg](../assets/trees/spring/curved_willow_6.svg) |
| curved_willow_7.svg | 🌱 Деревья — Весна · `curved` | Деревья — Весна › spring › curved_willow | − | — | ![curved_willow_7.svg](../assets/trees/spring/curved_willow_7.svg) |
| curved_willow_8.svg | 🌱 Деревья — Весна · `curved` | Деревья — Весна › spring › curved_willow | − | — | ![curved_willow_8.svg](../assets/trees/spring/curved_willow_8.svg) |
| curved_willow_9.svg | 🌱 Деревья — Весна · `curved` | Деревья — Весна › spring › curved_willow | − | — | ![curved_willow_9.svg](../assets/trees/spring/curved_willow_9.svg) |
| dense_chestnut_1.svg | 🌱 Деревья — Весна · `dense` | Деревья — Весна › spring › dense_chestnut | − | — | ![dense_chestnut_1.svg](../assets/trees/spring/dense_chestnut_1.svg) |
| dense_chestnut_10.svg | 🌱 Деревья — Весна · `dense` | Деревья — Весна › spring › dense_chestnut | − | — | ![dense_chestnut_10.svg](../assets/trees/spring/dense_chestnut_10.svg) |
| dense_chestnut_2.svg | 🌱 Деревья — Весна · `dense` | Деревья — Весна › spring › dense_chestnut | − | — | ![dense_chestnut_2.svg](../assets/trees/spring/dense_chestnut_2.svg) |
| dense_chestnut_3.svg | 🌱 Деревья — Весна · `dense` | Деревья — Весна › spring › dense_chestnut | − | — | ![dense_chestnut_3.svg](../assets/trees/spring/dense_chestnut_3.svg) |
| dense_chestnut_4.svg | 🌱 Деревья — Весна · `dense` | Деревья — Весна › spring › dense_chestnut | − | — | ![dense_chestnut_4.svg](../assets/trees/spring/dense_chestnut_4.svg) |
| dense_chestnut_5.svg | 🌱 Деревья — Весна · `dense` | Деревья — Весна › spring › dense_chestnut | − | — | ![dense_chestnut_5.svg](../assets/trees/spring/dense_chestnut_5.svg) |
| dense_chestnut_6.svg | 🌱 Деревья — Весна · `dense` | Деревья — Весна › spring › dense_chestnut | − | — | ![dense_chestnut_6.svg](../assets/trees/spring/dense_chestnut_6.svg) |
| dense_chestnut_7.svg | 🌱 Деревья — Весна · `dense` | Деревья — Весна › spring › dense_chestnut | − | — | ![dense_chestnut_7.svg](../assets/trees/spring/dense_chestnut_7.svg) |
| dense_chestnut_8.svg | 🌱 Деревья — Весна · `dense` | Деревья — Весна › spring › dense_chestnut | − | — | ![dense_chestnut_8.svg](../assets/trees/spring/dense_chestnut_8.svg) |
| dense_chestnut_9.svg | 🌱 Деревья — Весна · `dense` | Деревья — Весна › spring › dense_chestnut | − | — | ![dense_chestnut_9.svg](../assets/trees/spring/dense_chestnut_9.svg) |
| drooping_larch_1.svg | 🌱 Деревья — Весна · `drooping` | Деревья — Весна › spring › drooping_larch | − | — | ![drooping_larch_1.svg](../assets/trees/spring/drooping_larch_1.svg) |
| drooping_larch_10.svg | 🌱 Деревья — Весна · `drooping` | Деревья — Весна › spring › drooping_larch | − | — | ![drooping_larch_10.svg](../assets/trees/spring/drooping_larch_10.svg) |
| drooping_larch_2.svg | 🌱 Деревья — Весна · `drooping` | Деревья — Весна › spring › drooping_larch | − | — | ![drooping_larch_2.svg](../assets/trees/spring/drooping_larch_2.svg) |
| drooping_larch_3.svg | 🌱 Деревья — Весна · `drooping` | Деревья — Весна › spring › drooping_larch | − | — | ![drooping_larch_3.svg](../assets/trees/spring/drooping_larch_3.svg) |
| drooping_larch_4.svg | 🌱 Деревья — Весна · `drooping` | Деревья — Весна › spring › drooping_larch | − | — | ![drooping_larch_4.svg](../assets/trees/spring/drooping_larch_4.svg) |
| drooping_larch_5.svg | 🌱 Деревья — Весна · `drooping` | Деревья — Весна › spring › drooping_larch | − | — | ![drooping_larch_5.svg](../assets/trees/spring/drooping_larch_5.svg) |
| drooping_larch_6.svg | 🌱 Деревья — Весна · `drooping` | Деревья — Весна › spring › drooping_larch | − | — | ![drooping_larch_6.svg](../assets/trees/spring/drooping_larch_6.svg) |
| drooping_larch_7.svg | 🌱 Деревья — Весна · `drooping` | Деревья — Весна › spring › drooping_larch | − | — | ![drooping_larch_7.svg](../assets/trees/spring/drooping_larch_7.svg) |
| drooping_larch_8.svg | 🌱 Деревья — Весна · `drooping` | Деревья — Весна › spring › drooping_larch | − | — | ![drooping_larch_8.svg](../assets/trees/spring/drooping_larch_8.svg) |
| drooping_larch_9.svg | 🌱 Деревья — Весна · `drooping` | Деревья — Весна › spring › drooping_larch | − | — | ![drooping_larch_9.svg](../assets/trees/spring/drooping_larch_9.svg) |
| gnarled_elm_1.svg | 🌱 Деревья — Весна · `gnarled` | Деревья — Весна › spring › gnarled_elm | − | — | ![gnarled_elm_1.svg](../assets/trees/spring/gnarled_elm_1.svg) |
| gnarled_elm_10.svg | 🌱 Деревья — Весна · `gnarled` | Деревья — Весна › spring › gnarled_elm | − | — | ![gnarled_elm_10.svg](../assets/trees/spring/gnarled_elm_10.svg) |
| gnarled_elm_2.svg | 🌱 Деревья — Весна · `gnarled` | Деревья — Весна › spring › gnarled_elm | − | — | ![gnarled_elm_2.svg](../assets/trees/spring/gnarled_elm_2.svg) |
| gnarled_elm_3.svg | 🌱 Деревья — Весна · `gnarled` | Деревья — Весна › spring › gnarled_elm | − | — | ![gnarled_elm_3.svg](../assets/trees/spring/gnarled_elm_3.svg) |
| gnarled_elm_4.svg | 🌱 Деревья — Весна · `gnarled` | Деревья — Весна › spring › gnarled_elm | − | — | ![gnarled_elm_4.svg](../assets/trees/spring/gnarled_elm_4.svg) |
| gnarled_elm_5.svg | 🌱 Деревья — Весна · `gnarled` | Деревья — Весна › spring › gnarled_elm | − | — | ![gnarled_elm_5.svg](../assets/trees/spring/gnarled_elm_5.svg) |
| gnarled_elm_6.svg | 🌱 Деревья — Весна · `gnarled` | Деревья — Весна › spring › gnarled_elm | − | — | ![gnarled_elm_6.svg](../assets/trees/spring/gnarled_elm_6.svg) |
| gnarled_elm_7.svg | 🌱 Деревья — Весна · `gnarled` | Деревья — Весна › spring › gnarled_elm | − | — | ![gnarled_elm_7.svg](../assets/trees/spring/gnarled_elm_7.svg) |
| gnarled_elm_8.svg | 🌱 Деревья — Весна · `gnarled` | Деревья — Весна › spring › gnarled_elm | − | — | ![gnarled_elm_8.svg](../assets/trees/spring/gnarled_elm_8.svg) |
| gnarled_elm_9.svg | 🌱 Деревья — Весна · `gnarled` | Деревья — Весна › spring › gnarled_elm | − | — | ![gnarled_elm_9.svg](../assets/trees/spring/gnarled_elm_9.svg) |
| slender_birch_1.svg | 🌱 Деревья — Весна · `slender` | Деревья — Весна › spring › slender_birch | − | — | ![slender_birch_1.svg](../assets/trees/spring/slender_birch_1.svg) |
| slender_birch_10.svg | 🌱 Деревья — Весна · `slender` | Деревья — Весна › spring › slender_birch | − | — | ![slender_birch_10.svg](../assets/trees/spring/slender_birch_10.svg) |
| slender_birch_2.svg | 🌱 Деревья — Весна · `slender` | Деревья — Весна › spring › slender_birch | − | — | ![slender_birch_2.svg](../assets/trees/spring/slender_birch_2.svg) |
| slender_birch_3.svg | 🌱 Деревья — Весна · `slender` | Деревья — Весна › spring › slender_birch | − | — | ![slender_birch_3.svg](../assets/trees/spring/slender_birch_3.svg) |
| slender_birch_4.svg | 🌱 Деревья — Весна · `slender` | Деревья — Весна › spring › slender_birch | − | — | ![slender_birch_4.svg](../assets/trees/spring/slender_birch_4.svg) |
| slender_birch_5.svg | 🌱 Деревья — Весна · `slender` | Деревья — Весна › spring › slender_birch | − | — | ![slender_birch_5.svg](../assets/trees/spring/slender_birch_5.svg) |
| slender_birch_6.svg | 🌱 Деревья — Весна · `slender` | Деревья — Весна › spring › slender_birch | − | — | ![slender_birch_6.svg](../assets/trees/spring/slender_birch_6.svg) |
| slender_birch_7.svg | 🌱 Деревья — Весна · `slender` | Деревья — Весна › spring › slender_birch | − | — | ![slender_birch_7.svg](../assets/trees/spring/slender_birch_7.svg) |
| slender_birch_8.svg | 🌱 Деревья — Весна · `slender` | Деревья — Весна › spring › slender_birch | − | — | ![slender_birch_8.svg](../assets/trees/spring/slender_birch_8.svg) |
| slender_birch_9.svg | 🌱 Деревья — Весна · `slender` | Деревья — Весна › spring › slender_birch | − | — | ![slender_birch_9.svg](../assets/trees/spring/slender_birch_9.svg) |
| spiky_fir_1.svg | 🌱 Деревья — Весна · `spiky` | Деревья — Весна › spring › spiky_fir | − | — | ![spiky_fir_1.svg](../assets/trees/spring/spiky_fir_1.svg) |
| spiky_fir_10.svg | 🌱 Деревья — Весна · `spiky` | Деревья — Весна › spring › spiky_fir | − | — | ![spiky_fir_10.svg](../assets/trees/spring/spiky_fir_10.svg) |
| spiky_fir_2.svg | 🌱 Деревья — Весна · `spiky` | Деревья — Весна › spring › spiky_fir | − | — | ![spiky_fir_2.svg](../assets/trees/spring/spiky_fir_2.svg) |
| spiky_fir_3.svg | 🌱 Деревья — Весна · `spiky` | Деревья — Весна › spring › spiky_fir | − | — | ![spiky_fir_3.svg](../assets/trees/spring/spiky_fir_3.svg) |
| spiky_fir_4.svg | 🌱 Деревья — Весна · `spiky` | Деревья — Весна › spring › spiky_fir | − | — | ![spiky_fir_4.svg](../assets/trees/spring/spiky_fir_4.svg) |
| spiky_fir_5.svg | 🌱 Деревья — Весна · `spiky` | Деревья — Весна › spring › spiky_fir | − | — | ![spiky_fir_5.svg](../assets/trees/spring/spiky_fir_5.svg) |
| spiky_fir_6.svg | 🌱 Деревья — Весна · `spiky` | Деревья — Весна › spring › spiky_fir | − | — | ![spiky_fir_6.svg](../assets/trees/spring/spiky_fir_6.svg) |
| spiky_fir_7.svg | 🌱 Деревья — Весна · `spiky` | Деревья — Весна › spring › spiky_fir | − | — | ![spiky_fir_7.svg](../assets/trees/spring/spiky_fir_7.svg) |
| spiky_fir_8.svg | 🌱 Деревья — Весна · `spiky` | Деревья — Весна › spring › spiky_fir | − | — | ![spiky_fir_8.svg](../assets/trees/spring/spiky_fir_8.svg) |
| spiky_fir_9.svg | 🌱 Деревья — Весна · `spiky` | Деревья — Весна › spring › spiky_fir | − | — | ![spiky_fir_9.svg](../assets/trees/spring/spiky_fir_9.svg) |
| tall_cedar_1.svg | 🌱 Деревья — Весна · `tall` | Деревья — Весна › spring › tall_cedar | − | — | ![tall_cedar_1.svg](../assets/trees/spring/tall_cedar_1.svg) |
| tall_cedar_10.svg | 🌱 Деревья — Весна · `tall` | Деревья — Весна › spring › tall_cedar | − | — | ![tall_cedar_10.svg](../assets/trees/spring/tall_cedar_10.svg) |
| tall_cedar_2.svg | 🌱 Деревья — Весна · `tall` | Деревья — Весна › spring › tall_cedar | − | — | ![tall_cedar_2.svg](../assets/trees/spring/tall_cedar_2.svg) |
| tall_cedar_3.svg | 🌱 Деревья — Весна · `tall` | Деревья — Весна › spring › tall_cedar | − | — | ![tall_cedar_3.svg](../assets/trees/spring/tall_cedar_3.svg) |
| tall_cedar_4.svg | 🌱 Деревья — Весна · `tall` | Деревья — Весна › spring › tall_cedar | − | — | ![tall_cedar_4.svg](../assets/trees/spring/tall_cedar_4.svg) |
| tall_cedar_5.svg | 🌱 Деревья — Весна · `tall` | Деревья — Весна › spring › tall_cedar | − | — | ![tall_cedar_5.svg](../assets/trees/spring/tall_cedar_5.svg) |
| tall_cedar_6.svg | 🌱 Деревья — Весна · `tall` | Деревья — Весна › spring › tall_cedar | − | — | ![tall_cedar_6.svg](../assets/trees/spring/tall_cedar_6.svg) |
| tall_cedar_7.svg | 🌱 Деревья — Весна · `tall` | Деревья — Весна › spring › tall_cedar | − | — | ![tall_cedar_7.svg](../assets/trees/spring/tall_cedar_7.svg) |
| tall_cedar_8.svg | 🌱 Деревья — Весна · `tall` | Деревья — Весна › spring › tall_cedar | − | — | ![tall_cedar_8.svg](../assets/trees/spring/tall_cedar_8.svg) |
| tall_cedar_9.svg | 🌱 Деревья — Весна · `tall` | Деревья — Весна › spring › tall_cedar | − | — | ![tall_cedar_9.svg](../assets/trees/spring/tall_cedar_9.svg) |
| wide_oak_1.svg | 🌱 Деревья — Весна · `wide` | Деревья — Весна › spring › wide_oak | − | — | ![wide_oak_1.svg](../assets/trees/spring/wide_oak_1.svg) |
| wide_oak_10.svg | 🌱 Деревья — Весна · `wide` | Деревья — Весна › spring › wide_oak | − | — | ![wide_oak_10.svg](../assets/trees/spring/wide_oak_10.svg) |
| wide_oak_2.svg | 🌱 Деревья — Весна · `wide` | Деревья — Весна › spring › wide_oak | − | — | ![wide_oak_2.svg](../assets/trees/spring/wide_oak_2.svg) |
| wide_oak_3.svg | 🌱 Деревья — Весна · `wide` | Деревья — Весна › spring › wide_oak | − | — | ![wide_oak_3.svg](../assets/trees/spring/wide_oak_3.svg) |
| wide_oak_4.svg | 🌱 Деревья — Весна · `wide` | Деревья — Весна › spring › wide_oak | − | — | ![wide_oak_4.svg](../assets/trees/spring/wide_oak_4.svg) |
| wide_oak_5.svg | 🌱 Деревья — Весна · `wide` | Деревья — Весна › spring › wide_oak | − | — | ![wide_oak_5.svg](../assets/trees/spring/wide_oak_5.svg) |
| wide_oak_6.svg | 🌱 Деревья — Весна · `wide` | Деревья — Весна › spring › wide_oak | − | — | ![wide_oak_6.svg](../assets/trees/spring/wide_oak_6.svg) |
| wide_oak_7.svg | 🌱 Деревья — Весна · `wide` | Деревья — Весна › spring › wide_oak | − | — | ![wide_oak_7.svg](../assets/trees/spring/wide_oak_7.svg) |
| wide_oak_8.svg | 🌱 Деревья — Весна · `wide` | Деревья — Весна › spring › wide_oak | − | — | ![wide_oak_8.svg](../assets/trees/spring/wide_oak_8.svg) |
| wide_oak_9.svg | 🌱 Деревья — Весна · `wide` | Деревья — Весна › spring › wide_oak | − | — | ![wide_oak_9.svg](../assets/trees/spring/wide_oak_9.svg) |

### 🏠 Здания (16)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| armory_0.svg | 🏠 `sword` — Оружейная «Острый Клинок» · тип лавки: weapons, armory, armor | Здания › Магазин › Оружейная | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p2.mjs, scripts/cdp-mm6-final-p10.mjs, scripts/gen-building-svgs.js | — | ![armory_0.svg](../shared/assets/master/buildings/armory_0.svg) |
| barn_0.svg | 🏠 `sheaf` — Амбар «Золотой Сноп» | Здания › Хозпостройка | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p2.mjs, scripts/cdp-mm6-final-p10.mjs, scripts/gen-building-svgs.js | — | ![barn_0.svg](../shared/assets/master/buildings/barn_0.svg) |
| church_0.svg | 🏠 `gem` — Церковь «Свет» · тип лавки: church | Здания › Храм › Церковь | −, упоминания: games/mm6/data.js, scripts/gen-building-svgs.js | — | ![church_0.svg](../shared/assets/master/buildings/church_0.svg) |
| forge_0.svg | 🏠 `anvil` — Кузница «Гром и Наковальня» · тип лавки: forge | Здания › Мастерская › Кузница | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p2.mjs, scripts/cdp-mm6-final-p10.mjs, scripts/gen-building-svgs.js | — | ![forge_0.svg](../shared/assets/master/buildings/forge_0.svg) |
| hall_0.svg | 🏠 `house` — Ратуша «у площади» · тип лавки: hall | Здания › Ратуша › Учреждение | −, упоминания: games/mm6/data.js, games/mm6/index.html, scripts/gen-building-svgs.js | — | ![hall_0.svg](../shared/assets/master/buildings/hall_0.svg) |
| house_straw_0.svg | 🏠 `house` — Хижина «Под Соломкой» | Здания › Жилой дом | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p2.mjs, scripts/gen-building-svgs.js | — | ![house_straw_0.svg](../shared/assets/master/buildings/house_straw_0.svg) |
| house_tile_0.svg | 🏠 `house` — Дом «Черепица и Кофе» | Здания › Жилой дом | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p2.mjs, scripts/gen-building-svgs.js | — | ![house_tile_0.svg](../shared/assets/master/buildings/house_tile_0.svg) |
| inn_0.svg | 🛏 `bed` — Гостиница «Спокойная Подушка» · тип лавки: inn | Здания › Гостиница | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p1.mjs, scripts/cdp-mm6-buildings-p2.mjs, scripts/cdp-mm6-final-p10.mjs | — | ![inn_0.svg](../shared/assets/master/buildings/inn_0.svg) |
| jewelry_0.svg | 🏠 `gem` — Ювелирная «Изумрудный Глаз» · тип лавки: jeweler | Здания › Магазин › Ювелир | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p2.mjs, scripts/gen-building-svgs.js | — | ![jewelry_0.svg](../shared/assets/master/buildings/jewelry_0.svg) |
| magic_0.svg | 🏠 `potion_star` — Магазин магии «Звёздная Склянка» · тип лавки: magic | Здания › Магазин магии | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p2.mjs, scripts/cdp-mm6-final-p10.mjs, scripts/gen-building-svgs.js | — | ![magic_0.svg](../shared/assets/master/buildings/magic_0.svg) |
| shed_0.svg | 🏠 `rake` — Сарай «Старые Грабли» | Здания › Хозпостройка | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p2.mjs, scripts/gen-building-svgs.js | — | ![shed_0.svg](../shared/assets/master/buildings/shed_0.svg) |
| shop_0.svg | 🪙 `coin_sack` — Лавка «Мешок и Монета» · тип лавки: market | Здания › Магазин › Рынок | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p2.mjs, scripts/gen-building-svgs.js | — | ![shop_0.svg](../shared/assets/master/buildings/shop_0.svg) |
| stable_0.svg | 🏠 `horseshoe` — Конюшня «Тихий Овёс» | Здания › Конюшня | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p2.mjs, scripts/gen-building-svgs.js | — | ![stable_0.svg](../shared/assets/master/buildings/stable_0.svg) |
| stone_house_0.svg | 🏠 `house` — Каменный дом «У Глины» | Здания › Жилой дом | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p2.mjs, scripts/gen-building-svgs.js | — | ![stone_house_0.svg](../shared/assets/master/buildings/stone_house_0.svg) |
| tavern_0.svg | 🍺 `mug` — Таверна «Пенная Кружка» · тип лавки: tavern | Здания › Таверна | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p1.mjs, scripts/cdp-mm6-buildings-p2.mjs, scripts/cdp-mm6-final-p10.mjs | — | ![tavern_0.svg](../shared/assets/master/buildings/tavern_0.svg) |
| well_0.svg | 🏠 `bucket` — Колодец «Тихий Вход» | Здания › Колодец › Воровской притон | −, упоминания: games/mm6/data.js, scripts/cdp-mm6-buildings-p1.mjs, scripts/cdp-mm6-buildings-p2.mjs, scripts/cdp-mm6-final-p10.mjs | — | ![well_0.svg](../shared/assets/master/buildings/well_0.svg) |

### 🧙 Мастер › Герои (27)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| angel_0.svg | 🧙 Мастер › Герои · `angel` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js, games/dungeon28/shared-data.js, games/labyrinth/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/angel_0.png` | ![angel_0.svg](../shared/assets/master/heroes/angel_0.svg) |
| angel_1.svg | 🧙 Мастер › Герои · `angel` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/angel_1.png` | ![angel_1.svg](../shared/assets/master/heroes/angel_1.svg) |
| angel_2.svg | 🧙 Мастер › Герои · `angel` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/angel_2.png` | ![angel_2.svg](../shared/assets/master/heroes/angel_2.svg) |
| angel_3.svg | 🧙 Мастер › Герои · `angel` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js, games/mm6/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/angel_3.png` | ![angel_3.svg](../shared/assets/master/heroes/angel_3.svg) |
| archer.svg | 🧙 Мастер › Герои · `archer` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/heroes/archer.js, games/dungeon28/heroes/index.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/archer.png` | ![archer.svg](../shared/assets/master/heroes/archer.svg) |
| battle_angel_0.svg | 🧙 Мастер › Герои · `battle` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js, games/dungeon28/shared-data.js, games/labyrinth/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/battle_angel_0.png` | ![battle_angel_0.svg](../shared/assets/master/heroes/battle_angel_0.svg) |
| battle_angel_1.svg | 🧙 Мастер › Герои · `battle` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/battle_angel_1.png` | ![battle_angel_1.svg](../shared/assets/master/heroes/battle_angel_1.svg) |
| battle_angel_2.svg | 🧙 Мастер › Герои · `battle` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/battle_angel_2.png` | ![battle_angel_2.svg](../shared/assets/master/heroes/battle_angel_2.svg) |
| battle_angel_3.svg | 🧙 Мастер › Герои · `battle` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/battle_angel_3.png` | ![battle_angel_3.svg](../shared/assets/master/heroes/battle_angel_3.svg) |
| elf_archer_0.svg | 🧙 Мастер › Герои · `elf` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/archer.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/elf_archer_0.png` | ![elf_archer_0.svg](../shared/assets/master/heroes/elf_archer_0.svg) |
| elf_archer_1.svg | 🧙 Мастер › Герои · `elf` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/archer.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/elf_archer_1.png` | ![elf_archer_1.svg](../shared/assets/master/heroes/elf_archer_1.svg) |
| elf_archer_2.svg | 🧙 Мастер › Герои · `elf` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/archer.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/elf_archer_2.png` | ![elf_archer_2.svg](../shared/assets/master/heroes/elf_archer_2.svg) |
| elf_archer_3.svg | 🧙 Мастер › Герои · `elf` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/archer.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/elf_archer_3.png` | ![elf_archer_3.svg](../shared/assets/master/heroes/elf_archer_3.svg) |
| knight_0.svg | 🧙 Мастер › Герои · `knight` | Мастер › Герои › heroes | −, упоминания: config/dungeon28.json, games/dungeon28/heroes/warrior.js, games/labyrinth/index.html, games/mm6/data.js<br>manual · Готовый ручной SVG 256×256; PNG-мастер оставлен без изменений | `shared/assets/master/heroes/knight_0.png` | ![knight_0.svg](../shared/assets/master/heroes/knight_0.svg) |
| knight_1.svg | 🧙 Мастер › Герои · `knight` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/warrior.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/knight_1.png` | ![knight_1.svg](../shared/assets/master/heroes/knight_1.svg) |
| knight_2.svg | 🧙 Мастер › Герои · `knight` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/warrior.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/knight_2.png` | ![knight_2.svg](../shared/assets/master/heroes/knight_2.svg) |
| knight_3.svg | 🧙 Мастер › Герои · `knight` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/warrior.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/knight_3.png` | ![knight_3.svg](../shared/assets/master/heroes/knight_3.svg) |
| knight_front.svg | 🧙 Мастер › Герои · `knight` | Мастер › Герои › heroes | − | — | ![knight_front.svg](../shared/assets/master/heroes/knight_front.svg) |
| mage.svg | 🧙 Мастер › Герои · `mage` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/game.js, games/dungeon28/heroes/angel.js, games/dungeon28/heroes/index.js, games/dungeon28/heroes/mage.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/mage.png` | ![mage.svg](../shared/assets/master/heroes/mage.svg) |
| paladin_0.svg | 🧙 Мастер › Герои · `paladin` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/paladin.js, games/labyrinth/index.html, games/mm6/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/paladin_0.png` | ![paladin_0.svg](../shared/assets/master/heroes/paladin_0.svg) |
| paladin_1.svg | 🧙 Мастер › Герои · `paladin` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/paladin.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/paladin_1.png` | ![paladin_1.svg](../shared/assets/master/heroes/paladin_1.svg) |
| paladin_2.svg | 🧙 Мастер › Герои · `paladin` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/paladin.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/paladin_2.png` | ![paladin_2.svg](../shared/assets/master/heroes/paladin_2.svg) |
| paladin_3.svg | 🧙 Мастер › Герои · `paladin` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/paladin.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/paladin_3.png` | ![paladin_3.svg](../shared/assets/master/heroes/paladin_3.svg) |
| wizard_0.svg | 🧙 Мастер › Герои · `wizard` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/mage.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/wizard_0.png` | ![wizard_0.svg](../shared/assets/master/heroes/wizard_0.svg) |
| wizard_1.svg | 🧙 Мастер › Герои · `wizard` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/mage.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/wizard_1.png` | ![wizard_1.svg](../shared/assets/master/heroes/wizard_1.svg) |
| wizard_2.svg | 🧙 Мастер › Герои · `wizard` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/mage.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/wizard_2.png` | ![wizard_2.svg](../shared/assets/master/heroes/wizard_2.svg) |
| wizard_3.svg | 🧙 Мастер › Герои · `wizard` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/mage.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/wizard_3.png` | ![wizard_3.svg](../shared/assets/master/heroes/wizard_3.svg) |

### 👹 Мастер › Монстры (56)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| dark_archer_0.svg | 👹 Мастер › Монстры · `dark` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/dark_archer_0.png` | ![dark_archer_0.svg](../shared/assets/master/monsters/dark_archer_0.svg) |
| dark_archer_1.svg | 👹 Мастер › Монстры · `dark` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/dark_archer_1.png` | ![dark_archer_1.svg](../shared/assets/master/monsters/dark_archer_1.svg) |
| dark_archer_2.svg | 👹 Мастер › Монстры · `dark` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/dark_archer_2.png` | ![dark_archer_2.svg](../shared/assets/master/monsters/dark_archer_2.svg) |
| dark_archer_3.svg | 👹 Мастер › Монстры · `dark` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/dark_archer_3.png` | ![dark_archer_3.svg](../shared/assets/master/monsters/dark_archer_3.svg) |
| demon_0.svg | 👹 Мастер › Монстры · `demon` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/demon_0.png` | ![demon_0.svg](../shared/assets/master/monsters/demon_0.svg) |
| demon_1.svg | 👹 Мастер › Монстры · `demon` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/demon_1.png` | ![demon_1.svg](../shared/assets/master/monsters/demon_1.svg) |
| demon_2.svg | 👹 Мастер › Монстры · `demon` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/demon_2.png` | ![demon_2.svg](../shared/assets/master/monsters/demon_2.svg) |
| demon_3.svg | 👹 Мастер › Монстры · `demon` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/demon_3.png` | ![demon_3.svg](../shared/assets/master/monsters/demon_3.svg) |
| ghost_0.svg | 👹 Мастер › Монстры · `ghost` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/ghost_0.png` | ![ghost_0.svg](../shared/assets/master/monsters/ghost_0.svg) |
| ghost_1.svg | 👹 Мастер › Монстры · `ghost` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/ghost_1.png` | ![ghost_1.svg](../shared/assets/master/monsters/ghost_1.svg) |
| ghost_2.svg | 👹 Мастер › Монстры · `ghost` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/ghost_2.png` | ![ghost_2.svg](../shared/assets/master/monsters/ghost_2.svg) |
| ghost_3.svg | 👹 Мастер › Монстры · `ghost` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/ghost_3.png` | ![ghost_3.svg](../shared/assets/master/monsters/ghost_3.svg) |
| imp_0.svg | 👹 Мастер › Монстры · `imp` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/imp_0.png` | ![imp_0.svg](../shared/assets/master/monsters/imp_0.svg) |
| imp_1.svg | 👹 Мастер › Монстры · `imp` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/imp_1.png` | ![imp_1.svg](../shared/assets/master/monsters/imp_1.svg) |
| imp_2.svg | 👹 Мастер › Монстры · `imp` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/imp_2.png` | ![imp_2.svg](../shared/assets/master/monsters/imp_2.svg) |
| imp_3.svg | 👹 Мастер › Монстры · `imp` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/imp_3.png` | ![imp_3.svg](../shared/assets/master/monsters/imp_3.svg) |
| necromancer_0.svg | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/dungeon28/index.html, games/labyrinth/index.html, games/mm6/data.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_0.png` | ![necromancer_0.svg](../shared/assets/master/monsters/necromancer_0.svg) |
| necromancer_1.svg | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_1.png` | ![necromancer_1.svg](../shared/assets/master/monsters/necromancer_1.svg) |
| necromancer_2.svg | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_2.png` | ![necromancer_2.svg](../shared/assets/master/monsters/necromancer_2.svg) |
| necromancer_3.svg | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_3.png` | ![necromancer_3.svg](../shared/assets/master/monsters/necromancer_3.svg) |
| necromancer_4.svg | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/mm6/data.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_4.png` | ![necromancer_4.svg](../shared/assets/master/monsters/necromancer_4.svg) |
| necromancer_5.svg | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_5.png` | ![necromancer_5.svg](../shared/assets/master/monsters/necromancer_5.svg) |
| necromancer_6.svg | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_6.png` | ![necromancer_6.svg](../shared/assets/master/monsters/necromancer_6.svg) |
| necromancer_7.svg | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_7.png` | ![necromancer_7.svg](../shared/assets/master/monsters/necromancer_7.svg) |
| orc.svg | 👹 Мастер › Монстры · `orc` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/main.js, games/dungeon28/map.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/orc.png` | ![orc.svg](../shared/assets/master/monsters/orc.svg) |
| orge_0.svg | 👹 Мастер › Монстры · `orge` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/orge_0.png` | ![orge_0.svg](../shared/assets/master/monsters/orge_0.svg) |
| orge_1.svg | 👹 Мастер › Монстры · `orge` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/mm6/data.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/orge_1.png` | ![orge_1.svg](../shared/assets/master/monsters/orge_1.svg) |
| orge_2.svg | 👹 Мастер › Монстры · `orge` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/orge_2.png` | ![orge_2.svg](../shared/assets/master/monsters/orge_2.svg) |
| orge_3.svg | 👹 Мастер › Монстры · `orge` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/orge_3.png` | ![orge_3.svg](../shared/assets/master/monsters/orge_3.svg) |
| rat_0.svg | 👹 Мастер › Монстры · `rat` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/rat_0.png` | ![rat_0.svg](../shared/assets/master/monsters/rat_0.svg) |
| skeleton_0.svg | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: config/dungeon28.json, games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js<br>manual · Готовый ручной SVG 256×256; PNG-мастер оставлен без изменений | `shared/assets/master/monsters/skeleton_0.png` | ![skeleton_0.svg](../shared/assets/master/monsters/skeleton_0.svg) |
| skeleton_1.svg | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_1.png` | ![skeleton_1.svg](../shared/assets/master/monsters/skeleton_1.svg) |
| skeleton_2.svg | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_2.png` | ![skeleton_2.svg](../shared/assets/master/monsters/skeleton_2.svg) |
| skeleton_3.svg | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_3.png` | ![skeleton_3.svg](../shared/assets/master/monsters/skeleton_3.svg) |
| skeleton_4.svg | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_4.png` | ![skeleton_4.svg](../shared/assets/master/monsters/skeleton_4.svg) |
| skeleton_5.svg | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_5.png` | ![skeleton_5.svg](../shared/assets/master/monsters/skeleton_5.svg) |
| skeleton_6.svg | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_6.png` | ![skeleton_6.svg](../shared/assets/master/monsters/skeleton_6.svg) |
| skeleton_7.svg | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_7.png` | ![skeleton_7.svg](../shared/assets/master/monsters/skeleton_7.svg) |
| skeleton_8.svg | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_8.png` | ![skeleton_8.svg](../shared/assets/master/monsters/skeleton_8.svg) |
| skeleton_9.svg | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_9.png` | ![skeleton_9.svg](../shared/assets/master/monsters/skeleton_9.svg) |
| skeleton_front.svg | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | − | — | ![skeleton_front.svg](../shared/assets/master/monsters/skeleton_front.svg) |
| spider_0.svg | 👹 Мастер › Монстры · `spider` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/spider_0.png` | ![spider_0.svg](../shared/assets/master/monsters/spider_0.svg) |
| spider_1.svg | 👹 Мастер › Монстры · `spider` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/spider_1.png` | ![spider_1.svg](../shared/assets/master/monsters/spider_1.svg) |
| spider_2.svg | 👹 Мастер › Монстры · `spider` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/spider_2.png` | ![spider_2.svg](../shared/assets/master/monsters/spider_2.svg) |
| spider_3.svg | 👹 Мастер › Монстры · `spider` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/spider_3.png` | ![spider_3.svg](../shared/assets/master/monsters/spider_3.svg) |
| turtle_0.svg | 👹 Мастер › Монстры · `turtle` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/turtle_0.png` | ![turtle_0.svg](../shared/assets/master/monsters/turtle_0.svg) |
| turtle_1.svg | 👹 Мастер › Монстры · `turtle` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/turtle_1.png` | ![turtle_1.svg](../shared/assets/master/monsters/turtle_1.svg) |
| turtle_2.svg | 👹 Мастер › Монстры · `turtle` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/turtle_2.png` | ![turtle_2.svg](../shared/assets/master/monsters/turtle_2.svg) |
| turtle_3.svg | 👹 Мастер › Монстры · `turtle` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/turtle_3.png` | ![turtle_3.svg](../shared/assets/master/monsters/turtle_3.svg) |
| undead_0.svg | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_0.png` | ![undead_0.svg](../shared/assets/master/monsters/undead_0.svg) |
| undead_1.svg | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_1.png` | ![undead_1.svg](../shared/assets/master/monsters/undead_1.svg) |
| undead_2.svg | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_2.png` | ![undead_2.svg](../shared/assets/master/monsters/undead_2.svg) |
| undead_3.svg | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_3.png` | ![undead_3.svg](../shared/assets/master/monsters/undead_3.svg) |
| undead_4.svg | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_4.png` | ![undead_4.svg](../shared/assets/master/monsters/undead_4.svg) |
| undead_5.svg | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_5.png` | ![undead_5.svg](../shared/assets/master/monsters/undead_5.svg) |
| undead_6.svg | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_6.png` | ![undead_6.svg](../shared/assets/master/monsters/undead_6.svg) |

### 🎒 Мастер › Предметы (172)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| arrow_1.svg | 🎒 Мастер › Предметы · `arrow` | Мастер › Предметы › items | − | — | ![arrow_1.svg](../shared/assets/master/items/arrow_1.svg) |
| arrow_10.svg | 🎒 Мастер › Предметы · `arrow` | Мастер › Предметы › items | − | — | ![arrow_10.svg](../shared/assets/master/items/arrow_10.svg) |
| arrow_2.svg | 🎒 Мастер › Предметы · `arrow` | Мастер › Предметы › items | − | — | ![arrow_2.svg](../shared/assets/master/items/arrow_2.svg) |
| arrow_3.svg | 🎒 Мастер › Предметы · `arrow` | Мастер › Предметы › items | − | — | ![arrow_3.svg](../shared/assets/master/items/arrow_3.svg) |
| arrow_4.svg | 🎒 Мастер › Предметы · `arrow` | Мастер › Предметы › items | − | — | ![arrow_4.svg](../shared/assets/master/items/arrow_4.svg) |
| arrow_5.svg | 🎒 Мастер › Предметы · `arrow` | Мастер › Предметы › items | − | — | ![arrow_5.svg](../shared/assets/master/items/arrow_5.svg) |
| arrow_6.svg | 🎒 Мастер › Предметы · `arrow` | Мастер › Предметы › items | − | — | ![arrow_6.svg](../shared/assets/master/items/arrow_6.svg) |
| arrow_7.svg | 🎒 Мастер › Предметы · `arrow` | Мастер › Предметы › items | − | — | ![arrow_7.svg](../shared/assets/master/items/arrow_7.svg) |
| arrow_8.svg | 🎒 Мастер › Предметы · `arrow` | Мастер › Предметы › items | − | — | ![arrow_8.svg](../shared/assets/master/items/arrow_8.svg) |
| arrow_9.svg | 🎒 Мастер › Предметы · `arrow` | Мастер › Предметы › items | − | — | ![arrow_9.svg](../shared/assets/master/items/arrow_9.svg) |
| axe_0.svg | 🎒 Мастер › Предметы · `axe` | Мастер › Предметы › items | −, упоминания: games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/axe_0.png` | ![axe_0.svg](../shared/assets/master/items/axe_0.svg) |
| axe_1.svg | 🎒 Мастер › Предметы · `axe` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/axe_1.png` | ![axe_1.svg](../shared/assets/master/items/axe_1.svg) |
| axe_2.svg | 🎒 Мастер › Предметы · `axe` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/axe_2.png` | ![axe_2.svg](../shared/assets/master/items/axe_2.svg) |
| axe_3.svg | 🎒 Мастер › Предметы · `axe` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/axe_3.png` | ![axe_3.svg](../shared/assets/master/items/axe_3.svg) |
| boots_1.svg | 🎒 Мастер › Предметы · `boots` | Мастер › Предметы › items | − | — | ![boots_1.svg](../shared/assets/master/items/boots_1.svg) |
| boots_10.svg | 🎒 Мастер › Предметы · `boots` | Мастер › Предметы › items | − | — | ![boots_10.svg](../shared/assets/master/items/boots_10.svg) |
| boots_2.svg | 🎒 Мастер › Предметы · `boots` | Мастер › Предметы › items | − | — | ![boots_2.svg](../shared/assets/master/items/boots_2.svg) |
| boots_3.svg | 🎒 Мастер › Предметы · `boots` | Мастер › Предметы › items | − | — | ![boots_3.svg](../shared/assets/master/items/boots_3.svg) |
| boots_4.svg | 🎒 Мастер › Предметы · `boots` | Мастер › Предметы › items | − | — | ![boots_4.svg](../shared/assets/master/items/boots_4.svg) |
| boots_5.svg | 🎒 Мастер › Предметы · `boots` | Мастер › Предметы › items | − | — | ![boots_5.svg](../shared/assets/master/items/boots_5.svg) |
| boots_6.svg | 🎒 Мастер › Предметы · `boots` | Мастер › Предметы › items | − | — | ![boots_6.svg](../shared/assets/master/items/boots_6.svg) |
| boots_7.svg | 🎒 Мастер › Предметы · `boots` | Мастер › Предметы › items | − | — | ![boots_7.svg](../shared/assets/master/items/boots_7.svg) |
| boots_8.svg | 🎒 Мастер › Предметы · `boots` | Мастер › Предметы › items | − | — | ![boots_8.svg](../shared/assets/master/items/boots_8.svg) |
| boots_9.svg | 🎒 Мастер › Предметы · `boots` | Мастер › Предметы › items | − | — | ![boots_9.svg](../shared/assets/master/items/boots_9.svg) |
| bow0_0.svg | 🎒 Мастер › Предметы · `bow0` | Мастер › Предметы › items | −, упоминания: games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow0_0.png` | ![bow0_0.svg](../shared/assets/master/items/bow0_0.svg) |
| bow0_1.svg | 🎒 Мастер › Предметы · `bow0` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow0_1.png` | ![bow0_1.svg](../shared/assets/master/items/bow0_1.svg) |
| bow0_2.svg | 🎒 Мастер › Предметы · `bow0` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow0_2.png` | ![bow0_2.svg](../shared/assets/master/items/bow0_2.svg) |
| bow0_3.svg | 🎒 Мастер › Предметы · `bow0` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow0_3.png` | ![bow0_3.svg](../shared/assets/master/items/bow0_3.svg) |
| bow1_0.svg | 🎒 Мастер › Предметы · `bow1` | Мастер › Предметы › items | −, упоминания: games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow1_0.png` | ![bow1_0.svg](../shared/assets/master/items/bow1_0.svg) |
| bow1_1.svg | 🎒 Мастер › Предметы · `bow1` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow1_1.png` | ![bow1_1.svg](../shared/assets/master/items/bow1_1.svg) |
| bow1_2.svg | 🎒 Мастер › Предметы · `bow1` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow1_2.png` | ![bow1_2.svg](../shared/assets/master/items/bow1_2.svg) |
| bow1_3.svg | 🎒 Мастер › Предметы · `bow1` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow1_3.png` | ![bow1_3.svg](../shared/assets/master/items/bow1_3.svg) |
| bow_1.svg | 🎒 Мастер › Предметы · `bow` | Мастер › Предметы › items | − | — | ![bow_1.svg](../shared/assets/master/items/bow_1.svg) |
| bow_10.svg | 🎒 Мастер › Предметы · `bow` | Мастер › Предметы › items | − | — | ![bow_10.svg](../shared/assets/master/items/bow_10.svg) |
| bow_2.svg | 🎒 Мастер › Предметы · `bow` | Мастер › Предметы › items | − | — | ![bow_2.svg](../shared/assets/master/items/bow_2.svg) |
| bow_3.svg | 🎒 Мастер › Предметы · `bow` | Мастер › Предметы › items | − | — | ![bow_3.svg](../shared/assets/master/items/bow_3.svg) |
| bow_4.svg | 🎒 Мастер › Предметы · `bow` | Мастер › Предметы › items | − | — | ![bow_4.svg](../shared/assets/master/items/bow_4.svg) |
| bow_5.svg | 🎒 Мастер › Предметы · `bow` | Мастер › Предметы › items | − | — | ![bow_5.svg](../shared/assets/master/items/bow_5.svg) |
| bow_6.svg | 🎒 Мастер › Предметы · `bow` | Мастер › Предметы › items | − | — | ![bow_6.svg](../shared/assets/master/items/bow_6.svg) |
| bow_7.svg | 🎒 Мастер › Предметы · `bow` | Мастер › Предметы › items | − | — | ![bow_7.svg](../shared/assets/master/items/bow_7.svg) |
| bow_8.svg | 🎒 Мастер › Предметы · `bow` | Мастер › Предметы › items | − | — | ![bow_8.svg](../shared/assets/master/items/bow_8.svg) |
| bow_9.svg | 🎒 Мастер › Предметы · `bow` | Мастер › Предметы › items | − | — | ![bow_9.svg](../shared/assets/master/items/bow_9.svg) |
| coin.svg | 🎒 Мастер › Предметы · `coin` | Мастер › Предметы › items | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/coin.png` | ![coin.svg](../shared/assets/master/items/coin.svg) |
| dagger_1.svg | 🎒 Мастер › Предметы · `dagger` | Мастер › Предметы › items | − | — | ![dagger_1.svg](../shared/assets/master/items/dagger_1.svg) |
| dagger_10.svg | 🎒 Мастер › Предметы · `dagger` | Мастер › Предметы › items | − | — | ![dagger_10.svg](../shared/assets/master/items/dagger_10.svg) |
| dagger_2.svg | 🎒 Мастер › Предметы · `dagger` | Мастер › Предметы › items | − | — | ![dagger_2.svg](../shared/assets/master/items/dagger_2.svg) |
| dagger_3.svg | 🎒 Мастер › Предметы · `dagger` | Мастер › Предметы › items | − | — | ![dagger_3.svg](../shared/assets/master/items/dagger_3.svg) |
| dagger_4.svg | 🎒 Мастер › Предметы · `dagger` | Мастер › Предметы › items | − | — | ![dagger_4.svg](../shared/assets/master/items/dagger_4.svg) |
| dagger_5.svg | 🎒 Мастер › Предметы · `dagger` | Мастер › Предметы › items | − | — | ![dagger_5.svg](../shared/assets/master/items/dagger_5.svg) |
| dagger_6.svg | 🎒 Мастер › Предметы · `dagger` | Мастер › Предметы › items | − | — | ![dagger_6.svg](../shared/assets/master/items/dagger_6.svg) |
| dagger_7.svg | 🎒 Мастер › Предметы · `dagger` | Мастер › Предметы › items | − | — | ![dagger_7.svg](../shared/assets/master/items/dagger_7.svg) |
| dagger_8.svg | 🎒 Мастер › Предметы · `dagger` | Мастер › Предметы › items | − | — | ![dagger_8.svg](../shared/assets/master/items/dagger_8.svg) |
| dagger_9.svg | 🎒 Мастер › Предметы · `dagger` | Мастер › Предметы › items | − | — | ![dagger_9.svg](../shared/assets/master/items/dagger_9.svg) |
| gloves_1.svg | 🎒 Мастер › Предметы · `gloves` | Мастер › Предметы › items | − | — | ![gloves_1.svg](../shared/assets/master/items/gloves_1.svg) |
| gloves_10.svg | 🎒 Мастер › Предметы · `gloves` | Мастер › Предметы › items | − | — | ![gloves_10.svg](../shared/assets/master/items/gloves_10.svg) |
| gloves_2.svg | 🎒 Мастер › Предметы · `gloves` | Мастер › Предметы › items | − | — | ![gloves_2.svg](../shared/assets/master/items/gloves_2.svg) |
| gloves_3.svg | 🎒 Мастер › Предметы · `gloves` | Мастер › Предметы › items | − | — | ![gloves_3.svg](../shared/assets/master/items/gloves_3.svg) |
| gloves_4.svg | 🎒 Мастер › Предметы · `gloves` | Мастер › Предметы › items | − | — | ![gloves_4.svg](../shared/assets/master/items/gloves_4.svg) |
| gloves_5.svg | 🎒 Мастер › Предметы · `gloves` | Мастер › Предметы › items | − | — | ![gloves_5.svg](../shared/assets/master/items/gloves_5.svg) |
| gloves_6.svg | 🎒 Мастер › Предметы · `gloves` | Мастер › Предметы › items | − | — | ![gloves_6.svg](../shared/assets/master/items/gloves_6.svg) |
| gloves_7.svg | 🎒 Мастер › Предметы · `gloves` | Мастер › Предметы › items | − | — | ![gloves_7.svg](../shared/assets/master/items/gloves_7.svg) |
| gloves_8.svg | 🎒 Мастер › Предметы · `gloves` | Мастер › Предметы › items | − | — | ![gloves_8.svg](../shared/assets/master/items/gloves_8.svg) |
| gloves_9.svg | 🎒 Мастер › Предметы · `gloves` | Мастер › Предметы › items | − | — | ![gloves_9.svg](../shared/assets/master/items/gloves_9.svg) |
| greaves_1.svg | 🎒 Мастер › Предметы · `greaves` | Мастер › Предметы › items | − | — | ![greaves_1.svg](../shared/assets/master/items/greaves_1.svg) |
| greaves_10.svg | 🎒 Мастер › Предметы · `greaves` | Мастер › Предметы › items | − | — | ![greaves_10.svg](../shared/assets/master/items/greaves_10.svg) |
| greaves_2.svg | 🎒 Мастер › Предметы · `greaves` | Мастер › Предметы › items | − | — | ![greaves_2.svg](../shared/assets/master/items/greaves_2.svg) |
| greaves_3.svg | 🎒 Мастер › Предметы · `greaves` | Мастер › Предметы › items | − | — | ![greaves_3.svg](../shared/assets/master/items/greaves_3.svg) |
| greaves_4.svg | 🎒 Мастер › Предметы · `greaves` | Мастер › Предметы › items | − | — | ![greaves_4.svg](../shared/assets/master/items/greaves_4.svg) |
| greaves_5.svg | 🎒 Мастер › Предметы · `greaves` | Мастер › Предметы › items | − | — | ![greaves_5.svg](../shared/assets/master/items/greaves_5.svg) |
| greaves_6.svg | 🎒 Мастер › Предметы · `greaves` | Мастер › Предметы › items | − | — | ![greaves_6.svg](../shared/assets/master/items/greaves_6.svg) |
| greaves_7.svg | 🎒 Мастер › Предметы · `greaves` | Мастер › Предметы › items | − | — | ![greaves_7.svg](../shared/assets/master/items/greaves_7.svg) |
| greaves_8.svg | 🎒 Мастер › Предметы · `greaves` | Мастер › Предметы › items | − | — | ![greaves_8.svg](../shared/assets/master/items/greaves_8.svg) |
| greaves_9.svg | 🎒 Мастер › Предметы · `greaves` | Мастер › Предметы › items | − | — | ![greaves_9.svg](../shared/assets/master/items/greaves_9.svg) |
| herb_1.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_1.svg](../shared/assets/master/items/herb_1.svg) |
| herb_10.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_10.svg](../shared/assets/master/items/herb_10.svg) |
| herb_11.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_11.svg](../shared/assets/master/items/herb_11.svg) |
| herb_12.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_12.svg](../shared/assets/master/items/herb_12.svg) |
| herb_13.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_13.svg](../shared/assets/master/items/herb_13.svg) |
| herb_14.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_14.svg](../shared/assets/master/items/herb_14.svg) |
| herb_15.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_15.svg](../shared/assets/master/items/herb_15.svg) |
| herb_16.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_16.svg](../shared/assets/master/items/herb_16.svg) |
| herb_17.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_17.svg](../shared/assets/master/items/herb_17.svg) |
| herb_18.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_18.svg](../shared/assets/master/items/herb_18.svg) |
| herb_19.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_19.svg](../shared/assets/master/items/herb_19.svg) |
| herb_2.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_2.svg](../shared/assets/master/items/herb_2.svg) |
| herb_20.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_20.svg](../shared/assets/master/items/herb_20.svg) |
| herb_3.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_3.svg](../shared/assets/master/items/herb_3.svg) |
| herb_4.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_4.svg](../shared/assets/master/items/herb_4.svg) |
| herb_5.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_5.svg](../shared/assets/master/items/herb_5.svg) |
| herb_6.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_6.svg](../shared/assets/master/items/herb_6.svg) |
| herb_7.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_7.svg](../shared/assets/master/items/herb_7.svg) |
| herb_8.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_8.svg](../shared/assets/master/items/herb_8.svg) |
| herb_9.svg | 🎒 Мастер › Предметы · `herb` | Мастер › Предметы › items | − | — | ![herb_9.svg](../shared/assets/master/items/herb_9.svg) |
| lightning.svg | 🎒 Мастер › Предметы · `lightning` | Мастер › Предметы › items | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/state.js, games/dungeon28/ui.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/lightning.png` | ![lightning.svg](../shared/assets/master/items/lightning.svg) |
| mace_1.svg | 🎒 Мастер › Предметы · `mace` | Мастер › Предметы › items | − | — | ![mace_1.svg](../shared/assets/master/items/mace_1.svg) |
| mace_10.svg | 🎒 Мастер › Предметы · `mace` | Мастер › Предметы › items | − | — | ![mace_10.svg](../shared/assets/master/items/mace_10.svg) |
| mace_2.svg | 🎒 Мастер › Предметы · `mace` | Мастер › Предметы › items | − | — | ![mace_2.svg](../shared/assets/master/items/mace_2.svg) |
| mace_3.svg | 🎒 Мастер › Предметы · `mace` | Мастер › Предметы › items | − | — | ![mace_3.svg](../shared/assets/master/items/mace_3.svg) |
| mace_4.svg | 🎒 Мастер › Предметы · `mace` | Мастер › Предметы › items | − | — | ![mace_4.svg](../shared/assets/master/items/mace_4.svg) |
| mace_5.svg | 🎒 Мастер › Предметы · `mace` | Мастер › Предметы › items | − | — | ![mace_5.svg](../shared/assets/master/items/mace_5.svg) |
| mace_6.svg | 🎒 Мастер › Предметы · `mace` | Мастер › Предметы › items | − | — | ![mace_6.svg](../shared/assets/master/items/mace_6.svg) |
| mace_7.svg | 🎒 Мастер › Предметы · `mace` | Мастер › Предметы › items | − | — | ![mace_7.svg](../shared/assets/master/items/mace_7.svg) |
| mace_8.svg | 🎒 Мастер › Предметы · `mace` | Мастер › Предметы › items | − | — | ![mace_8.svg](../shared/assets/master/items/mace_8.svg) |
| mace_9.svg | 🎒 Мастер › Предметы · `mace` | Мастер › Предметы › items | − | — | ![mace_9.svg](../shared/assets/master/items/mace_9.svg) |
| quiver_1.svg | 🎒 Мастер › Предметы · `quiver` | Мастер › Предметы › items | − | — | ![quiver_1.svg](../shared/assets/master/items/quiver_1.svg) |
| quiver_10.svg | 🎒 Мастер › Предметы · `quiver` | Мастер › Предметы › items | − | — | ![quiver_10.svg](../shared/assets/master/items/quiver_10.svg) |
| quiver_2.svg | 🎒 Мастер › Предметы · `quiver` | Мастер › Предметы › items | − | — | ![quiver_2.svg](../shared/assets/master/items/quiver_2.svg) |
| quiver_3.svg | 🎒 Мастер › Предметы · `quiver` | Мастер › Предметы › items | − | — | ![quiver_3.svg](../shared/assets/master/items/quiver_3.svg) |
| quiver_4.svg | 🎒 Мастер › Предметы · `quiver` | Мастер › Предметы › items | − | — | ![quiver_4.svg](../shared/assets/master/items/quiver_4.svg) |
| quiver_5.svg | 🎒 Мастер › Предметы · `quiver` | Мастер › Предметы › items | − | — | ![quiver_5.svg](../shared/assets/master/items/quiver_5.svg) |
| quiver_6.svg | 🎒 Мастер › Предметы · `quiver` | Мастер › Предметы › items | − | — | ![quiver_6.svg](../shared/assets/master/items/quiver_6.svg) |
| quiver_7.svg | 🎒 Мастер › Предметы · `quiver` | Мастер › Предметы › items | − | — | ![quiver_7.svg](../shared/assets/master/items/quiver_7.svg) |
| quiver_8.svg | 🎒 Мастер › Предметы · `quiver` | Мастер › Предметы › items | − | — | ![quiver_8.svg](../shared/assets/master/items/quiver_8.svg) |
| quiver_9.svg | 🎒 Мастер › Предметы · `quiver` | Мастер › Предметы › items | − | — | ![quiver_9.svg](../shared/assets/master/items/quiver_9.svg) |
| robe_1.svg | 🎒 Мастер › Предметы · `robe` | Мастер › Предметы › items | − | — | ![robe_1.svg](../shared/assets/master/items/robe_1.svg) |
| robe_10.svg | 🎒 Мастер › Предметы · `robe` | Мастер › Предметы › items | − | — | ![robe_10.svg](../shared/assets/master/items/robe_10.svg) |
| robe_2.svg | 🎒 Мастер › Предметы · `robe` | Мастер › Предметы › items | − | — | ![robe_2.svg](../shared/assets/master/items/robe_2.svg) |
| robe_3.svg | 🎒 Мастер › Предметы · `robe` | Мастер › Предметы › items | − | — | ![robe_3.svg](../shared/assets/master/items/robe_3.svg) |
| robe_4.svg | 🎒 Мастер › Предметы · `robe` | Мастер › Предметы › items | − | — | ![robe_4.svg](../shared/assets/master/items/robe_4.svg) |
| robe_5.svg | 🎒 Мастер › Предметы · `robe` | Мастер › Предметы › items | − | — | ![robe_5.svg](../shared/assets/master/items/robe_5.svg) |
| robe_6.svg | 🎒 Мастер › Предметы · `robe` | Мастер › Предметы › items | − | — | ![robe_6.svg](../shared/assets/master/items/robe_6.svg) |
| robe_7.svg | 🎒 Мастер › Предметы · `robe` | Мастер › Предметы › items | − | — | ![robe_7.svg](../shared/assets/master/items/robe_7.svg) |
| robe_8.svg | 🎒 Мастер › Предметы · `robe` | Мастер › Предметы › items | − | — | ![robe_8.svg](../shared/assets/master/items/robe_8.svg) |
| robe_9.svg | 🎒 Мастер › Предметы · `robe` | Мастер › Предметы › items | − | — | ![robe_9.svg](../shared/assets/master/items/robe_9.svg) |
| shield.svg | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html, games/dungeon28/main.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/shield.png` | ![shield.svg](../shared/assets/master/items/shield.svg) |
| shield_1.svg | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | − | — | ![shield_1.svg](../shared/assets/master/items/shield_1.svg) |
| shield_10.svg | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | − | — | ![shield_10.svg](../shared/assets/master/items/shield_10.svg) |
| shield_2.svg | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | − | — | ![shield_2.svg](../shared/assets/master/items/shield_2.svg) |
| shield_3.svg | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | − | — | ![shield_3.svg](../shared/assets/master/items/shield_3.svg) |
| shield_4.svg | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | − | — | ![shield_4.svg](../shared/assets/master/items/shield_4.svg) |
| shield_5.svg | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | − | — | ![shield_5.svg](../shared/assets/master/items/shield_5.svg) |
| shield_6.svg | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | − | — | ![shield_6.svg](../shared/assets/master/items/shield_6.svg) |
| shield_7.svg | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | − | — | ![shield_7.svg](../shared/assets/master/items/shield_7.svg) |
| shield_8.svg | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | − | — | ![shield_8.svg](../shared/assets/master/items/shield_8.svg) |
| shield_9.svg | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | − | — | ![shield_9.svg](../shared/assets/master/items/shield_9.svg) |
| staff.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | −, упоминания: games/dungeon28/config.js, games/dungeon28/main.js, games/mm6/data.js, games/mm6/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/staff.png` | ![staff.svg](../shared/assets/master/items/staff.svg) |
| staff_0.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | −, упоминания: games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/staff_0.png` | ![staff_0.svg](../shared/assets/master/items/staff_0.svg) |
| staff_1.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/staff_1.png` | ![staff_1.svg](../shared/assets/master/items/staff_1.svg) |
| staff_10.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | − | — | ![staff_10.svg](../shared/assets/master/items/staff_10.svg) |
| staff_2.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/staff_2.png` | ![staff_2.svg](../shared/assets/master/items/staff_2.svg) |
| staff_3.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/staff_3.png` | ![staff_3.svg](../shared/assets/master/items/staff_3.svg) |
| staff_4.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | − | — | ![staff_4.svg](../shared/assets/master/items/staff_4.svg) |
| staff_5.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | − | — | ![staff_5.svg](../shared/assets/master/items/staff_5.svg) |
| staff_6.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | − | — | ![staff_6.svg](../shared/assets/master/items/staff_6.svg) |
| staff_7.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | − | — | ![staff_7.svg](../shared/assets/master/items/staff_7.svg) |
| staff_8.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | − | — | ![staff_8.svg](../shared/assets/master/items/staff_8.svg) |
| staff_9.svg | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | − | — | ![staff_9.svg](../shared/assets/master/items/staff_9.svg) |
| star.svg | 🎒 Мастер › Предметы · `star` | Мастер › Предметы › items | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/star.png` | ![star.svg](../shared/assets/master/items/star.svg) |
| sword_0.svg | 🎒 Мастер › Предметы · `sword` | Мастер › Предметы › items | −, упоминания: games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/sword_0.png` | ![sword_0.svg](../shared/assets/master/items/sword_0.svg) |
| sword_1.svg | 🎒 Мастер › Предметы · `sword` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/sword_1.png` | ![sword_1.svg](../shared/assets/master/items/sword_1.svg) |
| sword_2.svg | 🎒 Мастер › Предметы · `sword` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/sword_2.png` | ![sword_2.svg](../shared/assets/master/items/sword_2.svg) |
| sword_3.svg | 🎒 Мастер › Предметы · `sword` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/sword_3.png` | ![sword_3.svg](../shared/assets/master/items/sword_3.svg) |
| weapon_anime_sword.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_anime_sword.png` | ![weapon_anime_sword.svg](../shared/assets/master/items/weapon_anime_sword.svg) |
| weapon_axe.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_axe.png` | ![weapon_axe.svg](../shared/assets/master/items/weapon_axe.svg) |
| weapon_baton_with_spikes.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_baton_with_spikes.png` | ![weapon_baton_with_spikes.svg](../shared/assets/master/items/weapon_baton_with_spikes.svg) |
| weapon_big_hammer.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −, упоминания: games/mm6/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_big_hammer.png` | ![weapon_big_hammer.svg](../shared/assets/master/items/weapon_big_hammer.svg) |
| weapon_cleaver.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_cleaver.png` | ![weapon_cleaver.svg](../shared/assets/master/items/weapon_cleaver.svg) |
| weapon_duel_sword.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_duel_sword.png` | ![weapon_duel_sword.svg](../shared/assets/master/items/weapon_duel_sword.svg) |
| weapon_golden_sword.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_golden_sword.png` | ![weapon_golden_sword.svg](../shared/assets/master/items/weapon_golden_sword.svg) |
| weapon_hammer.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −, упоминания: games/mm6/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_hammer.png` | ![weapon_hammer.svg](../shared/assets/master/items/weapon_hammer.svg) |
| weapon_katana.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_katana.png` | ![weapon_katana.svg](../shared/assets/master/items/weapon_katana.svg) |
| weapon_knife.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_knife.png` | ![weapon_knife.svg](../shared/assets/master/items/weapon_knife.svg) |
| weapon_knight_sword.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_knight_sword.png` | ![weapon_knight_sword.svg](../shared/assets/master/items/weapon_knight_sword.svg) |
| weapon_lavish_sword.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_lavish_sword.png` | ![weapon_lavish_sword.svg](../shared/assets/master/items/weapon_lavish_sword.svg) |
| weapon_mace.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_mace.png` | ![weapon_mace.svg](../shared/assets/master/items/weapon_mace.svg) |
| weapon_machete.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_machete.png` | ![weapon_machete.svg](../shared/assets/master/items/weapon_machete.svg) |
| weapon_red_gem_sword.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_red_gem_sword.png` | ![weapon_red_gem_sword.svg](../shared/assets/master/items/weapon_red_gem_sword.svg) |
| weapon_red_magic_staff.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_red_magic_staff.png` | ![weapon_red_magic_staff.svg](../shared/assets/master/items/weapon_red_magic_staff.svg) |
| weapon_regular_sword.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_regular_sword.png` | ![weapon_regular_sword.svg](../shared/assets/master/items/weapon_regular_sword.svg) |
| weapon_rusty_sword.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_rusty_sword.png` | ![weapon_rusty_sword.svg](../shared/assets/master/items/weapon_rusty_sword.svg) |
| weapon_saw_sword.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_saw_sword.png` | ![weapon_saw_sword.svg](../shared/assets/master/items/weapon_saw_sword.svg) |
| weapon_spear.svg | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −, упоминания: games/mm6/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_spear.png` | ![weapon_spear.svg](../shared/assets/master/items/weapon_spear.svg) |

### 🪙 Мастер › UI (4)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| coin.svg | 🪙 Мастер › UI · `coin` | Мастер › UI › ui | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/ui/coin.png` | ![coin.svg](../shared/assets/master/ui/coin.svg) |
| lightning.svg | 🪙 Мастер › UI · `lightning` | Мастер › UI › ui | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/state.js, games/dungeon28/ui.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/ui/lightning.png` | ![lightning.svg](../shared/assets/master/ui/lightning.svg) |
| shield.svg | 🪙 Мастер › UI · `shield` | Мастер › UI › ui | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html, games/dungeon28/main.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/ui/shield.png` | ![shield.svg](../shared/assets/master/ui/shield.svg) |
| star.svg | 🪙 Мастер › UI · `star` | Мастер › UI › ui | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/ui/star.png` | ![star.svg](../shared/assets/master/ui/star.svg) |

### 🪵 Мастер › Реквизит (28)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| barrel_0.svg | 🪵 Мастер › Реквизит · `barrel` | Мастер › Реквизит › props | − | — | ![barrel_0.svg](../shared/assets/master/props/barrel_0.svg) |
| boardwalk_0.svg | 🪵 Мастер › Реквизит · `boardwalk` | Мастер › Реквизит › props | − | — | ![boardwalk_0.svg](../shared/assets/master/props/boardwalk_0.svg) |
| boulder_0.svg | 🪵 Мастер › Реквизит · `boulder` | Мастер › Реквизит › props | − | — | ![boulder_0.svg](../shared/assets/master/props/boulder_0.svg) |
| bridge_section_0.svg | 🪵 Мастер › Реквизит · `bridge` | Мастер › Реквизит › props | − | — | ![bridge_section_0.svg](../shared/assets/master/props/bridge_section_0.svg) |
| bush_flowering_0.svg | 🪵 Мастер › Реквизит · `bush` | Мастер › Реквизит › props | − | — | ![bush_flowering_0.svg](../shared/assets/master/props/bush_flowering_0.svg) |
| chest_closed_0.svg | 🪵 Мастер › Реквизит · `chest` | Мастер › Реквизит › props | − | — | ![chest_closed_0.svg](../shared/assets/master/props/chest_closed_0.svg) |
| chest_open_0.svg | 🪵 Мастер › Реквизит · `chest` | Мастер › Реквизит › props | − | — | ![chest_open_0.svg](../shared/assets/master/props/chest_open_0.svg) |
| clothesline_0.svg | 🪵 Мастер › Реквизит · `clothesline` | Мастер › Реквизит › props | − | — | ![clothesline_0.svg](../shared/assets/master/props/clothesline_0.svg) |
| crate_0.svg | 🪵 Мастер › Реквизит · `crate` | Мастер › Реквизит › props | − | — | ![crate_0.svg](../shared/assets/master/props/crate_0.svg) |
| fallen_tree_0.svg | 🪵 Мастер › Реквизит · `fallen` | Мастер › Реквизит › props | − | — | ![fallen_tree_0.svg](../shared/assets/master/props/fallen_tree_0.svg) |
| fence_stone_0.svg | 🪵 Мастер › Реквизит · `fence` | Мастер › Реквизит › props | − | — | ![fence_stone_0.svg](../shared/assets/master/props/fence_stone_0.svg) |
| fence_wood_0.svg | 🪵 Мастер › Реквизит · `fence` | Мастер › Реквизит › props | − | — | ![fence_wood_0.svg](../shared/assets/master/props/fence_wood_0.svg) |
| flower_patch_0.svg | 🪵 Мастер › Реквизит · `flower` | Мастер › Реквизит › props | − | — | ![flower_patch_0.svg](../shared/assets/master/props/flower_patch_0.svg) |
| gate_0.svg | 🪵 Мастер › Реквизит · `gate` | Мастер › Реквизит › props | − | — | ![gate_0.svg](../shared/assets/master/props/gate_0.svg) |
| grass_tufts_0.svg | 🪵 Мастер › Реквизит · `grass` | Мастер › Реквизит › props | − | — | ![grass_tufts_0.svg](../shared/assets/master/props/grass_tufts_0.svg) |
| haystack_0.svg | 🪵 Мастер › Реквизит · `haystack` | Мастер › Реквизит › props | − | — | ![haystack_0.svg](../shared/assets/master/props/haystack_0.svg) |
| hay_rack_0.svg | 🪵 Мастер › Реквизит · `hay` | Мастер › Реквизит › props | − | — | ![hay_rack_0.svg](../shared/assets/master/props/hay_rack_0.svg) |
| kindling_0.svg | 🪵 Мастер › Реквизит · `kindling` | Мастер › Реквизит › props | − | — | ![kindling_0.svg](../shared/assets/master/props/kindling_0.svg) |
| lamp_post_0.svg | 🪵 Мастер › Реквизит · `lamp` | Мастер › Реквизит › props | − | — | ![lamp_post_0.svg](../shared/assets/master/props/lamp_post_0.svg) |
| mushrooms_0.svg | 🪵 Мастер › Реквизит · `mushrooms` | Мастер › Реквизит › props | − | — | ![mushrooms_0.svg](../shared/assets/master/props/mushrooms_0.svg) |
| ore_vein_0.svg | 🪵 Мастер › Реквизит · `ore` | Мастер › Реквизит › props | − | — | ![ore_vein_0.svg](../shared/assets/master/props/ore_vein_0.svg) |
| rake_0.svg | 🪵 Мастер › Реквизит · `rake` | Мастер › Реквизит › props | − | — | ![rake_0.svg](../shared/assets/master/props/rake_0.svg) |
| shovel_0.svg | 🪵 Мастер › Реквизит · `shovel` | Мастер › Реквизит › props | − | — | ![shovel_0.svg](../shared/assets/master/props/shovel_0.svg) |
| signpost_0.svg | 🪵 Мастер › Реквизит · `signpost` | Мастер › Реквизит › props | − | — | ![signpost_0.svg](../shared/assets/master/props/signpost_0.svg) |
| stones_group_0.svg | 🪵 Мастер › Реквизит · `stones` | Мастер › Реквизит › props | − | — | ![stones_group_0.svg](../shared/assets/master/props/stones_group_0.svg) |
| stone_fragment_0.svg | 🪵 Мастер › Реквизит · `stone` | Мастер › Реквизит › props | − | — | ![stone_fragment_0.svg](../shared/assets/master/props/stone_fragment_0.svg) |
| stump_0.svg | 🪵 Мастер › Реквизит · `stump` | Мастер › Реквизит › props | − | — | ![stump_0.svg](../shared/assets/master/props/stump_0.svg) |
| well_crane_0.svg | 🪵 Мастер › Реквизит · `well` | Мастер › Реквизит › props | − | — | ![well_crane_0.svg](../shared/assets/master/props/well_crane_0.svg) |

### 🎭 Мастер › Сцены (2)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| wooden_background.svg | 🎭 Мастер › Сцены · `wooden` | Мастер › Сцены › stages | −, упоминания: config/dungeon28.json | — | ![wooden_background.svg](../shared/assets/master/stages/wooden_background.svg) |
| wooden_base.svg | 🎭 Мастер › Сцены · `wooden` | Мастер › Сцены › stages | −, упоминания: config/dungeon28.json | — | ![wooden_base.svg](../shared/assets/master/stages/wooden_base.svg) |

### ⚔ Подземелье 28 › Предметы (20)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| shield_1.svg | ⚔ Подземелье 28 › Предметы · `shield` | Подземелье 28 › Предметы › items | − | — | ![shield_1.svg](../games/dungeon28/assets/sprites/items/shield_1.svg) |
| shield_10.svg | ⚔ Подземелье 28 › Предметы · `shield` | Подземелье 28 › Предметы › items | − | — | ![shield_10.svg](../games/dungeon28/assets/sprites/items/shield_10.svg) |
| shield_2.svg | ⚔ Подземелье 28 › Предметы · `shield` | Подземелье 28 › Предметы › items | − | — | ![shield_2.svg](../games/dungeon28/assets/sprites/items/shield_2.svg) |
| shield_3.svg | ⚔ Подземелье 28 › Предметы · `shield` | Подземелье 28 › Предметы › items | − | — | ![shield_3.svg](../games/dungeon28/assets/sprites/items/shield_3.svg) |
| shield_4.svg | ⚔ Подземелье 28 › Предметы · `shield` | Подземелье 28 › Предметы › items | − | — | ![shield_4.svg](../games/dungeon28/assets/sprites/items/shield_4.svg) |
| shield_5.svg | ⚔ Подземелье 28 › Предметы · `shield` | Подземелье 28 › Предметы › items | − | — | ![shield_5.svg](../games/dungeon28/assets/sprites/items/shield_5.svg) |
| shield_6.svg | ⚔ Подземелье 28 › Предметы · `shield` | Подземелье 28 › Предметы › items | − | — | ![shield_6.svg](../games/dungeon28/assets/sprites/items/shield_6.svg) |
| shield_7.svg | ⚔ Подземелье 28 › Предметы · `shield` | Подземелье 28 › Предметы › items | − | — | ![shield_7.svg](../games/dungeon28/assets/sprites/items/shield_7.svg) |
| shield_8.svg | ⚔ Подземелье 28 › Предметы · `shield` | Подземелье 28 › Предметы › items | − | — | ![shield_8.svg](../games/dungeon28/assets/sprites/items/shield_8.svg) |
| shield_9.svg | ⚔ Подземелье 28 › Предметы · `shield` | Подземелье 28 › Предметы › items | − | — | ![shield_9.svg](../games/dungeon28/assets/sprites/items/shield_9.svg) |
| sword_1.svg | ⚔ Подземелье 28 › Предметы · `sword` | Подземелье 28 › Предметы › items | − | — | ![sword_1.svg](../games/dungeon28/assets/sprites/items/sword_1.svg) |
| sword_10.svg | ⚔ Подземелье 28 › Предметы · `sword` | Подземелье 28 › Предметы › items | − | — | ![sword_10.svg](../games/dungeon28/assets/sprites/items/sword_10.svg) |
| sword_2.svg | ⚔ Подземелье 28 › Предметы · `sword` | Подземелье 28 › Предметы › items | − | — | ![sword_2.svg](../games/dungeon28/assets/sprites/items/sword_2.svg) |
| sword_3.svg | ⚔ Подземелье 28 › Предметы · `sword` | Подземелье 28 › Предметы › items | − | — | ![sword_3.svg](../games/dungeon28/assets/sprites/items/sword_3.svg) |
| sword_4.svg | ⚔ Подземелье 28 › Предметы · `sword` | Подземелье 28 › Предметы › items | − | — | ![sword_4.svg](../games/dungeon28/assets/sprites/items/sword_4.svg) |
| sword_5.svg | ⚔ Подземелье 28 › Предметы · `sword` | Подземелье 28 › Предметы › items | − | — | ![sword_5.svg](../games/dungeon28/assets/sprites/items/sword_5.svg) |
| sword_6.svg | ⚔ Подземелье 28 › Предметы · `sword` | Подземелье 28 › Предметы › items | − | — | ![sword_6.svg](../games/dungeon28/assets/sprites/items/sword_6.svg) |
| sword_7.svg | ⚔ Подземелье 28 › Предметы · `sword` | Подземелье 28 › Предметы › items | − | — | ![sword_7.svg](../games/dungeon28/assets/sprites/items/sword_7.svg) |
| sword_8.svg | ⚔ Подземелье 28 › Предметы · `sword` | Подземелье 28 › Предметы › items | − | — | ![sword_8.svg](../games/dungeon28/assets/sprites/items/sword_8.svg) |
| sword_9.svg | ⚔ Подземелье 28 › Предметы · `sword` | Подземелье 28 › Предметы › items | − | — | ![sword_9.svg](../games/dungeon28/assets/sprites/items/sword_9.svg) |


## PNG

### 🧙 Персонажи (26)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| angel_0.png | 🧙 Персонажи · `angel` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/angel.js | — | ![angel_0.png](../assets/sprites/heroes/angel_0.png) |
| angel_1.png | 🧙 Персонажи · `angel` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/angel.js | — | ![angel_1.png](../assets/sprites/heroes/angel_1.png) |
| angel_2.png | 🧙 Персонажи · `angel` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/angel.js | — | ![angel_2.png](../assets/sprites/heroes/angel_2.png) |
| angel_3.png | 🧙 Персонажи · `angel` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/angel.js | — | ![angel_3.png](../assets/sprites/heroes/angel_3.png) |
| archer.png | 🧙 Персонажи · `archer` | Персонажи › heroes | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/heroes/archer.js, games/dungeon28/heroes/index.js | — | ![archer.png](../assets/sprites/heroes/archer.png) |
| battle_angel_0.png | 🧙 Персонажи · `battle` | Персонажи › heroes | + Подземелье, Лабиринт, Подземелье 28<br>games/dungeon28/heroes/angel.js, games/dungeon28/shared-data.js, games/labyrinth/index.html, games/sf2_battles/index.html | — | ![battle_angel_0.png](../assets/sprites/heroes/battle_angel_0.png) |
| battle_angel_1.png | 🧙 Персонажи · `battle` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/angel.js | — | ![battle_angel_1.png](../assets/sprites/heroes/battle_angel_1.png) |
| battle_angel_2.png | 🧙 Персонажи · `battle` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/angel.js | — | ![battle_angel_2.png](../assets/sprites/heroes/battle_angel_2.png) |
| battle_angel_3.png | 🧙 Персонажи · `battle` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/angel.js | — | ![battle_angel_3.png](../assets/sprites/heroes/battle_angel_3.png) |
| elf_archer_0.png | 🧙 Персонажи · `elf` | Персонажи › heroes | + Подземелье, Лабиринт, Подземелье 28, Авантюрист<br>games/dungeon28/heroes/archer.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | — | ![elf_archer_0.png](../assets/sprites/heroes/elf_archer_0.png) |
| elf_archer_1.png | 🧙 Персонажи · `elf` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/archer.js | — | ![elf_archer_1.png](../assets/sprites/heroes/elf_archer_1.png) |
| elf_archer_2.png | 🧙 Персонажи · `elf` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/archer.js | — | ![elf_archer_2.png](../assets/sprites/heroes/elf_archer_2.png) |
| elf_archer_3.png | 🧙 Персонажи · `elf` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/archer.js | — | ![elf_archer_3.png](../assets/sprites/heroes/elf_archer_3.png) |
| knight_0.png | 🧙 Персонажи · `knight` | Персонажи › heroes | + Подземелье, Лабиринт, Подземелье 28, Авантюрист<br>games/dungeon28/heroes/warrior.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | — | ![knight_0.png](../assets/sprites/heroes/knight_0.png) |
| knight_1.png | 🧙 Персонажи · `knight` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/warrior.js | — | ![knight_1.png](../assets/sprites/heroes/knight_1.png) |
| knight_2.png | 🧙 Персонажи · `knight` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/warrior.js | — | ![knight_2.png](../assets/sprites/heroes/knight_2.png) |
| knight_3.png | 🧙 Персонажи · `knight` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/warrior.js | — | ![knight_3.png](../assets/sprites/heroes/knight_3.png) |
| mage.png | 🧙 Персонажи · `mage` | Персонажи › heroes | −, упоминания: games/dungeon28/game.js, games/dungeon28/heroes/angel.js, games/dungeon28/heroes/index.js, games/dungeon28/heroes/mage.js | — | ![mage.png](../assets/sprites/heroes/mage.png) |
| paladin_0.png | 🧙 Персонажи · `paladin` | Персонажи › heroes | + Подземелье, Лабиринт, Подземелье 28<br>games/dungeon28/heroes/paladin.js, games/labyrinth/index.html, games/sf2_battles/index.html | — | ![paladin_0.png](../assets/sprites/heroes/paladin_0.png) |
| paladin_1.png | 🧙 Персонажи · `paladin` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/paladin.js | — | ![paladin_1.png](../assets/sprites/heroes/paladin_1.png) |
| paladin_2.png | 🧙 Персонажи · `paladin` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/paladin.js | — | ![paladin_2.png](../assets/sprites/heroes/paladin_2.png) |
| paladin_3.png | 🧙 Персонажи · `paladin` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/paladin.js | — | ![paladin_3.png](../assets/sprites/heroes/paladin_3.png) |
| wizard_0.png | 🧙 Персонажи · `wizard` | Персонажи › heroes | + Подземелье, Лабиринт, Подземелье 28, Авантюрист<br>games/dungeon28/heroes/mage.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | — | ![wizard_0.png](../assets/sprites/heroes/wizard_0.png) |
| wizard_1.png | 🧙 Персонажи · `wizard` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/mage.js | — | ![wizard_1.png](../assets/sprites/heroes/wizard_1.png) |
| wizard_2.png | 🧙 Персонажи · `wizard` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/mage.js | — | ![wizard_2.png](../assets/sprites/heroes/wizard_2.png) |
| wizard_3.png | 🧙 Персонажи · `wizard` | Персонажи › heroes | + Подземелье<br>games/dungeon28/heroes/mage.js | — | ![wizard_3.png](../assets/sprites/heroes/wizard_3.png) |

### 👹 Враги (55)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| dark_archer_0.png | 👹 Враги · `dark` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html | — | ![dark_archer_0.png](../assets/sprites/monsters/dark_archer_0.png) |
| dark_archer_1.png | 👹 Враги · `dark` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![dark_archer_1.png](../assets/sprites/monsters/dark_archer_1.png) |
| dark_archer_2.png | 👹 Враги · `dark` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![dark_archer_2.png](../assets/sprites/monsters/dark_archer_2.png) |
| dark_archer_3.png | 👹 Враги · `dark` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![dark_archer_3.png](../assets/sprites/monsters/dark_archer_3.png) |
| demon_0.png | 👹 Враги · `demon` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html | — | ![demon_0.png](../assets/sprites/monsters/demon_0.png) |
| demon_1.png | 👹 Враги · `demon` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![demon_1.png](../assets/sprites/monsters/demon_1.png) |
| demon_2.png | 👹 Враги · `demon` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![demon_2.png](../assets/sprites/monsters/demon_2.png) |
| demon_3.png | 👹 Враги · `demon` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![demon_3.png](../assets/sprites/monsters/demon_3.png) |
| ghost_0.png | 👹 Враги · `ghost` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28, Авантюрист · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | — | ![ghost_0.png](../assets/sprites/monsters/ghost_0.png) |
| ghost_1.png | 👹 Враги · `ghost` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![ghost_1.png](../assets/sprites/monsters/ghost_1.png) |
| ghost_2.png | 👹 Враги · `ghost` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![ghost_2.png](../assets/sprites/monsters/ghost_2.png) |
| ghost_3.png | 👹 Враги · `ghost` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![ghost_3.png](../assets/sprites/monsters/ghost_3.png) |
| imp_0.png | 👹 Враги · `imp` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28, Авантюрист · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | — | ![imp_0.png](../assets/sprites/monsters/imp_0.png) |
| imp_1.png | 👹 Враги · `imp` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![imp_1.png](../assets/sprites/monsters/imp_1.png) |
| imp_2.png | 👹 Враги · `imp` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![imp_2.png](../assets/sprites/monsters/imp_2.png) |
| imp_3.png | 👹 Враги · `imp` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![imp_3.png](../assets/sprites/monsters/imp_3.png) |
| necromancer_0.png | 👹 Враги · `necromancer` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28, Авантюрист · дин.<br>games/dungeon28/config.js, games/dungeon28/index.html, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | — | ![necromancer_0.png](../assets/sprites/monsters/necromancer_0.png) |
| necromancer_1.png | 👹 Враги · `necromancer` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![necromancer_1.png](../assets/sprites/monsters/necromancer_1.png) |
| necromancer_2.png | 👹 Враги · `necromancer` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![necromancer_2.png](../assets/sprites/monsters/necromancer_2.png) |
| necromancer_3.png | 👹 Враги · `necromancer` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![necromancer_3.png](../assets/sprites/monsters/necromancer_3.png) |
| necromancer_4.png | 👹 Враги · `necromancer` | Враги › monsters | + Подземелье, Подземелье 28, Авантюрист · дин.<br>games/dungeon28/config.js, games/mm6/data.js, games/sf2_battles/index.html | — | ![necromancer_4.png](../assets/sprites/monsters/necromancer_4.png) |
| necromancer_5.png | 👹 Враги · `necromancer` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![necromancer_5.png](../assets/sprites/monsters/necromancer_5.png) |
| necromancer_6.png | 👹 Враги · `necromancer` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![necromancer_6.png](../assets/sprites/monsters/necromancer_6.png) |
| necromancer_7.png | 👹 Враги · `necromancer` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html | — | ![necromancer_7.png](../assets/sprites/monsters/necromancer_7.png) |
| orc.png | 👹 Враги · `orc` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html | — | ![orc.png](../assets/sprites/monsters/orc.png) |
| orge_0.png | 👹 Враги · `orge` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28, Авантюрист · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | — | ![orge_0.png](../assets/sprites/monsters/orge_0.png) |
| orge_1.png | 👹 Враги · `orge` | Враги › monsters | + Подземелье, Подземелье 28, Авантюрист · дин.<br>games/dungeon28/config.js, games/mm6/data.js, games/sf2_battles/index.html | — | ![orge_1.png](../assets/sprites/monsters/orge_1.png) |
| orge_2.png | 👹 Враги · `orge` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![orge_2.png](../assets/sprites/monsters/orge_2.png) |
| orge_3.png | 👹 Враги · `orge` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![orge_3.png](../assets/sprites/monsters/orge_3.png) |
| rat_0.png | 👹 Враги · `rat` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28, Авантюрист · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | — | ![rat_0.png](../assets/sprites/monsters/rat_0.png) |
| skeleton_0.png | 👹 Враги · `skeleton` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28, Авантюрист · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | — | ![skeleton_0.png](../assets/sprites/monsters/skeleton_0.png) |
| skeleton_1.png | 👹 Враги · `skeleton` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![skeleton_1.png](../assets/sprites/monsters/skeleton_1.png) |
| skeleton_2.png | 👹 Враги · `skeleton` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![skeleton_2.png](../assets/sprites/monsters/skeleton_2.png) |
| skeleton_3.png | 👹 Враги · `skeleton` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![skeleton_3.png](../assets/sprites/monsters/skeleton_3.png) |
| skeleton_4.png | 👹 Враги · `skeleton` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![skeleton_4.png](../assets/sprites/monsters/skeleton_4.png) |
| skeleton_5.png | 👹 Враги · `skeleton` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![skeleton_5.png](../assets/sprites/monsters/skeleton_5.png) |
| skeleton_6.png | 👹 Враги · `skeleton` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![skeleton_6.png](../assets/sprites/monsters/skeleton_6.png) |
| skeleton_7.png | 👹 Враги · `skeleton` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![skeleton_7.png](../assets/sprites/monsters/skeleton_7.png) |
| skeleton_8.png | 👹 Враги · `skeleton` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![skeleton_8.png](../assets/sprites/monsters/skeleton_8.png) |
| skeleton_9.png | 👹 Враги · `skeleton` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html | — | ![skeleton_9.png](../assets/sprites/monsters/skeleton_9.png) |
| spider_0.png | 👹 Враги · `spider` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28, Авантюрист · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | — | ![spider_0.png](../assets/sprites/monsters/spider_0.png) |
| spider_1.png | 👹 Враги · `spider` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![spider_1.png](../assets/sprites/monsters/spider_1.png) |
| spider_2.png | 👹 Враги · `spider` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![spider_2.png](../assets/sprites/monsters/spider_2.png) |
| spider_3.png | 👹 Враги · `spider` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![spider_3.png](../assets/sprites/monsters/spider_3.png) |
| turtle_0.png | 👹 Враги · `turtle` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html | — | ![turtle_0.png](../assets/sprites/monsters/turtle_0.png) |
| turtle_1.png | 👹 Враги · `turtle` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![turtle_1.png](../assets/sprites/monsters/turtle_1.png) |
| turtle_2.png | 👹 Враги · `turtle` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![turtle_2.png](../assets/sprites/monsters/turtle_2.png) |
| turtle_3.png | 👹 Враги · `turtle` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![turtle_3.png](../assets/sprites/monsters/turtle_3.png) |
| undead_0.png | 👹 Враги · `undead` | Враги › monsters | + Подземелье, Лабиринт, Подземелье 28, Авантюрист · дин.<br>games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | — | ![undead_0.png](../assets/sprites/monsters/undead_0.png) |
| undead_1.png | 👹 Враги · `undead` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![undead_1.png](../assets/sprites/monsters/undead_1.png) |
| undead_2.png | 👹 Враги · `undead` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![undead_2.png](../assets/sprites/monsters/undead_2.png) |
| undead_3.png | 👹 Враги · `undead` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![undead_3.png](../assets/sprites/monsters/undead_3.png) |
| undead_4.png | 👹 Враги · `undead` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![undead_4.png](../assets/sprites/monsters/undead_4.png) |
| undead_5.png | 👹 Враги · `undead` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![undead_5.png](../assets/sprites/monsters/undead_5.png) |
| undead_6.png | 👹 Враги · `undead` | Враги › monsters | + Подземелье, Подземелье 28 · дин.<br>games/dungeon28/config.js, games/sf2_battles/index.html | — | ![undead_6.png](../assets/sprites/monsters/undead_6.png) |

### ⚔ Оружие (46)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| axe.png | ⚔ Оружие · `axe` | Оружие › items | + Подземелье, Авантюрист<br>games/dungeon28/config.js, games/mm6/index.html | — | ![axe.png](../assets/kenney/items/axe.png) |
| bow.png | ⚔ Оружие · `bow` | Оружие › items | + Подземелье, Авантюрист<br>games/dungeon28/config.js, games/mm6/index.html | — | ![bow.png](../assets/kenney/items/bow.png) |
| dagger.png | ⚔ Оружие · `dagger` | Оружие › items | + Подземелье<br>games/dungeon28/config.js | — | ![dagger.png](../assets/kenney/items/dagger.png) |
| staff.png | ⚔ Оружие · `staff` | Оружие › items | + Подземелье<br>games/dungeon28/config.js | — | ![staff.png](../assets/kenney/items/staff.png) |
| sword.png | ⚔ Оружие · `sword` | Оружие › items | + Подземелье<br>games/dungeon28/config.js | — | ![sword.png](../assets/kenney/items/sword.png) |
| axe_0.png | ⚔ Оружие · `axe` | Оружие › items | + Подземелье 28, Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js, games/sf2_battles/index.html | — | ![axe_0.png](../assets/sprites/items/axe_0.png) |
| axe_1.png | ⚔ Оружие · `axe` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![axe_1.png](../assets/sprites/items/axe_1.png) |
| axe_2.png | ⚔ Оружие · `axe` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![axe_2.png](../assets/sprites/items/axe_2.png) |
| axe_3.png | ⚔ Оружие · `axe` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![axe_3.png](../assets/sprites/items/axe_3.png) |
| bow0_0.png | ⚔ Оружие · `bow0` | Оружие › items | + Подземелье 28, Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js, games/sf2_battles/index.html | — | ![bow0_0.png](../assets/sprites/items/bow0_0.png) |
| bow0_1.png | ⚔ Оружие · `bow0` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow0_1.png](../assets/sprites/items/bow0_1.png) |
| bow0_2.png | ⚔ Оружие · `bow0` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow0_2.png](../assets/sprites/items/bow0_2.png) |
| bow0_3.png | ⚔ Оружие · `bow0` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow0_3.png](../assets/sprites/items/bow0_3.png) |
| bow1_0.png | ⚔ Оружие · `bow1` | Оружие › items | + Подземелье 28, Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js, games/sf2_battles/index.html | — | ![bow1_0.png](../assets/sprites/items/bow1_0.png) |
| bow1_1.png | ⚔ Оружие · `bow1` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow1_1.png](../assets/sprites/items/bow1_1.png) |
| bow1_2.png | ⚔ Оружие · `bow1` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow1_2.png](../assets/sprites/items/bow1_2.png) |
| bow1_3.png | ⚔ Оружие · `bow1` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![bow1_3.png](../assets/sprites/items/bow1_3.png) |
| staff.png | ⚔ Оружие · `staff` | Оружие › items | + Подземелье, Авантюрист · дин.<br>games/dungeon28/config.js, games/dungeon28/main.js, games/mm6/index.html, games/mm6/items.js | — | ![staff.png](../assets/sprites/items/staff.png) |
| staff_0.png | ⚔ Оружие · `staff` | Оружие › items | + Подземелье 28, Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js, games/sf2_battles/index.html | — | ![staff_0.png](../assets/sprites/items/staff_0.png) |
| staff_1.png | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | `assets/sprites/items/staff_1.svg` | ![staff_1.png](../assets/sprites/items/staff_1.png) |
| staff_2.png | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | `assets/sprites/items/staff_2.svg` | ![staff_2.png](../assets/sprites/items/staff_2.png) |
| staff_3.png | ⚔ Оружие · `staff` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | `assets/sprites/items/staff_3.svg` | ![staff_3.png](../assets/sprites/items/staff_3.png) |
| sword_0.png | ⚔ Оружие · `sword` | Оружие › items | + Подземелье 28, Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js, games/sf2_battles/index.html | — | ![sword_0.png](../assets/sprites/items/sword_0.png) |
| sword_1.png | ⚔ Оружие · `sword` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![sword_1.png](../assets/sprites/items/sword_1.png) |
| sword_2.png | ⚔ Оружие · `sword` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![sword_2.png](../assets/sprites/items/sword_2.png) |
| sword_3.png | ⚔ Оружие · `sword` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![sword_3.png](../assets/sprites/items/sword_3.png) |
| weapon_anime_sword.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_anime_sword.png](../assets/sprites/items/weapon_anime_sword.png) |
| weapon_axe.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_axe.png](../assets/sprites/items/weapon_axe.png) |
| weapon_baton_with_spikes.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_baton_with_spikes.png](../assets/sprites/items/weapon_baton_with_spikes.png) |
| weapon_big_hammer.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_big_hammer.png](../assets/sprites/items/weapon_big_hammer.png) |
| weapon_cleaver.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_cleaver.png](../assets/sprites/items/weapon_cleaver.png) |
| weapon_duel_sword.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_duel_sword.png](../assets/sprites/items/weapon_duel_sword.png) |
| weapon_golden_sword.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_golden_sword.png](../assets/sprites/items/weapon_golden_sword.png) |
| weapon_hammer.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_hammer.png](../assets/sprites/items/weapon_hammer.png) |
| weapon_katana.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_katana.png](../assets/sprites/items/weapon_katana.png) |
| weapon_knife.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_knife.png](../assets/sprites/items/weapon_knife.png) |
| weapon_knight_sword.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_knight_sword.png](../assets/sprites/items/weapon_knight_sword.png) |
| weapon_lavish_sword.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_lavish_sword.png](../assets/sprites/items/weapon_lavish_sword.png) |
| weapon_mace.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_mace.png](../assets/sprites/items/weapon_mace.png) |
| weapon_machete.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_machete.png](../assets/sprites/items/weapon_machete.png) |
| weapon_red_gem_sword.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_red_gem_sword.png](../assets/sprites/items/weapon_red_gem_sword.png) |
| weapon_red_magic_staff.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_red_magic_staff.png](../assets/sprites/items/weapon_red_magic_staff.png) |
| weapon_regular_sword.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_regular_sword.png](../assets/sprites/items/weapon_regular_sword.png) |
| weapon_rusty_sword.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_rusty_sword.png](../assets/sprites/items/weapon_rusty_sword.png) |
| weapon_saw_sword.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_saw_sword.png](../assets/sprites/items/weapon_saw_sword.png) |
| weapon_spear.png | ⚔ Оружие · `weapon` | Оружие › items | + Авантюрист · дин.<br>games/mm6/index.html, games/mm6/items.js | — | ![weapon_spear.png](../assets/sprites/items/weapon_spear.png) |

### 🛡 Броня (3)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| armor_0.png | 🛡 Броня · `armor` | Броня › items | + Авантюрист<br>games/mm6/index.html | — | ![armor_0.png](../assets/kenney/items/armor_0.png) |
| helmet.png | 🛡 Броня · `helmet` | Броня › items | + Авантюрист<br>games/mm6/index.html | — | ![helmet.png](../assets/kenney/items/helmet.png) |
| shield.png | 🛡 Броня · `shield` | Броня › items | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html, games/dungeon28/main.js | — | ![shield.png](../assets/kenney/items/shield.png) |

### 🎒 Предметы (7)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| chest.png | 🎒 Предметы · `chest` | Предметы › items | + Авантюрист<br>games/mm6/index.html | — | ![chest.png](../assets/kenney/items/chest.png) |
| coin.png | 🎒 Предметы · `coin` | Предметы › items | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html | — | ![coin.png](../assets/kenney/items/coin.png) |
| potion_blue.png | 🎒 Предметы · `potion` | Предметы › items | + Авантюрист<br>games/mm6/index.html | — | ![potion_blue.png](../assets/kenney/items/potion_blue.png) |
| potion_green.png | 🎒 Предметы · `potion` | Предметы › items | − | — | ![potion_green.png](../assets/kenney/items/potion_green.png) |
| potion_purple.png | 🎒 Предметы · `potion` | Предметы › items | − | — | ![potion_purple.png](../assets/kenney/items/potion_purple.png) |
| potion_red.png | 🎒 Предметы · `potion` | Предметы › items | − | — | ![potion_red.png](../assets/kenney/items/potion_red.png) |
| scroll.png | 🎒 Предметы · `scroll` | Предметы › items | + Авантюрист<br>games/mm6/index.html | — | ![scroll.png](../assets/kenney/items/scroll.png) |

### 🌿 Травы (1)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| herb.png | 🌿 Травы · `herb` | Травы › items | + Авантюрист<br>games/mm6/index.html | — | ![herb.png](../assets/kenney/items/herb.png) |

### 🧱 Тайлы (3)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| tile_building_blue.png | 🧱 Тайлы · `tile` | Тайлы › tiles | + Авантюрист<br>games/mm6/index.html | — | ![tile_building_blue.png](../assets/kenney/tiles/tile_building_blue.png) |
| tile_building_stone.png | 🧱 Тайлы · `tile` | Тайлы › tiles | + Авантюрист<br>games/mm6/index.html | — | ![tile_building_stone.png](../assets/kenney/tiles/tile_building_stone.png) |
| tile_building_straw.png | 🧱 Тайлы · `tile` | Тайлы › tiles | + Авантюрист<br>games/mm6/index.html | — | ![tile_building_straw.png](../assets/kenney/tiles/tile_building_straw.png) |

### 🪙 UI (4)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| coin.png | 🪙 UI · `coin` | UI › ui | + Подземелье, Авантюрист<br>games/dungeon28/main.js, games/dungeon28/ui.js, games/mm6/index.html | — | ![coin.png](../assets/sprites/ui/coin.png) |
| lightning.png | 🪙 UI · `lightning` | UI › ui | + Подземелье, Авантюрист<br>games/dungeon28/ui.js, games/mm6/index.html | — | ![lightning.png](../assets/sprites/ui/lightning.png) |
| shield.png | 🪙 UI · `shield` | UI › ui | + Подземелье, Подземелье 28, Авантюрист<br>games/dungeon28/ui.js, games/mm6/index.html, games/sf2_battles/index.html | — | ![shield.png](../assets/sprites/ui/shield.png) |
| star.png | 🪙 UI · `star` | UI › ui | + Подземелье, Авантюрист<br>games/dungeon28/ui.js, games/mm6/index.html | — | ![star.png](../assets/sprites/ui/star.png) |

### 🧙 Мастер › Герои (26)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| angel_0.png | 🧙 Мастер › Герои · `angel` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js, games/dungeon28/shared-data.js, games/labyrinth/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/angel_0.svg` | ![angel_0.png](../shared/assets/master/heroes/angel_0.png) |
| angel_1.png | 🧙 Мастер › Герои · `angel` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/angel_1.svg` | ![angel_1.png](../shared/assets/master/heroes/angel_1.png) |
| angel_2.png | 🧙 Мастер › Герои · `angel` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/angel_2.svg` | ![angel_2.png](../shared/assets/master/heroes/angel_2.png) |
| angel_3.png | 🧙 Мастер › Герои · `angel` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js, games/mm6/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/angel_3.svg` | ![angel_3.png](../shared/assets/master/heroes/angel_3.png) |
| archer.png | 🧙 Мастер › Герои · `archer` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/heroes/archer.js, games/dungeon28/heroes/index.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/archer.svg` | ![archer.png](../shared/assets/master/heroes/archer.png) |
| battle_angel_0.png | 🧙 Мастер › Герои · `battle` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js, games/dungeon28/shared-data.js, games/labyrinth/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/battle_angel_0.svg` | ![battle_angel_0.png](../shared/assets/master/heroes/battle_angel_0.png) |
| battle_angel_1.png | 🧙 Мастер › Герои · `battle` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/battle_angel_1.svg` | ![battle_angel_1.png](../shared/assets/master/heroes/battle_angel_1.png) |
| battle_angel_2.png | 🧙 Мастер › Герои · `battle` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/battle_angel_2.svg` | ![battle_angel_2.png](../shared/assets/master/heroes/battle_angel_2.png) |
| battle_angel_3.png | 🧙 Мастер › Герои · `battle` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/angel.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/battle_angel_3.svg` | ![battle_angel_3.png](../shared/assets/master/heroes/battle_angel_3.png) |
| elf_archer_0.png | 🧙 Мастер › Герои · `elf` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/archer.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/elf_archer_0.svg` | ![elf_archer_0.png](../shared/assets/master/heroes/elf_archer_0.png) |
| elf_archer_1.png | 🧙 Мастер › Герои · `elf` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/archer.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/elf_archer_1.svg` | ![elf_archer_1.png](../shared/assets/master/heroes/elf_archer_1.png) |
| elf_archer_2.png | 🧙 Мастер › Герои · `elf` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/archer.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/elf_archer_2.svg` | ![elf_archer_2.png](../shared/assets/master/heroes/elf_archer_2.png) |
| elf_archer_3.png | 🧙 Мастер › Герои · `elf` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/archer.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/elf_archer_3.svg` | ![elf_archer_3.png](../shared/assets/master/heroes/elf_archer_3.png) |
| knight_0.png | 🧙 Мастер › Герои · `knight` | Мастер › Герои › heroes | −, упоминания: config/dungeon28.json, games/dungeon28/heroes/warrior.js, games/labyrinth/index.html, games/mm6/data.js<br>manual · Готовый ручной SVG 256×256; PNG-мастер оставлен без изменений | `shared/assets/master/heroes/knight_0.svg` | ![knight_0.png](../shared/assets/master/heroes/knight_0.png) |
| knight_1.png | 🧙 Мастер › Герои · `knight` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/warrior.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/knight_1.svg` | ![knight_1.png](../shared/assets/master/heroes/knight_1.png) |
| knight_2.png | 🧙 Мастер › Герои · `knight` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/warrior.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/knight_2.svg` | ![knight_2.png](../shared/assets/master/heroes/knight_2.png) |
| knight_3.png | 🧙 Мастер › Герои · `knight` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/warrior.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/knight_3.svg` | ![knight_3.png](../shared/assets/master/heroes/knight_3.png) |
| mage.png | 🧙 Мастер › Герои · `mage` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/game.js, games/dungeon28/heroes/angel.js, games/dungeon28/heroes/index.js, games/dungeon28/heroes/mage.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/mage.svg` | ![mage.png](../shared/assets/master/heroes/mage.png) |
| paladin_0.png | 🧙 Мастер › Герои · `paladin` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/paladin.js, games/labyrinth/index.html, games/mm6/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/paladin_0.svg` | ![paladin_0.png](../shared/assets/master/heroes/paladin_0.png) |
| paladin_1.png | 🧙 Мастер › Герои · `paladin` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/paladin.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/paladin_1.svg` | ![paladin_1.png](../shared/assets/master/heroes/paladin_1.png) |
| paladin_2.png | 🧙 Мастер › Герои · `paladin` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/paladin.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/paladin_2.svg` | ![paladin_2.png](../shared/assets/master/heroes/paladin_2.png) |
| paladin_3.png | 🧙 Мастер › Герои · `paladin` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/paladin.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/paladin_3.svg` | ![paladin_3.png](../shared/assets/master/heroes/paladin_3.png) |
| wizard_0.png | 🧙 Мастер › Герои · `wizard` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/mage.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/wizard_0.svg` | ![wizard_0.png](../shared/assets/master/heroes/wizard_0.png) |
| wizard_1.png | 🧙 Мастер › Герои · `wizard` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/mage.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/wizard_1.svg` | ![wizard_1.png](../shared/assets/master/heroes/wizard_1.png) |
| wizard_2.png | 🧙 Мастер › Герои · `wizard` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/mage.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/wizard_2.svg` | ![wizard_2.png](../shared/assets/master/heroes/wizard_2.png) |
| wizard_3.png | 🧙 Мастер › Герои · `wizard` | Мастер › Герои › heroes | −, упоминания: games/dungeon28/heroes/mage.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/heroes/wizard_3.svg` | ![wizard_3.png](../shared/assets/master/heroes/wizard_3.png) |

### 👹 Мастер › Монстры (55)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| dark_archer_0.png | 👹 Мастер › Монстры · `dark` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/dark_archer_0.svg` | ![dark_archer_0.png](../shared/assets/master/monsters/dark_archer_0.png) |
| dark_archer_1.png | 👹 Мастер › Монстры · `dark` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/dark_archer_1.svg` | ![dark_archer_1.png](../shared/assets/master/monsters/dark_archer_1.png) |
| dark_archer_2.png | 👹 Мастер › Монстры · `dark` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/dark_archer_2.svg` | ![dark_archer_2.png](../shared/assets/master/monsters/dark_archer_2.png) |
| dark_archer_3.png | 👹 Мастер › Монстры · `dark` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/dark_archer_3.svg` | ![dark_archer_3.png](../shared/assets/master/monsters/dark_archer_3.png) |
| demon_0.png | 👹 Мастер › Монстры · `demon` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/demon_0.svg` | ![demon_0.png](../shared/assets/master/monsters/demon_0.png) |
| demon_1.png | 👹 Мастер › Монстры · `demon` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/demon_1.svg` | ![demon_1.png](../shared/assets/master/monsters/demon_1.png) |
| demon_2.png | 👹 Мастер › Монстры · `demon` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/demon_2.svg` | ![demon_2.png](../shared/assets/master/monsters/demon_2.png) |
| demon_3.png | 👹 Мастер › Монстры · `demon` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/demon_3.svg` | ![demon_3.png](../shared/assets/master/monsters/demon_3.png) |
| ghost_0.png | 👹 Мастер › Монстры · `ghost` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/ghost_0.svg` | ![ghost_0.png](../shared/assets/master/monsters/ghost_0.png) |
| ghost_1.png | 👹 Мастер › Монстры · `ghost` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/ghost_1.svg` | ![ghost_1.png](../shared/assets/master/monsters/ghost_1.png) |
| ghost_2.png | 👹 Мастер › Монстры · `ghost` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/ghost_2.svg` | ![ghost_2.png](../shared/assets/master/monsters/ghost_2.png) |
| ghost_3.png | 👹 Мастер › Монстры · `ghost` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/ghost_3.svg` | ![ghost_3.png](../shared/assets/master/monsters/ghost_3.png) |
| imp_0.png | 👹 Мастер › Монстры · `imp` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/imp_0.svg` | ![imp_0.png](../shared/assets/master/monsters/imp_0.png) |
| imp_1.png | 👹 Мастер › Монстры · `imp` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/imp_1.svg` | ![imp_1.png](../shared/assets/master/monsters/imp_1.png) |
| imp_2.png | 👹 Мастер › Монстры · `imp` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/imp_2.svg` | ![imp_2.png](../shared/assets/master/monsters/imp_2.png) |
| imp_3.png | 👹 Мастер › Монстры · `imp` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/imp_3.svg` | ![imp_3.png](../shared/assets/master/monsters/imp_3.png) |
| necromancer_0.png | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/dungeon28/index.html, games/labyrinth/index.html, games/mm6/data.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_0.svg` | ![necromancer_0.png](../shared/assets/master/monsters/necromancer_0.png) |
| necromancer_1.png | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_1.svg` | ![necromancer_1.png](../shared/assets/master/monsters/necromancer_1.png) |
| necromancer_2.png | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_2.svg` | ![necromancer_2.png](../shared/assets/master/monsters/necromancer_2.png) |
| necromancer_3.png | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_3.svg` | ![necromancer_3.png](../shared/assets/master/monsters/necromancer_3.png) |
| necromancer_4.png | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/mm6/data.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_4.svg` | ![necromancer_4.png](../shared/assets/master/monsters/necromancer_4.png) |
| necromancer_5.png | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_5.svg` | ![necromancer_5.png](../shared/assets/master/monsters/necromancer_5.png) |
| necromancer_6.png | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_6.svg` | ![necromancer_6.png](../shared/assets/master/monsters/necromancer_6.png) |
| necromancer_7.png | 👹 Мастер › Монстры · `necromancer` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/necromancer_7.svg` | ![necromancer_7.png](../shared/assets/master/monsters/necromancer_7.png) |
| orc.png | 👹 Мастер › Монстры · `orc` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/main.js, games/dungeon28/map.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/orc.svg` | ![orc.png](../shared/assets/master/monsters/orc.png) |
| orge_0.png | 👹 Мастер › Монстры · `orge` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/orge_0.svg` | ![orge_0.png](../shared/assets/master/monsters/orge_0.png) |
| orge_1.png | 👹 Мастер › Монстры · `orge` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/mm6/data.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/orge_1.svg` | ![orge_1.png](../shared/assets/master/monsters/orge_1.png) |
| orge_2.png | 👹 Мастер › Монстры · `orge` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/orge_2.svg` | ![orge_2.png](../shared/assets/master/monsters/orge_2.png) |
| orge_3.png | 👹 Мастер › Монстры · `orge` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/orge_3.svg` | ![orge_3.png](../shared/assets/master/monsters/orge_3.png) |
| rat_0.png | 👹 Мастер › Монстры · `rat` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/rat_0.svg` | ![rat_0.png](../shared/assets/master/monsters/rat_0.png) |
| skeleton_0.png | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: config/dungeon28.json, games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js<br>manual · Готовый ручной SVG 256×256; PNG-мастер оставлен без изменений | `shared/assets/master/monsters/skeleton_0.svg` | ![skeleton_0.png](../shared/assets/master/monsters/skeleton_0.png) |
| skeleton_1.png | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_1.svg` | ![skeleton_1.png](../shared/assets/master/monsters/skeleton_1.png) |
| skeleton_2.png | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_2.svg` | ![skeleton_2.png](../shared/assets/master/monsters/skeleton_2.png) |
| skeleton_3.png | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_3.svg` | ![skeleton_3.png](../shared/assets/master/monsters/skeleton_3.png) |
| skeleton_4.png | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_4.svg` | ![skeleton_4.png](../shared/assets/master/monsters/skeleton_4.png) |
| skeleton_5.png | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_5.svg` | ![skeleton_5.png](../shared/assets/master/monsters/skeleton_5.png) |
| skeleton_6.png | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_6.svg` | ![skeleton_6.png](../shared/assets/master/monsters/skeleton_6.png) |
| skeleton_7.png | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_7.svg` | ![skeleton_7.png](../shared/assets/master/monsters/skeleton_7.png) |
| skeleton_8.png | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_8.svg` | ![skeleton_8.png](../shared/assets/master/monsters/skeleton_8.png) |
| skeleton_9.png | 👹 Мастер › Монстры · `skeleton` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/skeleton_9.svg` | ![skeleton_9.png](../shared/assets/master/monsters/skeleton_9.png) |
| spider_0.png | 👹 Мастер › Монстры · `spider` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/spider_0.svg` | ![spider_0.png](../shared/assets/master/monsters/spider_0.png) |
| spider_1.png | 👹 Мастер › Монстры · `spider` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/spider_1.svg` | ![spider_1.png](../shared/assets/master/monsters/spider_1.png) |
| spider_2.png | 👹 Мастер › Монстры · `spider` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/spider_2.svg` | ![spider_2.png](../shared/assets/master/monsters/spider_2.png) |
| spider_3.png | 👹 Мастер › Монстры · `spider` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/spider_3.svg` | ![spider_3.png](../shared/assets/master/monsters/spider_3.png) |
| turtle_0.png | 👹 Мастер › Монстры · `turtle` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/turtle_0.svg` | ![turtle_0.png](../shared/assets/master/monsters/turtle_0.png) |
| turtle_1.png | 👹 Мастер › Монстры · `turtle` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/turtle_1.svg` | ![turtle_1.png](../shared/assets/master/monsters/turtle_1.png) |
| turtle_2.png | 👹 Мастер › Монстры · `turtle` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/turtle_2.svg` | ![turtle_2.png](../shared/assets/master/monsters/turtle_2.png) |
| turtle_3.png | 👹 Мастер › Монстры · `turtle` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/turtle_3.svg` | ![turtle_3.png](../shared/assets/master/monsters/turtle_3.png) |
| undead_0.png | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_0.svg` | ![undead_0.png](../shared/assets/master/monsters/undead_0.png) |
| undead_1.png | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_1.svg` | ![undead_1.png](../shared/assets/master/monsters/undead_1.png) |
| undead_2.png | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_2.svg` | ![undead_2.png](../shared/assets/master/monsters/undead_2.png) |
| undead_3.png | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_3.svg` | ![undead_3.png](../shared/assets/master/monsters/undead_3.png) |
| undead_4.png | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_4.svg` | ![undead_4.png](../shared/assets/master/monsters/undead_4.png) |
| undead_5.png | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_5.svg` | ![undead_5.png](../shared/assets/master/monsters/undead_5.png) |
| undead_6.png | 👹 Мастер › Монстры · `undead` | Мастер › Монстры › monsters | −, упоминания: games/dungeon28/config.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/monsters/undead_6.svg` | ![undead_6.png](../shared/assets/master/monsters/undead_6.png) |

### 🎒 Мастер › Предметы (45)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| axe_0.png | 🎒 Мастер › Предметы · `axe` | Мастер › Предметы › items | −, упоминания: games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/axe_0.svg` | ![axe_0.png](../shared/assets/master/items/axe_0.png) |
| axe_1.png | 🎒 Мастер › Предметы · `axe` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/axe_1.svg` | ![axe_1.png](../shared/assets/master/items/axe_1.png) |
| axe_2.png | 🎒 Мастер › Предметы · `axe` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/axe_2.svg` | ![axe_2.png](../shared/assets/master/items/axe_2.png) |
| axe_3.png | 🎒 Мастер › Предметы · `axe` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/axe_3.svg` | ![axe_3.png](../shared/assets/master/items/axe_3.png) |
| bow0_0.png | 🎒 Мастер › Предметы · `bow0` | Мастер › Предметы › items | −, упоминания: games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow0_0.svg` | ![bow0_0.png](../shared/assets/master/items/bow0_0.png) |
| bow0_1.png | 🎒 Мастер › Предметы · `bow0` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow0_1.svg` | ![bow0_1.png](../shared/assets/master/items/bow0_1.png) |
| bow0_2.png | 🎒 Мастер › Предметы · `bow0` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow0_2.svg` | ![bow0_2.png](../shared/assets/master/items/bow0_2.png) |
| bow0_3.png | 🎒 Мастер › Предметы · `bow0` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow0_3.svg` | ![bow0_3.png](../shared/assets/master/items/bow0_3.png) |
| bow1_0.png | 🎒 Мастер › Предметы · `bow1` | Мастер › Предметы › items | −, упоминания: games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow1_0.svg` | ![bow1_0.png](../shared/assets/master/items/bow1_0.png) |
| bow1_1.png | 🎒 Мастер › Предметы · `bow1` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow1_1.svg` | ![bow1_1.png](../shared/assets/master/items/bow1_1.png) |
| bow1_2.png | 🎒 Мастер › Предметы · `bow1` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow1_2.svg` | ![bow1_2.png](../shared/assets/master/items/bow1_2.png) |
| bow1_3.png | 🎒 Мастер › Предметы · `bow1` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/bow1_3.svg` | ![bow1_3.png](../shared/assets/master/items/bow1_3.png) |
| coin.png | 🎒 Мастер › Предметы · `coin` | Мастер › Предметы › items | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/coin.svg` | ![coin.png](../shared/assets/master/items/coin.png) |
| lightning.png | 🎒 Мастер › Предметы · `lightning` | Мастер › Предметы › items | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/state.js, games/dungeon28/ui.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/lightning.svg` | ![lightning.png](../shared/assets/master/items/lightning.png) |
| shield.png | 🎒 Мастер › Предметы · `shield` | Мастер › Предметы › items | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html, games/dungeon28/main.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/shield.svg` | ![shield.png](../shared/assets/master/items/shield.png) |
| staff.png | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | −, упоминания: games/dungeon28/config.js, games/dungeon28/main.js, games/mm6/data.js, games/mm6/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/staff.svg` | ![staff.png](../shared/assets/master/items/staff.png) |
| staff_0.png | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | −, упоминания: games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/staff_0.svg` | ![staff_0.png](../shared/assets/master/items/staff_0.png) |
| staff_1.png | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/staff_1.svg` | ![staff_1.png](../shared/assets/master/items/staff_1.png) |
| staff_2.png | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/staff_2.svg` | ![staff_2.png](../shared/assets/master/items/staff_2.png) |
| staff_3.png | 🎒 Мастер › Предметы · `staff` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/staff_3.svg` | ![staff_3.png](../shared/assets/master/items/staff_3.png) |
| star.png | 🎒 Мастер › Предметы · `star` | Мастер › Предметы › items | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/star.svg` | ![star.png](../shared/assets/master/items/star.png) |
| sword_0.png | 🎒 Мастер › Предметы · `sword` | Мастер › Предметы › items | −, упоминания: games/sf2_battles/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/sword_0.svg` | ![sword_0.png](../shared/assets/master/items/sword_0.png) |
| sword_1.png | 🎒 Мастер › Предметы · `sword` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/sword_1.svg` | ![sword_1.png](../shared/assets/master/items/sword_1.png) |
| sword_2.png | 🎒 Мастер › Предметы · `sword` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/sword_2.svg` | ![sword_2.png](../shared/assets/master/items/sword_2.png) |
| sword_3.png | 🎒 Мастер › Предметы · `sword` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/sword_3.svg` | ![sword_3.png](../shared/assets/master/items/sword_3.png) |
| weapon_anime_sword.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_anime_sword.svg` | ![weapon_anime_sword.png](../shared/assets/master/items/weapon_anime_sword.png) |
| weapon_axe.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_axe.svg` | ![weapon_axe.png](../shared/assets/master/items/weapon_axe.png) |
| weapon_baton_with_spikes.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_baton_with_spikes.svg` | ![weapon_baton_with_spikes.png](../shared/assets/master/items/weapon_baton_with_spikes.png) |
| weapon_big_hammer.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −, упоминания: games/mm6/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_big_hammer.svg` | ![weapon_big_hammer.png](../shared/assets/master/items/weapon_big_hammer.png) |
| weapon_cleaver.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_cleaver.svg` | ![weapon_cleaver.png](../shared/assets/master/items/weapon_cleaver.png) |
| weapon_duel_sword.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_duel_sword.svg` | ![weapon_duel_sword.png](../shared/assets/master/items/weapon_duel_sword.png) |
| weapon_golden_sword.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_golden_sword.svg` | ![weapon_golden_sword.png](../shared/assets/master/items/weapon_golden_sword.png) |
| weapon_hammer.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −, упоминания: games/mm6/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_hammer.svg` | ![weapon_hammer.png](../shared/assets/master/items/weapon_hammer.png) |
| weapon_katana.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_katana.svg` | ![weapon_katana.png](../shared/assets/master/items/weapon_katana.png) |
| weapon_knife.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_knife.svg` | ![weapon_knife.png](../shared/assets/master/items/weapon_knife.png) |
| weapon_knight_sword.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_knight_sword.svg` | ![weapon_knight_sword.png](../shared/assets/master/items/weapon_knight_sword.png) |
| weapon_lavish_sword.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_lavish_sword.svg` | ![weapon_lavish_sword.png](../shared/assets/master/items/weapon_lavish_sword.png) |
| weapon_mace.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_mace.svg` | ![weapon_mace.png](../shared/assets/master/items/weapon_mace.png) |
| weapon_machete.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_machete.svg` | ![weapon_machete.png](../shared/assets/master/items/weapon_machete.png) |
| weapon_red_gem_sword.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_red_gem_sword.svg` | ![weapon_red_gem_sword.png](../shared/assets/master/items/weapon_red_gem_sword.png) |
| weapon_red_magic_staff.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_red_magic_staff.svg` | ![weapon_red_magic_staff.png](../shared/assets/master/items/weapon_red_magic_staff.png) |
| weapon_regular_sword.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_regular_sword.svg` | ![weapon_regular_sword.png](../shared/assets/master/items/weapon_regular_sword.png) |
| weapon_rusty_sword.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_rusty_sword.svg` | ![weapon_rusty_sword.png](../shared/assets/master/items/weapon_rusty_sword.png) |
| weapon_saw_sword.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_saw_sword.svg` | ![weapon_saw_sword.png](../shared/assets/master/items/weapon_saw_sword.png) |
| weapon_spear.png | 🎒 Мастер › Предметы · `weapon` | Мастер › Предметы › items | −, упоминания: games/mm6/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/items/weapon_spear.svg` | ![weapon_spear.png](../shared/assets/master/items/weapon_spear.png) |

### 🪙 Мастер › UI (4)

| Название файла | Обозначение | Иерархия | Привязка | PNG/SVG-пара | Картинка |
|---|---|---|---|---|---|
| coin.png | 🪙 Мастер › UI · `coin` | Мастер › UI › ui | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/ui/coin.svg` | ![coin.png](../shared/assets/master/ui/coin.png) |
| lightning.png | 🪙 Мастер › UI · `lightning` | Мастер › UI › ui | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/state.js, games/dungeon28/ui.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/ui/lightning.svg` | ![lightning.png](../shared/assets/master/ui/lightning.png) |
| shield.png | 🪙 Мастер › UI · `shield` | Мастер › UI › ui | −, упоминания: games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html, games/dungeon28/main.js<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/ui/shield.svg` | ![shield.png](../shared/assets/master/ui/shield.png) |
| star.png | 🪙 Мастер › UI · `star` | Мастер › UI › ui | −, упоминания: games/dungeon28/audio.js, games/dungeon28/config.js, games/dungeon28/game.js, games/dungeon28/index.html<br>requires_manual_vectorization · Автовекторизация даёт плохое качество: PNG сохранён, SVG — обёртка над PNG | `shared/assets/master/ui/star.svg` | ![star.png](../shared/assets/master/ui/star.png) |

