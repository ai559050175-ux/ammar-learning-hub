const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const J = (app, code) => JSON.parse(app.run(`JSON.stringify(${code})`));
const app = loadApp();
const PICS = J(app, 'PICS.map(p=>({id:p.id,need:p.need,group:p.group,n:p.regions.length,t:p.title}))');

test('batch 1: six always-open pictures in order', () => {
  const free = PICS.filter(p => p.need === 0);
  assert.deepStrictEqual(free.map(p => p.id), ['police-car', 'ambulance', 'helicopter', 'k9-dog', 'fish', 'flower']);
  assert.ok(!PICS.some(p => p.id === 'starter-square'));
  for (const p of free) { assert.strictEqual(p.group, 'free'); assert.ok(p.n >= 12 && p.n <= 40, `${p.id} has ${p.n} regions`); }
  const t = Object.fromEntries(PICS.map(p => [p.id, p.t]));
  assert.deepStrictEqual(t['police-car'], { ar: 'سيارة الشرطة', en: 'Police car' });
  assert.deepStrictEqual(t['ambulance'], { ar: 'سيارة الإسعاف', en: 'Ambulance' });
  assert.deepStrictEqual(t['helicopter'], { ar: 'طائرة الشرطة المروحية', en: 'Police helicopter' });
  assert.deepStrictEqual(t['k9-dog'], { ar: 'كلب الشرطة', en: 'Police dog' });
  assert.deepStrictEqual(t['fish'], { ar: 'السمكة', en: 'Fish' });
  assert.deepStrictEqual(t['flower'], { ar: 'الوردة', en: 'Flower' });
});
