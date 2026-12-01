const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const app = loadApp(); seedRandom(app, 31);
const J = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const draw = (lvl, n) => Array.from({ length: n }, () => app.run(`GEN['humanities'][${lvl}]()`));
const UNITS = ['family', 'air', 'water', 'weather', 'rocks', 'soil', 'uae', 'rashid', 'shopping'];

test('subject exists, is visible and has four bilingual levels', () => {
  assert.ok(app.run("ALLS.some(s=>s.id==='humanities')"));
  assert.ok(J('visibleSubjects().map(s=>s.id)').includes('humanities'));
  const L = J("LVD['humanities']"); assert.strictEqual(L.length, 4); for (const l of L) assert.ok(l.ar && l.en);
  assert.deepStrictEqual(J("GROUPS['humanities']"), ['humanities']);
});

test('every bank entry is well formed: one right answer, no duplicate choices, Arabic and English everywhere', () => {
  const B = J('HBANKS'); assert.deepStrictEqual(Object.keys(B).sort(), UNITS.slice().sort());
  const fails = [];
  for (const [u, bank] of Object.entries(B)) {
    assert.ok(bank.length >= 6, u + ' has too few questions');
    for (const e of bank) {
      const [emoji, ar, en, right, wrongs] = e;
      if (!ar || !en) fails.push(`${u}: missing question text`);
      const all = [right, ...wrongs];
      if (new Set(all).size !== all.length) fails.push(`${u}: duplicate choice in "${en}"`);
      if (wrongs.length < 1) fails.push(`${u}: needs a wrong answer "${en}"`);
      for (const c of all) { const [a, b] = c.split('|'); if (!a || !b || !a.trim() || !b.trim()) fails.push(`${u}: choice without both languages "${c}" in "${en}"`); }
    }
  }
  assert.deepStrictEqual(fails, []);
});

test('classification tables are consistent', () => {
  const water = J('HWATER'), rocks = J('HROCKS');
  assert.ok(water.natural.length >= 4 && water.human.length >= 4);
  assert.deepStrictEqual(water.natural.filter(n => water.human.some(h => h[2] === n[2])), []);
  for (const w of ['Ocean', 'River', 'Rain']) assert.ok(water.natural.some(n => n[2] === w), w);
  for (const w of ['Tap', 'Swimming pool']) assert.ok(water.human.some(n => n[2] === w), w);
  assert.ok(rocks.rock.length >= 2 && rocks.notRock.length >= 4);
  const clothes = J('HCLOTHES');
  assert.deepStrictEqual(Object.keys(clothes).sort(), ['cold', 'rainy', 'sunny']);
  const names = Object.values(clothes).flat().map(c => c[2]); assert.strictEqual(new Set(names).size, names.length);
});

test('levels draw from the right units and only plain choice questions', () => {
  const want = { 1: ['hf', 'ha'], 2: ['hw', 'hn', 'hm', 'hc'], 3: ['hk', 'hr', 'hs'], 4: ['hu', 'hr2', 'hsr', 'hsh'] };
  for (const l of [1, 2, 3, 4]) {
    const seen = new Set(); for (const q of draw(l, 600)) { assert.ok(!q.kind); assert.strictEqual(q.choices.filter(c => c.ok).length, 1); seen.add(q.key.split(':')[0]); }
    for (const p of seen) assert.ok(want[l].includes(p), `level ${l} produced unexpected ${p}`);
    if (l !== 4) assert.ok(want[l].every(p => seen.has(p)), `level ${l} missing some of ${want[l]}: ${[...seen]}`);
  }
});

test('legacy weather-and-plants group is gone; school feedback card points to humanities', () => {
  assert.strictEqual(app.run("ALLS.some(s=>s.id==='wthr')"), false);
  assert.strictEqual(app.run("typeof WN"), 'undefined');
  assert.ok(app.run("FOCUS.some(f=>f.id==='humanities')"));
});

test('no question mentions topics outside the Term 1 humanities decks', () => {
  const banned = /seasons?\b|autumn|spring|summer|winter|plant parts|roots|leaves|apples|cotton plant/i;
  for (const lang of ['ar', 'en']) {
    app.run(`state.lang='${lang}'`);
    for (const l of [1, 2, 3, 4]) for (const q of draw(l, 300)) {
      const t = typeof q.title === 'string' ? q.title : q.title.en;
      assert.ok(!banned.test(t), t);
    }
  }
});
