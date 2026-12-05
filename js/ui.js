/* ===================== UI ===================== */
let S={screen:'home'};
const app=()=>$('#app');
function applyLang(){document.documentElement.lang=state.lang;document.documentElement.dir=state.lang==='ar'?'rtl':'ltr'}
function setTheme(s){const r=document.documentElement.style;if(s){r.setProperty('--c',s.c);r.setProperty('--c2',s.c2)}else{r.setProperty('--c','#4d9bff');r.setProperty('--c2','#2f6fe0')}}
function renderTop(){$('#top').innerHTML=`<button class="ico" data-act="home" aria-label="home">🏠</button>
 <div class="brand">🛡️ <span>${L('أبطال عمّار',"Ammar's Heroes")}</span></div>
 <div class="pill" title="${L('النجوم','Stars')}">⭐ ${totalStars()}</div><div class="pill bdg" title="${L('الأوسمة','Badges')}">🏅 ${totalBadges()}</div>
 <button class="ico lang" data-act="lang">${state.lang==='ar'?'English':'العربية'}</button>
 <button class="ico" data-act="snd" aria-label="sound">${state.sound?'🔊':'🔇'}</button>
 <button class="ico" data-act="voice" aria-label="voice">🗣️</button>
 <button class="ico" data-act="parent" aria-label="parent">⚙️</button>`}
function starsHTML(n,max){max=max||3;let h='<span class="stars">';for(let i=0;i<max;i++)h+=`<span class="${i<n?'':'off'}">⭐</span>`;return h+'</span>'}
function stopSpeech(){try{AU.pause()}catch(e){}try{if(canSpeak())speechSynthesis.cancel()}catch(e){}}

function renderHome(){S={screen:'home'};stopSpeech();setTheme();renderTop();
 const tile=s=>{const gr=(typeof GROUPS!=='undefined'&&GROUPS[s.id])||[s.id],sc=gr.reduce((n,x)=>n+subjStars(x),0),mx=gr.length*12;
  return `<button class="card" data-act="subj" data-id="${s.id}" style="--c:${s.c};--c2:${s.c2}"><div class="big">${s.icon}</div><h3>${tx(s.name)}</h3><div class="g">${tx(s.game)}</div><div class="pr"><span>⭐</span><span class="ltr">${sc} / ${mx}</span><span class="bar"><i style="width:${Math.round(sc/mx*100)}%"></i></span></div></button>`};
 app().innerHTML=homeCard()+`<div class="grid g4">${visibleSubjects().map(tile).join('')}<button class="card${visibleSubjects().length%2?'':' wide'}" data-act="funhub" style="--c:#1fb5a8;--c2:#0d7f87"><div class="big">🌈</div><h3>${L('استراحة الأبطال','Heroes’ Break')}</h3><div class="g">${L('ذاكرة الكروت وورشة التلوين','Memory cards & colouring studio')}</div><div class="pr"><span>🎨</span><span class="ltr">${PICS.filter(x=>totalStars()>=x.need).length} / ${PICS.length}</span><span class="bar"><i style="width:${Math.round(PICS.filter(x=>totalStars()>=x.need).length/PICS.length*100)}%"></i></span></div></button></div>
 <button class="btn pri" data-act="slc" style="width:100%;margin-top:14px">🎤 ${L('تدرّب على عرض مشروع الحديقة أمام المدرسة','Practise my park project talk')}</button>
 <button class="btn" data-act="quizmenu" style="width:100%;margin-top:14px">📝 ${L('اختبارات تجريبية مثل المدرسة','Mock quizzes like school')}</button>
 <div class="note">${L('يُحفظ تقدّم عمّار تلقائيًّا على هذا الجهاز','Ammar’s progress is saved automatically on this device')}</div>`}

function renderLevels(id){if(id==='mission')return renderHome();const s=ALLS.find(x=>x.id===id);S={screen:'levels',subj:id};stopSpeech();setTheme(s);renderTop();
 const rng=id==='quran'?`<div class="toggle"><button data-act="rng" data-v="duha" class="${state.quranRange==='duha'?'on':''}">${L('من الضحى إلى الناس','Ad-Duha → An-Nas')}</button><button data-act="rng" data-v="ala" class="${state.quranRange==='ala'?'on':''}">${L('من الأعلى إلى الناس','Al-A’la → An-Nas')}</button></div>`:'';
 const TOGS=togsFor(id);
 const tog=TOGS.length?`<div class="toggle">${TOGS.map(x=>`<button data-act="subj" data-id="${x[0]}" class="${id===x[0]?'on':''}">${x[1]} ${x[2]}</button>`).join('')}</div>`:'';
 app().innerHTML=`<div class="lvhead"><button class="btn mini" data-act="home">${L('→ رجوع','← Back')}</button><h2>${s.icon} ${tx(s.game)}</h2></div>${rng}${tog}
 <div class="lvgrid">${[1,2,3,4].map(l=>{const p=getP(id,l);return `<button class="lv" data-act="lvl" data-l="${l}"><div class="n">${LVN[l-1].icon}</div><div style="flex:1"><h3>${L('المستوى','Level')} ${l} · ${tx(LVN[l-1])}</h3><p>${tx(LVD[id][l-1])}</p>${starsHTML(p.stars)}</div><div class="badge">${p.stars>=3?(l===4?'🏆':'🏅'):''}</div></button>`}).join('')}</div>
${id==='mats'?`<button class="btn pri" data-act="exam" style="margin-top:14px;width:100%">📝 ${L('وضع الامتحان (٤٠ درجة · بالوقت)','Exam mode (40 marks · timed)')}</button>`:''}
 ${TIPS[id]?`<div class="note tipnote">${tx(TIPS[id])}</div>`:''}
 <div class="note">${L('كل المستويات مفتوحة — الأسئلة تتغيّر في كل مرّة 🎲','All levels are open — questions change every time 🎲')}</div>`}

