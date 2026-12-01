const test = require('node:test'), assert = require('node:assert');
const fs = require('fs'), path = require('path');
const { loadApp } = require('./helpers/load-app');
const fixture = JSON.parse(fs.readFileSync(path.join(__dirname, 'fixtures', 'state-v1.json'), 'utf8'));
const J = (app, code) => JSON.parse(app.run(`JSON.stringify(${code})`));
const jpeg = n => 'data:image/jpeg;base64,' + 'A'.repeat(n);

test('cropRect centres the biggest square', () => {
  const app = loadApp();
  assert.deepStrictEqual(J(app, 'cropRect(4000,3000,1,0.5,0.5)'), { sx: 500, sy: 0, sw: 3000, sh: 3000 });
});
test('cropRect zoom shrinks the square and stays inside the image', () => {
  const app = loadApp();
  const r = J(app, 'cropRect(3000,4000,2,0.5,0.9)');
  assert.strictEqual(r.sw, 1500); assert.ok(r.sy + r.sh <= 4000);
});
test('cropRect is always a square inside the image (random + edge inputs)', () => {
  const app = loadApp();
  const cases = [[800, 600], [600, 800], [1200, 1600], [500, 500], [4000, 3000]];
  for (const [w, h] of cases) for (let i = 0; i < 200; i++) {
    const z = 1 + Math.random() * 3, cx = [0, 1, Math.random()][i % 3], cy = [0, 1, Math.random()][(i + 1) % 3];
    const r = J(app, `cropRect(${w},${h},${z},${cx},${cy})`);
    assert.strictEqual(r.sw, r.sh);
    assert.ok(r.sx >= 0 && r.sy >= 0 && r.sx + r.sw <= w + 1e-6 && r.sy + r.sh <= h + 1e-6, JSON.stringify([w, h, z, cx, cy, r]));
  }
});
test('cropRect clamps absurd zoom and centre', () => {
  const app = loadApp();
  for (const code of ['cropRect(800,600,0.2,0.5,0.5)', 'cropRect(800,600,NaN,0.5,0.5)', 'cropRect(800,600,2,-3,9)']) {
    const r = J(app, code);
    assert.ok(r.sw > 0 && r.sx >= 0 && r.sy >= 0 && r.sx + r.sw <= 800 && r.sy + r.sh <= 600, code);
  }
});

test('saveProfilePhoto rejects wrong type and oversize, keeps the previous photo', () => {
  const app = loadApp();
  assert.strictEqual(app.run(`saveProfilePhoto(${JSON.stringify(jpeg(100))})`), true);
  assert.strictEqual(app.run('saveProfilePhoto("data:text/html;base64,AAA")'), false);
  assert.strictEqual(app.run(`saveProfilePhoto(${JSON.stringify(jpeg(250000))})`), false);
  assert.strictEqual(app.run('saveProfilePhoto(42)'), false);
  assert.strictEqual(app.run('loadProfilePhoto()'), jpeg(100));
});
test('saveProfilePhoto returns false when storage throws', () => {
  const app = loadApp();
  app.run('const _si=localStorage.setItem;localStorage.setItem=()=>{throw new Error("quota")}');
  assert.strictEqual(app.run(`saveProfilePhoto(${JSON.stringify(jpeg(100))})`), false);
});
test('loadProfilePhoto ignores garbage and clearProfilePhoto removes', () => {
  const app = loadApp();
  app.run('localStorage.setItem("ammar_photo_v1","not a photo")');
  assert.strictEqual(app.run('loadProfilePhoto()'), null);
  app.run(`saveProfilePhoto(${JSON.stringify(jpeg(50))})`);
  app.run('clearProfilePhoto()');
  assert.strictEqual(app.run('loadProfilePhoto()'), null);
});
test('the photo is stored outside the progress state and the backup code', () => {
  const app = loadApp({ storage: fixture });
  app.run(`saveProfilePhoto(${JSON.stringify(jpeg(80))})`);
  assert.ok(!app.run('JSON.stringify(state)').includes('image/jpeg'));
  assert.ok(!Buffer.from(app.run('mkCode()').slice(7), 'base64').toString('utf8').includes('image/jpeg'));
});

test('rankIdx thresholds and bad input', () => {
  const app = loadApp();
  assert.deepStrictEqual(J(app, '[0,11,12,35,36,71,72,500].map(rankIdx)'), [0, 0, 1, 1, 2, 2, 3, 3]);
  assert.deepStrictEqual(J(app, '[NaN,-5,Infinity,"x",null,undefined].map(rankIdx)'), [0, 0, 0, 0, 0, 0]);
});
test('rankProgress reports next rank and percent', () => {
  const app = loadApp();
  assert.deepStrictEqual(J(app, 'rankProgress(12)'), { idx: 1, next: 36, pct: 0 });
  assert.deepStrictEqual(J(app, 'rankProgress(24)'), { idx: 1, next: 36, pct: 50 });
  assert.deepStrictEqual(J(app, 'rankProgress(72)'), { idx: 3, next: null, pct: 100 });
  assert.deepStrictEqual(J(app, 'rankProgress(0)'), { idx: 0, next: 12, pct: 0 });
  const p = J(app, 'rankProgress(NaN)'); assert.strictEqual(p.idx, 0);
});

test('visibleSubjects hides Arabic and Quran but their stars still count', () => {
  const app = loadApp({ storage: { ...fixture, prog: { ...fixture.prog, arabic: { 1: { stars: 3, plays: 1 } }, quran: { 2: { stars: 2, plays: 1 } } } } });
  assert.deepStrictEqual(J(app, 'visibleSubjects().map(s=>s.id)'), ['math', 'phonics', 'english', 'science', 'humanities', 'pshe', 'computing']);
  assert.strictEqual(app.run('totalStars()'), 15 + 3 + 2);
});
