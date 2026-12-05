const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const app = loadApp();
const J = code => JSON.parse(app.run(`JSON.stringify(${code})`));

test('ten cards, each with sentences, keywords and a question', () => {
  const c = J('SLC_CARDS'); assert.strictEqual(c.length, 10);
  for (const x of c) { assert.ok(x.id && x.e && x.ar && x.en); assert.ok(x.q.ar && x.q.en && x.q.a); assert.ok(x.keys.length >= 3); }
});

test('every sentence is plain printable English and fits a clip', () => {
  for (const t of J('slcAllSpeech()')) assert.match(t, /^[\x20-\x7e]+$/, t);
});

test('every variant sentence has a voice clip', () => {
  const missing = J('slcAllSpeech().filter(t=>!AUD.has(AUh(t)))');
  assert.deepStrictEqual(missing, []);
});

test('cardboard is the default and is described as not waterproof', () => {
  assert.strictEqual(J("slcSents(SLC_CARDS.find(c=>c.id==='roof')).join(' ')").includes('cardboard'), true);
  assert.ok(J("slcSents(SLC_CARDS.find(c=>c.id==='roof')).join(' ')").includes('not waterproof'));
});

test('choosing a material changes the sentences', () => {
  app.run("state.slc={n:{},r:{},ed:{},ch:{roof:'plastic'},rec:{}}");
  assert.ok(J("slcSents(SLC_CARDS.find(c=>c.id==='roof')).join(' ')").includes('plastic roof'));
  app.run('delete state.slc');
});

test('screens render and the home button exists', () => {
  app.run('renderHome()'); assert.ok(app.run("document.querySelector('#app').innerHTML").includes('data-act="slc"'));
  app.run('renderSLC()'); app.run('renderSLCModel()'); for (let i = 0; i < 10; i++) app.run(`renderSLCCard(${i})`);
});