function startRound(subj,lvl){const sub=ALLS.find(x=>x.id===subj);setTheme(sub);S={screen:'play',subj,lvl,qs:buildRound(subj,lvl),i:0,score:0,lock:false};renderPlay()}
function dotsHTML(){const n=S.qs.length;if(n>8)return `<div class="dots compact"><span class="ltr">${Math.min(S.i+1,n)} / ${n}</span><span class="pbar"><i style="width:${Math.round(S.i/n*100)}%"></i></span></div>`;return `<div class="dots">${S.qs.map((q,i)=>`<i class="${i<S.i?'done':i===S.i?'cur':''}"></i>`).join('')}</div>`}
function listenHTML(q){if(!q.speak)return '';return `<div class="rowc"><button class="listen" data-act="listen">🔊 ${L('استمع','Listen')}</button>${!canSpeak()&&q.fallback?`<span class="fb">${L('الصوت غير متاح — الكلمة:','Sound not available — it says:')} ${q.fallback}</span>`:''}</div>`}
function renderPlay(){const q=S.qs[S.i];S.lock=false;S.tries=0;renderTop();clearTimeout(S.idle);S.idle=setTimeout(()=>{if(S.qs&&S.qs[S.i]===q&&S.screen==='play'&&!S.lock&&!S.tries&&!S.exam)cueAttn()},15000);
 const head=`<div class="playtop"><button class="btn mini" data-act="back">✕</button>${dotsHTML()}${S.exam?`<div class="pill" id="ext" style="min-height:56px;font-size:20px">⏱ ${fmtT()}</div>`:`<div class="pill" style="min-height:56px;font-size:22px">⭐ ${S.score}</div>`}</div>`;
 if(q.kind==='tap'){app().innerHTML=head+`<div class="qcard"><div class="title">${tx(q.title)}</div>${listenHTML(q)}<div class="bodywrap">${bodySVG()}</div></div>`;const sv=document.querySelector('.bodysvg');sv.addEventListener('click',e=>{const t=e.target.closest('[data-part]');if(t){ac();tapBody(t.dataset.part)}});return}
 if(q.kind==='spell'){const cs=q.units||q.word.split(''),jn=q.units?' ':'';let tl=shuffle(cs.map((c,i)=>({c})));if(cs.length>1){let g=0;while(g++<20&&tl.map(x=>x.c).join(jn)===q.word)tl=shuffle(tl)}S.sp={slots:Array(cs.length).fill(-1),tiles:tl,w:!!q.units,jn};app().innerHTML=head+`<div class="qcard"><div class="title">${tx(q.title)}</div><div class="visual">${q.visual}</div>${listenHTML(q)}<div class="spslots" id="spslots"></div><div class="sptiles" id="sptiles"></div><div class="rowc"><button class="btn mini" data-act="sbk">⌫ ${L('امسح حرفًا','Delete')}</button><button class="btn mini" data-act="sclr">↺ ${L('من جديد','Clear')}</button></div></div>`;drawSpell();if(q.speak&&canSpeak())setTimeout(()=>{if(S.qs&&S.qs[S.i]===q&&S.screen==='play')speak(q.speak.t,q.speak.l,q.speak.r)},500);return}
 if(q.kind==='match'){const ord=shuffle(q.pairs.map((_,i)=>i));S.m={sel:null,done:new Set()};app().innerHTML=head+`<div class="qcard"><div class="title">${tx(q.title)}</div><div class="mwrap" id="mw"><svg class="mlines" id="mlines"></svg><div class="mcol">${q.pairs.map((p,i)=>`<button class="choice mchoice" data-act="ml" data-i="${i}">${p.l}</button>`).join('')}</div><div class="mcol">${ord.map(i=>`<button class="choice mchoice" data-act="mr" data-i="${i}">${q.pairs[i].r}</button>`).join('')}</div></div><div class="note">${L('اضغط على شيء ثم على ما يناسبه 👆','Tap an object, then tap the word that matches 👆')}</div></div>`;return}
 if(q.kind==='multi'){S.sel=new Set();app().innerHTML=head+`<div class="qcard"><div class="title">${tx(q.title)}</div><div class="visual">${hh(q.visual)||''}</div>${listenHTML(q)}<div class="choices" style="--cols:2">${q.choices.map((c,i)=>`<button class="choice" data-act="tk" data-i="${i}">${hh(c.h)}</button>`).join('')}</div><button class="btn pri tkgo" id="tkgo" data-act="tkgo" disabled>✔ ${L('تأكيد','Check')}</button></div>`;return}
 if(q.kind==='order'){S.ord={placed:0,mis:0,pool:shuffle(q.items)};if(q.items.length>1){let g=0;while(g++<20&&S.ord.pool.every((x,i)=>x===q.items[i]))S.ord.pool=shuffle(q.items)}
  app().innerHTML=head+`<div class="qcard"><div class="title">${tx(q.title)}</div><div class="rowc"><button class="listen" data-act="hint">🔊 ${L('استمع للآية التالية','Hear the next verse')}</button></div><div id="ord"></div></div>`;renderOrder();return}
 app().innerHTML=head+`<div class="qcard"><div class="title">${tx(q.title)}</div><div class="visual">${hh(q.visual)||''}</div>${listenHTML(q)}<div class="choices" style="--cols:${q.cols||2}">${q.choices.map((c,i)=>`<button class="choice ${c.cls}" data-act="ch" data-i="${i}">${hh(c.h)}</button>`).join('')}</div></div>`;
 if(q.speak&&q.auto&&canSpeak())setTimeout(()=>{if(S.qs&&S.qs[S.i]===q&&S.screen==='play')speak(q.speak.t,q.speak.l,q.speak.r)},500)}
function renderOrder(){const q=S.qs[S.i],o=S.ord;const slots=q.items.map((it,i)=>i<o.placed?`<div class="slot filled"><div class="no">${it.n}</div><div class="tx quran">${it.t}</div></div>`:`<div class="slot ${i===o.placed?'next':''}"><div class="no">${it.n}</div><div class="tx" style="color:#9aa6cf">…</div></div>`).join('');
 const cards=o.pool.filter(it=>!q.items.slice(0,o.placed).includes(it)).map(it=>`<button class="vcard quran " data-act="vc" data-n="${it.n}">${it.t}</button>`).join('');
 $('#ord').innerHTML=`<div class="bridge">${slots}</div><div class="pool">${cards}</div>`}

