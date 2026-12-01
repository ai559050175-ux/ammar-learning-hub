/* ===================== CALM FUN: Memory cards + Coloring (independent of lessons) ===================== */
const MEMPOOL=['🐶','🐱','🐰','🦁','🐘','🐢','🐟','🦋','🍎','🍌','🍓','🍉','🚗','🚀','⭐','🌈','🎈','🌻','🥄','🪣','🥛','👗','📚','🧽','🧥','🛞','👜','🦆'];
let MEM=null,COL={pic:0,color:'#ff6b6b',fills:{}};
/* eye-rest reminder: counts time spent in the calm games only */
const FUNT={sec:0};
setInterval(()=>{if(S.screen==='mem'||S.screen==='color'||S.screen==='memmenu'){if(!$('#modal')&&++FUNT.sec>=480){FUNT.sec=0;breakModal()}}},1000);
function breakModal(){closeModal();const m=document.createElement('div');m.className='modal';m.id='modal';let n=20;
 m.innerHTML=`<div class="mbox"><h3>👀 ${L('استراحة للعين','Eye break')}</h3><p>${L('بصّ بعيد من الشاشة لمدّة ٢٠ ثانية، وخُد نفسًا عميقًا 🌿','Look away from the screen for 20 seconds and take a deep breath 🌿')}</p><div class="acts"><button class="btn pri" id="brkgo" disabled>${n}</button><button class="btn" data-act="home">🏠</button></div></div>`;
 document.body.appendChild(m);const b=$('#brkgo');const t=setInterval(()=>{n--;if(!$('#brkgo')){clearInterval(t);return}if(n<=0){clearInterval(t);b.disabled=false;b.textContent=L('كمّل اللعب','Keep playing');b.dataset.act='mclose'}else b.textContent=n},1000)}

