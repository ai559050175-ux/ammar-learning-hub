const test = require('node:test'), assert = require('node:assert');
const { loadApp } = require('./helpers/load-app');
const app = loadApp();
const J = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const PAL = J('PALETTE'), PICS = J('PICS');

test('palette: 16 unique lowercase hex colours, white eraser last, names in both languages', () => {
  assert.strictEqual(PAL.length, 16);
  assert.strictEqual(new Set(PAL.map(p => p.hex)).size, 16);
  for (const p of PAL) { assert.match(p.hex, /^#[0-9a-f]{6}$/); assert.ok(p.ar && p.en); }
  assert.strictEqual(PAL[15].hex, '#ffffff');
});

test('every picture obeys the data rules', () => {
  const ids = new Set(), fails = [];
  for (const pic of PICS) {
    const f = m => fails.push(`${pic.id}: ${m}`);
    if (!/^[a-z0-9-]+$/.test(pic.id)) f('bad id'); if (ids.has(pic.id)) f('duplicate id'); ids.add(pic.id);
    if (!(pic.title && pic.title.ar && pic.title.en)) f('title');
    if (!(Number.isInteger(pic.need) && pic.need >= 0 && pic.need <= 132)) f('need');
    if (!['free', 'hero', 'scene'].includes(pic.group)) f('group');
    if (!(Array.isArray(pic.vb) && pic.vb.length === 2 && pic.vb.every(n => n > 0))) { f('vb'); continue; }
    if (pic.regions.length < 6 || pic.regions.length > 60) f('region count ' + pic.regions.length);
    const rids = new Set();
    for (const r of pic.regions) {
      if (!/^[a-z0-9-]+$/.test(r.id)) f('region id ' + r.id);
      if (rids.has(r.id)) f('duplicate region ' + r.id); rids.add(r.id);
      const b = J(`regionBBox(${JSON.stringify(r)})`);
      if (b.x < -0.01 || b.y < -0.01 || b.x + b.w > pic.vb[0] + 0.01 || b.y + b.h > pic.vb[1] + 0.01) f(`${r.id} outside view box`);
      if (b.w < 14 || b.h < 14) f(`${r.id} too small ${b.w.toFixed(1)}x${b.h.toFixed(1)}`);
    }
    for (const l of pic.lines || []) if (/[^MLHVQCZ0-9.,\s-]/.test(l.d)) f('line path letters: ' + l.d.slice(0, 30));
  }
  assert.deepStrictEqual(fails, []);
});

test('shapeD and regionBBox basics', () => {
  assert.deepStrictEqual(J('regionBBox({t:"rect",x:10,y:20,w:30,h:40})'), { x: 10, y: 20, w: 30, h: 40 });
  assert.deepStrictEqual(J('regionBBox({t:"rect",x:10,y:20,w:30,h:40,r:6})'), { x: 10, y: 20, w: 30, h: 40 });
  assert.deepStrictEqual(J('regionBBox({t:"circle",x:100,y:80,r:15})'), { x: 85, y: 65, w: 30, h: 30 });
  assert.deepStrictEqual(J('regionBBox({t:"ell",x:100,y:80,rx:20,ry:10})'), { x: 80, y: 70, w: 40, h: 20 });
  const tri = app.run('shapeD({t:"poly",pts:[10,10,60,10,35,50]})');
  assert.ok(tri.startsWith('M') && tri.trim().endsWith('Z'));
  for (const r of ['{t:"circle",x:50,y:50,r:20}', '{t:"ell",x:50,y:50,rx:30,ry:10}', '{t:"rect",x:5,y:5,w:50,h:40,r:8}'])
    assert.ok(!/[Aa]/.test(app.run(`shapeD(${r})`)), r);
});

test('pictureSVG is balanced, uses palette colours only and marks every region once', () => {
  const pic = PICS[0], first = pic.regions[0].id, second = pic.regions[1].id;
  const svg = app.run(`pictureSVG(PICS[0],{${JSON.stringify(first)}:'#ff6b6b',${JSON.stringify(second)}:'red;background:url(x)'})`);
  assert.strictEqual((svg.match(/<svg/g) || []).length, 1); assert.strictEqual((svg.match(/<\/svg>/g) || []).length, 1);
  for (const m of svg.match(/<path[^>]*>/g)) assert.ok(m.endsWith('/>'), m);
  for (const r of pic.regions) assert.strictEqual((svg.match(new RegExp(`data-r="${r.id}"`, 'g')) || []).length, 1, r.id);
  assert.ok(svg.includes('fill="#ff6b6b"'));
  assert.ok(!svg.includes('red;') && !svg.includes('url('));
  const thumb = app.run('pictureSVG(PICS[0],{},{thumb:true})');
  assert.ok(!thumb.includes('data-r'));
});