function toast(msg,soft){const d=document.createElement('div');d.className='toast'+(soft?' soft':'');d.textContent=msg;document.body.appendChild(d);setTimeout(()=>d.remove(),1250)}
const praise=()=>toast(tx(pick(PRAISE)));
const encourage=()=>toast(tx(pick(TRYAGAIN)),true);
/* progressive hints for a six-year-old: 1) look / listen again, 2) the question is read aloud again, 3) a one-second glow on the answer (never a permanent reveal) */
const toEls=v=>!v?[]:v.nodeType?[v]:Array.from(v).filter(Boolean);
function cueAttn(){document.querySelectorAll('.listen,.visual,.bodywrap').forEach(e=>{e.classList.remove('cue');void e.offsetWidth;e.classList.add('cue');setTimeout(()=>e.classList.remove('cue'),1800)})}
function scaffold(q,n,target,cls){cls=cls||'glow';
 if(n<=1){cueAttn();return}
 if(n===2){cueAttn();if(q.speak&&canSpeak())setTimeout(()=>{if(S.qs&&S.qs[S.i]===q&&S.screen==='play')speak(q.speak.t,q.speak.l,q.speak.r)},700);return}
 const els=toEls(target());els.forEach(e=>e.classList.add(cls));setTimeout(()=>els.forEach(e=>e.classList.remove(cls)),1300)}
function answer(i){if(S.lock)return;const q=S.qs[S.i],c=q.choices[i],el=document.querySelector(`.choice[data-i="${i}"]`);
 if(S.exam){S.lock=true;el.classList.add('sel');SFX.tap();examRec(q,c.ok?(q.max||1):0);setTimeout(nextQ,400);return}
 if(c.ok){S.lock=true;el.classList.add('right');SFX.ok();if(!S.tries)S.score++;praise();setTimeout(nextQ,1300)}
 else{S.tries++;if(q.rev){(S.wr=S.wr||new Map()).set(q.key,q.rev)}el.classList.add('wrong');SFX.boing();encourage();scaffold(q,S.tries,()=>document.querySelector(`.choice[data-i="${q.choices.findIndex(x=>x.ok)}"]`))}}
function pickVerse(n){if(S.lock)return;const q=S.qs[S.i],o=S.ord,exp=q.items[o.placed];
 if(exp.n===n){SFX.place();o.placed++;if(o.placed===q.items.length){S.lock=true;renderOrder();if(!o.mis)S.score++;SFX.ok();praise();setTimeout(nextQ,1700)}else renderOrder()}
 else{o.mis++;SFX.boing();encourage();const el=document.querySelector(`.vcard[data-n="${n}"]`);if(el){el.classList.add('wrong');}scaffold(q,o.mis,()=>document.querySelector(`.vcard[data-n="${exp.n}"]`))}}
function nextQ(){if(S.screen!=='play')return;recStat();S.i++;S.i>=S.qs.length?(S.quiz?renderQuizResult():S.exam?renderExamResult():renderResult()):renderPlay()}

function confetti(){const em=['⭐','🎉','🌟','✨','🎈','🍬','💫'];for(let i=0;i<46;i++){const d=document.createElement('div');d.className='conf';d.textContent=pick(em);d.style.left=rnd(0,98)+'%';d.style.animationDuration=(2+Math.random()*2.5)+'s';d.style.animationDelay=(Math.random()*.8)+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),5200)}}
const MPAL=["#e8590c","#1c7ed6","#2f9e44","#ae3ec9"];
function mClick(side,i,btn){const q=S.qs[S.i],m=S.m;if(!m||S.lock||m.done.has(i))return;const sel=(sd,k)=>document.querySelector(`.mchoice[data-act="${sd==='l'?'ml':'mr'}"][data-i="${k}"]`);
 if(!m.sel||m.sel.side===side){if(m.sel)sel(m.sel.side,m.sel.i).classList.remove('sel');m.sel={side,i};btn.classList.add('sel');SFX.tap();return}
 const li=side==='l'?i:m.sel.i,ri=side==='r'?i:m.sel.i,lb=sel('l',li),rb=sel('r',ri);lb.classList.remove('sel');rb.classList.remove('sel');m.sel=null;
 if(li===ri){m.done.add(li);const c=MPAL[li%MPAL.length];[lb,rb].forEach(b=>{b.classList.add('mdone');b.style.borderColor=c;b.style.background=c+'26'});
  const w=$('#mw').getBoundingClientRect(),a=lb.getBoundingClientRect(),z=rb.getBoundingClientRect(),ln=document.createElementNS('http://www.w3.org/2000/svg','line');
  ln.setAttribute('x1',a.right-w.left);ln.setAttribute('y1',a.top+a.height/2-w.top);ln.setAttribute('x2',z.left-w.left);ln.setAttribute('y2',z.top+z.height/2-w.top);ln.setAttribute('stroke',c);ln.setAttribute('stroke-width','6');ln.setAttribute('stroke-linecap','round');$('#mlines').appendChild(ln);
  SFX.ok();if(m.done.size===q.pairs.length){S.lock=true;if(S.exam){examRec(q,q.pairs.length-(m.bad?m.bad.size:0));setTimeout(nextQ,500)}else{if(!S.tries)S.score++;praise();setTimeout(nextQ,1300)}}}
 else{S.tries++;if(S.exam)(m.bad=m.bad||new Set()).add(li);const p=q.pairs[li];if(p.rev)(S.wr=S.wr||new Map()).set(q.key+p.id,p.rev);SFX.boing();encourage();[lb,rb].forEach(b=>{b.classList.add('shk');setTimeout(()=>b.classList.remove('shk'),500)})}}
