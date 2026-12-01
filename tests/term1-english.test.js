const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const app = loadApp(); seedRandom(app, 88);
const J = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const draw = (lvl, n) => Array.from({ length: n }, () => app.run(`GEN['english'][${lvl}]()`));
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

test('english is rebuilt: four bilingual levels, legacy phonics generators and data are gone', () => {
  const L = J("LVD['english']"); assert.strictEqual(L.length, 4); for (const l of L) assert.ok(l.ar && l.en);
  for (const g of ['eng1', 'eng2', 'eng3', 'eng4', 'DIG', 'VOW', 'TRICKY', 'PATTERNS', 'TWRONG', 'DIG_A_OK', 'VOW_A_OK']) assert.strictEqual(app.run(`typeof ${g}`), 'undefined', g);
  assert.deepStrictEqual(J("GROUPS['english']"), ['english', 'punct']);
});

test('every bank entry is well formed (one right answer, no duplicates, both languages)', () => {
  const B = J('EBANKS'); assert.deepStrictEqual(Object.keys(B).sort(), ['postcard', 'recount', 'story', 'time']);
  const fails = [];
  for (const [u, bank] of Object.entries(B)) { assert.ok(bank.length >= 6, u);
    for (const [, ar, en, right, wrongs] of bank) {
      if (!ar || !en) fails.push(`${u}: text`); const all = [right, ...wrongs];
      if (new Set(all).size !== all.length) fails.push(`${u}: duplicate in "${en}"`);
      if (!wrongs.length) fails.push(`${u}: no wrong answer "${en}"`);
      for (const c of all) { const [a, b] = c.split('|'); if (!(a && b && a.trim() && b.trim())) fails.push(`${u}: "${c}" lacks a language`); } } }
  assert.deepStrictEqual(fails, []);
});

test('days of the week table and day questions are right', () => {
  assert.deepStrictEqual(J('EDAYS'), DAYS);
  let n = 0;
  for (const q of draw(3, 900)) if (q.chk && q.chk.kind === 'day') { n++; const i = DAYS.indexOf(q.chk.day), want = DAYS[(i + (q.chk.dir === 'after' ? 1 : 6)) % 7]; assert.strictEqual(q.chk.answer, want); assert.ok(!q.chk.wrong.includes(want)); }
  assert.ok(n > 80);
});

test('past tense table: the past form differs and questions match it', () => {
  const V = J('EVERBS'); assert.ok(V.length >= 10);
  for (const [pres, past] of V) assert.notStrictEqual(pres, past);
  const table = Object.fromEntries(V); for (const must of [['go', 'went'], ['see', 'saw'], ['eat', 'ate'], ['swim', 'swam'], ['play', 'played']]) assert.strictEqual(table[must[0]], must[1]);
  let n = 0;
  for (const q of draw(3, 900)) if (q.chk && q.chk.kind === 'past') { n++; assert.strictEqual(table[q.chk.verb], q.chk.answer); assert.ok(!q.chk.wrong.includes(q.chk.answer)); }
  assert.ok(n > 80);
});

test('time words and sentence order: first starts with First, last with Finally', () => {
  let n = 0;
  for (const q of draw(2, 900)) if (q.chk && q.chk.kind === 'order') { n++; const o = q.chk.order; assert.ok(/^First/.test(o[0])); assert.ok(/^Finally/.test(o[o.length - 1])); assert.strictEqual(q.chk.which === 'first' ? o[0] : o[o.length - 1], q.chk.answer); assert.ok(!q.chk.wrong.includes(q.chk.answer)); }
  assert.ok(n > 80);
});

test('levels draw only from their units and give plain choice questions', () => {
  const want = { 1: ['es'], 2: ['et', 'eo'], 3: ['ep', 'ed', 'ey'], 4: ['ec', 'ef', 'er'] };
  for (const l of [1, 2, 3, 4]) { const seen = new Set(); for (const q of draw(l, 700)) { assert.ok(!q.kind); assert.strictEqual(q.choices.filter(c => c.ok).length, 1); seen.add(q.key.split(':')[0]); }
    for (const p of seen) assert.ok(want[l].includes(p), `level ${l} produced ${p}`); for (const p of want[l]) assert.ok(seen.has(p), `level ${l} lacks ${p}`); }
});

test('postcard parts and recount features match the school vocabulary', () => {
  const t = JSON.stringify(J('EBANKS.postcard'));
  for (const w of ['greeting', 'message', 'closing', 'address']) assert.ok(t.includes(w), w);
  const r = JSON.stringify(J('EBANKS.recount')); for (const w of ['capital letter', 'full stop', 'past tense']) assert.ok(r.includes(w), w);
});
