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

test('batch 2: six star-gated pictures follow the free ones with rising needs', () => {
  const ids = PICS.map(p => p.id);
  assert.deepStrictEqual(ids, ['police-car', 'ambulance', 'helicopter', 'k9-dog', 'fish', 'flower', 'police-motorbike', 'army-truck', 'tank', 'jet', 'police-station', 'hospital']);
  const need = Object.fromEntries(PICS.map(p => [p.id, p.need]));
  assert.deepStrictEqual([need['police-motorbike'], need['army-truck'], need.tank, need.jet, need['police-station'], need.hospital], [5, 12, 20, 30, 45, 60]);
  for (let i = 1; i < PICS.length; i++) assert.ok(PICS[i].need >= PICS[i - 1].need, 'needs never go down');
  const groups = Object.fromEntries(PICS.map(p => [p.id, p.group]));
  for (const id of ['police-motorbike', 'army-truck', 'tank', 'jet']) assert.strictEqual(groups[id], 'hero', id);
  for (const id of ['police-station', 'hospital']) assert.strictEqual(groups[id], 'scene', id);
  for (const p of PICS) assert.ok(p.n >= 12 && p.n <= 50, `${p.id} has ${p.n} regions`);
  assert.ok(PICS.some(p => p.need > 0 && p.need < 10), 'a goal appears within the first mission');
  const t = Object.fromEntries(PICS.map(p => [p.id, p.t]));
  assert.deepStrictEqual(t['police-motorbike'], { ar: 'دراجة الشرطة', en: 'Police motorbike' });
  assert.deepStrictEqual(t['army-truck'], { ar: 'شاحنة الجيش', en: 'Army truck' });
  assert.deepStrictEqual(t.tank, { ar: 'دبابة الجيش', en: 'Army tank' });
  assert.deepStrictEqual(t.jet, { ar: 'طائرة حربية', en: 'Fighter jet' });
  assert.deepStrictEqual(t['police-station'], { ar: 'مركز الشرطة', en: 'Police station' });
  assert.deepStrictEqual(t.hospital, { ar: 'المستشفى وسيارة الإسعاف', en: 'Hospital and ambulance' });
});