function revHTML(){if(!S.wr||!S.wr.size)return'';S.wrl=[...S.wr.values()];
 return `<div class="qcard" style="margin:14px 0"><div class="title">📝 ${L('كلمات للمراجعة','Words to review')}</div>${S.wrl.map((r,i)=>`<div class="rowc" style="gap:10px;margin:6px 0"><button class="listen" data-act="rvsay" data-i="${i}">🔊</button><div class="ltr" style="flex:1;font-size:24px;text-align:start">${r.e} <b>${r.n}</b> → ${r.a.split(' + ').map(x=>MAR[x]?x+' ('+MAR[x]+')':x).join(' + ')}</div></div>`).join('')}</div>`}
function renderResult(again){if(S.quiz)return renderQuizResult(again);if(S.exam)return renderExamResult(again);const n=S.qs.length,r=S.score/n,stars=r>=.8?3:r>=.5?2:1;if(!again){const h0=heroN();if(S.mission)S.awarded=completeMission(stars,dayNumber());else setP(S.subj,S.lvl,stars);const h1=heroN();S.newHero=h1>h0?HEROES[h1-1]:null;SFX.win();confetti()}S.screen='result';renderTop();stopSpeech();
 const sub=ALLS.find(x=>x.id===S.subj),last=S.lvl>=4;const msg=stars===3?L('مذهل! أنت بطل حقيقي 🏆','Amazing! You are a real champion 🏆'):stars===2?L('عمل رائع! تقترب من النجمة الثالثة ⭐','Great work! The third star is near ⭐'):L('أحسنت! جرّب مرّة أخرى لتجمع نجومًا أكثر 💪','Well done! Try again to collect more stars 💪');
 app().innerHTML=`<div class="result"><div style="font-size:80px">${stars===3?'🏆':'🎉'}</div><h2>${L('انتهت الجولة!','Round complete!')}</h2><div class="stars">${[0,1,2].map(i=>`<span style="animation-delay:${i*.25}s;${i<stars?'':'filter:grayscale(1);opacity:.25'}">⭐</span>`).join('')}</div>
 <p>${msg}<br><b>${S.score} / ${n}</b> ${L('إجابات صحيحة من المحاولة الأولى','correct on the first try')}</p>
 ${S.mission?missionResultNote():''}
 ${S.newHero?`<div class="newhero"><div style="font-weight:bold;color:#d94a4a">🎉 ${L('بطل جديد انضمّ إلى فريقك!','A new hero joined your squad!')}</div>${S.newHero.svg}<h3>${state.lang==='ar'?S.newHero.ar:S.newHero.en}</h3><button class="btn sec" data-act="heroes">🦸 ${L('فريقي','My squad')}</button></div>`:''}
 ${revHTML()}
 ${stars===3&&last?`<p>🏅 ${L('وسام القائد في','Commander badge for')} ${tx(sub.game)}!</p>`:''}
 <div class="acts"><button class="btn pri" data-act="again">🔄 ${L('العب مجدّدًا (أسئلة جديدة)','Play Again (New Questions)')}</button>${last?'':`<button class="btn sec" data-act="next">${L('المستوى التالي','Next Level')} ➜</button>`}<button class="btn" data-act="levels" ${S.mission?'hidden':''}>${L('المستويات','Levels')}</button><button class="btn" data-act="home">🏠</button></div></div>`}

/* ---- parent report: per-topic accuracy ---- */
const TOPIC={
 math:{m1c:'عدّ للأمام على خط الأعداد|Counting on (number line)',m1ba:'العدد قبل وبعد|Number before / after',m1pm:'واحد أكثر / واحد أقل|One more / one less',m1oe:'فردي وزوجي|Odd and even',m1o:'أصغر وأكبر عدد|Smallest / greatest number',m1s:'ترتيب الأعداد|Ordering numbers',
  m2t:'عدد العشرات والآحاد|How many tens / ones',m2b:'قراءة المكعبات العشرية|Reading base-ten blocks',m2w:'تكوين العدد من عشرات وآحاد|Making a number from tens and ones',m2v:'قيمة الرقم حسب مكانه|Place value of a digit',m2c:'المقارنة بـ < > =|Comparing with < > =',m2p:'تجزئة العدد|Partitioning a number',
  m3p:'دمج الأجزاء|Combining parts',m3pm:'الجزء الناقص|Missing part',m3i:'جمع الصور|Adding pictures',m3n:'الجمع على خط الأعداد|Adding on a number line',m3f:'الجمع بالأصابع|Adding with fingers',m3fs:'الجمع بالأصابع|Adding with fingers',m3m:'العدد الناقص في الجمع|Missing number (addition)',m3z:'الجمع بالصفر|Adding zero',m3zc:'الجمع بالصفر|Adding zero',m3w:'مسائل الجمع الكلامية|Addition word problems',
  m4t:'الطرح بالشطب|Taking away (crossing out)',m4b:'الطرح بالعدّ للخلف|Counting back',m4d:'الفرق بالعدّ من الأصغر|Difference (count on from smaller)',m4z:'الطرح بالصفر|Subtracting zero',m4zc:'الطرح بالصفر|Subtracting zero',m4w:'مسائل الطرح الكلامية|Subtraction word problems',
  s2n:'أسماء الأشكال 2D|Naming 2D shapes',s2c:'خصائص الأشكال 2D|Properties of 2D shapes',s2w:'خصائص الأشكال 2D|Properties of 2D shapes',s2tf0:'خصائص الأشكال 2D|Properties of 2D shapes',s2tf1:'خصائص الأشكال 2D|Properties of 2D shapes',
  s3n:'أسماء الأشكال 3D|Naming 3D shapes',s3o:'أسماء الأشكال 3D|Naming 3D shapes',s3w:'خصائص الأشكال 3D|Properties of 3D shapes',s3c:'خصائص الأشكال 3D|Properties of 3D shapes',s3tf1:'خصائص الأشكال 3D|Properties of 3D shapes',s3tf2:'خصائص الأشكال 3D|Properties of 3D shapes'},
 english:{e1a:'اختيار الصوت الناقص|Missing sound',e2a:'اختيار الصوت الناقص|Missing sound',e1b:'الكلمة التي فيها الصوت|Which word has the sound',e2b:'الكلمة التي فيها الصوت|Which word has the sound',e3a:'الاستماع واختيار الكلمة|Listen and tap the word',e3b:'الكلمة الناقصة في الجملة|Missing word in a sentence',e4a:'إكمال الكلمة بالصوت|Complete the word with the sound',e4b:'ربط الصورة بالكلمة|Picture ↔ word'},
 science:{s1:'ماذا تأكل الحيوانات|What animals eat',s2:'خامة الشيء|Material of an object',s3:'أجزاء الحيوان ووظائفها|Animal parts and what they do',s4:'أفضل خامة للاستخدام|Best material for the job',s4w:'حيوانات الماء|Water animals',s4e:'حيوانات تبيض|Egg-laying animals',s4f:'حيوانات لها ريش|Animals with feathers'},
 arabic:{a1a:'اسم الحركة على الحرف|Name of the vowel mark',a1b:'الحرف الذي عليه حركة|Letter with a vowel mark',a1c:'تمييز الحركة|Identify the vowel mark',a4b:'تمييز الحركة|Identify the vowel mark',a2:'المدود|Long vowels (madd)',a3a:'هذا / هذه|Hatha / hathihi',a3b:'الحرف المناسب للكلمة|Right letter for the word',a4c:'المقطع الناقص|Missing syllable',a4a:'الحرف الناقص|Missing letter'},
 quran:{q4a:'من أي سورة هذه الآية؟|Which surah is this verse from?',q4b:'الآية التالية|The next verse',q4c:'تخمين السورة من التلميح|Guess the surah from the clue'},
 mats:{m1:'خامة الشيء|Material of an object',mo:'شيء أم خامة|Object or material',mt:'خصائص الخامات|Properties of materials',ms:'ماصّ أم مانع للماء|Absorbent or waterproof',mm:'توصيل الشيء بخاصيته|Matching object and property',mp:'وصف الشيء|Describing words'},
 mspell:{sp:'تهجئة كلمات المواد|Spelling material words'},
 mfun:{tf:'صح أم خطأ|True or false',rm:'ألغاز: أنا مين؟|Riddles',lp:'اسمع واختر الصورة|Listen and pick',od:'الغريب بين المواد|Odd one out'}};
