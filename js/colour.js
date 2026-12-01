/* ===================== COLOURING: paint engine and storage ===================== */
/* Own key (not in the progress state, backup code or photo key). */
const COLKEY='ammar_col_v1',COLHIST=100;
let COLS={fills:{},done:{},hist:{}};
const colPic=id=>PICS.find(p=>p.id===id);
function colSanitize(raw){const out={fills:{},done:{}},obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
 if(!obj(raw))return out;
 if(obj(raw.fills))Object.keys(raw.fills).forEach(pid=>{const pic=colPic(pid),f=raw.fills[pid];if(!pic||!obj(f))return;
  const ids=new Set(pic.regions.map(r=>r.id)),o={};
  Object.keys(f).forEach(rid=>{const c=f[rid];if(ids.has(rid)&&typeof c==='string'&&c!=='#ffffff'&&PALETTE.some(p=>p.hex===c))o[rid]=c});
  if(Object.keys(o).length)out.fills[pid]=o});
 if(obj(raw.done))Object.keys(raw.done).forEach(pid=>{if(colPic(pid)&&raw.done[pid]===true)out.done[pid]=true});
 return out}
function colLoad(){let raw=null;try{raw=JSON.parse(localStorage.getItem(COLKEY))}catch(e){}const c=colSanitize(raw);COLS={fills:c.fills,done:c.done,hist:{}}}
function colSave(){try{localStorage.setItem(COLKEY,JSON.stringify({fills:COLS.fills,done:COLS.done}));return true}catch(e){return false}}
function colPaint(picId,rid,hex){const pic=colPic(picId);
 if(!pic||typeof rid!=='string'||!pic.regions.some(r=>r.id===rid)||typeof hex!=='string'||!PALETTE.some(p=>p.hex===hex))return false;
 const f=COLS.fills[picId]||(COLS.fills[picId]={}),prev=f[rid]||'#ffffff';if(prev===hex)return true;
 const h=COLS.hist[picId]||(COLS.hist[picId]=[]);h.push({r:rid,prev});if(h.length>COLHIST)h.shift();
 if(hex==='#ffffff')delete f[rid];else f[rid]=hex;colSave();return true}
function colUndo(picId){const h=COLS.hist[picId];if(!h||!h.length)return false;const{r,prev}=h.pop(),f=COLS.fills[picId]||(COLS.fills[picId]={});
 if(prev==='#ffffff')delete f[r];else f[r]=prev;colSave();return true}
function colClear(picId){delete COLS.fills[picId];delete COLS.done[picId];delete COLS.hist[picId];colSave()}
function colProgress(pic){const f=COLS.fills[pic.id]||{};return{done:pic.regions.filter(r=>f[r.id]).length,total:pic.regions.length}}
function colComplete(pic){const p=colProgress(pic);return p.total>0&&p.done===p.total}
function colMarkDone(picId){const pic=colPic(picId);if(!pic||!colComplete(pic)||COLS.done[picId])return false;COLS.done[picId]=true;colSave();return true}
colLoad();
