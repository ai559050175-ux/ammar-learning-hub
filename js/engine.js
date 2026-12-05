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
const AUD=new Set('10787zt 10bb5gj 10fva25 10g4z91 112mrr5 11cn4q 11ekid5 11jp9wx 11wu62g 1200mnp 121cbwo 123cdbt 12l2527 12s71zx 12v030l 12ypz9k 13cihbe 13irzfk 13krx4g 13qfry9 13sr4ji 13wcwfg 13xcs41 142ab6a 148a1e5 149pjde 15afc3v 15gt9ht 15lox79 15nwfwz 15vxzhs 15y0i78 16dw1n2 16vheol 16wgykx 170uvyv 17hp1mw 17l96f2 17l9aph 17p7wp0 17vvor9 1832hzy 183isoy 187h371 18bcaf9 18ehsam 18g2cjx 18k57hd 18kopyz 18n3uj5 18o1tum 18wz29z 196vnxl 19iluce 19od3mh 19wsbpl 1a0edeh 1abdunh 1ah1t9i 1aygzy4 1b1ijkk 1bbzhp9 1buy4x9 1byirf4 1bzqxfa 1c6tvlj 1cd26fz 1cenhc3 1covntz 1cphe3g 1cqus9p 1d4vj4g 1dip0m6 1dnuc0c 1dreu5c 1dyq3dl 1erj8l4 1etwhkn 1ew9l2 1ex13t4 1f2g8rd 1fbilhq 1fdysxx 1fiv8hv 1ftwfga 1g24pfv 1g43gvl 1g7hxci 1g8ta1p 1gqi20t 1gu6grt 1gwmncp 1gy5v6i 1gyc5gr 1gzb67k 1h4jjuo 1ho699w 1hqq9i5 1hzvqre 1i6vbwg 1i73d4g 1ijwn9n 1in4xt4 1iq50m4 1ivyai9 1izgm70 1izltyg 1j4s70n 1jcnpf3 1jdrmuv 1jlk9os 1jouwxl 1jp44ew 1jrcmvj 1jutqah 1jztrcq 1k0sgv6 1k6sob3 1kboo6r 1kbw29b 1kd0snc 1l6zro4 1lhyg5 1lqxycz 1ly0qv8 1m1i3f5 1me6awz 1mnt85q 1mon3n 1mz3pmo 1n380jd 1njtoip 1nsz61n 1ob54uw 1ogise1 1om1k1r 1oq9b9u 1oqmsj8 1ouhe5b 1ovoi4q 1p0nd43 1p6icaq 1pdpd40 1pe15st 1pkgwzb 1plzy1q 1po06gr 1psamc 1qc1anf 1qc2548 1qflny3 1qfm2dh 1qg28ib 1qgxrq4 1qh62ke 1qh8qdk 1qhh0u9 1qhkk0f 1qlohtf 1qq0k4t 1qvjodh 1qxi3b 1r7it12 1raeyy8 1re2pbc 1roe2j9 1rrd4ft 1s1yryc 1s7q6dz 1skkll2 1swc1xy 1syolua 1t1djw6 1tq08jc 1ts69bg 1tsjxh8 1ub9o5 1uevqso 1uv6xbi 1uxhh3 1uylk1 1v0khp6 1v33c6q 1v8trqm 1vdtpdv 1vei2ip 1vemx5j 1vhfq55 1w529l8 1wj6bp 1wrwjoz 1wt8b9f 1x1kp9z 1x30zn3 1x3unua 1xipv3y 1y1xxcp 1y90aa9 1yorukp 1ypedzv 1yq2r72 1yt9glb 1yv9klg 21p074 26675w 27vrxl 2hfs00 2hp7od 2onbrf 2pwrzq 2tyffj 2un3r2 2uogxb 2v3x8b 2vy2v8 2vzpec 2wirxt 2wkahr 2wszw4 2wv4df 2wv7g6 2xc2gs 2xev5b 2xf1tg 2xt9dy 2xtgn5 2z9cl5 30ir1h 30xd2z 3107hp 312dyb 312f6z 312hw5 312o7x 313kyr 33qij7 33xzgo 33y2kv 33y5yo 33y668 3573nm 35oxe4 375c15 375cj9 375fyr 375g04 375g7p 375g9f 375g9n 375gvo 375j21 375j95 375jza 375k1c 375k2p 375kdd 375kdx 375ktv 375ktx 375l43 375lo7 375lvc 375mn7 375nju 375ovd 375qpq 375qsj 375qt8 375r3x 375rg2 375shq 375ssb 375u64 375u8y 375uw0 375uwb 375uzn 375v05 375x0s 375xfa 375xiw 375xrh 375y5y 375y8w 375yg7 375zxm 376412 3765a6 3767ux 376976 376a3i 376a4z 376gr6 376hdy 376ku8 376ngy 376nkq 37unlu 382hp0 382hut 384c2a 3877s8 38fvs4 38k5uo 38pk74 38pniz 38pnqm 38qbn1 39up3c 3bislr 3dgizv 3h98xg 3hmax 3hmba 3hmct 3hmel 3hmep 3hmge 3hmin 3hmk8 3hml5 3hmox 3hmv2 3l6ztv 3oxlmi 3r4ojs 3t04p4 3t1c 3t1d 3t1e 3t1f 3t1g 3t1i 3t1j 3t1k 3t1l 3t1m 3t1n 3t1o 3t1p 3t1q 3t1r 3t1s 3t1t 3t1u 3t1v 3t1w 3t1x 3t1y 3t1z 3t24 3t25 3t27 3t2k 3t5pxb 3td5lm 3tro9j 3trobg 3tz9ye 3utsqk 41myqk 45bgnb 4m01q9 4xi8tk 55myqi 5evhjx 5qabxe 5qw82j 5yyido 6d83rc 6n6fm2 6r9d85 6wqut1 75tezy 78x6y 79sc6z 7puktx 7stcrr 7ya9zt 80nrxi 84szcd 8ak1vi 8k299x 8n7mg7 8wge3b 8wp4j1 8yv8za 8z2qm4 9082kv 93jh9e 93nu9t 93rbqs 96cdia 9er4ef a3378c aevi4p ailyq6 azhc5f bjmu0g bm8bi3 bufwst bw9r3l bx05wl bxqtv9 c2gu4g c5q0pm c7l19f cjgozp cn9qef ct7jf cywhmq digl2e dllp0u dwsu7m e3tjry e6cw5 e6zvez eehx1l egxi24 es7lyz esl2xf evx72a ewk9x5 ewymoy fc7ae5 fca1ij fcpo2q fct758 fczsze fh9bki fhqfmk fmuhqs ftf3tk fuucox g0vtgk gij04t gimg9r go7qs0 grhc1t gu58x1 gvhh1 h6ty4b hbt6dj hdpt57 hi1vou hne2iz hocbix huzs1x i4pso9 i4pttf i4qeay ismhvs j4yqrf j5s7us j7zkyx jc4w59 jhlmdp josp03 jpofl6 jq02p7 jxnftc k4mlx4 koe4op l37fli l6fal1 ljl2fq lnqqjo locvqj lp68vn lvj5me m0wclp m9h6k8 ma0yll mh201s mice2u mk0q9u mm7lym mz2i50 n2e1sd nf6c1f niwvzs o2ch5o o6qidv o7mckv o94ki4 odd5vy ofo8ko orxios otuyyv p1gr8n p3aiiz pid06d pjfylo pjyoco pllta0 ppg0tz ppot4p ppsk3i ppvrwo prcpg5 q20qr9 q5cdj7 qbll42 qnknku quxw3s r6hhvf r7ewr1 rfkpfd rik33b rks44h rwwhow s8e8bu scce3n sg2wbh sqvmk3 stl3l3 syr7go t8d5xh tct7b4 tdmrlh tkqee7 tnfq10 u0hofs u17knr u2r69m u2ttor u2vw4e u32xwy u36qxc u53jx9 ug1tcz uikj4e ukxnn0 uu52l0 vbu34p vc3am0 ve1gdk vgp96o vi4d0m w1ip5a w8ggpk wbccdc wgmy3r wjv9x0 wm60w8 wp4whd x4kvyz x78uhh xcfk3t ydos5r yhaoyu yirr6h yiryur yis1ez yis7is yiw9zx yiwcz3 yiwd7i yiwf85 yiwgi2 yiwhq1 yiwj1l yiwq6u yixq26 yixwz3 yizcyi yizmdu yj053n yj05aq yj05qm yj05zh yj06gl yj087l yj08g9 yj08gn yj0afr yj0sob yj0zx6 yj3mlf yj480z yj481q yj488c yj48bp yj48c2 yj48r3 yj5ij2 yj5sfb yj74y5 yj76wp yj77hn yj77s1 yj7d5e yj8l0k yj8o7x yj8odt yj9a7o yj9cps yj9d3x yj9d7x yj9l42 yj9l92 yjbmuo yjbul3 yjbwsx yjbwyl yjbxfx yjbxmt yjchb0 yjchqp yjcht7 yjcjup yjck3r yjck7z yjdw3d yjdz0k yjhfjm yjhq87 yjjhht yjjoux yjl53n yjl7a4 yjmkfs yjn6jy yjn6m9 yjncfm yjpjv1 yjqpvl yjwlqa yjwlva yjxe9v yjxh7f yjyp3l yjzicx ytcl11 yvp7f8 yxh2my yyajnk yyru7f z70r4n z7j7da zeyvhy zh7ade zhi1yd zuu4hz zz0m7d'.split(' '));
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
 {id:'english',icon:'🔤',c:'#a66cff',c2:'#7b3fe4',name:{ar:'اللغة الإنجليزية',en:'English'},game:{ar:'ورشة القصص والكتابة',en:'Story & Writing Workshop'},sub:{ar:'منهج الترم الأول · Year 1',en:'Year 1 · Term 1'}},
 {id:'science',icon:'🔬',c:'#2ec27e',c2:'#14935a',name:{ar:'العلوم',en:'Science'},game:{ar:'مختبر العلوم',en:'Science Lab'},sub:{ar:'منهج الترم الأول · Year 1',en:'Year 1 · Term 1'}},
 {id:'phonics',icon:'🔡',c:'#ff6b9d',c2:'#d93f78',name:{ar:'الفونيكس والقراءة',en:'Phonics & Reading'},game:{ar:'محقّقو الأصوات',en:'Sound Detectives'},sub:{ar:'منهج الترم الأول · Year 1',en:'Year 1 · Term 1'}},
 {id:'humanities',icon:'🌍',c:'#3aa9ff',c2:'#1f6fd0',name:{ar:'الدراسات الاجتماعية',en:'Humanities'},game:{ar:'رحلة الاستكشاف',en:'Explorer Trail'},sub:{ar:'منهج الترم الأول · Year 1',en:'Year 1 · Term 1'}},
 {id:'pshe',icon:'💛',c:'#ffb703',c2:'#c98700',name:{ar:'التربية الشخصية والاجتماعية',en:'PSHE'},game:{ar:'أبطال القِيَم',en:'Values Heroes'},sub:{ar:'منهج الترم الأول · Year 1',en:'Year 1 · Term 1'}},
 {id:'computing',icon:'💻',c:'#22b8cf',c2:'#0b7285',name:{ar:'الحاسوب',en:'Computing'},game:{ar:'مركز قيادة الحاسوب',en:'Computer Command Centre'},sub:{ar:'منهج الترم الأول · Year 1',en:'Year 1 · Term 1'}},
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