const SUBGRP={math:'math',english:'english',science:'science',body:'science',mats:'science',mspell:'science',mfun:'science',humanities:'humanities',phonics:'phonics',pshe:'pshe',computing:'computing',arabic:'arabic',quran:'quran'};
const cleanT=h=>String(typeof h==='function'?h():h||'').replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim();
function recStat(){try{const q=S.qs[S.i];if(!q||S.exam||S.screen!=='play')return;const subj=q.msubj||S.subj,lvl=q.mlvl||S.lvl,t=topicOf(subj,q);
 state.stats=state.stats||{};const id=subj+'|'+lvl+'|'+t.en,o=state.stats[id]=state.stats[id]||{s:subj,l:lvl,ar:t.ar,en:t.en,n:0,w:0};o.n++;if(S.tries>0)o.w++;
 srsRecord(subj,lvl,q,S.tries===0,dayNumber());save()}catch(e){}}
/* ---------- parent reset (two steps) ---------- */
function closeModal(){const m=$('#modal');if(m)m.remove()}
function parentModal(step,ctx){closeModal();const m=document.createElement('div');m.className='modal';m.id='modal';
 if(step===0){const a=rnd(11,19),b=rnd(12,19);m.dataset.ans=a+b;m.innerHTML=`<div class="mbox"><h3>🔒 ${L('ركن الأهل','Parent corner')}</h3><p>${L('للتأكّد أنّك شخص بالغ، احسب:','To make sure you are a grown-up, solve:')}<br><b class="ltr" style="font-size:34px">${a} + ${b} = ?</b></p><input id="mans" inputmode="numeric" autocomplete="off"><div class="acts"><button class="btn" data-act="mclose">${L('إلغاء','Cancel')}</button><button class="btn pri" data-act="pgate">${L('دخول','Enter')}</button></div></div>`}
 else if(step===1)m.innerHTML=`<div class="mbox"><h3>🗑️ ${L('مسح التقدّم','Erase progress')}</h3><p>${L('هل تريد مسح كل النجوم والأوسمة والتقدّم؟','Do you want to erase all stars, badges and progress?')}</p><div class="acts"><button class="btn" data-act="mclose">${L('إلغاء','Cancel')}</button><button class="btn sec" data-act="mstep2">${L('متابعة','Continue')}</button></div></div>`;
 else{const a=rnd(11,19),b=rnd(12,19);m.dataset.ans=a+b;m.innerHTML=`<div class="mbox"><h3>🔒 ${L('تأكيد ثانٍ','Second confirmation')}</h3><p>${L('للتأكّد أنّك شخص بالغ، احسب:','To make sure you are a grown-up, solve:')}<br><b class="ltr" style="font-size:34px">${a} + ${b} = ?</b></p><input id="mans" inputmode="numeric" autocomplete="off"><div class="acts"><button class="btn" data-act="mclose">${L('إلغاء','Cancel')}</button><button class="btn pri" data-act="mreset">${L('نعم، امسح','Yes, erase')}</button></div></div>`}
 document.body.appendChild(m)}
