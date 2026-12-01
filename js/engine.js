/* ===================== ENGINE ===================== */
const $=s=>document.querySelector(s);
const LS_KEY='ammar_hub_v1';
let state={lang:'ar',sound:true,quranRange:'duha',prog:{}};
function sanitizeState(o){const r=Object.assign({},o),num=(v,d)=>(typeof v==='number'||(typeof v==='string'&&v.trim()!==''))&&Number.isFinite(+v)?+v:d,obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
 if('lang' in r&&r.lang!=='ar'&&r.lang!=='en')delete r.lang;
 if('prog' in r){const p={};if(obj(r.prog))Object.keys(r.prog).forEach(s=>{if(!obj(r.prog[s]))return;p[s]={};Object.keys(r.prog[s]).forEach(l=>{const e=r.prog[s][l];if(obj(e))p[s][l]={stars:Math.max(0,Math.min(3,Math.floor(num(e.stars,0)))),plays:Math.max(0,Math.floor(num(e.plays,0)))}})});r.prog=p}
 if('stats' in r){const t={};if(obj(r.stats))Object.keys(r.stats).forEach(k=>{const e=r.stats[k];if(obj(e)&&typeof e.s==='string'&&typeof e.en==='string')t[k]={s:e.s,l:num(e.l,1),ar:String(e.ar||e.en),en:e.en,n:Math.max(0,num(e.n,0)),w:Math.max(0,num(e.w,0))}});r.stats=t}
 if('bonus' in r)r.bonus=Math.max(0,num(r.bonus,0));
 if('examBest' in r)r.examBest=Math.max(0,num(r.examBest,0));
 if('buddy' in r&&!Number.isInteger(r.buddy))delete r.buddy;
 if('sound' in r)r.sound=r.sound!==false;
 if('mstars' in r)r.mstars=Math.max(0,Math.floor(num(r.mstars,0)));
 if('srs' in r){const t={};if(obj(r.srs))Object.keys(r.srs).forEach(k=>{const e=r.srs[k];if(obj(e)&&typeof e.subj==='string'&&typeof e.en==='string')t[k]={subj:e.subj,lvl:Math.max(1,Math.min(4,Math.floor(num(e.lvl,1)))),ar:String(e.ar||e.en),en:e.en,box:Math.max(1,Math.min(5,Math.floor(num(e.box,1)))),due:Math.floor(num(e.due,0)),seen:Math.max(0,Math.floor(num(e.seen,0))),miss:Math.max(0,Math.floor(num(e.miss,0)))}});r.srs=t}
 if('daily' in r){const d=r.daily;if(obj(d)&&Number.isFinite(+d.day)&&typeof d.day==='number')r.daily={day:Math.floor(d.day),done:d.done===true,stars:Math.max(0,Math.min(3,Math.floor(num(d.stars,0))))};else delete r.daily}
 if('streak' in r){const d=r.streak;if(obj(d)&&typeof d.last==='number'&&Number.isFinite(d.last))r.streak={last:Math.floor(d.last),n:Math.max(0,Math.floor(num(d.n,0)))};else delete r.streak}
 if('quiz' in r){const t={};if(obj(r.quiz))Object.keys(r.quiz).forEach(k=>{const e=r.quiz[k];if(!obj(e))return;const mx=Math.max(1,Math.floor(num(e.max,1)));t[k]={max:mx,best:Math.max(0,Math.min(mx,Math.floor(num(e.best,0)))),last:Math.max(0,Math.min(mx,Math.floor(num(e.last,0)))),at:Math.floor(num(e.at,0))}});r.quiz=t}
 return r}
