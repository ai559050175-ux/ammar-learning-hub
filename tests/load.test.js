const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
test('app scripts load without throwing and expose core globals', () => {
  const app = loadApp();
  assert.strictEqual(app.run('typeof GEN'), 'object');
  assert.ok(app.run('ALLS.length') >= 13);
  for (const id of ['math','english','science','props','humanities','punct','mfocus'])
    assert.ok(app.run(`ALLS.some(s=>s.id==='${id}')`), id);
});
test('boot code is not executed by the loader', () => {
  const app = loadApp();
  assert.strictEqual(app.html(), '');
});
test('renderHome writes into #app', () => {
  const app = loadApp();
  app.run('renderHome()');
  assert.ok(app.html().length > 500);
});
