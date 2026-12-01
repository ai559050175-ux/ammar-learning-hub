const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path');
const { loadApp } = require('./helpers/load-app');
const ROOT = path.join(__dirname, '..');
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const FILES = JSON.parse(sw.match(/const FILES=(\[.*?\]);/s)[1]);
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const app = loadApp();
const AUD = JSON.parse(app.run('JSON.stringify(Array.from(AUD))'));

test('every audio id has a file', () => {
  const missing = AUD.filter(k => !fs.existsSync(path.join(ROOT, 'audio', k + '.m4a')));
  assert.deepStrictEqual(missing, []);
});

test('every audio file is known to the app and cached', () => {
  const files = fs.readdirSync(path.join(ROOT, 'audio')).filter(f => f.endsWith('.m4a'));
  const unknown = files.filter(f => !AUD.includes(f.replace('.m4a', '')));
  const uncached = files.filter(f => !FILES.includes('audio/' + f));
  assert.deepStrictEqual({ unknown, uncached }, { unknown: [], uncached: [] });
});

test('every local asset referenced by index.html is cached', () => {
  const refs = [...html.matchAll(/\b(?:href|src)="([^"#:]+)"/g)].map(m => m[1]).filter(r => !r.startsWith('//'));
  const uncached = refs.filter(r => !FILES.includes(r));
  assert.ok(FILES.includes('./') && FILES.includes('index.html'));
  assert.deepStrictEqual(uncached, []);
  for (const r of refs) assert.ok(fs.existsSync(path.join(ROOT, r)), `${r} is referenced but missing on disk`);
});

test('cache version looks like ammar-vN', () => {
  assert.match(sw, /const V='ammar-v\d+'/);
});
