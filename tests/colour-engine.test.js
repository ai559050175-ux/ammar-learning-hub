const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const J = (app, code) => JSON.parse(app.run(`JSON.stringify(${code})`));
const ID = 'test-pic';
const REG = ['b1', 'b2', 'b3', 'b4', 'b5', 'b6'];
/* a small fixture picture, so these tests do not depend on the real artwork */
const FIX = "PICS.push({id:'test-pic',need:0,group:'free',title:{ar:'ت',en:'T'},vb:[400,300],regions:[" + REG.map((r, i) => `{id:'${r}',t:'rect',x:${20 + (i % 3) * 130},y:${20 + Math.floor(i / 3) * 140},w:100,h:100}`).join(',') + "],lines:[]})";
const mk = () => { const a = loadApp(); a.run(FIX); a.run('colLoad()'); return a; };
const paint = (app, r, c) => app.run(`colPaint('${ID}','${r}',${JSON.stringify(c)})`);
const prog = app => J(app, `colProgress(colPic('test-pic'))`);

test('paint, erase and undo ladder', () => {
  const app = mk();
  assert.strictEqual(paint(app, REG[0], '#ff6b6b'), true); assert.strictEqual(paint(app, REG[1], '#4d9bff'), true);
  assert.deepStrictEqual(prog(app), { done: 2, total: 6 });
  assert.strictEqual(app.run(`colUndo('${ID}')`), true); assert.deepStrictEqual(prog(app), { done: 1, total: 6 });
  assert.strictEqual(app.run(`colUndo('${ID}')`), true); assert.deepStrictEqual(prog(app), { done: 0, total: 6 });
  assert.strictEqual(app.run(`colUndo('${ID}')`), false); assert.deepStrictEqual(prog(app), { done: 0, total: 6 });
  paint(app, REG[0], '#ff6b6b'); assert.strictEqual(paint(app, REG[0], '#ffffff'), true);
  assert.deepStrictEqual(prog(app), { done: 0, total: 6 });
  assert.strictEqual(app.run(`colUndo('${ID}')`), true); assert.deepStrictEqual(prog(app), { done: 1, total: 6 });
});

test('colPaint refuses unknown pictures, regions and non-palette colours, changing nothing', () => {
  const app = mk();
  for (const c of ['red', 'red;background:url(x)', '#FF0000', 42, null, '#123456']) assert.strictEqual(paint(app, REG[0], c), false, String(c));
  assert.strictEqual(app.run(`colPaint('nope','${REG[0]}','#ff6b6b')`), false);
  assert.strictEqual(app.run(`colPaint('${ID}','zzz','#ff6b6b')`), false);
  assert.deepStrictEqual(prog(app), { done: 0, total: 6 });
});

test('same colour repaint adds no history; history is capped at 100', () => {
  const app = mk();
  paint(app, REG[0], '#ff6b6b'); paint(app, REG[0], '#ff6b6b');
  assert.strictEqual(app.run(`colUndo('${ID}')`), true); assert.strictEqual(app.run(`colUndo('${ID}')`), false);
  for (let i = 0; i < 150; i++) paint(app, REG[0], i % 2 ? '#ff6b6b' : '#4d9bff');
  let n = 0; while (app.run(`colUndo('${ID}')`)) n++;
  assert.strictEqual(n, 100);
});

test('completion fires once, erasing un-completes, clear is per picture', () => {
  const app = mk();
  app.run(`PICS.push(Object.assign({}, colPic('test-pic'), {id:'other-pic'}))`);
  REG.slice(0, 5).forEach(r => paint(app, r, '#ff6b6b'));
  assert.strictEqual(app.run("colComplete(colPic('test-pic'))"), false);
  paint(app, REG[5], '#ff6b6b');
  assert.strictEqual(app.run("colComplete(colPic('test-pic'))"), true);
  assert.strictEqual(app.run(`colMarkDone('${ID}')`), true); assert.strictEqual(app.run(`colMarkDone('${ID}')`), false);
  paint(app, REG[5], '#ffffff'); assert.strictEqual(app.run("colComplete(colPic('test-pic'))"), false);
  assert.strictEqual(app.run(`colMarkDone('${ID}')`), false);
  paint(app, REG[5], '#ff6b6b');
  app.run(`colPaint('other-pic','${REG[0]}','#4d9bff')`);
  app.run(`colClear('${ID}')`);
  assert.deepStrictEqual(prog(app), { done: 0, total: 6 });
  assert.strictEqual(app.run(`!!COLS.done['${ID}']`), false);
  assert.strictEqual(app.run(`Object.keys(COLS.fills['other-pic']||{}).length`), 1);
  assert.strictEqual(app.run(`colUndo('${ID}')`), false);
});

test('storage round trip keeps fills and done', () => {
  const app = mk();
  REG.forEach(r => paint(app, r, '#34d399')); app.run(`colMarkDone('${ID}')`);
  const raw = app.run('localStorage.getItem("ammar_col_v1")');
  const other = mk(); other.run(`localStorage.setItem("ammar_col_v1",${JSON.stringify(raw)});colLoad()`);
  assert.deepStrictEqual(prog(other), { done: 6, total: 6 });
  assert.strictEqual(other.run(`!!COLS.done['${ID}']`), true);
});

test('corrupt colour storage is dropped without throwing (Review Focus 1)', () => {
  const bad = ['{bad', 'null', '[]', '"x"', '{"fills":"x"}', '{"fills":{"nope":{"a":"#ff6b6b"}}}', '{"fills":{"test-pic":null}}', '{"done":5}',
    JSON.stringify({ fills: { [ID]: { zzz: '#ff6b6b', b1: 'red;background:url(x)', b2: '#ffffff', b3: '#FF6B6B', b4: '#ff6b6b' } }, done: { [ID]: true, nope: true } })];
  for (const raw of bad) {
    const app = mk(); app.run(`localStorage.setItem("ammar_col_v1",${JSON.stringify(raw)});colLoad()`);
    const fills = J(app, 'COLS.fills'), all = Object.values(fills).flatMap(o => Object.values(o));
    for (const c of all) assert.ok(J(app, `PALETTE.some(p=>p.hex==='${c}')`) && c !== '#ffffff', raw + ' -> ' + c);
    assert.ok(!app.run(`!!COLS.done['nope']`));
  }
  const app = mk(); app.run(`localStorage.setItem("ammar_col_v1",${JSON.stringify(bad[8])});colLoad()`);
  assert.deepStrictEqual(J(app, `COLS.fills['${ID}']`), { b4: '#ff6b6b' });
});

test('colSave returns false when storage throws and state stays correct', () => {
  const app = mk();
  app.run('localStorage.setItem=()=>{throw new Error("quota")}');
  assert.strictEqual(paint(app, REG[0], '#ff6b6b'), true);
  assert.strictEqual(app.run('colSave()'), false);
  assert.deepStrictEqual(prog(app), { done: 1, total: 6 });
});

test('colour data stays out of the progress state and backup code', () => {
  const app = mk(); paint(app, REG[0], '#ff6b6b');
  assert.ok(!app.run('JSON.stringify(state)').includes('test-pic'));
  assert.ok(!Buffer.from(app.run('mkCode()').slice(7), 'base64').toString('utf8').includes('test-pic'));
});
