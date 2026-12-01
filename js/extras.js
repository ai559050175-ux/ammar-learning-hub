/* ===================== SCIENCE: HUMAN BODY ===================== */
const BODYS={id:'body',icon:'🧒',c:'#2ec27e',c2:'#14935a',name:{ar:'جسم الإنسان',en:'Human Body'},game:{ar:'تعرّف على جسمك',en:'Know Your Body'}};
const MATREV={id:'mats',icon:'🧱',c:'#2ec27e',c2:'#14935a',name:{ar:'مراجعة المواد',en:'Materials Revision'},game:{ar:'مراجعة المواد وخصائصها',en:'Materials & Properties'}};
const MSPELL={id:'mspell',icon:'✍️',c:'#2ec27e',c2:'#14935a',name:{ar:'تهجئة المواد',en:'Materials Spelling'},game:{ar:'تهجئة كلمات المواد',en:'Spell the Words'}};
const MFUN={id:'mfun',icon:'🎲',c:'#2ec27e',c2:'#14935a',name:{ar:'ألعاب المواد',en:'Materials Games'},game:{ar:'ألعاب المواد',en:'Materials Games'}};
const ALLS=[...SUBJ,BODYS,MATREV,MSPELL,MFUN];
LVD.body=[{ar:'اضغط على أجزاء الجسم',en:'Tap the body parts'},{ar:'الحواس الخمس وأجزاء أخرى',en:'The five senses & more parts'},{ar:'ماذا نفعل بكل جزء؟',en:'What do we use each part for?'},{ar:'تحدّي الجسم: أعداد وأعضاء وحواس',en:'Body challenge: counts, organs, senses'}];

/* ===================== SCIENCE: MATERIALS REVISION ===================== */
LVD.mats=[{ar:'سمّ الخامة: زجاج · خشب · معدن · بلاستيك',en:'Name the material (4 words)'},{ar:'كل الخامات + اختر كلمتين + شيء أم خامة؟',en:'All 8 materials · tick two · object or material?'},{ar:'وصّل بالخط + ماصّ أو مانع للماء',en:'Join with lines + absorbent / waterproof'},{ar:'امتحان المراجعة: ١٠ أسئلة مخلوطة',en:'Revision exam: 10 mixed questions'}];
const MAR={glass:'زجاج',wood:'خشب',metal:'معدن',plastic:'بلاستيك',fabric:'قماش',rubber:'مطاط',leather:'جلد',paper:'ورق',hard:'صلب',soft:'ناعم',shiny:'لامع',rough:'خشن',flexible:'مرن',clear:'شفاف',light:'خفيف',waterproof:'مانع للماء',absorbent:'ماصّ',bumpy:'غير أملس (ناتئ)',transparent:'شفّاف'};
const wd=w=>`<span dir="ltr">${w}</span><small dir="rtl" class="arab">${MAR[w]}</small>`;
const mvis=(e,n)=>`<div class="em">${e}</div><div class="word ltr">${n}</div>`;
const SVT=`<svg viewBox="0 0 46 42" style="width:1em;height:1em;vertical-align:-.12em"><rect x="3" y="8" width="40" height="7" rx="2" fill="#a0602a"/><rect x="6" y="15" width="5" height="22" fill="#8a4f20"/><rect x="35" y="15" width="5" height="22" fill="#8a4f20"/></svg>`,SVU=`<svg viewBox="0 0 46 42" style="width:1em;height:1em;vertical-align:-.12em"><path d="M10 4h26l-3 36H13z" fill="#cfeaff" stroke="#6aa7d6" stroke-width="2"/><path d="M12 16h22" stroke="#6aa7d6" stroke-width="1.5"/></svg>`,SVB=`<svg viewBox="0 0 46 42" style="width:1em;height:1em;vertical-align:-.12em"><polygon points="23,3 42,12 23,21 4,12" fill="#d9a063"/><polygon points="4,12 23,21 23,40 4,31" fill="#b9793c"/><polygon points="42,12 23,21 23,40 42,31" fill="#9a5f28"/></svg>`,SVM=`<svg viewBox="0 0 46 42" style="width:1em;height:1em;vertical-align:-.12em"><rect x="3" y="12" width="40" height="22" rx="4" fill="#3b8fe0"/><g fill="#7bb8f0"><circle cx="12" cy="20" r="2.5"/><circle cx="23" cy="20" r="2.5"/><circle cx="34" cy="20" r="2.5"/><circle cx="12" cy="28" r="2.5"/><circle cx="23" cy="28" r="2.5"/><circle cx="34" cy="28" r="2.5"/></g></svg>`;
const MOBJ={glass:[[SVU,'tumbler']],wood:[[SVT,'table'],[SVB,'toy block']],metal:[['🥄','spoon']],plastic:[['🪣','bucket'],['🦆','toy duck']],fabric:[['👗','dress']],rubber:[['🎈','balloons'],['🛞','tire']],leather:[['👜','handbag']],paper:[['📚','books']]};
const MAT4=['glass','wood','metal','plastic'],MAT8=Object.keys(MOBJ);
function matLab(pool){const m=pick(pool),[e,n]=pick(MOBJ[m]);const ds=sample(pool.filter(x=>x!==m),3);
 return{rev:{e,n,a:m},key:'m1:'+n+m,title:{ar:'ما الخامة المصنوع منها هذا الشيء؟',en:'What material is it made of?'},visual:mvis(e,n),speak:SP(n),auto:1,fallback:`<b class="ltr">${n}</b>`,choices:shuffle([m,...ds]).map(x=>ch(()=>wd(x),x===m)),cols:2}}
