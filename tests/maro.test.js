const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path');
const ROOT = path.join(__dirname, '..');
const sw = fs.readFileSync(path.join(ROOT, 'sw.js'), 'utf8');
const FILES = JSON.parse(sw.match(/const FILES=(\[.*?\]);/s)[1]);

test('Maro game files exist and are cached for offline play', () => {
  for (const f of ['maro/index.html', 'maro/manifest.webmanifest', 'maro/apple-touch-icon.png', 'maro/icon-192.png', 'maro/icon-512.png']) {
    assert.ok(fs.existsSync(path.join(ROOT, f)), f + ' missing');
    assert.ok(FILES.includes(f), f + ' not cached');
  }
});

test('Heroes Break links to the Maro game', () => {
  const fun = fs.readFileSync(path.join(ROOT, 'js', 'fun.js'), 'utf8');
  assert.match(fun, /href="maro\/index\.html"/);
});
