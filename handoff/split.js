#!/usr/bin/env node
'use strict';

// Разбивает docs/ASSET_HANDOFF.md на части, которые принимают чаты.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SOURCE = path.join(ROOT, 'docs', 'ASSET_HANDOFF.md');
const OUT_DIR = path.join(__dirname, 'parts');
const LIMIT = 20000; // байт на часть

const lines = fs.readFileSync(SOURCE, 'utf8').split(/\r?\n/);
const blocks = [];
let current = { title: 'Заголовок', lines: [] };

for (const line of lines) {
  if (/^## /.test(line) || /^### /.test(line)) {
    blocks.push(current);
    current = { title: line.replace(/^#+\s*/, ''), lines: [line] };
  } else {
    current.lines.push(line);
  }
}
blocks.push(current);

const size = (text) => Buffer.byteLength(text, 'utf8');
const parts = [];
let buffer = [];

function flush() {
  if (!buffer.length) return;
  parts.push(buffer.join('\n').replace(/\n+$/, '') + '\n');
  buffer = [];
}

for (const block of blocks) {
  const text = block.lines.join('\n');
  if (size(text) <= LIMIT) {
    if (size(buffer.join('\n')) + size(text) + 1 > LIMIT) flush();
    buffer.push(text);
    continue;
  }

  // Крупный раздел режем по строкам таблицы, повторяя заголовок и шапку.
  flush();
  const prefix = block.lines.slice(0, 4);
  const rows = block.lines.slice(4);
  let chunk = prefix.slice();
  for (const row of rows) {
    if (size(chunk.join('\n')) + size(row) + 1 > LIMIT) {
      parts.push(chunk.join('\n').replace(/\n+$/, '') + '\n');
      chunk = prefix.slice();
    }
    chunk.push(row);
  }
  if (chunk.length > prefix.length) parts.push(chunk.join('\n').replace(/\n+$/, '') + '\n');
}
flush();

fs.mkdirSync(OUT_DIR, { recursive: true });
for (const file of fs.readdirSync(OUT_DIR)) fs.unlinkSync(path.join(OUT_DIR, file));

const total = parts.length;
parts.forEach((body, index) => {
  const n = String(index + 1).padStart(2, '0');
  const banner = [
    `<!-- ASSET_HANDOFF часть ${index + 1} из ${total} -->`,
    '# ASSET_HANDOFF — ' + `часть ${index + 1} из ${total}`,
    '',
    index === 0
      ? 'Склейте части по порядку: это тот же файл docs/ASSET_HANDOFF.md.'
      : 'Продолжение предыдущей части.',
    ''
  ].join('\n');
  fs.writeFileSync(path.join(OUT_DIR, `part-${n}.md`), banner + body, 'utf8');
});

console.log(`${total} parts, max ${Math.max(...parts.map(size))} bytes`);
