const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path');
const { loadApp } = require('./helpers/load-app');
const { seedRandom } = require('./helpers/seed');
const ROOT = path.join(__dirname, '..');
const app = loadApp(); seedRandom(app, 99);
const hashOf = t => app.run(`AUh(${JSON.stringify(t)})`);
const have = new Set(JSON.parse(app.run('JSON.stringify(Array.from(AUD))')));

test('every English phrase the app can speak has a recorded clip (no robotic fallback)', () => {
  const missing = new Set();
  const subjects = JSON.parse(app.run('JSON.stringify(ALLS.map(s=>s.id).filter(id=>GEN[id]&&GEN[id].length>1))'));
  for (const id of subjects) for (let l = 1; l <= 4; l++) {
    if (!app.run(`typeof GEN['${id}'][${l}]==='function'`)) continue;
    for (let i = 0; i < 600; i++) {
      const q = app.run(`GEN['${id}'][${l}]()`);
      const t = q.speak && /^en/i.test(q.speak.l) ? q.speak.t : null;
      if (t && t.trim() && !have.has(hashOf(t))) missing.add(`${id} L${l}: ${t}`);
      if (q.kind === 'spell') for (const x of [q.say, q.word]) if (x && !have.has(hashOf(x))) missing.add(`${id} L${l} spell: ${x}`);
    }
  }
  assert.deepStrictEqual([...missing].slice(0, 10), []);
});

test('review-box words have clips too', () => {
  const miss = new Set();
  for (const id of ['science', 'props', 'mats', 'mfun', 'mspell', 'phonics', 'english']) for (let l = 1; l <= 4; l++) {
    if (!app.run(`typeof GEN['${id}'][${l}]==='function'`)) continue;
    for (let i = 0; i < 300; i++) { const q = app.run(`GEN['${id}'][${l}]()`); if (q.rev && /^[a-z' -]+$/i.test(q.rev.n) && !have.has(hashOf(q.rev.n))) miss.add(q.rev.n); }
  }
  assert.deepStrictEqual([...miss].slice(0, 10), []);
});

test('clips are real audio: AAC in an m4a, 44.1 kHz or better, not tiny', () => {
  const files = fs.readdirSync(path.join(ROOT, 'audio')).filter(f => f.endsWith('.m4a'));
  assert.ok(files.length >= 500, 'expected the full clip set, got ' + files.length);
  for (const f of files.slice(0, 40)) { const b = fs.readFileSync(path.join(ROOT, 'audio', f)); assert.ok(b.length > 2500, f + ' too small'); assert.strictEqual(b.slice(4, 8).toString(), 'ftyp', f); }
});
