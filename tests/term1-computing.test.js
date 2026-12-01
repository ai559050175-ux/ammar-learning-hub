const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const app = loadApp(); seedRandom(app, 33);
const J = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const draw = (lvl, n) => Array.from({ length: n }, () => app.run(`GEN['computing'][${lvl}]()`));
const UNITS = ['parts', 'types', 'use', 'io', 'slide', 'design', 'newslide', 'text', 'anim'];

test('subject exists, visible, four bilingual levels', () => {
  assert.ok(J('visibleSubjects().map(s=>s.id)').includes('computing'));
  const L = J("LVD['computing']"); assert.strictEqual(L.length, 4); for (const l of L) assert.ok(l.ar && l.en);
  assert.deepStrictEqual(J("GROUPS['computing']"), ['computing']);
});

test('every bank entry: one right answer, no duplicates, both languages', () => {
  const B = J('CBANKS'); assert.deepStrictEqual(Object.keys(B).sort(), UNITS.slice().sort());
  const fails = [];
  for (const [u, bank] of Object.entries(B)) { assert.ok(bank.length >= 5, u + ' too short');
    const qs = new Set();
    for (const [, ar, en, right, wrongs] of bank) {
      if (!ar || !en) fails.push(`${u}: text`); if (qs.has(en)) fails.push(`${u}: repeated question "${en}"`); qs.add(en);
      const all = [right, ...wrongs];
      if (new Set(all).size !== all.length) fails.push(`${u}: duplicate choice in "${en}"`);
      if (!wrongs.length) fails.push(`${u}: no wrong answer "${en}"`);
      for (const c of all) { const [a, b] = c.split('|'); if (!(a && b && a.trim() && b.trim())) fails.push(`${u}: "${c}" lacks a language`); } } }
  assert.deepStrictEqual(fails, []);
});

test('levels draw from their units, plain choice questions only', () => {
  const want = { 1: ['cp', 'ct'], 2: ['cu', 'ci'], 3: ['ps', 'pd', 'pn'], 4: ['px', 'pa', 'pd', 'ci', 'cp'] };
  for (const l of [1, 2, 3, 4]) { const seen = new Set(); for (const q of draw(l, 600)) { assert.ok(!q.kind); assert.strictEqual(q.choices.filter(c => c.ok).length, 1); seen.add(q.key.split(':')[0]); }
    for (const p of seen) assert.ok(want[l].includes(p), `level ${l} produced ${p}`); for (const p of want[l]) assert.ok(seen.has(p), `level ${l} lacks ${p}`); }
});

test('school computing keywords are covered', () => {
  const t = JSON.stringify(J('CBANKS')).toLowerCase();
  for (const w of ['monitor', 'keyboard', 'mouse', 'system unit', 'desktop', 'laptop', 'tablet', 'smartwatch', 'input', 'output', 'speakers', 'printer', 'microphone', 'powerpoint', 'slide', 'title', 'design tab', 'theme', 'background', 'font', 'bold', 'animations tab', 'slide show', 'fly in', 'bounce', 'spin', 'new slide']) assert.ok(t.includes(w), w);
});

test('every curriculum topic carries a week', () => {
  const C = J('CURRICULUM'); const mine = Object.values(C).filter(e => e.subj === 'computing');
  assert.strictEqual(mine.length, 9); for (const e of mine) assert.ok(e.week && e.ar && e.en);
  assert.strictEqual(C['computing|Input and output devices'].week, 'W2');
});