const mats1=()=>matLab(MAT4),mats1b=()=>matLab(MAT8);
const TICK={wood:[['hard','rough'],['soft','shiny']],metal:[['hard','shiny'],['flexible','clear']],plastic:[['light','waterproof'],['soft','hard']]};
function matTick(){const m=pick(Object.keys(TICK)),[ok,no]=TICK[m];
 return{rev:{e:'',n:m,a:ok.join(' + ')},kind:'multi',key:'mt:'+m,title:{ar:`اختر الكلمتين اللتين تصفان ${MAR[m]} (${m})`,en:`Tick the TWO words that best describe ${m}`},visual:`<div class="word ltr">${m}</div>`,speak:SP(m),fallback:'',choices:shuffle([...ok,...no]).map(x=>ch(()=>wd(x),ok.includes(x))),cols:2}}
const MPROP=[[SVM,'rubber mat','waterproof'],['🐟','fish bowl','transparent'],['🐚','shell','rough'],['🧽','sponge','absorbent'],['🍍','pineapple','bumpy'],['💍','ring','shiny']],PROPS=['bumpy','rough','absorbent','waterproof','shiny','transparent'];
function matPair(){const [e,n,p]=pick(MPROP);return{rev:{e,n,a:p},key:'mp:'+n,title:{ar:'أيّ كلمة تصف هذا الشيء؟',en:'Which word describes it?'},visual:mvis(e,n),speak:SP(n),auto:1,fallback:`<b class="ltr">${n}</b>`,choices:shuffle([p,...sample(PROPS.filter(x=>x!==p),3)]).map(x=>ch(()=>wd(x),x===p)),cols:2}}
const MSORT=[['☁️','cotton ball','absorbent'],['🟤','clay','absorbent'],['🧽','sponge','absorbent'],['🧻','tissue paper','absorbent'],['👚','fabric','absorbent'],['🧥','raincoat','waterproof'],['🍽️','ceramic plate','waterproof'],['🛍️','plastic bag','waterproof'],['🧤','rubber glove','waterproof'],['🌯','aluminum foil','waterproof']];
function matSort(){const [e,n,p]=pick(MSORT);return{rev:{e,n,a:p},key:'ms:'+n,title:{ar:'ضع الشيء في العمود الصحيح: ماصّ أم مانع للماء؟',en:'Sort it: absorbent or waterproof?'},visual:mvis(e,n),speak:SP(n),auto:1,fallback:`<b class="ltr">${n}</b>`,choices:shuffle(['absorbent','waterproof']).map(x=>ch(()=>wd(x),x===p)),cols:2}}
const OMW=[['spoon','object'],['tumbler','object'],['toy duck','object'],['toy block','object'],['table','object'],['handbag','object'],['wood','material'],['glass','material'],['metal','material'],['plastic','material'],['fabric','material'],['rubber','material']];
function matOM(){const [w,k]=pick(OMW);return{rev:{e:'',n:w,a:k},key:'mo:'+w,title:{ar:'هل هذه الكلمة شيء (object) أم خامة (material)؟',en:'Is it an object or a material?'},visual:`<div class="word ltr">${w}</div>`,speak:SP(w),auto:1,fallback:'',choices:[ch(()=>`<span dir="ltr">object</span><small dir="rtl" class="arab">شيء</small>`,k==='object'),ch(()=>`<span dir="ltr">material</span><small dir="rtl" class="arab">خامة</small>`,k==='material')],cols:2}}
 function matMatch(){let pairs;
 if(Math.random()<.5)pairs=sample(MPROP,4).map(([e,n,p])=>({id:n,l:`<span class="ic">${e}</span><span dir="ltr">${n}</span>`,r:wd(p),rev:{e,n,a:p}}));
 else pairs=sample(Object.keys(MOBJ),4).map(m=>{const [e,n]=pick(MOBJ[m]);return{id:m,l:`<span class="ic">${e}</span><span dir="ltr">${n}</span>`,r:wd(m),rev:{e,n,a:m}}});
 return{kind:'match',key:'mm:'+pairs.map(p=>p.id).sort().join(),title:{ar:'وصّل كل شيء بما يناسبه',en:'Match each object with its pair'},pairs}}

