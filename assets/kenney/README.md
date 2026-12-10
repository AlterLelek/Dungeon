# Внешние CC0-спрайты

В части 6.5 растровые PNG из паков Kenney удалены: интерфейс и предметы
рисуются векторными SVG из `assets/items/` и `assets/sprites/`.

- **Tiny Town** — тайлы зданий (растр удалён).
- **Tiny Dungeon** — оружие, броня, зелья, свитки, сундуки, монеты (растр удалён).

Земля, трава, песок, камень и цветы рисуются программно в `games/mm6/index.html`;
`games/mm6/terrain.js` содержит вспомогательные палитры и функции рельефа.

Источники:

- https://kenney.nl/assets/tiny-town
- https://kenney.nl/assets/tiny-dungeon

Лицензии лежат в `licenses/`. Семантические имена SVG-замен перечислены
в `docs/ASSET_HANDOFF.md`.