function restoreFromCode(v){try{v=String(v||'').trim();if(!v.startsWith(BK))return false;const o=JSON.parse(decodeURIComponent(escape(atob(v.slice(BK.length)))));if(!o||typeof o!=='object'||Array.isArray(o)||!o.prog||typeof o.prog!=='object'||Array.isArray(o.prog))return false;const c=sanitizeState({prog:o.prog,bonus:o.bonus,buddy:o.buddy,examBest:o.examBest,stats:o.stats||{},srs:o.srs||{},mstars:o.mstars||0,daily:o.daily,streak:o.streak,quiz:o.quiz||{}});state.prog=c.prog;state.bonus=c.bonus||0;state.buddy=c.buddy;state.examBest=c.examBest||0;state.stats=c.stats||{};state.srs=c.srs||{};state.mstars=c.mstars||0;state.quiz=c.quiz||{};if(c.daily)state.daily=c.daily;else delete state.daily;if(c.streak)state.streak=c.streak;else delete state.streak;save();return true}catch(e){return false}}
(function load(){try{const r=localStorage.getItem(LS_KEY);if(r){const o=JSON.parse(r);if(o&&typeof o==='object'&&!Array.isArray(o))Object.assign(state,sanitizeState(o))}}catch(e){}})();
try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist()}catch(e){}
function save(){try{localStorage.setItem(LS_KEY,JSON.stringify(state))}catch(e){}}
const tx=o=>(o&&typeof o==='object')?o[state.lang]:o;
const L=(ar,en)=>state.lang==='ar'?ar:en;
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=rnd(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[rnd(0,a.length-1)];
const sample=(a,n)=>shuffle(a).slice(0,n);
const strip=s=>s.replace(/[ً-ْٰ]/g,'');
const dualHTML=s=>{const [a,e]=s.split('|');return state.lang==='ar'?`<span dir="rtl" class="arab">${a}</span><small dir="ltr">${e}</small>`:`<span dir="ltr">${e}</span><small dir="rtl" class="arab">${a}</small>`};
const D=s=>()=>dualHTML(s);                       // lazy bilingual label
const ch=(h,ok,cls)=>({h,ok:!!ok,cls:cls||''});
const hh=v=>typeof v==='function'?v():v;

/* ---------- sound ---------- */
let AC;
function ac(){try{if(!AC)AC=new (window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();return AC}catch(e){return null}}
function tone(f,t0,d,type,v,f2){if(!state.sound)return;const a=ac();if(!a)return;try{const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v||.18,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05)}catch(e){}}
const SFX={
 ok(){[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.28,'triangle',.2))},
 boing(){tone(380,0,.4,'sine',.2,140);tone(190,.05,.35,'sine',.08,95)},
 tap(){tone(660,0,.07,'sine',.1)},
 place(){tone(587,0,.15,'triangle',.18);tone(784,.09,.2,'triangle',.18)},
 win(){[523,659,784,1047,784,1047,1319].forEach((f,i)=>tone(f,i*.11,.32,'triangle',.22))}
};
/* ---------- speech ---------- */
const canSpeak=()=>('speechSynthesis' in window)&&typeof SpeechSynthesisUtterance!=='undefined';
if(canSpeak()){try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>speechSynthesis.getVoices()}catch(e){}}
const NOVELTY=/zarvox|bad news|good news|bahh|bells|boing|bubbles|cellos|jester|organ|superstar|trinoids|whisper|wobble|albert|deranged|hysterical|fred|junior|ralph|kathy/i;
const PREFV={en:['Daniel','Serena','Kate','Oliver','Martha','Arthur','Google UK English Female','Google UK English Male','Microsoft Sonia','Microsoft Libby','Microsoft Ryan','Samantha','Karen','Moira'],ar:['Majed','Maged','Tarik','Laila','Zeina','Google العربية','Microsoft Hoda','Microsoft Naayf']};
const vNorm=v=>(v.lang||'').replace('_','-').toLowerCase();
function voiceList(pre){try{return(speechSynthesis.getVoices()||[]).filter(v=>vNorm(v).startsWith(pre))}catch(e){return[]}}
function voiceScore(v,lang){const pre=lang.slice(0,2).toLowerCase(),n=v.name||'',l=vNorm(v);let sc=0;
 if(l===lang.toLowerCase())sc+=40;else if(l.startsWith(pre))sc+=20;
 if(pre==='en'){if(l==='en-gb')sc+=25;else if(l==='en-us')sc+=12;else if(l==='en-au'||l==='en-ie')sc+=5}
 if(/premium|enhanced|natural|neural|siri/i.test(n))sc+=70;
 if(v.localService)sc+=4;
 const pi=(PREFV[pre]||[]).findIndex(x=>n.toLowerCase().includes(x.toLowerCase()));if(pi>=0)sc+=40-pi;
 if(NOVELTY.test(n))sc-=300;
 return sc}
