/* Collects every English string the app can ask the speaker to say (run: node tools/collect-speech.js > tools/speech-list.json). */
const { loadApp } = require('../tests/helpers/load-app');
const app = loadApp();
app.run('Math.random=(function(){let s=7;return function(){s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296}})()');
const texts = new Set();
const add = t => { if (typeof t === 'string' && t.trim() && /^[\x20-\x7e’‘“”–—…]+$/.test(t)) texts.add(t.trim()); };
const word = /^[a-z' -]+$/i;
const subjects = JSON.parse(app.run('JSON.stringify(ALLS.map(s=>s.id).filter(id=>GEN[id]&&GEN[id].length>1))'));
for (const id of subjects) for (let l = 1; l <= 4; l++) {
  if (!app.run(`typeof GEN['${id}'][${l}]==='function'`)) continue;
  for (let i = 0; i < 2500; i++) {
    const q = app.run(`GEN['${id}'][${l}]()`);
    if (q.speak && /^en/i.test(q.speak.l)) add(q.speak.t);
    if (q.kind === 'spell') { add(q.say); add(q.word); }
    const rev = q.rev; if (rev) { add(rev.n); String(rev.a || '').split(' + ').forEach(w => word.test(w) && add(w)); }
    for (const p of q.pairs || []) if (p.rev) { add(p.rev.n); String(p.rev.a || '').split(' + ').forEach(w => word.test(w) && add(w)); }
  }
}
for (const t of app.run('slcAllSpeech()')) add(t);
for (const w of ['wood', 'metal', 'plastic', 'glass']) add(w);
process.stdout.write(JSON.stringify([...texts].sort(), null, 0));
