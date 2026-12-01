const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const SEED = { prog: { math: { 1: { stars: 3, plays: 2 } } }, bonus: 2, stats: { 'math|1|Odd and even': { s: 'math', l: 1, ar: 'فردي وزوجي', en: 'Odd and even', n: 6, w: 3 } } };
const visibleText = html => html.replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
const LEAK = /undefined|NaN|\[object Object\]|\bnull\b/;
const resolve = h => (typeof h === 'function' ? h() : h);

for (const lang of ['ar', 'en']) {
  test(`every screen renders (${lang})`, () => {
    for (const storage of [null, SEED]) {
      const app = loadApp({ storage, lang });
      const ids = app.run('ALLS.map(s=>s.id)');
      const calls = ['renderHome()', 'renderHeroes()', 'renderFunHub()', 'renderReport()', ...ids.map(id => `renderLevels('${id}')`)];
      for (const c of calls) {
        app.run(c);
        const html = app.html();
        assert.ok(html.length > 100, `${c} wrote nothing`);
        assert.ok(!LEAK.test(visibleText(html)), `${c} leaks: ${visibleText(html).match(LEAK)}`);
      }
    }
  });

  test(`every round renders every question (${lang})`, () => {
    const app = loadApp({ lang });
    const ids = app.run('ALLS.map(s=>s.id)');
    const fails = new Set();
    for (const id of ids) for (let l = 1; l <= 4; l++) {
      if (!app.run(`!!GEN['${id}']&&typeof GEN['${id}'][${l}]==='function'`)) continue;
      app.run(`startRound('${id}',${l})`);
      const n = app.run('S.qs.length');
      for (let i = 0; i < n; i++) {
        app.run(`S.i=${i};renderPlay()`);
        const t = visibleText(app.html());
        if (t.trim().length < 3) fails.add(`${id} L${l}: empty render`);
        const m = t.match(LEAK);
        if (m) fails.add(`${id} L${l} ${app.run(`S.qs[${i}].key`)}: leaks ${m[0]}`);
      }
    }
    assert.deepStrictEqual([...fails], []);
  });
}

test('arabic digit runs sit inside .ltr', () => {
  const app = loadApp({ lang: 'ar' });
  const ids = app.run('ALLS.map(s=>s.id)');
  const strip = h => String(h)
    .replace(/<(span|div|b|small)\b[^>]*(?:class="[^"]*\bltr\b[^"]*"|dir="ltr")[^>]*>[\s\S]*?<\/\1>/g, ' ')
    .replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]*>/g, ' ');
  const fails = new Set();
  for (const id of ids) for (let l = 1; l <= 4; l++) {
    if (!app.run(`!!GEN['${id}']&&typeof GEN['${id}'][${l}]==='function'`)) continue;
    for (let i = 0; i < 150; i++) {
      const q = app.run(`GEN['${id}'][${l}]()`);
      const parts = [];
      const t = q.title; parts.push(typeof t === 'string' ? t : t && t.ar);
      if (q.visual) parts.push(resolve(q.visual));
      (q.choices || []).forEach(c => parts.push(resolve(c.h)));
      for (const p of parts) { const m = strip(p).match(/\d+(?:\s+\d+){2,}/); if (m) fails.add(`${id} L${l} ${String(q.key).split(':')[0]}: "${m[0]}"`); }
    }
  }
  assert.deepStrictEqual([...fails], []);
});