function bestVoice(lang){const pre=lang.slice(0,2).toLowerCase(),want=state.voices&&state.voices[pre];const vs=voiceList(pre);if(!vs.length)return null;
 if(want){const m=vs.find(v=>v.name===want);if(m)return m}
 return vs.slice().sort((a,b)=>voiceScore(b,lang)-voiceScore(a,lang))[0]}
const AUD=new Set('119f7dz 11jp9wx 149pjde 15vxzhs 170uvyv 17vvor9 19iluce 19od3mh 1ah1t9i 1ak13zr 1b9m4p1 1byirf4 1ew9l2 1j4s70n 1jcnpf3 1jdrmuv 1k0sgv6 1kd0snc 1lhyg5 1m1rev 1mnt85q 1nsz61n 1ouhe5b 1ov6e3l 1q12k8b 1qc1anf 1r7it12 1re2pbc 1roe2j9 1to8qih 1uqo5t9 27vrxl 2pwrzq 2uogxb 2v3x8b 2vp4m1 2vzpec 2wiryf 2wkahr 2wscsb 2wv7g6 2xc2gs 2xev5b 2xf1t4 2xf1tg 2xt9dy 2z9cl5 30ir1h 30xd2z 312dyb 312f6z 312hw5 313kyr 3155lk 33qij7 33r86f 33y2kv 375jzb 375ktx 375kzi 375lru 375pek 375uw0 375zvq 37unlu 382hut 3877s8 38i4sc 38mrca 38otyc 38pjpt 38pk74 38pniz 38pnqm 38pqfa 3h1nda 3hmct 3hmep 3hmis 3hmux 3ioifg 3ns3mb 3oo5g5 3r8z0d 4m01q9 5evhjx 5qw82j 5yyido 79sc6z 84szcd 8wge3b 9082kv 96cdia abs7du aevi4p ailyq6 azhc5f bm8bi3 cywhmq fczsze fmuhqs g5ggfo hbt6dj hm1tu3 huzs1x jhlmdp jxnftc m9h6k8 mh8yv1 o7mckv odd5vy p3aiiz pa5ixy pbh9s0 pid06d pjyoco pllta0 pllwr6 q20qr9 q5cdj7 qbll42 qnknku rks44h rwwhow s8e8bu scce3n syr7go tct7b4 tdmrlh tkqee7 u53jx9 ud4034 ukxnn0 uu52l0 vnjf0t wbccdc wgmy3r wp4whd yirxv7 yiwczb yiwf85 yiwgvl yix9qw yiykss yiymiu yizb25 yizb3g yizcyi yj05aq yj05y4 yj06gl yj08gn yj0sob yj0zx6 yj3mlf yj42np yj480z yj48bp yj48r3 yj4ayj yj5f7j yj74p4 yj75kj yj99xq yj9l92 yjbmpp yjbohd yjbul3 yjbwsx yjc9ea yjccuy yjchl4 yjcht7 yjcjtr yjcjup yjck3r yjck7z yjfmtc yjg6jz yjj23s yjjdlj yjpexe yjpjk6 yjqzko yjtvwt yjtz2v ytcl11 yvp7f8 z7j7da zhi1yd'.split(' '));
const AUh=t=>{let x=5381;for(const c of t.trim()){x=((x*33)^c.codePointAt(0))>>>0}return x.toString(36)};
const AU=new Audio();AU.preload='auto';let AUok=false;
function unlockAudio(){if(AUok)return;AUok=true;try{AU.src='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=';const p=AU.play();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
function playClip(t){const k=AUh(t);if(!AUD.has(k))return false;try{if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}try{AU.onended=null;AU.pause();AU.src='audio/'+k+'.m4a';const p=AU.play();if(p&&p.catch)p.catch(()=>{});return true}catch(e){return false}}
function speakSeq(list){list=list.filter(x=>/^[a-z' -]+$/i.test(x));const go=()=>{const t=list.shift();if(!t)return;if(playClip(t)){AU.onended=()=>{AU.onended=null;if(list.length)setTimeout(go,250)}}else{speak(t,'en-GB',.85);if(list.length)setTimeout(go,1100)}};go()}
function speak(t,lang,rate){if(/^en/i.test(lang)&&playClip(t))return true;if(!canSpeak())return false;try{speechSynthesis.cancel();const pre=lang.slice(0,2).toLowerCase();const u=new SpeechSynthesisUtterance(t);u.lang=lang;
 u.rate=pre==='en'?Math.min(Math.max(rate||.85,.8),.95):Math.min(Math.max(rate||.8,.7),.9);u.pitch=1;u.volume=1;
 const v=bestVoice(lang);if(v){u.voice=v;u.lang=v.lang}
 setTimeout(()=>{try{speechSynthesis.resume();speechSynthesis.speak(u)}catch(e){}},60);return true}catch(e){return false}}
function voiceModal(){closeModal();const m=document.createElement('div');m.className='modal';m.id='modal';
 const row=(pre,title,sample)=>{const vs=voiceList(pre).slice().sort((a,b)=>voiceScore(b,pre==='en'?'en-GB':'ar-SA')-voiceScore(a,pre==='en'?'en-GB':'ar-SA')).slice(0,8);const cur=bestVoice(pre==='en'?'en-GB':'ar-SA');
  VL[pre]=vs;
  return `<h4 style="margin:14px 0 6px">${title}</h4>`+(vs.length?vs.map((v,i)=>`<div class="rowc" style="gap:8px;margin:5px 0"><button class="btn mini" data-act="vtest" data-p="${pre}" data-i="${i}">▶</button><button class="btn mini ${cur&&cur.name===v.name?'pri':''}" data-act="vpick" data-p="${pre}" data-i="${i}" style="flex:1;text-align:start">${cur&&cur.name===v.name?'✅ ':''}${v.name} <span class="ltr" style="opacity:.6;font-size:.8em">${v.lang}</span></button></div>`).join(''):`<p style="opacity:.8;font-size:.9em">${L('لا توجد أصوات لهذه اللغة على هذا الجهاز.','No voices for this language on this device.')}</p>`)};
 m.innerHTML=`<div class="mbox" style="max-height:88vh;overflow:auto"><h3>🗣️ ${L('اختيار الصوت','Choose the voice')}</h3><p style="font-size:.9em">${L('اضغط ▶ لتسمع كل صوت ثم اختر الأوضح. للحصول على صوت أفضل: إعدادات النظام ← إمكانية الوصول ← المحتوى المنطوق ← إدارة الأصوات، ثم نزّل نسخة Enhanced/Premium (مثل Daniel وMajed).','Tap ▶ to hear each voice, then pick the clearest. For a better voice: System Settings → Accessibility → Spoken Content → Manage Voices, then download an Enhanced/Premium one (e.g. Daniel, Majed).')}</p>${row('en','English','Wood, metal, plastic, glass')}${row('ar','العربية','بَ، بِ، بُ')}<div class="acts"><button class="btn pri" data-act="mclose">${L('تمّ','Done')}</button></div></div>`;
 document.body.appendChild(m)}
const VL={};

/* ---------- subjects ---------- */
const SUBJ=[
 {id:'math',icon:'🚀',c:'#4d9bff',c2:'#2f6fe0',name:{ar:'الرياضيات',en:'Math'},game:{ar:'صاروخ الأرقام',en:'Number Rocket'},sub:{ar:'منهج الترم الأول · Year 1',en:'Year 1 · Term 1 syllabus'}},
 {id:'english',icon:'🔤',c:'#a66cff',c2:'#7b3fe4',name:{ar:'اللغة الإنجليزية',en:'English'},game:{ar:'مغامرة الأصوات والكلمات',en:'Phonics & Words Quest'},sub:{ar:'الفونيكس والكلمات الصعبة',en:'Phonics & Tricky Words'}},
 {id:'science',icon:'🔬',c:'#2ec27e',c2:'#14935a',name:{ar:'العلوم',en:'Science'},game:{ar:'مختبر العلوم',en:'Science Lab'},sub:{ar:'الصف الأول (بريطانيا Year 1)',en:'UK Year 1'}},
 {id:'phonics',icon:'🔡',c:'#ff6b9d',c2:'#d93f78',name:{ar:'الفونيكس والقراءة',en:'Phonics & Reading'},game:{ar:'محقّقو الأصوات',en:'Sound Detectives'},sub:{ar:'منهج الترم الأول · Year 1',en:'Year 1 · Term 1'}},
 {id:'humanities',icon:'🌍',c:'#3aa9ff',c2:'#1f6fd0',name:{ar:'الدراسات الاجتماعية',en:'Humanities'},game:{ar:'رحلة الاستكشاف',en:'Explorer Trail'},sub:{ar:'منهج الترم الأول · Year 1',en:'Year 1 · Term 1'}},
 {id:'pshe',icon:'💛',c:'#ffb703',c2:'#c98700',name:{ar:'التربية الشخصية والاجتماعية',en:'PSHE'},game:{ar:'أبطال القِيَم',en:'Values Heroes'},sub:{ar:'منهج الترم الأول · Year 1',en:'Year 1 · Term 1'}},
 {id:'arabic',icon:'🚂',c:'#ff9f43',c2:'#e8741a',name:{ar:'اللغة العربية',en:'Arabic'},game:{ar:'قطار الحروف واللغويات',en:'Arabic Train'},sub:{ar:'الصف الأول (مصر والإمارات)',en:'Egypt & UAE Grade 1'}},
 {id:'quran',icon:'🌉',c:'#1fb5a8',c2:'#0d7f87',name:{ar:'القرآن الكريم',en:'Quran'},game:{ar:'جسر الآيات',en:'Verse Bridge'},sub:{ar:'من جزء عمّ',en:'Juz’ Amma'}}
];
const LVN=[{ar:'متدرّب',en:'Recruit',icon:'🔰'},{ar:'جندي',en:'Soldier',icon:'🪖'},{ar:'ضابط',en:'Officer',icon:'👮'},{ar:'قائد',en:'Commander',icon:'🎖️'}];
const LVD={
 math:[{ar:'الأعداد والعدّ',en:'Numbers & counting'},{ar:'العشرات والآحاد',en:'Tens & ones'},{ar:'الجمع حتى ٢٠',en:'Addition within 20'},{ar:'الطرح حتى ٢٠ والأشكال',en:'Subtraction within 20 + shapes'}],
 english:[{ar:'sh · ch · th',en:'Digraphs sh · ch · th'},{ar:'ai · ee · oa · igh',en:'Vowel teams ai · ee · oa · igh'},{ar:'الكلمات الصعبة',en:'Tricky words'},{ar:'أكمل النمط الصوتي',en:'Complete the phonics pattern'}],
 science:[{ar:'ماذا تأكل الحيوانات؟',en:'What animals eat'},{ar:'المواد من حولنا',en:'Everyday materials'},{ar:'الفصول والطقس والنباتات',en:'Seasons, weather & parts'},{ar:'أفضل اختيار ولماذا؟',en:'Best choice & why?'}],
 arabic:[{ar:'الفتحة والكسرة والضمة',en:'Short vowels'},{ar:'المدود: ا و ي',en:'Long vowels (madd)'},{ar:'هذا / هذه والحروف المتشابهة',en:'Hatha / hathihi & similar letters'},{ar:'الحرف الناقص والمقاطع',en:'Missing letters & syllables'}],
 humanities:[{ar:'أسرتي والهواء',en:'My family & air'},{ar:'الماء والطقس',en:'Water & weather'},{ar:'الصخور والتربة',en:'Rocks & soil'},{ar:'رموز الإمارات والشيخ راشد والتسوّق',en:'UAE symbols, Sheikh Rashid & shopping'}],
 quran:[{ar:'سور قصيرة جدًّا',en:'Very short surahs'},{ar:'سور قصيرة متوسطة',en:'Medium-short surahs'},{ar:'سور إضافية',en:'More surahs'},{ar:'أيّ سورة؟ وتمّم الآية',en:'Which surah? · Next verse'}]
};
const ROUND_LEN=(s,l)=>s==='quran'?5:(s==='mats'&&l===4)?10:6;

/* ---------- progress ---------- */
const getP=(s,l)=>(state.prog[s]&&state.prog[s][l])||{stars:0,plays:0};
function setP(s,l,stars){state.prog[s]=state.prog[s]||{};const p=getP(s,l);state.prog[s][l]={stars:Math.max(p.stars,stars),plays:p.plays+1};save()}
const subjStars=s=>[1,2,3,4].reduce((n,l)=>n+getP(s,l).stars,0);
const totalStars=()=>ALLS.reduce((n,s)=>n+subjStars(s.id),0)+(state.bonus||0)+(state.mstars||0);
const totalBadges=()=>ALLS.reduce((n,s)=>n+[1,2,3,4].filter(l=>getP(s.id,l).stars>=3).length,0);

