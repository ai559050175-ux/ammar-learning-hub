/* ===================== CALM FUN: Memory cards + Coloring (independent of lessons) ===================== */
const MEMPOOL=['🐶','🐱','🐰','🦁','🐘','🐢','🐟','🦋','🍎','🍌','🍓','🍉','🚗','🚀','⭐','🌈','🎈','🌻','🥄','🪣','🥛','👗','📚','🧽','🧥','🛞','👜','🦆'];
let MEM=null;
/* eye-rest reminder: counts time spent in the calm games only */
const FUNT={sec:0};
setInterval(()=>{if(S.screen==='mem'||S.screen==='color'||S.screen==='memmenu'){if(!$('#modal')&&++FUNT.sec>=480){FUNT.sec=0;breakModal()}}},1000);
function breakModal(){closeModal();const m=document.createElement('div');m.className='modal';m.id='modal';let n=20;
 m.innerHTML=`<div class="mbox"><h3>👀 ${L('استراحة للعين','Eye break')}</h3><p>${L('بصّ بعيد من الشاشة لمدّة ٢٠ ثانية، وخُد نفسًا عميقًا 🌿','Look away from the screen for 20 seconds and take a deep breath 🌿')}</p><div class="acts"><button class="btn pri" id="brkgo" disabled>${n}</button><button class="btn" data-act="home">🏠</button></div></div>`;
 document.body.appendChild(m);const b=$('#brkgo');const t=setInterval(()=>{n--;if(!$('#brkgo')){clearInterval(t);return}if(n<=0){clearInterval(t);b.disabled=false;b.textContent=L('كمّل اللعب','Keep playing');b.dataset.act='mclose'}else b.textContent=n},1000)}

function renderFunHub(){S={screen:'funhub'};stopSpeech();setTheme({c:'#1fb5a8',c2:'#0d7f87'});renderTop();
 app().innerHTML=`<div class="lvhead"><button class="btn mini" data-act="home">${L('→ رجوع','← Back')}</button><h2>🌈 ${L('استراحة الأبطال','Heroes’ Break')}</h2></div>
 <div class="grid"><button class="card" data-act="memmenu" style="--c:#1fb5a8;--c2:#0d7f87"><div class="big">🃏</div><h3>${L('ذاكرة الكروت','Memory cards')}</h3><div class="g">${L('دوّر على الأزواج المتشابهة','Find the matching pairs')}</div></button>
 <button class="card" data-act="color" style="--c:#ff7ab8;--c2:#d9438a"><div class="big">🎨</div><h3>${L('ورشة التلوين','Colouring Studio')}</h3><div class="g">${L('لوّن الصور الحرّة وأبطال عمّار','Colour free pictures & Ammar’s heroes')}</div></button>
 <a class="card" href="maro/index.html" data-maro style="--c:#ff7a1a;--c2:#d9531a;text-decoration:none;color:#fff;display:block"><div class="big">🦊</div><h3>${L('العب مع مارو','Play with Maro')}</h3><div class="g">${L('لعبة الثعلب مارو: نُط واجمع النجوم','Maro the fox: jump and collect stars')}</div></a></div>
 <div class="note">${L('ألعاب للتسلية فقط، ولا تحتسب نجومًا. وسنذكّره بالراحة كل فترة 👀','Just for fun — no stars. We will remind him to rest his eyes 👀')}</div>`}

/* ----- memory ----- */
function renderMemMenu(){S={screen:'memmenu'};setTheme({c:'#1fb5a8',c2:'#0d7f87'});renderTop();
 const o=[[4,'🙂',L('سهل','Easy')],[6,'😀',L('متوسط','Medium')],[8,'🤩',L('صعب','Hard')]];
 app().innerHTML=`<div class="lvhead"><button class="btn mini" data-act="funhub">${L('→ رجوع','← Back')}</button><h2>🃏 ${L('ذاكرة الكروت','Memory cards')}</h2></div>
 <div class="lvgrid">${o.map(x=>`<button class="lv" data-act="mstart" data-n="${x[0]}"><div class="n">${x[1]}</div><div><h3>${x[2]}</h3><p>${x[0]} ${L('أزواج','pairs')}</p></div></button>`).join('')}</div>`}
function startMem(n){MEM={n,cards:shuffle([...sample(MEMPOOL,n)].flatMap(e=>[e,e])).map(e=>({e,open:false,done:false})),first:null,lock:false,moves:0,found:0};renderMem()}
function renderMem(){S={screen:'mem'};setTheme({c:'#1fb5a8',c2:'#0d7f87'});renderTop();
 app().innerHTML=`<div class="lvhead"><button class="btn mini" data-act="memmenu">✕</button><h2>🃏</h2><div class="pill">👣 <span class="ltr" id="mmoves">${MEM.moves}</span></div></div>
 <div class="mgrid">${MEM.cards.map((c,i)=>`<button class="mc ${c.open||c.done?'flip':''} ${c.done?'done':''}" data-act="mflip" data-i="${i}"><span class="mf"><span class="mb">❓</span><span class="mfr">${c.e}</span></span></button>`).join('')}</div><div id="mend"></div>`}
function flipMem(i){if(!MEM||MEM.lock)return;const c=MEM.cards[i];if(c.open||c.done)return;const el=document.querySelector(`.mc[data-i="${i}"]`);c.open=true;el.classList.add('flip');SFX.tap();
 if(MEM.first===null){MEM.first=i;return}
 const j=MEM.first,d=MEM.cards[j];MEM.first=null;MEM.moves++;$('#mmoves').textContent=MEM.moves;
 if(d.e===c.e){c.done=d.done=true;SFX.ok();document.querySelector(`.mc[data-i="${i}"]`).classList.add('done');document.querySelector(`.mc[data-i="${j}"]`).classList.add('done');MEM.found++;
  if(MEM.found===MEM.n){confetti();SFX.win();$('#mend').innerHTML=`<div class="result" style="margin-top:18px"><h2>${tx(pick(PRAISE))}</h2><div class="acts"><button class="btn pri" data-act="mstart" data-n="${MEM.n}">🔄 ${L('العب مجدّدًا','Play again')}</button><button class="btn" data-act="funhub">🏠</button></div></div>`}}
 else{MEM.lock=true;setTimeout(()=>{c.open=d.open=false;[i,j].forEach(k=>{const e=document.querySelector(`.mc[data-i="${k}"]`);e&&e.classList.remove('flip')});if(MEM)MEM.lock=false},950)}}