/* ---- spelling ---- */
const SPW=[['wood','🪵','خشب',1],['glass',SVU,'زجاج',1],['metal','🔩','معدن',1],['spoon','🥄','معلقة',1],['dress','👗','فستان',1],['books','📚','كتب',1],['ring','💍','خاتم',1],['clay','🟤','طين',1],['shell','🐚','صدفة',1],['table',SVT,'طاولة',1],
 ['plastic','🛍️','بلاستيك',2],['rubber','🎈','مطاط',2],['fabric','👚','قماش',2],['leather','👜','جلد',2],['paper','📄','ورق',2],['bucket','🪣','دلو',2],['sponge','🧽','إسفنجة',2],['tumbler',SVU,'كوب',2],['handbag','👜','حقيبة يد',2],['balloons','🎈','بالونات',2],['pineapple','🍍','أناناس',2],['raincoat','🧥','معطف مطر',2],
 ['hard','','صلب',3],['soft','','ناعم',3],['shiny','💍','لامع',3],['rough','🐚','خشن',3],['light','','خفيف',3],['clear','','شفاف',3],['bumpy','🍍','غير أملس',3],['flexible','','مرن',3],
 ['waterproof','🧥','مانع للماء',4],['transparent','🐟','شفّاف',4],['absorbent','🧽','ماصّ',4],['aluminum','🌯','ألومنيوم',4],['ceramic','🍽️','سيراميك',4],['tissue','🧻','مناديل ورقية',4],['cotton','☁️','قطن',4]];
function spell(l){const w=pick(SPW.filter(x=>x[3]===l));return{kind:'spell',key:'sp:'+w[0],title:{ar:'رتّب الحروف لتكوّن الكلمة',en:'Put the letters in order to spell the word'},word:w[0],visual:`<div class="em">${w[1]||'✏️'}</div><div class="vname arab">${w[2]}</div>`,speak:SP(w[0]),fallback:'',rev:{e:w[1],n:w[0],a:w[2]}}}
function drawSpell(){const sp=S.sp;$('#spslots').innerHTML=sp.slots.map((k,i)=>`<button class="sps${sp.w?' w':''}" data-act="ss" data-i="${i}" dir="ltr">${k>=0?sp.tiles[k].c:''}</button>`).join('');$('#sptiles').innerHTML=sp.tiles.map((t,i)=>`<button class="spt${sp.w?' w':''}" data-act="st" data-i="${i}" dir="ltr" ${sp.slots.includes(i)?'disabled':''}>${t.c}</button>`).join('')}
function spellCheck(){const q=S.qs[S.i],w=S.sp.slots.map(k=>S.sp.tiles[k].c).join(S.sp.jn||'');S.lock=true;
 if(w===q.word){document.querySelectorAll('.sps').forEach(e=>e.classList.add('ok'));SFX.ok();if(!S.tries)S.score++;praise();speak(q.say||q.word,'en-GB',.85);setTimeout(nextQ,1700)}
 else{S.tries++;(S.wr=S.wr||new Map()).set(q.key,q.rev);SFX.boing();encourage();document.querySelectorAll('.sps').forEach(e=>e.classList.add('bad'));setTimeout(()=>{if(S.screen!=='play')return;S.sp.slots.fill(-1);S.lock=false;drawSpell();if(S.tries>=3)toast(q.word,true);else cueAttn()},800)}}
/* ---- games ---- */
const FACTS=[['A sponge','absorbent','waterproof'],['A raincoat','waterproof','absorbent'],['A cotton ball','absorbent','waterproof'],['Tissue paper','absorbent','waterproof'],['A plastic bag','waterproof','absorbent'],['A rubber glove','waterproof','absorbent'],['Clay','absorbent','waterproof'],['Wood','hard','soft'],['Metal','shiny','soft'],['A ring','shiny','rough'],['A shell','rough','transparent'],['A fish bowl','transparent','absorbent'],['A pineapple','bumpy','shiny'],['Plastic','waterproof','absorbent']];
function tf(){const [sb,t,f]=pick(FACTS),isT=Math.random()<.5,st=`${sb} is ${isT?t:f}.`;return{rev:{e:'',n:sb.replace(/^An? /,''),a:t},key:'tf:'+st,title:{ar:'صح أم خطأ؟',en:'True or false?'},visual:`<div class="word ltr" style="font-size:38px">${st}</div>`,speak:SP(st,.8),auto:1,fallback:'',choices:[ch(()=>`<span dir="ltr">✔ True</span><small dir="rtl" class="arab">صح</small>`,isT),ch(()=>`<span dir="ltr">✘ False</span><small dir="rtl" class="arab">خطأ</small>`,!isT)],cols:2}}
const allPics=()=>{const seen=new Set();return [...MSORT.map(x=>[x[0],x[1]]),...MPROP.map(x=>[x[0],x[1]]),...Object.values(MOBJ).flat()].filter(x=>!seen.has(x[0])&&seen.add(x[0]))};
const picN=(e,n,ok)=>ch(()=>`<span class="ic">${e}</span><span dir="ltr" style="font-size:.7em">${n}</span>`,ok);
const RIDM=[['I am hard and shiny.','metal'],['I am hard and rough.','wood'],['I am light and waterproof.','plastic'],['I am soft and absorbent.','fabric'],['I am flexible and waterproof.','rubber']];
const RIDO=[['I am waterproof. I keep you dry in the rain.','raincoat','🧥'],['I am absorbent. I clean up spills.','sponge','🧽'],['I am shiny. I go on a finger.','ring','💍'],['I am waterproof. I hold your shopping.','plastic bag','🛍️'],['I am absorbent. You blow your nose with me.','tissue paper','🧻'],['I am absorbent. I am soft and white.','cotton ball','☁️']];
function riddle(){if(Math.random()<.5){const [t,m]=pick(RIDM);return{rev:{e:'',n:m,a:m},key:'rm:'+m+t,title:{ar:'أنا مين؟ ما الخامة؟',en:'What material am I?'},visual:`<div class="word ltr" style="font-size:36px">${t}</div><div class="em">❓</div>`,speak:SP(t,.8),auto:1,fallback:'',choices:shuffle([m,...sample(MAT8.filter(x=>x!==m),3)]).map(x=>ch(()=>wd(x),x===m)),cols:2}}
 const [t,n,e]=pick(RIDO);const ds=sample(MSORT.filter(x=>x[1]!==n),3);return{rev:{e,n,a:n},key:'ro:'+n,title:{ar:'أنا مين؟ ما الشيء؟',en:'What object am I?'},visual:`<div class="word ltr" style="font-size:34px">${t}</div><div class="em">❓</div>`,speak:SP(t,.8),auto:1,fallback:'',choices:shuffle([[e,n,1],...ds.map(x=>[x[0],x[1],0])]).map(x=>picN(x[0],x[1],x[2])),cols:2}}