function renderFunHub(){S={screen:'funhub'};stopSpeech();setTheme({c:'#1fb5a8',c2:'#0d7f87'});renderTop();
 app().innerHTML=`<div class="lvhead"><button class="btn mini" data-act="home">${L('→ رجوع','← Back')}</button><h2>🌈 ${L('استراحة الأبطال','Heroes’ Break')}</h2></div>
 <div class="grid"><button class="card" data-act="memmenu" style="--c:#1fb5a8;--c2:#0d7f87"><div class="big">🃏</div><h3>${L('ذاكرة الكروت','Memory cards')}</h3><div class="g">${L('دوّر على الأزواج المتشابهة','Find the matching pairs')}</div></button>
 <button class="card" data-act="color" style="--c:#ff7ab8;--c2:#d9438a"><div class="big">🎨</div><h3>${L('ورشة التلوين','Colouring Studio')}</h3><div class="g">${L('لوّن الصور الحرّة وأبطال عمّار','Colour free pictures & Ammar’s heroes')}</div></button></div>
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

/* ----- colouring ----- */
const PICS_OLD=[
 {n:{ar:'البيت',en:'House'},svg:'<rect class="r" x="0" y="0" width="400" height="300"/><circle class="r" cx="330" cy="60" r="34"/><rect class="r" x="0" y="230" width="400" height="70"/><rect class="r" x="225" y="75" width="26" height="50"/><rect class="r" x="110" y="130" width="160" height="110"/><polygon class="r" points="95,135 190,60 285,135"/><rect class="r" x="170" y="175" width="40" height="65"/><rect class="r" x="125" y="150" width="35" height="30"/><rect class="r" x="225" y="150" width="35" height="30"/><rect class="r" x="320" y="170" width="16" height="70"/><circle class="r" cx="328" cy="150" r="42"/>'},
 {n:{ar:'السمكة',en:'Fish'},svg:'<rect class="r" x="0" y="0" width="400" height="300"/><rect class="r" x="0" y="250" width="400" height="50"/><ellipse class="r" cx="60" cy="230" rx="12" ry="45"/><ellipse class="r" cx="90" cy="240" rx="10" ry="35"/><polygon class="r" points="270,150 345,100 345,200"/><polygon class="r" points="160,100 205,100 185,58"/><ellipse class="r" cx="190" cy="150" rx="90" ry="60"/><circle class="r" cx="145" cy="135" r="12"/><circle class="r" cx="90" cy="110" r="12"/><circle class="r" cx="70" cy="70" r="9"/><circle class="r" cx="110" cy="45" r="7"/>'},
 {n:{ar:'الوردة',en:'Flower'},svg:'<rect class="r" x="0" y="0" width="400" height="300"/><circle class="r" cx="60" cy="60" r="30"/><rect class="r" x="0" y="230" width="400" height="70"/><rect class="r" x="192" y="140" width="16" height="100"/><ellipse class="r" cx="160" cy="200" rx="30" ry="12"/><ellipse class="r" cx="240" cy="190" rx="30" ry="12"/>'+[0,60,120,180,240,300].map(a=>`<ellipse class="r" cx="200" cy="72" rx="20" ry="34" transform="rotate(${a} 200 110)"/>`).join('')+'<circle class="r" cx="200" cy="110" r="24"/>'},
 {n:{ar:'السيارة',en:'Car'},svg:'<rect class="r" x="0" y="0" width="400" height="210"/><ellipse class="r" cx="90" cy="60" rx="45" ry="20"/><ellipse class="r" cx="300" cy="80" rx="40" ry="18"/><rect class="r" x="0" y="210" width="400" height="90"/><rect class="r" x="70" y="140" width="260" height="60" rx="14"/><polygon class="r" points="130,140 160,95 260,95 290,140"/><polygon class="r" points="145,138 168,105 200,105 200,138"/><polygon class="r" points="210,138 210,105 252,105 272,138"/><circle class="r" cx="130" cy="205" r="32"/><circle class="r" cx="130" cy="205" r="13"/><circle class="r" cx="270" cy="205" r="32"/><circle class="r" cx="270" cy="205" r="13"/>'}
];
const PALN=['أحمر|Red','برتقالي|Orange','أصفر|Yellow','أخضر فاتح|Lime','أخضر|Green','سماوي|Sky blue','أزرق|Blue','نيلي|Indigo','بنفسجي|Purple','وردي|Pink','بني|Brown','لون البشرة|Skin','رمادي|Grey','أسود|Black','أخضر مزرق|Teal','وردي غامق|Rose','كريمي|Cream','ممحاة|Eraser'];
const palName=c=>{const i=PAL.indexOf(c);const [a,e]=(PALN[i]||'|').split('|');return i<0?'':`<b>${a}</b> · <span class="ltr">${e}</span>`};
const PAL=['#ff6b6b','#ff9f43','#ffd93d','#a3e635','#34d399','#22d3ee','#4d9bff','#818cf8','#c084fc','#f472b6','#a1744a','#f2c29b','#94a3b8','#1e293b','#14b8a6','#fb7185','#fde68a','#ffffff'];
/* turn a finished hero drawing into a colour-me outline: every coloured shape becomes tappable (class r) */
function colorizeInner(svg){
 const lum=f=>{const m=/^#([0-9a-f]{6})$/i.exec(f);if(!m)return 255;const n=parseInt(m[1],16);return((n>>16)*299+((n>>8)&255)*587+(n&255)*114)/1000};
 let t=svg.replace(/^<svg[^>]*>/,'').replace(/<\/svg>$/,'').replace(/<defs>[\s\S]*?<\/defs>/,'');
 t=t.replace(/<(rect|circle|ellipse|polygon|path)\b([^>]*?)(\/?)>/g,(m,tag,a,sl)=>{
  if(/\sopacity="/.test(a))return '';                      // highlights, cheeks, shading are drawn only in the finished art
  const f=(a.match(/\sfill="([^"]*)"/)||[])[1];
  if(f==='#0002')return '';                               // ground shadow is not part of the outline
  if(!f||f==='none')return m;                             // line work stays
  if(lum(f)<72)return m;                                  // eyes, tyres, mouths stay dark
  const r=a.match(/\sr="([\d.]+)"/);if(r&&+r[1]<=3)return m;
  a=a.replace(/\sfill="[^"]*"/,'').replace(/\sstroke(-width|-linejoin|-linecap)?="[^"]*"/g,'');
  return `<${tag} class="r"${a}${sl}>`});
 t=t.replace(/(<text[^>]*?)fill="#fff"/g,'$1fill="#27304d"');

 return t}
const colorize=svg=>'<rect class="r" x="0" y="0" width="200" height="200"/><rect class="r" x="0" y="178" width="200" height="22"/>'+colorizeInner(svg);
HEROES.forEach((h,i)=>PICS_OLD.push({n:{ar:h.ar,en:h.en},vb:'0 0 200 200',hero:i,need:h.need,svg:colorize(h.svg)}));
/* ===== colouring scenes — original drawings built from the hero art + simple backgrounds ===== */
const CHILD=SV(`<path d="${TORSO}" fill="url(#tealG)" ${O}/><path d="M72 134 L66 198 M128 134 L134 198" fill="none" stroke="#c91f3a" stroke-width="10" stroke-linecap="round"/>${neck(112)}${face(92)}<path d="M64 88 Q60 38 100 38 Q140 38 136 88 Q126 62 100 62 Q76 62 64 88Z" fill="#4a3020" ${O}/>`,HX);
const LADY=HEROES[1].svg.replace('<ellipse cx="65"','<ellipse cx="100" cy="96" rx="47" ry="50" fill="#5a3a22" '+O+'/><circle cx="150" cy="116" r="17" fill="#5a3a22" '+O+'/><ellipse cx="65"');
const rc=(x,y,w,h,r)=>`<rect class="r" x="${x}" y="${y}" width="${w}" height="${h}"${r?` rx="${r}"`:''}/>`;
const ci=(x,y,r)=>`<circle class="r" cx="${x}" cy="${y}" r="${r}"/>`;
const pg=pts=>`<polygon class="r" points="${pts}"/>`;
const ln=(d,w)=>`<path d="${d}" fill="none" stroke="#27304d" stroke-width="${w||3}" stroke-linecap="round"/>`;
const tx2=(x,y,t,sz)=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${sz||14}" font-weight="900" fill="#27304d" font-family="Arial">${t}</text>`;
const cloud=(x,y,s)=>`<path class="r" transform="translate(${x} ${y}) scale(${s||1})" d="M-24 14 a14 14 0 0 1 2 -27 a19 19 0 0 1 34 -4 a15 15 0 0 1 24 14 a12 12 0 0 1 -4 17Z"/>`;
const sun=(x,y)=>ci(x,y,22);
const tree=(x,y,s)=>{s=s||1;return rc(x-5*s,y,10*s,36*s)+ci(x,y-6*s,26*s)};
const house=(x,y,w,h)=>pg(`${x-6},${y} ${x+w/2},${y-h*.5} ${x+w+6},${y}`)+rc(x,y,w,h)+rc(x+w/2-9,y+h-34,18,34)+rc(x+10,y+12,20,20)+rc(x+w-30,y+12,20,20);
const bld=(x,y,w,h)=>{let s=rc(x,y,w,h);for(let yy=y+10;yy<y+h-14;yy+=24)for(let xx=x+9;xx<x+w-12;xx+=22)s+=rc(xx,yy,12,14);return s};
const star5=(cx,cy,r)=>{let p='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;p+=(cx+rr*Math.cos(a)).toFixed(1)+','+(cy+rr*Math.sin(a)).toFixed(1)+' '}return pg(p)};
const put=(svg,x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${colorizeInner(svg)}</g>`;
const SKY=rc(0,0,400,300),GROUND=rc(0,214,400,86);
const cone=(x,y)=>pg(`${x},${y-30} ${x+13},${y} ${x-13},${y}`)+rc(x-17,y,34,8,3);
const flag=(x,y)=>ln(`M${x} ${y} V${y-70}`,4)+rc(x,y-70,38,24)+star5(x+19,y-58,7);
const zebra=(y)=>[0,1,2,3,4,5,6].map(i=>rc(20+i*52,y,34,40)).join('');
const stn=(x,y)=>rc(x,y,170,150)+rc(x-8,y-12,186,14,3)+rc(x+22,y+16,126,28,4)+tx2(x+85,y+37,'POLICE',20)+rc(x+55,y+64,28,86)+rc(x+89,y+64,28,86)+rc(x+10,y+64,36,34)+rc(x+124,y+64,36,34);
const SCENES=[
 ['ضابط أمام سيارة الشرطة','Officer and police car',2,SKY+sun(340,44)+cloud(80,44,1)+cloud(230,66,.8)+house(240,150,110,64)+GROUND+put(HEROES[0].svg,6,96,.98)+put(HEROES[1].svg,236,102,1)+cone(206,252)],
 ['كلب الشرطة وصديقه','K9 and his partner',4,SKY+sun(60,44)+cloud(190,50,1)+tree(350,160,1.1)+rc(0,232,400,68)+put(HEROES[3].svg,14,92,1.05)+put(HEROES[1].svg,208,92,1.05)],
 ['شرطي المرور وطفل','Traffic officer and a child',7,SKY+cloud(80,44,1)+cloud(270,50,.9)+bld(310,70,70,170)+rc(0,224,400,76)+[0,1,2,3,4,5,6].map(i=>rc(14+i*56,236,30,64)).join('')+put(HEROES[10].svg,8,102,1)+put(CHILD,214,160,.7)+ln('M184 230 V130',5)+ci(184,112,22)+tx2(184,118,'STOP',11)],
 ['هليكوبتر الشرطة فوق المدينة','Police helicopter over the city',11,SKY+sun(346,40)+cloud(60,70,1)+bld(10,150,60,150)+bld(80,176,50,124)+bld(250,160,56,140)+bld(316,130,70,170)+put(HEROES[4].svg,70,-6,1.3)],
 ['دراجة الشرطة في الحديقة','Police motorbike in the park',16,SKY+sun(50,44)+cloud(250,50,1)+tree(40,150,1.2)+tree(362,140,1.3)+GROUND+put(HEROES[2].svg,62,62,1.3)],
 ['مركز الشرطة','The police station',22,SKY+cloud(60,40,1)+cloud(330,36,.8)+rc(0,238,400,62)+stn(200,88)+flag(168,238)+put(HEROES[1].svg,0,102,1)],
 ['الجندي والدبابة','The soldier and the tank',29,SKY+sun(346,40)+cloud(170,46,.9)+rc(0,238,400,62)+put(HEROES[6].svg,150,100,.86)+flag(356,238)+put(HEROES[5].svg,0,102,1)],
 ['الإسعاف أمام المستشفى','The ambulance at the hospital',37,SKY+cloud(60,40,1)+rc(236,40,150,200)+rc(284,70,54,54,6)+rc(304,78,14,38)+rc(292,90,38,14)+rc(290,176,46,64)+rc(250,150,24,28)+rc(350,150,24,28)+rc(0,238,400,62)+put(HEROES[12].svg,4,98,.92)+put(HEROES[13].svg,214,102,1)],
 ['البطل الخارق فوق المباني','The superhero over the buildings',46,SKY+ci(60,50,26)+cloud(320,52,1)+bld(10,150,70,150)+bld(88,184,56,116)+bld(262,164,60,136)+bld(332,134,64,166)+star5(180,40,10)+star5(340,96,8)+star5(40,112,8)+put(HEROES[9].svg,72,52,1.25)],
 ['فريق الأبطال','The hero squad',58,SKY+rc(0,232,400,68)+put(HEROES[1].svg,10,6,.6)+put(HEROES[5].svg,140,6,.6)+put(HEROES[8].svg,270,6,.6)+put(HEROES[9].svg,10,150,.6)+put(HEROES[10].svg,140,150,.6)+put(HEROES[13].svg,270,150,.6)],
 ['سيارة الشرطة الضاحكة','The smiling police car',70,SKY+cloud(70,40,1)+cloud(320,50,.8)+rc(0,254,400,46)+put(HEROES[0].svg,30,18,1.75)+ci(178,163,22)+ci(228,163,22)+'<circle cx="184" cy="167" r="9" fill="#27304d"/><circle cx="234" cy="167" r="9" fill="#27304d"/>'+ln('M176 196 Q203 216 230 196',5)],
 ['ضابطة الشرطة ودرعها','The officer and her shield',83,SKY+cloud(80,44,1)+cloud(310,60,.8)+rc(0,236,400,64)+put(LADY,20,102,1)+rc(210,70,110,176,16)+rc(226,86,78,48,8)+tx2(265,196,'POLICE',20)+ln('M240 100 L264 124 M256 96 L284 126',3)],
 ['درع وسترة الشرطة','The police vest',96,SKY+`<path class="r" d="M120 70 L170 60 Q200 80 230 60 L280 70 L318 108 L292 128 L292 270 L108 270 L108 128 L82 108Z"/>`+rc(130,112,140,40,4)+tx2(200,140,'POLICE',26)+rc(126,168,44,36,8)+rc(178,168,44,36,8)+rc(230,168,44,36,8)+rc(108,226,184,16)+rc(176,222,48,24,4)]
];
SCENES.forEach(([ar,en,need,svg])=>PICS_OLD.push({n:{ar,en},scene:true,need,svg}));

PICS_OLD.forEach(p=>{if(p.need===undefined)p.need=0});
COL.all={};
const picOpen=i=>totalStars()>=PICS_OLD[i].need;
function renderColMenu(){S={screen:'colmenu'};setTheme({c:'#ff7ab8',c2:'#d9438a'});renderTop();const t=totalStars();
 const head=`<div class="lvhead"><button class="btn mini" data-act="funhub">${L('→ رجوع','← Back')}</button><h2>🎨 ${L('ورشة التلوين','Colouring Studio')}</h2></div>`;
 app().innerHTML=head+`<p class="note" style="margin-top:0">${L('الصور الحرّة مفتوحة دائمًا. وصور الأبطال تُفتح بالنجوم ⭐','Free pictures are always open. Hero pictures open with stars ⭐')} ⭐ <span class="ltr">${t}</span></p>
 ${[[L('🎨 صور حرّة','🎨 Free pictures'),x=>x.hero===undefined&&!x.scene,'c4'],[L('🦸 صور الأبطال — تُفتح بالنجوم','🦸 Hero pictures — open with stars'),x=>x.hero!==undefined,''],[L('🏙️ مشاهد الأبطال — تُفتح بالنجوم','🏙️ Hero scenes — open with stars'),x=>!!x.scene,'sc']].map(([ttl,f,cl])=>`<h3 class="sech">${ttl}</h3><div class="hgrid ${cl}">${PICS_OLD.map((p,i)=>f(p)?`<button class="hc ${t>=p.need?'':'lock'}" ${t>=p.need?`data-act="cpic" data-i="${i}"`:'disabled'}><div class="hp"><svg viewBox="${p.vb||'0 0 400 300'}" style="pointer-events:none">${p.svg}</svg></div><div class="nm">${t>=p.need?tx(p.n):'???'}</div><div class="sb">${t>=p.need?(p.hero!==undefined?'🦸':p.scene?'🏙️':'🎨'):'🔒 ⭐ <span class="ltr">'+p.need+'</span>'}</div></button>`:'').join('')}</div>`).join('')}`}
function renderColor(){if(!picOpen(COL.pic)){renderColMenu();return}S={screen:'color'};setTheme({c:'#ff7ab8',c2:'#d9438a'});renderTop();
 const pic=PICS_OLD[COL.pic];COL.fills=COL.all[COL.pic]=COL.all[COL.pic]||{};COL.hist=COL.hist||{};COL.cel=COL.cel||{};let k=0;
 const svg=pic.svg.replace(/<(\w+) class="r"/g,(m,t)=>{const i=k++;return `<${t} class="r" data-k="${i}"${COL.fills[i]?` style="fill:${COL.fills[i]}"`:''}`}),total=k;
 app().innerHTML=`<div class="lvhead"><button class="btn mini" data-act="colmenu">${L('→ الصور','← Pictures')}</button><h2>🎨 ${tx(pic.n)}</h2></div>
 <div class="cstudio"><div class="cpaper"><svg id="csvg" class="${pic.scene?'scene':''}" viewBox="${pic.vb||'0 0 400 300'}" style="${pic.vb?'max-width:520px;margin:0 auto':''}">${svg}</svg></div>
 <div class="ctools"><div class="cprog"><span>🎨</span><span class="bar"><i id="cbar"></i></span><span id="ccnt" class="ltr"></span></div><div id="cwin"></div>
 <div class="cname" id="cname">${palName(COL.color)}</div>
 <div class="pal">${PAL.map(c=>`<button class="sw ${c===COL.color?'on':''}" data-act="cpick" data-c="${c}" style="background:${c}" aria-label="${c==='#ffffff'?L('ممحاة','Eraser'):c}">${c==='#ffffff'?'🧽':''}</button>`).join('')}</div>
 <div class="acts"><button class="btn" data-act="cundo">↩️ ${L('تراجع','Undo')}</button><button class="btn" data-act="cclear">🗑️ ${L('مسح','Clear')}</button><button class="btn sec" data-act="colmenu">🖼️ ${L('صور أخرى','More')}</button></div></div></div>`;
 const upd=()=>{const d=Object.values(COL.fills).filter(c=>c&&c!=='#ffffff').length;$('#cbar').style.width=Math.round(d/total*100)+'%';$('#ccnt').textContent=d+' / '+total;return d};
 const win=()=>{$('#cwin').innerHTML=`<div class="cwin">🌟 ${L('تحفة فنية! لوّنتَ كل الأجزاء','A masterpiece! You coloured every part')} 🌟</div>`};
 if(upd()===total)win();
 $('#csvg').addEventListener('click',e=>{const r=e.target.closest('.r');if(!r)return;ac();const key=r.dataset.k;(COL.hist[COL.pic]=COL.hist[COL.pic]||[]).push([key,COL.fills[key]||'']);
  COL.fills[key]=COL.color;r.style.fill=COL.color;r.classList.remove('pop');void r.getBBox;r.classList.add('pop');SFX.tap();
  const d=upd();if(d===total&&!COL.cel[COL.pic]){COL.cel[COL.pic]=1;win();confetti();SFX.win()}if(d<total)$('#cwin').innerHTML=''})}

