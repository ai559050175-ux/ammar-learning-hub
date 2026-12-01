const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path');
const { loadApp } = require('./helpers/load-app');
const fixture = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'state-v1.json'), 'utf8'));
const decode = (code, BK) => JSON.parse(decodeURIComponent(escape(atob(code.slice(BK.length)))));
const encode = o => 'AMMAR1.' + btoa(unescape(encodeURIComponent(JSON.stringify(o))));
const exercise = app => {
  app.run('renderHome()'); app.run('renderReport()');
  for (const id of ['math', 'props']) { app.run(`startRound('${id}',1)`); app.run('S.i=0;renderPlay()'); }
  const t = app.run('totalStars()');
  assert.ok(Number.isFinite(t), `totalStars not finite: ${t}`);
};

test('fixture state loads and counts stars', () => {
  const app = loadApp({ storage: fixture });
  assert.strictEqual(app.run('totalStars()'), 15);
  exercise(app);
});

test('empty storage works', () => {
  const app = loadApp({ storage: null });
  exercise(app);
  for (const id of app.run('ALLS.map(s=>s.id)')) app.run(`renderLevels('${id}')`);
});

for (const bad of ['{not json', 'null', '[]', '{"lang":"en"}', '{"prog":null,"stats":null}', '{"prog":"x"}', '{"bonus":"abc"}', '{"prog":{"math":null}}', '{"prog":{"math":{"1":"x"}}}', '{"lang":"zz"}']) {
  test(`garbage storage works: ${bad}`, () => {
    const app = loadApp({ storage: bad });
    exercise(app);
    app.run('renderLevels("math")');
  });
}

test('backup code round trip', () => {
  const app = loadApp({ storage: fixture });
  const code = app.run('mkCode()'), BK = app.run('BK');
  assert.ok(code.startsWith('AMMAR1.'));
  const o = decode(code, BK);
  assert.deepStrictEqual(o.prog, fixture.prog);
  assert.strictEqual(o.bonus, 4); assert.strictEqual(o.buddy, 2); assert.strictEqual(o.examBest, 31);
  assert.deepStrictEqual(o.stats, fixture.stats);
});

test('restoreFromCode restores a full backup', () => {
  const app = loadApp({ storage: null });
  assert.strictEqual(app.run(`restoreFromCode(${JSON.stringify(encode(fixture))})`), true);
  assert.strictEqual(app.run('totalStars()'), 15);
  exercise(app);
});

test('old backup without newer fields restores and report renders', () => {
  const app = loadApp({ storage: fixture });
  const code = encode({ prog: { math: { 1: { stars: 2, plays: 1 } } }, bonus: 0 });
  assert.strictEqual(app.run(`restoreFromCode(${JSON.stringify(code)})`), true);
  assert.deepStrictEqual(JSON.parse(app.run('JSON.stringify(state.stats)')), {});
  assert.strictEqual(app.run('totalStars()'), 2);
  exercise(app);
});

test('invalid backup codes are refused and change nothing', () => {
  const app = loadApp({ storage: fixture });
  for (const code of ['hello', 'AMMAR1.', 'AMMAR1.@@@', encode({ prog: null }), encode(null), encode({ prog: 'x' }), encode([])]) {
    assert.strictEqual(app.run(`restoreFromCode(${JSON.stringify(code)})`), false, code);
    assert.strictEqual(app.run('totalStars()'), 15, `state changed by ${code}`);
  }
});
