<!-- ASSET_HANDOFF часть 1 из 26 -->
# ASSET_HANDOFF — часть 1 из 26

Склейте части по порядку: это тот же файл docs/ASSET_HANDOFF.md.
# Передача ассетов в другой чат

Таблица для работы с графикой проекта: все SVG и все PNG с обозначениями,
иерархией, привязкой к играм и превью. Формат повторяет каталог ассетов
на хабе (`index.html`), но добавлены колонки «Обозначение», «Иерархия» и «Пара».

Всего: **991 SVG** и **275 PNG**. Из них SVG в каталоге хаба — 682,
мастер-SVG (`shared/assets/master`) — 303, остальные — локальные копии и обёртки.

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
| angel_3.svg | 🧙 Персонажи · `angel` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/angel.js | `shared/assets/master/heroes/angel_3.png` | ![angel_3.svg](../assets/sprites/generated/angel_3.svg) |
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
| paladin_0.svg | 🧙 Персонажи · `paladin` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/paladin.js, games/labyrinth/index.html, games/sf2_battles/index.html | `shared/assets/master/heroes/paladin_0.png` | ![paladin_0.svg](../assets/sprites/generated/paladin_0.svg) |
| paladin_1.svg | 🧙 Персонажи · `paladin` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/paladin.js | `shared/assets/master/heroes/paladin_1.png` | ![paladin_1.svg](../assets/sprites/generated/paladin_1.svg) |
| paladin_2.svg | 🧙 Персонажи · `paladin` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/paladin.js | `shared/assets/master/heroes/paladin_2.png` | ![paladin_2.svg](../assets/sprites/generated/paladin_2.svg) |
| paladin_3.svg | 🧙 Персонажи · `paladin` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/paladin.js | `shared/assets/master/heroes/paladin_3.png` | ![paladin_3.svg](../assets/sprites/generated/paladin_3.svg) |
| wizard_0.svg | 🧙 Персонажи · `wizard` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/mage.js, games/labyrinth/index.html, games/mm6/data.js, games/sf2_battles/index.html | `shared/assets/master/heroes/wizard_0.png` | ![wizard_0.svg](../assets/sprites/generated/wizard_0.svg) |
| wizard_1.svg | 🧙 Персонажи · `wizard` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/mage.js | `shared/assets/master/heroes/wizard_1.png` | ![wizard_1.svg](../assets/sprites/generated/wizard_1.svg) |
| wizard_2.svg | 🧙 Персонажи · `wizard` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/mage.js | `shared/assets/master/heroes/wizard_2.png` | ![wizard_2.svg](../assets/sprites/generated/wizard_2.svg) |
| wizard_3.svg | 🧙 Персонажи · `wizard` | Персонажи › generated | −, упоминания: games/dungeon28/heroes/mage.js | `shared/assets/master/heroes/wizard_3.png` | ![wizard_3.svg](../assets/sprites/generated/wizard_3.svg) |
