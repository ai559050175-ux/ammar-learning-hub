const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const J = (app, code) => JSON.parse(app.run(`JSON.stringify(${code})`));
const text = h => h.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const LEAK = /undefined|NaN|\[object Object\]|\bnull\b/;
const lockedPic = app => app.run(`PICS.push(Object.assign({}, PICS[0], {id:'locked-pic', need:50, title:{ar:'مقفلة', en:'Locked one'}}));PICS.length-1`);

for (const lang of ['ar', 'en']) {
  test(`menu lists every picture; locked ones show the lock and star count (${lang})`, () => {
    const app = loadApp({ lang }); const li = lockedPic(app);
    app.click('color');
    const h = app.html();
    assert.strictEqual(app.run('S.screen'), 'colmenu');
    assert.strictEqual((h.match(/data-act="cpic"/g) || []).length, app.run('PICS.length'));
    assert.ok(h.includes('🔒') && /⭐\s*50/.test(text(h)));
    assert.ok(!LEAK.test(text(h)));
    app.run('COLUI.pic=0;renderColor()');
    const s = app.html();
    assert.strictEqual((s.match(/data-r="/g) || []).length, app.run('PICS[0].regions.length'));
    assert.strictEqual((s.match(/data-act="cpick"/g) || []).length, 16);
    for (const p of J(app, 'PALETTE')) assert.ok(s.includes(`aria-label="${p[lang]}"`), p[lang]);
    assert.ok(!LEAK.test(text(s)));
  });
}

test('locked pictures never open (Review Focus 4)', () => {
  const app = loadApp(); const li = lockedPic(app);
  app.click('cpic', { i: String(li) });
  assert.strictEqual(app.run('S.screen'), 'colmenu');
  app.run(`COLUI.pic=${li};renderColor()`); assert.strictEqual(app.run('S.screen'), 'colmenu');
  app.run('COLUI.pic=999;renderColor()'); assert.strictEqual(app.run('S.screen'), 'colmenu');
  app.run('state.bonus=60'); app.click('cpic', { i: String(li) });
  assert.strictEqual(app.run('S.screen'), 'color');
  app.run('state.bonus=0;rerender()');
  assert.strictEqual(app.run('S.screen'), 'colmenu');
});

test('picking a colour and tapping a region paints, saves and updates progress', () => {
  const app = loadApp(); app.click('cpic', { i: '0' });
  app.click('cpick', { c: '#4d9bff' }); assert.strictEqual(app.run('COLUI.color'), '#4d9bff');
  app.click('cpick', { c: 'red;background:url(x)' }); assert.strictEqual(app.run('COLUI.color'), '#4d9bff');
  const id = app.run('PICS[0].regions[0].id');
  const attrs = app.tap(id);
  assert.strictEqual(attrs.fill, '#4d9bff');
  assert.deepStrictEqual(J(app, 'colProgress(PICS[0])'), { done: 1, total: app.run('PICS[0].regions.length') });
  assert.ok(app.run('localStorage.getItem("ammar_col_v1")').includes('#4d9bff'));
  app.tap('not-a-region'); assert.deepStrictEqual(J(app, 'colProgress(PICS[0])').done, 1);
});

test('taps outside the colouring screen do nothing', () => {
  const app = loadApp(); app.run('renderHome()');
  app.tap(app.run('PICS[0].regions[0].id'));
  assert.deepStrictEqual(J(app, 'colProgress(PICS[0])').done, 0);
});

test('completion celebrates once, undo removes it, reopening does not re-fire (Review Focus 3)', () => {
  const app = loadApp(); app.run('var CONFCOUNT=0;const _c=confetti;confetti=()=>{CONFCOUNT++}');
  app.click('cpic', { i: '0' }); app.click('cpick', { c: '#34d399' });
  const ids = J(app, 'PICS[0].regions.map(r=>r.id)');
  ids.slice(0, -1).forEach(i => app.tap(i));
  assert.ok(!app.html().includes('cwin">🌟'));
  app.tap(ids[ids.length - 1]);
  assert.strictEqual(app.run('CONFCOUNT'), 1); assert.strictEqual(app.run(`!!COLS.done[PICS[0].id]`), true);
  app.tap(ids[0]); // same colour again: no new celebration
  assert.strictEqual(app.run('CONFCOUNT'), 1);
  app.run('renderColor()'); assert.ok(app.html().includes('🌟')); assert.strictEqual(app.run('CONFCOUNT'), 1);
  app.click('cundo'); assert.ok(!app.html().includes('🌟'));
  app.click('colmenu'); app.click('cpic', { i: '0' }); assert.strictEqual(app.run('CONFCOUNT'), 1);
});

test('undo and clear act on the current picture only', () => {
  const app = loadApp(); app.run(`PICS.push(Object.assign({}, PICS[0], {id:'second-pic'}))`);
  app.click('cpic', { i: '0' }); const a = app.run('PICS[0].regions[0].id'); app.tap(a);
  app.run('COLUI.pic=PICS.length-1;renderColor()'); app.tap(a);
  assert.strictEqual(app.run(`Object.keys(COLS.fills['second-pic']).length`), 1);
  app.click('cclear');
  assert.strictEqual(app.run(`!!COLS.fills['second-pic']`), false);
  assert.strictEqual(app.run(`Object.keys(COLS.fills[PICS[0].id]).length`), 1);
  app.click('cundo'); assert.strictEqual(app.run(`!!COLS.fills['second-pic']`), false);
});

test('old colouring globals are gone; fun hub keeps memory cards and the studio', () => {
  const app = loadApp();
  for (const g of ['COL', 'colorizeInner', 'SCENES', 'PICS_OLD', 'palName', 'PAL']) assert.strictEqual(app.run(`typeof ${g}`), 'undefined', g);
  app.run('renderFunHub()');
  assert.ok(app.html().includes('data-act="memmenu"') && app.html().includes('data-act="color"'));
});
