const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const DRAWS = 200;
const app = loadApp();
const ids = app.run('ALLS.map(s=>s.id)');
const resolve = h => (typeof h === 'function' ? h() : h);

function check(id, l, lang, q, fails) {
  const tag = `${id} L${l} ${lang} key=${q && q.key}`;
  const bad = msg => fails.add(`${id} L${l} ${String(q.key).split(':')[0]}: ${msg}`);
  if (!q || typeof q.key !== 'string' || !q.key) return fails.add(`${tag}: missing key`);
  const t = q.title;
  if (!(typeof t === 'string' ? t : t && t.ar && t.en)) bad('title needs ar and en');
  if (q.kind === 'spell') {
    if (!q.word) bad('spell without word');
    if (q.units && q.units.join(' ') !== q.word) bad('spell units do not join to word');
  } else if (q.kind === 'match') {
    if (!q.pairs || q.pairs.length < 2) bad('match needs >=2 pairs');
    else if (new Set(q.pairs.map(p => p.id)).size !== q.pairs.length) bad('match pair ids not unique');
  } else if (q.kind === 'order') {
    if (!q.items || new Set(q.items.map(i => i.n)).size !== q.items.length) bad('order items not unique');
  } else if (q.kind === 'tap') {
    /* body-part tap: no choices */
  } else {
    if (!q.choices || q.choices.length < 2) return bad('fewer than 2 choices');
    const html = q.choices.map(c => resolve(c.h));
    if (new Set(html).size !== html.length) bad('duplicate choices');
    const oks = q.choices.filter(c => c.ok).length;
    const want = q.kind === 'multi' ? 2 : 1;
    if (oks !== want) bad(`${oks} right answers, expected ${want}`);
  }
}

for (const lang of ['ar', 'en']) {
  test(`every generator keeps its invariants (${lang})`, () => {
    app.run(`state.lang=${JSON.stringify(lang)}`);
    const fails = new Set();
    for (const id of ids) for (let l = 1; l <= 4; l++) {
      if (!app.run(`GEN['${id}']&&typeof GEN['${id}'][${l}]==='function'`)) continue;
      for (let i = 0; i < DRAWS; i++) {
        let q;
        try { q = app.run(`GEN['${id}'][${l}]()`); } catch (e) { fails.add(`${id} L${l}: threw ${e.message}`); break; }
        check(id, l, lang, q, fails);
      }
    }
    assert.deepStrictEqual([...fails], []);
  });
}

test('rounds contain distinct keys', () => {
  const fails = [];
  for (const id of ids) for (let l = 1; l <= 4; l++) {
    if (!app.run(`GEN['${id}']&&typeof GEN['${id}'][${l}]==='function'`)) continue;
    const need = Math.min(app.run(`ROUND_LEN('${id}',${l})`), 5);
    for (let r = 0; r < 30; r++) {
      const keys = app.run(`buildRound('${id}',${l}).map(q=>q.key)`);
      if (new Set(keys).size < need) { fails.push(`${id} L${l}: only ${new Set(keys).size} distinct keys`); break; }
    }
  }
  assert.deepStrictEqual(fails, []);
});

test('new focus groups map every key to a topic', () => {
  const fails = new Set();
  for (const id of ['props', 'humanities', 'punct', 'mfocus']) for (let l = 1; l <= 4; l++) for (let i = 0; i < DRAWS; i++) {
    const k = app.run(`GEN['${id}'][${l}]().key`).split(':')[0];
    if (!app.run(`!!(TOPIC['${id}']&&TOPIC['${id}']['${k}'])`)) fails.add(`${id}: ${k}`);
  }
  assert.deepStrictEqual([...fails], []);
});
