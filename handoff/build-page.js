#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const parts = fs.readdirSync(path.join(DIR, 'parts'))
  .filter((file) => /^part-\d+\.md$/.test(file))
  .sort();

const links = parts.map((file) => {
  const bytes = fs.statSync(path.join(DIR, 'parts', file)).size;
  return `  <a class="part" href="parts/${file}" download="${file}">${file}<span>${(bytes / 1024).toFixed(1)} КБ</span></a>`;
}).join('\n');

const html = `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Ассеты для передачи в другой чат</title>
<style>
  :root { color-scheme: dark; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center;
         background: #0d1117; color: #e6edf3; font: 16px/1.55 system-ui, sans-serif; }
  main { width: min(760px, calc(100% - 32px)); padding: 28px; border: 1px solid #30363d;
         border-radius: 14px; background: #161b22; }
  h1 { margin: 0 0 6px; font-size: 22px; }
  h2 { margin: 24px 0 8px; font-size: 16px; color: #9da7b3; }
  p { margin: 0 0 16px; color: #9da7b3; }
  a.file { display: flex; justify-content: space-between; align-items: center; gap: 16px;
           padding: 14px 16px; margin: 10px 0; border: 1px solid #30363d; border-radius: 10px;
           background: #1c2128; color: #e6edf3; text-decoration: none; }
  a.file:hover, a.part:hover { border-color: #58a6ff; background: #1f2630; }
  a.file small { display: block; color: #9da7b3; }
  .size { color: #7ee787; white-space: nowrap; }
  .parts { display: grid; grid-template-columns: repeat(auto-fill, minmax(190px, 1fr)); gap: 8px; }
  a.part { display: flex; justify-content: space-between; gap: 10px; padding: 9px 11px;
           border: 1px solid #30363d; border-radius: 8px; background: #1c2128;
           color: #e6edf3; text-decoration: none; font-size: 13px; }
  a.part span { color: #7ee787; white-space: nowrap; }
</style>
</head>
<body>
<main>
  <h1>Ассеты для передачи в другой чат</h1>
  <p>Если чат не принимает архив — скачивайте обычные .md-файлы или копируйте их текст.</p>

  <a class="file" href="ASSET_HANDOFF_full.md" download="ASSET_HANDOFF.md">
    <span><b>📄 ASSET_HANDOFF.md</b><small>единый файл, собранный из всех 26 частей · 331 КБ</small></span>
    <span class="size">скачать</span>
  </a>
  <a class="file" href="payload/scripts/build-asset-handoff.js" download="build-asset-handoff.js">
    <span><b>⚙️ build-asset-handoff.js</b><small>генератор таблицы · 16 КБ</small></span>
    <span class="size">скачать</span>
  </a>
  <a class="file" href="asset-handoff.zip" download="asset-handoff.zip">
    <span><b>📦 asset-handoff.zip</b><small>архив со всеми исходниками · 47 КБ</small></span>
    <span class="size">скачать</span>
  </a>

  <h2>Части для чата (по ~20 КБ)</h2>
  <p>Склейте по порядку part-01 … part-${String(parts.length).padStart(2, '0')} — получится тот же файл.</p>
  <div class="parts">
${links}
  </div>
</main>
</body>
</html>
`;

fs.writeFileSync(path.join(DIR, 'index.html'), html, 'utf8');
console.log(`index.html: ${parts.length} parts`);
