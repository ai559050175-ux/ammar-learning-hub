const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const app = loadApp(); seedRandom(app, 21);
const J = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const draw = (lvl, n) => Array.from({ length: n }, () => app.run(`GEN['pshe'][${lvl}]()`));
const UNITS = ['feelings', 'wellbeing', 'kindness', 'empathy', 'friendship', 'hygiene', 'health', 'resilience', 'rights'];

test('subject exists, visible, four bilingual levels', () => {
  assert.ok(J('visibleSubjects().map(s=>s.id)').includes('pshe'));
  const L = J("LVD['pshe']"); assert.strictEqual(L.length, 4); for (const l of L) assert.ok(l.ar && l.en);
  assert.deepStrictEqual(J("GROUPS['pshe']"), ['pshe']);
});

test('every bank entry: one right answer, no duplicates, both languages, nothing unkind offered as an action to copy', () => {
  const B = J('PBANKS'); assert.deepStrictEqual(Object.keys(B).sort(), UNITS.slice().sort());
  const fails = [], harsh = /\b(hit|bite|punch|kick|hurt him)\b|اضرب|أضرب|أعضّ/i;
  for (const [u, bank] of Object.entries(B)) { assert.ok(bank.length >= 4, u + ' too short');
    for (const [, ar, en, right, wrongs] of bank) {
      if (!ar || !en) fails.push(`${u}: text`); const all = [right, ...wrongs];
      if (new Set(all).size !== all.length) fails.push(`${u}: duplicate "${en}"`);
      if (!wrongs.length) fails.push(`${u}: no wrong "${en}"`);
      for (const c of all) { const [a, b] = c.split('|'); if (!(a && b && a.trim() && b.trim())) fails.push(`${u}: "${c}" lacks a language`); if (harsh.test(c)) fails.push(`${u}: harsh wording "${c}"`); } } }
  assert.deepStrictEqual(fails, []);
});

test('levels draw from their units, plain choice questions only', () => {
  const want = { 1: ['qf', 'qw'], 2: ['qk', 'qe', 'qd'], 3: ['qh', 'qs'], 4: ['qz', 'qg', 'qf', 'qk', 'qh'] };
  for (const l of [1, 2, 3, 4]) { const seen = new Set(); for (const q of draw(l, 600)) { assert.ok(!q.kind); assert.strictEqual(q.choices.filter(c => c.ok).length, 1); seen.add(q.key.split(':')[0]); }
    for (const p of seen) assert.ok(want[l].includes(p), `level ${l} produced ${p}`); if (l < 4) for (const p of want[l]) assert.ok(seen.has(p), `level ${l} lacks ${p}`); }
});

test('the five ways to wellbeing and the school keywords are covered', () => {
  const t = JSON.stringify(J('PBANKS'));
  for (const w of ['Connect', 'Be active', 'Keep learning', 'Take notice', 'Show kindness', 'germs', 'resilience', 'empathy', 'happy', 'calm']) assert.ok(t.toLowerCase().includes(w.toLowerCase()), w);
});