const BK='AMMAR1.';
const mkCode=()=>BK+btoa(unescape(encodeURIComponent(JSON.stringify({prog:state.prog,bonus:state.bonus||0,buddy:state.buddy,examBest:state.examBest||0,stats:state.stats||{},srs:state.srs||{},mstars:state.mstars||0,daily:state.daily,streak:state.streak,quiz:state.quiz||{}}))));
function parentMenu(msg){closeModal();const m=document.createElement('div');m.className='modal';m.id='modal';
 m.innerHTML=`<div class="mbox pm"><h3>👨‍👩‍👦 ${L('ركن الأهل','Parent corner')}</h3>
 <button class="btn pri" data-act="report" style="width:100%;margin-top:8px">📊 ${L('تقرير للأهل: ماذا يحتاج أن نذاكر؟','Parent report: what to practise?')}</button>
 <button class="btn" data-act="voice" style="width:100%;margin-top:8px">🗣️ ${L('اختيار صوت النطق','Choose the speaking voice')}</button>
 <button class="btn" data-act="photo" style="width:100%;margin-top:8px">📷 ${L('صورة عمّار','Ammar’s photo')}</button>
 <p class="pnote">${L('تبقى صورة عمّار على هذا الجهاز فقط ولا تدخل في رمز النسخة الاحتياطية.','Ammar’s photo stays on this device only and is not part of the backup code.')}</p>
 <div class="pms"><b>⭐ ${L('هدية نجوم لعمّار','Gift stars to Ammar')}</b><p>${L('المجموع الآن','Total now')}: <b class="ltr">⭐ ${totalStars()}</b> · ${L('منها هدايا','gifts')}: <b class="ltr">${state.bonus||0}</b></p>
 <div class="acts">${[1,3,5,10].map(n=>`<button class="btn sec" data-act="pstars" data-n="${n}">+${n} ⭐</button>`).join('')}<button class="btn" data-act="pstars" data-n="-5">−5</button></div></div>
 <div class="pms"><b>💾 ${L('نسخة احتياطية','Backup')}</b><p>${L('احفظ هذا الرمز في مكان آمن. إذا ضاع التقدّم الصقه هنا لاسترجاعه.','Keep this code somewhere safe. If progress is lost, paste it here to restore.')}</p>
 <textarea id="pcode" rows="3" spellcheck="false">${mkCode()}</textarea><div class="acts"><button class="btn" data-act="pcopy">📋 ${L('نسخ الرمز','Copy code')}</button><button class="btn pri" data-act="prestore">📥 ${L('استرجاع من الرمز','Restore from code')}</button></div></div>
 ${msg?`<div class="pmsg">${msg}</div>`:''}
 <div class="acts"><button class="btn" data-act="parent1">🗑️ ${L('مسح التقدّم','Erase')}</button><button class="btn pri" data-act="mdone">${L('تمّ','Done')}</button></div></div>`;
 document.body.appendChild(m)}


function renderReport(){S={screen:'report'};stopSpeech();setTheme({c:'#5b6cff',c2:'#3a43c9'});renderTop();
 const st=Object.values(state.stats||{}),ar=state.lang==='ar',lbl=o=>ar?o.ar:o.en;
 const tot=st.reduce((a,o)=>a+o.n,0),wr=st.reduce((a,o)=>a+o.w,0),acc=tot?Math.round((tot-wr)/tot*100):0;
 const head=`<div class="lvhead"><button class="btn mini" data-act="home">${L('→ رجوع','← Back')}</button><h2>📊 ${L('تقرير للأهل','Parent report')}</h2><button class="btn mini rp-print" data-act="rprint">🖨️ ${L('طباعة','Print')}</button></div>`;
 if(!tot){app().innerHTML=head+focusCard()+reportCardsHTML()+`<div class="result"><div style="font-size:70px">📭</div><h2>${L('لا توجد بيانات بعد','No data yet')}</h2><p>${L('سيظهر التقرير بعد أن يلعب عمّار بعض الجولات. الإجابات تُحسب من بداية هذا التحديث.','The report appears after Ammar plays a few rounds. Answers are counted from this update on.')}</p></div>`;return}
 const sub=g=>({math:L('الرياضيات','Math'),english:L('الإنجليزية','English'),science:L('العلوم','Science'),humanities:L('الدراسات','Humanities'),phonics:L('الفونيكس والقراءة','Phonics & Reading'),pshe:L('PSHE','PSHE'),computing:L('الحاسوب','Computing'),arabic:L('العربية','Arabic'),quran:L('القرآن','Quran')})[g];
 const grp=Object.keys(SUBGRP).reduce((m,k)=>(m[SUBGRP[k]]=1,m),{}),groups=Object.keys(grp);
 const bySub=groups.map(g=>{const a=st.filter(o=>SUBGRP[o.s]===g),n=a.reduce((x,o)=>x+o.n,0),w=a.reduce((x,o)=>x+o.w,0);return{g,n,w,acc:n?Math.round((n-w)/n*100):null}}).filter(x=>x.n);
 // merge the same topic across levels
 const m={};st.forEach(o=>{const k=SUBGRP[o.s]+'|'+o.en,t=m[k]=m[k]||{g:SUBGRP[o.s],ar:o.ar,en:o.en,n:0,w:0,lv:new Set()};t.n+=o.n;t.w+=o.w;t.lv.add(o.l)});
 const topics=Object.values(m).map(t=>({...t,rate:t.w/t.n})),weak=topics.filter(t=>t.n>=3&&t.rate>=.3).sort((a,b)=>b.rate-a.rate||b.n-a.n),strong=topics.filter(t=>t.n>=5&&t.rate<=.1).sort((a,b)=>b.n-a.n).slice(0,6);
 const bar=(pct,cls)=>`<span class="rbar ${cls||''}"><i style="width:${pct}%"></i></span>`;
 const row=t=>{const pct=Math.round(t.rate*100);return `<div class="rrow"><div class="rt"><b>${lbl(t)}</b><span class="rchip">${sub(t.g)}</span></div><div class="rm">${bar(pct,pct>=50?'hi':'mid')}<span>${L(`أخطأ في ${t.w} من ${t.n} (${pct}٪)`,`missed ${t.w} of ${t.n} (${pct}%)`)}</span></div></div>`};
 app().innerHTML=head+`<div class="rsum"><div><b class="ltr">${tot}</b><span>${L('سؤالًا أجاب عنه','questions answered')}</span></div><div><b class="ltr">${acc}%</b><span>${L('صحيحة من أول محاولة','right on the first try')}</span></div><div><b class="ltr">${weak.length}</b><span>${L('موضوعات تحتاج مذاكرة','topics to practise')}</span></div></div>
 ${focusCard()}${reportCardsHTML()}
 <h3 class="sech">🎯 ${L('ذاكر معه هذه الموضوعات','Practise these topics together')}</h3>
 <div class="rcard">${weak.length?weak.slice(0,10).map(row).join(''):`<p class="rok">🎉 ${L('لا توجد موضوعات ضعيفة حاليًا. أحسن عمّار!','No weak topics right now. Well done, Ammar!')}</p>`}</div>
 ${weak.length?`<p class="note" style="text-align:start">${L('الموضوعات التي أخطأ فيها في ٣٠٪ أو أكثر من الأسئلة (بعد ٣ أسئلة على الأقل). الأحمر معناه ٥٠٪ فأكثر. جرّب شرح الفكرة بالأشياء الحقيقية ثم العب الجولة معه.','Topics missed in 30% or more of the questions (after at least 3 questions). Red means 50% or more. Try explaining the idea with real objects, then play the round together.')}</p>`:''}
 <h3 class="sech">📚 ${L('حسب المادة','By subject')}</h3>
 <div class="rcard">${bySub.map(x=>`<div class="rrow"><div class="rt"><b>${sub(x.g)}</b></div><div class="rm">${bar(x.acc,x.acc<60?'hi':x.acc<80?'mid':'ok')}<span>${L(`${x.acc}٪ من ${x.n} سؤال`,`${x.acc}% of ${x.n} q`)}</span></div></div>`).join('')}</div>
 ${strong.length?`<h3 class="sech">💪 ${L('نقاط القوة','Strong topics')}</h3><div class="rcard">${strong.map(t=>`<div class="rrow"><div class="rt"><b>${lbl(t)}</b><span class="rchip">${sub(t.g)}</span></div><div class="rm">${bar(100-Math.round(t.rate*100),'ok')}<span>${L(`${100-Math.round(t.rate*100)}٪ صحيحة`,`${100-Math.round(t.rate*100)}% right`)}</span></div></div>`).join('')}</div>`:''}
 <div class="acts" style="margin-top:18px"><button class="btn" data-act="rclear">🗑️ ${L('مسح بيانات التقرير فقط','Clear report data only')}</button></div>`}

