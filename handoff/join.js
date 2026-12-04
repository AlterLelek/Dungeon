#!/usr/bin/env node
'use strict';

// Собирает part-*.md обратно в один файл без служебных баннеров.
const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const OUT = path.join(DIR, 'ASSET_HANDOFF_full.md');
const partsDir = path.join(DIR, 'parts');

const parts = fs.readdirSync(partsDir)
  .filter((file) => /^part-\d+\.md$/.test(file))
  .sort()
  .map((file) => fs.readFileSync(path.join(partsDir, file), 'utf8'));

let previousPrefix = null;
const bodies = parts.map((text) => {
  const lines = text.split(/\r?\n/).slice(4);
  const prefix = lines.slice(0, 4);
  // У крупных разделов шапка таблицы повторялась в каждой части — убираем дубли.
  const body = previousPrefix && prefix.every((line, i) => line === previousPrefix[i])
    ? lines.slice(4)
    : (previousPrefix = prefix, lines);
  return body.join('\n').replace(/^\n+|\n+$/g, '');
});

const combined = bodies.join('\n\n') + '\n';

fs.writeFileSync(OUT, combined, 'utf8');

const rows = combined.split(/\r?\n/).filter((line) => /^\| /.test(line)).length;
console.log(`${path.basename(OUT)}: ${parts.length} parts → 1 file, ${rows} table lines, ${fs.statSync(OUT).size} bytes`);
