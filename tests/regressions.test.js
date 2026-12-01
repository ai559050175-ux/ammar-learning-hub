const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const app = loadApp();
const resolve = h => (typeof h === 'function' ? h() : h);

test('listen-and-pick never shows two identical pictures', () => {
  const bad = new Set();
  for (let i = 0; i < 4000; i++) {
    const q = app.run('listenPick()');
    const html = q.choices.map(c => resolve(c.h));
    if (new Set(html).size !== html.length) bad.add(q.key + ' -> ' + html.join(' | '));
    if (q.choices.filter(c => c.ok).length !== 1) bad.add(q.key + ' wrong ok count');
  }
  assert.deepStrictEqual([...bad].slice(0, 5), []);
});