/* ---------- events ---------- */
document.addEventListener('click',e=>{unlockAudio();const rg=e.target.closest('[data-r]');if(rg){ac();colourTap(rg.getAttribute('data-r'),rg);return}const t=e.target.closest('[data-act]');if(!t)return;ac();const a=t.dataset.act;
 switch(a){
  case 'home':closeModal();SFX.tap();renderHome();break;
  case 'funhub':SFX.tap();renderFunHub();break;
  case 'heroes':SFX.tap();renderHeroes();break;
  case 'buddy':state.buddy=+t.dataset.i;save();SFX.ok();renderHeroes();break;
  case 'memmenu':SFX.tap();renderMemMenu();break;
  case 'mstart':SFX.tap();startMem(+t.dataset.n);break;
  case 'mflip':flipMem(+t.dataset.i);break;
  case 'color':case 'colmenu':SFX.tap();renderColMenu();break;
  case 'cpic':COLUI.pic=+t.dataset.i;SFX.tap();if(picOpen(COLUI.pic))renderColor();else{toast(L(`تحتاج ⭐ ${N(PICS[COLUI.pic]?PICS[COLUI.pic].need:0)} لفتح هذه الصورة`,`You need ⭐ ${PICS[COLUI.pic]?PICS[COLUI.pic].need:0} to unlock this picture`),true);renderColMenu()}break;
  case 'cpick':if(PALETTE.some(p=>p.hex===t.dataset.c)){COLUI.color=t.dataset.c;SFX.tap();renderColor()}break;
  case 'cundo':{const pc=PICS[COLUI.pic];if(pc&&colUndo(pc.id))SFX.tap();renderColor();break}
  case 'cclear':{const pc=PICS[COLUI.pic];if(pc&&confirm(L('مسح تلوين هذه الصورة؟','Clear the colours of this picture?'))){colClear(pc.id);SFX.tap();renderColor()}break}
  case 'subj':SFX.tap();renderLevels(t.dataset.id);break;
  case 'lvl':SFX.tap();startRound(S.subj,+t.dataset.l);break;
  case 'levels':S.mission?renderHome():renderLevels(S.subj);break;
  case 'back':stopSpeech();S.mission?renderHome():S.quiz?renderQuizMenu():renderLevels(S.subj);break;
  case 'quizmenu':SFX.tap();renderQuizMenu();break;
  case 'quiz':SFX.tap();startQuiz(t.dataset.id);break;
  case 'quizagain':SFX.tap();startQuiz(S.quiz);break;
  case 'ch':answer(+t.dataset.i);break;
  case 'rvsay':{const r=S.wrl[+t.dataset.i];speakSeq([r.n,...r.a.split(' + ')]);break}
  case 'exam':SFX.tap();startExam();break
  case 'st':{if(S.lock)break;const k=+t.dataset.i,sp=S.sp,sl=sp.slots.indexOf(-1);if(sl<0||sp.slots.includes(k))break;sp.slots[sl]=k;SFX.tap();drawSpell();if(!sp.slots.includes(-1))spellCheck();break}
  case 'ss':{if(S.lock)break;S.sp.slots[+t.dataset.i]=-1;drawSpell();break}
  case 'sbk':{if(S.lock)break;const sl=S.sp.slots;for(let k=sl.length-1;k>=0;k--){if(sl[k]>=0){sl[k]=-1;break}}drawSpell();break}
  case 'sclr':{if(S.lock)break;S.sp.slots.fill(-1);drawSpell();break}
  case 'ml':case 'mr':mClick(a==='ml'?'l':'r',+t.dataset.i,t);break
  case 'tk':{if(S.lock)break;const i=+t.dataset.i,q=S.qs[S.i];if(S.sel.has(i)){S.sel.delete(i);t.classList.remove('sel')}else if(S.sel.size<2){S.sel.add(i);t.classList.add('sel')}SFX.tap();const b=$('#tkgo');if(b)b.disabled=S.sel.size!==2;break}
  case 'tkgo':{if(S.lock||S.sel.size!==2)break;const q=S.qs[S.i],bad=[...S.sel].filter(i=>!q.choices[i].ok);
   if(S.exam){S.lock=true;examRec(q,2-bad.length);SFX.tap();setTimeout(nextQ,400);break}
   if(!bad.length){S.lock=true;S.sel.forEach(i=>{const e=document.querySelector(`.choice[data-i="${i}"]`);e.classList.remove('sel');e.classList.add('right')});SFX.ok();if(!S.tries)S.score++;praise();setTimeout(nextQ,1300)}
   else{S.tries++;if(q.rev){(S.wr=S.wr||new Map()).set(q.key,q.rev)}SFX.boing();encourage();bad.forEach(i=>{const e=document.querySelector(`.choice[data-i="${i}"]`);e.classList.remove('sel');e.classList.add('wrong');S.sel.delete(i)});$('#tkgo').disabled=true;
    scaffold(q,S.tries,()=>q.choices.map((c,i)=>c.ok?document.querySelector(`.choice[data-i="${i}"]`):null))}break}
  case 'vc':pickVerse(+t.dataset.n);break;
  case 'listen':{const q=S.qs[S.i];if(q&&q.speak){if(!speak(q.speak.t,q.speak.l,q.speak.r))toast(L('الصوت غير متاح على هذا الجهاز','Sound is not available on this device'),true)}break}
  case 'hint':{const q=S.qs[S.i],ex=q.items[Math.min(S.ord.placed,q.items.length-1)];if(!speak(ex.t,'ar-SA',.65))toast(L('الصوت غير متاح — انظر إلى أرقام الآيات 👀','Sound not available — look at the verse numbers 👀'),true);break}
  case 'mission':SFX.tap();startMission();break;
  case 'again':S.mission?startMission():startRound(S.subj,S.lvl);break;
  case 'next':startRound(S.subj,S.lvl+1);break;
  case 'rng':state.quranRange=t.dataset.v;save();SFX.tap();renderLevels('quran');break;
  case 'lang':state.lang=state.lang==='ar'?'en':'ar';save();applyLang();rerender();break;
  case 'snd':state.sound=!state.sound;save();if(!state.sound)stopSpeech();renderTop();break;
  case 'parent':parentModal(0);break;
  case 'parent1':parentModal(1);break;
  case 'pgate':{const m=$('#modal');if(+($('#mans').value||0)===+m.dataset.ans){SFX.ok();parentMenu()}else{SFX.boing();toast(L('إجابة غير صحيحة','Not correct'),true)}break}
  case 'pstars':{state.bonus=Math.max(0,(state.bonus||0)+(+t.dataset.n));save();SFX.ok();renderTop();parentMenu();break}
  case 'pcopy':{const ta=$('#pcode');ta.select();try{document.execCommand('copy')}catch(e){}try{navigator.clipboard&&navigator.clipboard.writeText(ta.value)}catch(e){}toast(L('تمّ نسخ الرمز ✔','Code copied ✔'),true);break}
  case 'prestore':{if(restoreFromCode($('#pcode').value)){SFX.win();renderTop();parentMenu('✅ '+L('تمّ استرجاع التقدّم','Progress restored'))}else{SFX.boing();toast(L('الرمز غير صحيح','That code is not valid'),true)}break}
  case 'mdone':closeModal();rerender();break;
  case 'report':closeModal();SFX.tap();renderReport();break;
  case 'rprint':window.print();break;
  case 'rclear':if(confirm(L('مسح بيانات التقرير؟ (النجوم لن تتأثر)','Clear the report data? (Stars are not affected)'))){state.stats={};save();renderReport()}break;
  case 'voice':voiceModal();break;
  case 'photo':SFX.tap();pickPhotoFile();break;
  case 'photosave':{if(!PH)break;if(applyPhotoDataUrl(photoCropToDataUrl(PH.img,PH.zoom,PH.cx,PH.cy))){SFX.ok();closePhotoEditor();rerender()}break}
  case 'photoclear':SFX.tap();removeProfilePhoto();closePhotoEditor();rerender();break;
  case 'photocancel':closePhotoEditor();break;
  case 'vtest':{const v=VL[t.dataset.p][+t.dataset.i];speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t.dataset.p==='en'?'Wood, metal, plastic, glass':'بَ، بِ، بُ');u.voice=v;u.lang=v.lang;u.rate=t.dataset.p==='en'?.85:.8;speechSynthesis.speak(u);break}
  case 'vpick':{const v=VL[t.dataset.p][+t.dataset.i];state.voices=state.voices||{};state.voices[t.dataset.p]=v.name;save();SFX.tap();voiceModal();break}
  case 'mclose':closeModal();break;
  case 'mstep2':parentModal(2);break;
  case 'mreset':{const m=$('#modal');if(+($('#mans').value||0)===+m.dataset.ans){state.prog={};state.bonus=0;state.buddy=undefined;state.stats={};save();closeModal();toast(L('تمّ مسح التقدّم','Progress erased'),true);renderHome()}else{SFX.boing();toast(L('إجابة غير صحيحة','Not correct'),true)}break}
 }});
function rerender(){
 if(S.screen==='home')renderHome();
 else if(S.screen==='levels')renderLevels(S.subj);
 else if(S.screen==='play'){const q=S.qs[S.i],lock=S.lock,tries=S.tries,ord=S.ord;renderPlay();S.lock=lock;S.tries=tries;if(q.kind==='order'){S.ord=ord;renderOrder()}}
 else if(S.screen==='result')renderResult(true);
 else if(S.screen==='quizmenu')renderQuizMenu()
 else if(S.screen==='funhub')renderFunHub();
 else if(S.screen==='heroes')renderHeroes();
 else if(S.screen==='report')renderReport();
 else if(S.screen==='memmenu')renderMemMenu();
 else if(S.screen==='mem')renderMem();
 else if(S.screen==='color')renderColor()
 else if(S.screen==='colmenu')renderColMenu()}
