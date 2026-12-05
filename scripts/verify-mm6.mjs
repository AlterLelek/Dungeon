// Полная проверка MM6: запускает все CDP-харнесы по очереди.
// Запуск: node scripts/verify-mm6.mjs
import { spawnSync } from 'node:child_process';
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Версия обязана расти механически: каждый запуск verify требует бампа
// минорной части package.json относительно последнего зафиксированного значения.
const pkg = JSON.parse(readFileSync('package.json', 'utf8'));
const versionModule = readFileSync('version.js', 'utf8');
const moduleMatch = versionModule.match(/export\s+const\s+VERSION\s*=\s*['"]([^'"]+)['"]/);
const gameConfig = readFileSync('games/dungeon28/config.js', 'utf8');
const hubPage = readFileSync('index.html', 'utf8');
const gamePages = {
  labyrinth: readFileSync('games/labyrinth/index.html', 'utf8'),
  sf2_battles: readFileSync('games/sf2_battles/index.html', 'utf8'),
  mm6: readFileSync('games/mm6/index.html', 'utf8')
};
const gameVersionImport = /import\s*\{\s*VERSION\s*\}\s*from\s*['"]\.\.\/\.\.\/version\.js['"]/;
const linkedFromGame = gameVersionImport.test(gameConfig);
const linkedFromHub = /import\s*\{\s*VERSION\s*\}\s*from\s*['"]\.\/version\.js['"]/.test(hubPage);
const linkedFromPages = Object.entries(gamePages)
  .filter(([, src]) => !gameVersionImport.test(src) || !/version\s*:\s*VERSION/.test(src))
  .map(([name]) => name);
const hardcodedVersion = Object.entries(gamePages)
  .filter(([, src]) => /const\s+VERSION\s*=\s*['"]?(?:8\.32|28)\b/.test(src))
  .map(([name]) => name);
if (!moduleMatch || moduleMatch[1] !== pkg.version || !linkedFromGame || !linkedFromHub ||
    linkedFromPages.length || hardcodedVersion.length) {
  console.error('VERSION OUT OF SYNC' +
    (linkedFromPages.length ? ' (импорт: ' + linkedFromPages.join(', ') + ')' : '') +
    (hardcodedVersion.length ? ' (жёсткая версия: ' + hardcodedVersion.join(', ') + ')' : ''));
  process.exit(1);
}
const versionMinor = Number(String(pkg.version).split('.')[1]);
const lastVersionPath = '.last-version';
const lastVersion = existsSync(lastVersionPath)
  ? Number(readFileSync(lastVersionPath, 'utf8').trim())
  : 0;
if (!Number.isFinite(versionMinor) || !Number.isFinite(lastVersion) || versionMinor <= lastVersion) {
  console.error('VERSION NOT BUMPED');
  process.exit(1);
}
writeFileSync(lastVersionPath, String(versionMinor));
console.log('Версия подтверждена: ' + pkg.version + ' (было ' + lastVersion + ')');

const scripts = readdirSync('scripts')
  .filter(f => /^cdp-mm6-.*\.mjs$/.test(f))
  .sort();
let failures = 0;
for (const file of scripts) {
  console.log('\n=== ' + file + ' ===');
  const r = spawnSync(process.execPath, [join('scripts', file)], { stdio: 'inherit' });
  if (r.status !== 0) { failures++; console.error('FAIL: ' + file); }
}
console.log('\nИТОГО: ' + (scripts.length - failures) + '/' + scripts.length + ' харнесов прошли');
process.exit(failures ? 1 : 0);
