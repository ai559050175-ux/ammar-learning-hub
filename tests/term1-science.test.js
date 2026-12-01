const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const app = loadApp(); seedRandom(app, 77);
const J = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const resolve = h => (typeof h === 'function' ? h() : h);
const draw = (subj, lvl, n) => Array.from({ length: n }, () => app.run(`GEN['${subj}'][${lvl}]()`));

test('fact tables: five groups, every animal in exactly one, all vertebrates; invertebrates separate', () => {
  const groups = Object.keys(J('SGROUPS')); assert.deepStrictEqual(groups.sort(), ['amphibian', 'bird', 'fish', 'mammal', 'reptile']);
  const animals = J('SANIMALS'), names = animals.map(a => a[2]);
  assert.strictEqual(new Set(names).size, names.length);
  for (const g of groups) assert.ok(animals.filter(a => a[3] === g).length >= 3, g);
  for (const a of animals) assert.ok(groups.includes(a[3]), a[2]);
  const vert = J('VERTS').map(a => a[2]), inv = J('INVERTS').map(a => a[2]);
  for (const n of names) assert.ok(vert.includes(n), n + ' must be a vertebrate');
  for (const n of inv) assert.ok(!vert.includes(n) && !names.includes(n), n + ' is an invertebrate');
  for (const must of ['Dog', 'Monkey', 'Bat', 'Fish', 'Eagle', 'Human', 'Dinosaur']) assert.ok(vert.includes(must), must);
  for (const must of ['Spider', 'Octopus', 'Butterfly', 'Ant', 'Starfish', 'Worm', 'Jellyfish', 'Snail']) assert.ok(inv.includes(must), must);
});

test('level 1 asks the five animal groups and every answer matches the fact table', () => {
  const groupOf = J('Object.fromEntries(SANIMALS.map(a=>[a[2],a[3]]))');
  const prefixes = new Set();
  for (const q of draw('science', 1, 800)) {
    prefixes.add(q.key.split(':')[0]);
    assert.ok(q.chk, 'question carries its fact for checking'); 
    if (q.chk.kind === 'group-of') assert.strictEqual(groupOf[q.chk.animal], q.chk.group);
    if (q.chk.kind === 'animal-in-group') {
      assert.strictEqual(groupOf[q.chk.animal], q.chk.group);
      for (const w of q.chk.wrong) assert.notStrictEqual(groupOf[w], q.chk.group, `${w} is wrongly offered for ${q.chk.group}`);
    }
  }
  assert.deepStrictEqual([...prefixes].sort(), ['af', 'ag', 'ai']);
});

test('level 2: vertebrate or invertebrate is always right per the tables', () => {
  const vert = new Set(J('VERTS').map(a => a[2])), inv = new Set(J('INVERTS').map(a => a[2]));
  let n = 0;
  for (const q of draw('science', 2, 800)) {
    if (q.chk && q.chk.kind === 'vert-or-invert') { n++; assert.strictEqual(q.chk.answer === 'vertebrate', vert.has(q.chk.animal)); assert.strictEqual(q.chk.answer === 'invertebrate', inv.has(q.chk.animal)); }
  }
  assert.ok(n > 100);
});

test('level 3: objects and materials; the material named is right and never also a distractor', () => {
  const table = J('Object.fromEntries(SOBJECTS.map(o=>[o[2],o[3]]))');
  let n = 0;
  for (const q of draw('science', 3, 800)) {
    if (q.chk && q.chk.kind === 'made-of') { n++; assert.strictEqual(table[q.chk.object], q.chk.material); assert.ok(!q.chk.wrong.includes(q.chk.material)); }
  }
  assert.ok(n > 100);
});

test('properties dataset is consistent: no item has both opposites, each pair is opposite', () => {
  const items = J('PI'), pair = J('PAIR');
  for (const [a, b] of Object.entries(pair)) assert.strictEqual(pair[b], a);
  for (const it of items) {
    for (const w of it.T) { assert.ok(!it.F.includes(w), `${it.n}: ${w} both true and false`); if (pair[w]) assert.ok(!it.T.includes(pair[w]), `${it.n}: ${w} and ${pair[w]}`); }
  }
  const have = new Set(items.flatMap(i => i.T));
  for (const w of ['hard', 'soft', 'rough', 'smooth', 'flexible', 'rigid', 'shiny', 'dull', 'weak', 'strong', 'waterproof', 'absorbent']) assert.ok(have.has(w), w);
  const school = { shiny: ['coin', 'key', 'ring', 'glass window'], dull: ['pebble', 'brick', 'cardboard box'], waterproof: ['raincoat', 'umbrella'], absorbent: ['sponge', 'tissue paper'] };
  for (const [w, names] of Object.entries(school)) for (const nm of names) assert.ok(items.find(i => i.n === nm && i.T.includes(w)), `${nm} should be ${w}`);
});

test('level 4 asks properties; props lab uses the school words', () => {
  const words = new Set(J('PROPWORDS'));
  for (const w of ['hard', 'soft', 'rough', 'smooth', 'flexible', 'rigid', 'shiny', 'dull', 'weak', 'strong', 'stretchy', 'bendy', 'waterproof', 'absorbent']) assert.ok(words.has(w), w);
  for (const q of draw('science', 4, 400)) assert.ok(!q.kind);
  for (let l = 1; l <= 4; l++) for (const q of draw('props', l, 300)) assert.ok(q.choices && q.choices.filter(c => c.ok).length === 1);
});

test('legacy science is gone and level names are bilingual', () => {
  for (const g of ['sci1', 'sci2', 'sci3', 'sci4', 'ANIMALS', 'DIETS', 'SCI3', 'SCI4', 'EGG', 'NOEGG']) assert.strictEqual(app.run(`typeof ${g}`), 'undefined', g);
  for (const s of ['science', 'props']) { const L = J(`LVD['${s}']`); assert.strictEqual(L.length, 4); for (const l of L) assert.ok(l.ar && l.en); }
});

test('every science answer has Arabic and English text', () => {
  for (const lang of ['ar', 'en']) {
    app.run(`state.lang='${lang}'`);
    for (const s of ['science', 'props', 'body']) for (let l = 1; l <= 4; l++) for (const q of draw(s, l, 120)) {
      const t = typeof q.title === 'string' ? q.title : q.title[lang]; assert.ok(t && t.trim(), `${s} L${l} title`);
      for (const c of q.choices || []) assert.ok(String(resolve(c.h)).replace(/<[^>]*>/g, '').trim().length > 0, `${s} L${l} empty choice`);
    }
  }
});
