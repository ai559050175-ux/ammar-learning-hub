const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
test('every hero, picture and rank is reachable with the visible subjects', () => {
  const app = loadApp();
  const max = app.run('visibleSubjects().reduce((n,s)=>n+(GROUPS[s.id]||[s.id]).length*12,0)');
  assert.ok(max >= app.run('Math.max(...HEROES.map(h=>h.need))'), 'heroes');
  assert.ok(max >= app.run('Math.max(...PICS.map(p=>p.need))'), 'pictures');
  assert.ok(max >= app.run('RANK_AT[RANK_AT.length-1]'), 'ranks');
});
test('every GROUPS id is a real subject', () => {
  const app = loadApp();
  const ids = JSON.parse(app.run('JSON.stringify(Object.values(GROUPS).flat())'));
  const all = JSON.parse(app.run('JSON.stringify(ALLS.map(s=>s.id))'));
  assert.deepStrictEqual(ids.filter(i => !all.includes(i)), []);
});