function listenPick(){if(Math.random()<.5){const all=allPics(),[e,n]=pick(all),ds=sample(all.filter(x=>x[1]!==n),3);return{rev:{e,n,a:n},key:'lp:'+n,title:{ar:'اسمع الكلمة واختر الصورة الصحيحة',en:'Listen and pick the right picture'},visual:'<div class="em">👂</div>',speak:SP(n),auto:1,fallback:'',choices:shuffle([[e,n,1],...ds.map(x=>[x[0],x[1],0])]).map(x=>ch(()=>`<span class="ic">${x[0]}</span>`,x[2])),cols:2}}
 const p=pick(['absorbent','waterproof']),ok=pick(MSORT.filter(x=>x[2]===p)),ds=sample(MSORT.filter(x=>x[2]!==p),3);return{rev:{e:ok[0],n:ok[1],a:p},key:'lq:'+p+ok[1],title:{ar:'اسمع الكلمة واختر الشيء المناسب',en:'Listen and pick the matching object'},visual:'<div class="em">👂</div>',speak:SP(p),auto:1,fallback:'',choices:shuffle([ok,...ds]).map(x=>picN(x[0],x[1],x===ok)),cols:2}}
function odd(){const p=pick(['absorbent','waterproof']),o=p==='absorbent'?'waterproof':'absorbent',same=sample(MSORT.filter(x=>x[2]===p),3),ex=pick(MSORT.filter(x=>x[2]===o));return{rev:{e:ex[0],n:ex[1],a:o},key:'od:'+p+ex[1],title:{ar:`أيّهم ليس ${MAR[p]}؟`,en:`Which one is NOT ${p}?`},visual:'<div class="em">🧩</div>',speak:SP('Which one is not '+p),fallback:'',choices:shuffle([ex,...same]).map(x=>picN(x[0],x[1],x===ex)),cols:2}}
/* ---- exam mode ---- */
const fmtT=()=>{const t=S.tFin!==undefined?S.tFin:Math.floor((Date.now()-S.t0)/1000);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0')};
function examRec(q,pts){S.ex.pts[q.part]=(S.ex.pts[q.part]||0)+pts;if(pts<q.max&&q.rev&&q.kind!=='match')S.wr.set(q.key,q.rev)}
function startExam(){setTheme(MATREV);const qs=[];const P=(part,max,q)=>{q.part=part;q.max=max;q.key='x'+part+qs.length+q.key;qs.push(q)};
 const lab=(e,n,m,pool)=>({rev:{e,n,a:m},key:'l'+n,title:{ar:'ما الخامة المصنوع منها هذا الشيء؟',en:'What material is it made of?'},visual:mvis(e,n),speak:SP(n),fallback:'',choices:shuffle([m,...sample(pool.filter(x=>x!==m),3)]).map(x=>ch(()=>wd(x),x===m)),cols:2});
 [['👜','handbag','leather'],[SVT,'table','wood'],['🥄','spoon','metal'],['👗','dress','fabric'],['🪣','bucket','plastic'],['🎈','balloons','rubber'],['📚','books','paper'],[SVU,'tumbler','glass']].forEach(([e,n,m])=>P('A',1,lab(e,n,m,MAT8)));
 [['🥄','spoon','metal'],[SVU,'tumbler','glass'],[SVB,'toy block','wood'],['🦆','toy duck','plastic']].forEach(([e,n,m])=>P('B',1,lab(e,n,m,MAT4)));
 ['wood','spoon','plastic','toy duck','tumbler','metal'].forEach(w=>{const k=OMW.find(x=>x[0]===w)[1];P('C',1,{rev:{e:'',n:w,a:k},key:'o'+w,title:{ar:'هل هذه الكلمة شيء (object) أم خامة (material)؟',en:'Is it an object or a material?'},visual:`<div class="word ltr">${w}</div>`,speak:SP(w),fallback:'',choices:[ch(()=>`<span dir="ltr">object</span><small dir="rtl" class="arab">شيء</small>`,k==='object'),ch(()=>`<span dir="ltr">material</span><small dir="rtl" class="arab">خامة</small>`,k==='material')],cols:2})});
 ['wood','metal','plastic'].forEach(m=>{const [ok,no]=TICK[m][0].concat?[TICK[m][0],TICK[m][1]]:TICK[m];P('D',2,{rev:{e:'',n:m,a:ok.join(' + ')},key:'t'+m,title:{ar:`اختر الكلمتين اللتين تصفان ${MAR[m]} (${m})`,en:`Tick the TWO words that best describe ${m}`},visual:`<div class="word ltr">${m}</div>`,kind:'multi',speak:SP(m),fallback:'',choices:shuffle([...ok,...no]).map(x=>ch(()=>wd(x),ok.includes(x))),cols:2})});
 P('E',6,{kind:'match',key:'mm',title:{ar:'وصّل كل شيء بخاصيته',en:'Pair each object with its property'},pairs:shuffle(MPROP).map(([e,n,p])=>({id:n,l:`<span class="ic">${e}</span><span dir="ltr">${n}</span>`,r:wd(p),rev:{e,n,a:p}}))});
 shuffle(MSORT).forEach(([e,n,p])=>P('F',1,{rev:{e,n,a:p},key:'s'+n,title:{ar:'ضع الشيء في العمود الصحيح: ماصّ أم مانع للماء؟',en:'Sort it: absorbent or waterproof?'},visual:mvis(e,n),speak:SP(n),fallback:'',choices:shuffle(['absorbent','waterproof']).map(x=>ch(()=>wd(x),x===p)),cols:2}));
 const ex={pts:{},max:{}};qs.forEach(q=>ex.max[q.part]=(ex.max[q.part]||0)+q.max);
 S={screen:'play',subj:'mats',lvl:5,exam:true,qs,i:0,score:0,lock:false,ex,t0:Date.now(),wr:new Map()};renderPlay();
 const iv=setInterval(()=>{if(!S.exam||S.screen!=='play'){clearInterval(iv);return}const e=$('#ext');if(e)e.textContent='⏱ '+fmtT()},1000)}
function renderExamResult(again){if(!again){S.tFin=Math.floor((Date.now()-S.t0)/1000);const tot=Object.values(S.ex.pts).reduce((a,b)=>a+b,0);state.examBest=Math.max(state.examBest||0,tot);save();SFX.win();if(tot>=32)confetti()}
 S.screen='result';renderTop();stopSpeech();const nm={A:L('أ · الخامات','A · Materials'),B:L('ب · شيء وخامة','B · Objects & materials'),C:L('ج · شيء أم خامة','C · Object or material'),D:L('د · الخصائص','D · Properties (tick two)'),E:L('هـ · التوصيل','E · Join'),F:L('و · ماصّ أم مانع للماء','F · Absorbent / waterproof')};
 const tot=Object.values(S.ex.pts).reduce((a,b)=>a+b,0),max=Object.values(S.ex.max).reduce((a,b)=>a+b,0);
 const msg=tot>=36?L('ممتاز! جاهز للامتحان 🏆','Excellent! Ready for the exam 🏆'):tot>=28?L('جيد جدًّا! راجع الكلمات الأخيرة 👍','Very good! Review the words below 👍'):L('استمرّ في التدريب، ستتحسّن 💪','Keep practising, you will get better 💪');
 app().innerHTML=`<div class="result"><div style="font-size:70px">${tot>=32?'🏆':'📝'}</div><h2>${L('نتيجة الامتحان','Exam result')}</h2><div style="font-size:54px;font-weight:bold" class="ltr">${tot} / ${max}</div><p>${msg}<br>⏱ <span class="ltr">${fmtT()}</span> · ${L('أفضل درجة','Best')}: <span class="ltr">${state.examBest} / ${max}</span></p>
 <table class="extab" style="margin:8px auto;border-collapse:collapse">${Object.keys(S.ex.max).map(k=>`<tr><td style="text-align:start">${nm[k]}</td><td class="ltr"><b>${S.ex.pts[k]||0} / ${S.ex.max[k]}</b></td></tr>`).join('')}</table>
 ${revHTML()}<div class="acts"><button class="btn pri" data-act="exam">🔄 ${L('امتحان جديد','New exam')}</button><button class="btn" data-act="levels">${L('المستويات','Levels')}</button><button class="btn" data-act="home">🏠</button></div></div>`}
GEN.mats=[null,mats1,()=>pick([mats1b,matTick,matOM])(),()=>pick([matMatch,matMatch,matPair,matSort])(),()=>pick([mats1b,matTick,matTick,matPair,matSort,matOM,matMatch,matMatch,matMatch,matOM])()];
GEN.mspell=[null,()=>spell(1),()=>spell(2),()=>spell(3),()=>spell(4)];
GEN.mfun=[null,tf,riddle,()=>pick([listenPick,odd])(),()=>pick([tf,riddle,listenPick,odd])()];
LVD.mspell=[{ar:'كلمات قصيرة (wood, spoon…)',en:'Short words'},{ar:'كلمات أطول (plastic, handbag…)',en:'Longer words'},{ar:'كلمات الخصائص (shiny, rough…)',en:'Property words'},{ar:'الكلمات الصعبة (waterproof…)',en:'The tricky words'}];
LVD.mfun=[{ar:'صح أم خطأ؟',en:'True or false?'},{ar:'ألغاز: أنا مين؟',en:'Riddles: What am I?'},{ar:'اسمع واختر + الغريب',en:'Listen & pick + odd one out'},{ar:'تحدٍّ مخلوط',en:'Mixed challenge'}];
/* emoji, Arabic (nominative), English, Arabic (after "على") */
const BP={head:['🧑','الرأس','Head','الرأس'],hair:['💇','الشعر','Hair','الشعر'],eyes:['👁️','العينان','Eyes','العينين'],ears:['👂','الأذنان','Ears','الأذنين'],nose:['👃','الأنف','Nose','الأنف'],mouth:['👄','الفم','Mouth','الفم'],
 neck:['','الرقبة','Neck','الرقبة'],chest:['','الصدر','Chest','الصدر'],tummy:['','البطن','Tummy','البطن'],arms:['💪','الذراعان','Arms','الذراعين'],hands:['✋','اليدان','Hands','اليدين'],
 legs:['🦵','الساقان','Legs','الساقين'],knees:['','الركبتان','Knees','الركبتين'],feet:['🦶','القدمان','Feet','القدمين']};
/* parts that legitimately belong to the asked part (a face part is part of the head, etc.) */
const ACCEPT={head:['head','hair','eyes','ears','nose','mouth'],legs:['legs','knees'],arms:['arms','hands']};
/* parts that must never be offered together as wrong answers (they overlap in meaning) */
const CONF={head:['hair','eyes','ears','nose','mouth'],hair:['head'],eyes:['head'],ears:['head'],nose:['head'],mouth:['head'],neck:['head','chest'],chest:['tummy','neck'],tummy:['chest'],arms:['hands'],hands:['arms'],legs:['knees','feet'],knees:['legs','feet'],feet:['legs','knees']};
function bodySVG(hl,stat){const B=(part,tag)=>`<${tag} class="bp${hl===part?' hl':''}" data-part="${part}"`;
 const H=(part,cx,cy,r)=>`<circle class="hit" data-part="${part}" cx="${cx}" cy="${cy}" r="${r}"/>`;
 return `<svg class="bodysvg${stat?' static':''}" viewBox="0 0 300 500" role="img" aria-label="child">
 ${B('ears','circle')} cx="94" cy="108" r="14" fill="#f2b98d"/>${B('ears','circle')} cx="206" cy="108" r="14" fill="#f2b98d"/>
 ${B('neck','rect')} x="133" y="152" width="34" height="42" fill="#f2b98d"/>
 ${B('arms','rect')} x="56" y="196" width="36" height="104" rx="18" fill="#f2b98d"/>${B('arms','rect')} x="208" y="196" width="36" height="104" rx="18" fill="#f2b98d"/>
 ${B('legs','rect')} x="106" y="330" width="38" height="125" rx="10" fill="#5c6bc0"/>${B('legs','rect')} x="156" y="330" width="38" height="125" rx="10" fill="#5c6bc0"/>
 ${B('chest','rect')} x="92" y="188" width="116" height="150" rx="30" fill="#4fc3f7"/>
 ${B('tummy','ellipse')} cx="150" cy="288" rx="36" ry="32" fill="#81d4fa"/><circle class="dec" cx="150" cy="290" r="3.5" fill="#27304d"/>
 ${B('knees','circle')} cx="125" cy="395" r="15" fill="#7986cb"/>${B('knees','circle')} cx="175" cy="395" r="15" fill="#7986cb"/>
 ${B('feet','ellipse')} cx="118" cy="468" rx="30" ry="15" fill="#ef5350"/>${B('feet','ellipse')} cx="182" cy="468" rx="30" ry="15" fill="#ef5350"/>
 ${B('hands','circle')} cx="74" cy="316" r="20" fill="#f2b98d"/>${B('hands','circle')} cx="226" cy="316" r="20" fill="#f2b98d"/>
 ${B('head','circle')} cx="150" cy="108" r="58" fill="#f7c9a1"/>
 ${B('hair','path')} d="M92 104 C88 40 212 40 208 104 C196 78 168 66 150 66 C132 66 104 78 92 104Z" fill="#5a3825"/>
 ${B('eyes','ellipse')} cx="128" cy="108" rx="12" ry="13" fill="#fff"/>${B('eyes','ellipse')} cx="172" cy="108" rx="12" ry="13" fill="#fff"/>
 <circle class="dec" cx="128" cy="110" r="5.5" fill="#27304d"/><circle class="dec" cx="172" cy="110" r="5.5" fill="#27304d"/>
 ${B('nose','ellipse')} cx="150" cy="128" rx="8" ry="7" fill="#e8a87c"/>
 ${B('mouth','path')} d="M126 146 Q150 174 174 146 Z" fill="#c0392b"/><ellipse class="dec" cx="150" cy="158" rx="10" ry="5" fill="#ff8fa3"/>
 ${H('ears',94,108,20)}${H('ears',206,108,20)}${H('mouth',150,152,26)}${H('eyes',128,108,18)}${H('eyes',172,108,18)}${H('nose',150,128,16)}${H('knees',125,395,20)}${H('knees',175,395,20)}
 </svg>`}
const bpLbl=k=>()=>`${BP[k][0]?`<span class="ic">${BP[k][0]}</span>`:''}${dualHTML(BP[k][1]+'|'+BP[k][2])}`;
const bpGen=k=>({ar:`اضغط على ${BP[k][3]} ${BP[k][0]}`,en:`Tap on the ${BP[k][2].toLowerCase()} ${BP[k][0]}`});
function tapQ(key,ok,title,sp){const q={kind:'tap',key,ok,title,visual:''};Object.defineProperty(q,'speak',{get(){return state.lang==='ar'?{t:sp.ar,l:'ar-SA',r:.8}:{t:sp.en,l:'en-GB',r:.8}}});return q}
function tapPart(t){return tapQ('bt:'+t,ACCEPT[t]||[t],bpGen(t),{ar:BP[t][3],en:BP[t][2]})}
const SENSE=[
 {k:'see',ok:['eyes'],ar:'اضغط على الجزء الذي نرى به 👀',en:'Tap the part we see with 👀'},
 {k:'hear',ok:['ears'],ar:'اضغط على الجزء الذي نسمع به 👂',en:'Tap the part we hear with 👂'},
 {k:'smell',ok:['nose'],ar:'اضغط على الجزء الذي نشمّ به 👃',en:'Tap the part we smell with 👃'},
 {k:'taste',ok:['mouth'],ar:'اضغط على الجزء الذي نتذوّق به الطعام 😋',en:'Tap the part we taste food with 😋'},
 {k:'touch',ok:['hands'],ar:'اضغط على الجزء الذي نمسك به الأشياء ونلمسها ✋',en:'Tap the part we hold and touch things with ✋'}];
function senseTap(){const s=pick(SENSE);return tapQ('bs:'+s.k,s.ok,{ar:s.ar,en:s.en},{ar:s.ar.replace(/[^؀-ۿ\s]/g,''),en:s.en.replace(/[^\w\s]/g,'')})}
function nameHL(){const t=pick(Object.keys(BP)),bad=[t,...(CONF[t]||[])];const ds=sample(Object.keys(BP).filter(k=>!bad.includes(k)),3);
 return{key:'bn:'+t,title:{ar:'ما اسم الجزء المميَّز بالإطار الأصفر؟',en:'What is the part with the yellow outline?'},visual:bodySVG(t,true),choices:shuffle([t,...ds]).map(k=>ch(bpLbl(k),k===t)),cols:2}}
/* scenario: [emoji, arabic, english, answer, wrong parts] */
const SCEN=[['🌸','يشمّ الطفل الزهرة بـ…','The child smells a flower with his…','nose',['eyes','ears','hands']],['🎵','يستمع الطفل إلى الموسيقى بـ…','The child listens to music with his…','ears',['eyes','nose','hands']],
 ['📖','يقرأ الطفل الكتاب بـ…','The child reads a book with his…','eyes',['ears','nose','feet']],['🍎','يتذوّق الطفل التفاحة ويمضغها بـ…','The child tastes and chews an apple with his…','mouth',['eyes','ears','feet']],
 ['⚽','يركل الطفل الكرة بـ…','The child kicks a ball with his…','feet',['hands','ears','eyes']],['👏','يصفّق الطفل بـ…','The child claps with his…','hands',['feet','nose','ears']],
 ['🧢','يضع الطفل القبّعة على…','The child puts a hat on his…','head',['feet','hands','tummy']],['🧦','يلبس الطفل الجوارب في…','The child wears socks on his…','feet',['hands','head','ears']],
 ['🧤','يلبس الطفل القفّازات في…','The child wears gloves on his…','hands',['feet','head','nose']],['🏃','يجري الطفل بـ…','The child runs with his…','legs',['ears','eyes','hands']],
 ['🧠','نفكّر بالمخّ الموجود في…','We think with the brain inside our…','head',['hands','feet','tummy']],['🖊️','نمسك القلم ونكتب بـ…','We hold a pencil and write with our…','hands',['feet','ears','nose']]];
function scen(){const e=pick(SCEN);return{key:'bc:'+e[3]+e[0],title:{ar:e[1],en:e[2]},visual:`<div class="em">${e[0]}</div>`,choices:shuffle([e[3],...e[4]]).map(k=>ch(bpLbl(k),k===e[3])),cols:2}}
const COUNT=[['كم عدد عيون الطفل؟','How many eyes does a child have?',2,[1,3,4],'👀'],['كم أذنًا للطفل؟','How many ears does a child have?',2,[1,3,5],'👂'],['كم أنفًا للطفل؟','How many noses does a child have?',1,[2,3,4],'👃'],
 ['كم فمًا للطفل؟','How many mouths does a child have?',1,[2,3,4],'👄'],['كم إصبعًا في اليد الواحدة؟','How many fingers on one hand?',5,[4,6,10],'🖐️'],['كم إصبعًا في اليدين معًا؟','How many fingers on both hands together?',10,[5,8,12],'🙌'],
 ['كم يدًا للطفل؟','How many hands does a child have?',2,[1,3,4],'✋'],['كم قدمًا للطفل؟','How many feet does a child have?',2,[1,3,4],'🦶'],['كم إصبعًا في القدمين معًا؟','How many toes on both feet together?',10,[5,8,12],'🦶']];
function count(){const c=pick(COUNT);return{key:'bk:'+c[2]+c[1],title:{ar:c[0],en:c[1]},visual:`<div class="em">${c[4]}</div>`,choices:shuffle([c[2],...c[3]]).map(n=>ch(`<span class="ltr">${n}</span>`,n===c[2])),cols:4}}
const ORGAN=[['❤️','أيّ عضو يضخّ الدم في أجسامنا؟','Which organ pumps blood around our body?','القلب|Heart',['الدماغ|Brain','الرئتان|Lungs','المعدة|Stomach']],
 ['🧠','أيّ عضو نفكّر به ويتحكّم في الجسم؟','Which organ do we think with and controls the body?','الدماغ|Brain',['القلب|Heart','الرئتان|Lungs','المعدة|Stomach']],
 ['🫁','أيّ عضو نتنفّس به الهواء؟','Which organs do we breathe air with?','الرئتان|Lungs',['القلب|Heart','الدماغ|Brain','المعدة|Stomach']],
 ['🦴','ما الذي يمسك جسمنا ويعطيه شكله من الداخل؟','What holds up our body and gives it shape inside?','العظام|Bones',['الجلد|Skin','الشعر|Hair','الأظافر|Nails']],
 ['🖐️','ما الذي يغطّي جسمنا من الخارج ويحميه؟','What covers our body on the outside and protects it?','الجلد|Skin',['العظام|Bones','القلب|Heart','الدماغ|Brain']]];
const ACT={see:'نرى|See',hear:'نسمع|Hear',smell:'نشمّ|Smell',taste:'نتذوّق|Taste',touch:'نلمس|Touch'};
const SENSE2=[['👁️','ماذا نفعل بالعينين؟','What do we do with our eyes?','see'],['👂','ماذا نفعل بالأذنين؟','What do we do with our ears?','hear'],['👃','ماذا نفعل بالأنف؟','What do we do with our nose?','smell'],['👅','ماذا نفعل باللسان؟','What do we do with our tongue?','taste'],['✋','ماذا نفعل بأيدينا وجلدنا؟','What do we do with our hands and skin?','touch']];
function senseRev(){const e=pick(SENSE2);return{key:'br:'+e[3],title:{ar:e[1],en:e[2]},visual:`<div class="em">${e[0]}</div>`,choices:shuffle([e[3],...sample(Object.keys(ACT).filter(k=>k!==e[3]),3)]).map(k=>ch(()=>dualHTML(ACT[k]),k===e[3])),cols:2}}
function bodyL4(){const t=rnd(0,5);if(t===0)return senseTap();if(t===1)return nameHL();if(t===2)return count();if(t===3){return qFromEntry('bo:',pick(ORGAN))}if(t===4)return senseRev();return scen()}
GEN.body=[null,()=>tapPart(pick(['head','eyes','ears','nose','mouth','hands','feet','tummy'])),()=>Math.random()<.5?senseTap():tapPart(pick(['hair','neck','knees','legs','arms','chest'])),()=>pick([scen,scen,nameHL,sameDiff])(),()=>pick([bodyL4,bodyL4,sameDiff])()];
function tapBody(part){if(S.lock)return;const q=S.qs[S.i],same=sel=>document.querySelectorAll(`.bodysvg .bp[data-part="${sel}"]`);
 if(q.ok.includes(part)){S.lock=true;same(part).forEach(x=>x.classList.add('okp'));SFX.ok();if(!S.tries)S.score++;praise();setTimeout(nextQ,1300)}
 else{S.tries++;const els=same(part);els.forEach(x=>x.classList.add('nop'));setTimeout(()=>els.forEach(x=>x.classList.remove('nop')),650);SFX.boing();encourage();scaffold(q,S.tries,()=>same(q.ok[0]),'glowp')}}

