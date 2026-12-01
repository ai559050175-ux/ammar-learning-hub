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

/* ===================== COLOURING: screens ===================== */
const COLUI={pic:0,color:'#ff6b6b'};
const picOpen=i=>!!PICS[i]&&totalStars()>=PICS[i].need;
const colWinHTML=()=>`<div class="cwin">🌟 ${L('تحفة فنية! لوّنتَ كل الأجزاء','A masterpiece! You coloured every part')} 🌟</div>`;
function renderColMenu(){S={screen:'colmenu'};stopSpeech();setTheme({c:'#ff7ab8',c2:'#d9438a'});renderTop();
 const head=`<div class="lvhead"><button class="btn mini" data-act="funhub">${L('→ رجوع','← Back')}</button><h2>🎨 ${L('ورشة التلوين','Colouring Studio')}</h2></div>`,
  card=(p,i)=>{const open=picOpen(i);return `<button class="pcard${open?'':' lock'}" data-act="cpic" data-i="${i}"><span class="pthumb">${pictureSVG(p,COLS.fills[p.id]||{},{thumb:true})}${COLS.done[p.id]?'<b class="pdone">✅</b>':''}${open?'':'<b class="plock">🔒</b>'}</span><span class="ptitle">${tx(p.title)}</span>${open?'':`<span class="pneed ltr">⭐ ${p.need}</span>`}</button>`},
  groups=[['free',L('🎨 صور حرّة','🎨 Free pictures')],['hero',L('🦸 صور الأبطال — تُفتح بالنجوم','🦸 Hero pictures — unlock with stars')],['scene',L('🏙️ مشاهد — تُفتح بالنجوم','🏙️ Scenes — unlock with stars')]];
 app().innerHTML=head+`<p class="note" style="margin-top:0">${L('الصور الحرّة مفتوحة دائمًا. وبقيّة الصور تُفتح بالنجوم ⭐','Free pictures are always open. The others unlock with stars ⭐')} <span class="ltr">⭐ ${totalStars()}</span></p>`
  +groups.map(([g,label])=>{const items=PICS.map((p,i)=>[p,i]).filter(([p])=>p.group===g);return items.length?`<h3 class="sech">${label}</h3><div class="pgrid">${items.map(([p,i])=>card(p,i)).join('')}</div>`:''}).join('')}
function renderColor(){const pic=PICS[COLUI.pic];if(!pic||!picOpen(COLUI.pic)){renderColMenu();return}
 S={screen:'color'};stopSpeech();setTheme({c:'#ff7ab8',c2:'#d9438a'});renderTop();
 const pr=colProgress(pic),pct=Math.round(pr.done/pr.total*100),cur=PALETTE.find(p=>p.hex===COLUI.color)||PALETTE[0];
 app().innerHTML=`<div class="lvhead"><button class="btn mini" data-act="colmenu">${L('→ الصور','← Pictures')}</button><h2>🎨 ${tx(pic.title)}</h2></div>
 <div class="cstudio"><div class="cpaper" id="cpaper">${pictureSVG(pic,COLS.fills[pic.id]||{})}</div>
 <div class="ctools"><div class="cprog"><span>🎨</span><span class="bar"><i id="cbar" style="width:${pct}%"></i></span><span id="ccnt" class="ltr">${pr.done} / ${pr.total}</span></div><div id="cwin">${colComplete(pic)?colWinHTML():''}</div>
 <div class="cname" id="cname">${tx(cur)}</div>
 <div class="pal">${PALETTE.map(p=>`<button class="sw ${p.hex===COLUI.color?'on':''}" data-act="cpick" data-c="${p.hex}" style="background:${p.hex}" aria-label="${tx(p)}">${p.hex==='#ffffff'?'🧽':''}</button>`).join('')}</div>
 <div class="acts"><button class="btn" data-act="cundo">↩️ ${L('تراجع','Undo')}</button><button class="btn" data-act="cclear">🗑️ ${L('امسح الكل','Clear all')}</button></div></div></div>`}
function colourTap(rid,el){const pic=PICS[COLUI.pic];if(!pic||S.screen!=='color'||!picOpen(COLUI.pic))return;
 if(!colPaint(pic.id,rid,COLUI.color))return;el.setAttribute('fill',COLUI.color);
 const pr=colProgress(pic),bar=$('#cbar'),cnt=$('#ccnt'),win=$('#cwin');if(bar)bar.style.width=Math.round(pr.done/pr.total*100)+'%';if(cnt)cnt.textContent=pr.done+' / '+pr.total;
 if(colComplete(pic)){if(colMarkDone(pic.id)){confetti();SFX.win()}if(win)win.innerHTML=colWinHTML()}else{if(win)win.innerHTML='';SFX.tap()}}
