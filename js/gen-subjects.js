/* ----- English ----- */
const SP=(t,r)=>({t,l:'en-GB',r:r||.75});
/* ----- shared question builders (used by the curriculum track) ----- */
function qFromEntry(pre,e){return{key:pre+e[2]+e[3],title:{ar:e[1],en:e[2]},visual:`<div class="em">${e[0]}</div>`,choices:shuffle([e[3],...e[4]]).map(x=>ch(D(x),x===e[3])),cols:2}}
function dyn(pre,ar,en,yes,no,em){const a=pick(yes);return{key:pre+a[2],title:{ar,en},visual:`<div class="em">${em}</div>`,choices:shuffle([[a,true],...sample(no,3).map(x=>[x,false])]).map(([x,ok])=>ch(()=>`<span class="ic">${x[0]}</span>${dualHTML(x[1]+'|'+x[2])}`,ok)),cols:2}}

/* ----- Arabic ----- */
const hOf=u=>u.includes(FATHA)?'fatha':u.includes(KASRA)?'kasra':u.includes(DAMMA)?'damma':null;
const hChoice=(k,ok)=>ch(()=>`<span class="arab" style="font-size:1.3em">${HARAKAT[k].sym}</span>${dualHTML(HARAKAT[k].ar+'|'+HARAKAT[k].en)}`,ok);
const SPA=(t)=>({t,l:'ar-SA',r:.7});
const wordHL=(units,k)=>units.map((u,i)=>i===k?`<span class="hl">${u}</span>`:u).join('');
function blankU(units,k){const pre=units.slice(0,k).join(''),post=units.slice(k+1).join('');return pre+(pre?'ـ':'')+'<span class="blank">؟</span>'+(post?'ـ':'')+post}
function ar1(){const t=rnd(0,2),hk=Object.keys(HARAKAT);
 if(t===0){const l=pick(LETTERS),h=pick(hk);return{key:'a1a:'+l+h,title:{ar:'ما اسم الحركة على هذا الحرف؟',en:'What is the name of the vowel mark on this letter?'},visual:`<div class="em arab">${l+HARAKAT[h].mark}</div>`,choices:shuffle(hk).map(k=>hChoice(k,k===h)),cols:3}}
 if(t===1){const l=pick(LETTERS),h=pick(hk);return{key:'a1b:'+l+h,title:{ar:`أيّ حرف عليه ${HARAKAT[h].ar}؟`,en:`Which letter has a ${HARAKAT[h].en}?`},visual:`<div class="em arab">${l}</div>`,
  choices:shuffle(hk).map(k=>ch(`<span class="arab" style="font-size:1.6em">${l+HARAKAT[k].mark}</span>`,k===h)),cols:3}}
 const w=pick(ARW),u=w[0],h=hOf(u[0]);return{key:'a1c:'+u.join(''),title:{ar:'ما حركة الحرف الملوّن؟',en:'What is the vowel mark on the coloured letter?'},speak:SPA(u.join('')),fallback:'',
  visual:`<div class="em">${w[1]}</div><div class="word arab">${wordHL(u,0)}</div><div class="vname ltr">${w[2]}</div>`,choices:shuffle(hk).map(k=>hChoice(k,k===h)),cols:3}}
function ar2(){const m=pick(MADD);return{key:'a2:'+m[3],title:{ar:'ما نوع المدّ في هذه الكلمة؟',en:'What kind of long vowel (madd) is in this word?'},speak:SPA(m[3]),fallback:'',
 visual:`<div class="em">${m[1]}</div><div class="word arab">${m[0]}</div>`,choices:shuffle(Object.keys(MADDS)).map(k=>ch(()=>`<span class="arab" style="font-size:1.3em">${MADDS[k].sym}</span>${dualHTML(MADDS[k].ar+'|'+MADDS[k].en)}`,k===m[2])),cols:3}}
function ar3(){if(Math.random()<.5){const d=pick(DEMO);const ans=d[2]==='m'?'هذا':'هذه';
  return{key:'a3a:'+d[0],title:{ar:'اختر: هذا أم هذه؟',en:'Pick: hatha (m.) or hathihi (f.)?'},speak:SPA(ans+' '+d[0]),fallback:'',visual:`<div class="em">${d[1]}</div><div class="word arab"><span class="blank">&nbsp;&nbsp;&nbsp;</span> ${d[0]}</div><div class="vname ltr">${d[3]}</div>`,
  choices:[ch(D('هذا|This (masculine)'),ans==='هذا'),ch(D('هذه|This (feminine)'),ans==='هذه')],cols:2}}
 for(let g=0;g<60;g++){const w=pick(ARW),u=w[0];const idx=u.map((x,i)=>i).filter(i=>PAIRS[strip(u[i])]);if(!idx.length)continue;const k=pick(idx),b=strip(u[k]);
  return{key:'a3b:'+u.join('')+k,title:{ar:'اختر الحرف الصحيح للكلمة',en:'Pick the right letter for the word'},speak:SPA(u.join('')),fallback:'',visual:`<div class="em">${w[1]}</div><div class="word arab">${blankU(u,k)}</div><div class="vname ltr">${w[2]}</div>`,
   choices:shuffle([b,PAIRS[b]]).map(x=>ch(`<span class="arab" style="font-size:1.4em">${x}</span>`,x===b)),cols:2}}
 return ar3()}
function ar4(){const t=rnd(0,2);
 for(let g=0;g<80;g++){const w=pick(ARW),u=w[0];
  if(t===0||t===2){const idx=u.map((x,i)=>i).filter(i=>LETTERS.includes(strip(u[i])));if(!idx.length)continue;const k=pick(idx),b=strip(u[k]);
   if(t===0){const ds=[b,...sample(LETTERS.filter(x=>x!==b),3)];return{key:'a4a:'+u.join('')+k,title:{ar:'أيّ حرف ينقص الكلمة؟',en:'Which letter is missing from the word?'},speak:SPA(u.join('')),fallback:'',
    visual:`<div class="em">${w[1]}</div><div class="word arab">${blankU(u,k)}</div><div class="vname ltr">${w[2]}</div>`,choices:shuffle(ds).map(x=>ch(`<span class="arab" style="font-size:1.4em">${x}</span>`,x===b)),cols:2}}
   if(u[k].includes(SHADDA))continue;const h=hOf(u[k]);if(!h)continue;const others=Object.keys(HARAKAT).filter(x=>x!==h);const ob=pick(LETTERS.filter(x=>x!==b));
   const ds=[u[k],b+HARAKAT[others[0]].mark,b+HARAKAT[others[1]].mark,ob+HARAKAT[h].mark];
   return{key:'a4c:'+u.join('')+k,title:{ar:'أيّ مقطع يُكمل الكلمة؟',en:'Which syllable completes the word?'},speak:SPA(u.join('')),fallback:'',
    visual:`<div class="em">${w[1]}</div><div class="word arab">${blankU(u,k)}</div><div class="vname ltr">${w[2]}</div>`,choices:shuffle(ds).map(x=>ch(`<span class="arab" style="font-size:1.5em">${x}</span>`,x===u[k])),cols:2}}
  const idx=u.map((x,i)=>i).filter(i=>hOf(u[i])&&!u[i].includes(SHADDA));if(!idx.length)continue;const k=pick(idx),h=hOf(u[k]);
  return{key:'a4b:'+u.join('')+k,title:{ar:'ما حركة الحرف الملوّن؟',en:'What is the vowel mark on the coloured letter?'},speak:SPA(u.join('')),fallback:'',
   visual:`<div class="em">${w[1]}</div><div class="word arab">${wordHL(u,k)}</div><div class="vname ltr">${w[2]}</div>`,choices:shuffle(Object.keys(HARAKAT)).map(x=>hChoice(x,x===h)),cols:3}}
 return ar1()}

/* ----- Quran ----- */
const surahPool=()=>SURAHS.filter(s=>!s.ala||state.quranRange==='ala');
const sname=s=>()=>dualHTML(`سورة ${s.ar}|Surah ${s.en}`);
function quranOrder(lvl){let pool=lvl<3?SURAHS.filter(s=>s.lvl===lvl):surahPool().filter(s=>s.lvl===3);
 const s=pick(pool),size=Math.min(s.v.length,lvl===1?4:5),start=rnd(0,s.v.length-size);
 const items=[];for(let i=0;i<size;i++)items.push({n:start+i+1,t:s.v[start+i]});
 return{kind:'order',key:s.id+':'+start,s,items,title:{ar:`رتّب آيات سورة ${s.ar} لتعبر الجسر 🌉`,en:`Put the verses of Surah ${s.en} in order to cross the bridge 🌉`}}}
function quran4(){const pool=surahPool(),t=rnd(0,2);
 if(t===0){for(let g=0;g<50;g++){const s=pick(pool),i=rnd(0,s.v.length-1),v=s.v[i];if(v.length<16||v.length>70)continue;
   return{key:'q4a:'+s.id+i,title:{ar:'من أيّ سورة هذه الآية؟',en:'Which surah is this verse from?'},visual:`<div class="quran" style="font-size:44px;line-height:2.2">${v}</div>`,speak:{t:v,l:'ar-SA',r:.7},fallback:'',
    choices:shuffle([s,...sample(pool.filter(x=>x!==s),3)]).map(x=>ch(sname(x),x===s)),cols:2}}}
 if(t===1){for(let g=0;g<80;g++){const c=pool.filter(s=>s.v.length>=2&&!s.noOrder);const s=pick(c),k=rnd(0,s.v.length-2),v=s.v[k],nx=s.v[k+1];if(v.length>70||nx.length>70)continue;
   const dp=shuffle(pool.flatMap(x=>x.v.map((y,i)=>({y,x,i}))).filter(o=>o.y!==v&&o.y!==nx&&o.y.length<=70&&o.y.length>=12));const ds=[];for(const o of dp){if(!ds.includes(o.y))ds.push(o.y);if(ds.length===3)break}
   return{key:'q4b:'+s.id+k,title:{ar:'ما الآية التي تأتي بعد هذه الآية؟',en:'Which verse comes next?'},visual:`<div class="quran" style="font-size:44px;line-height:2.2">${v}</div><div class="vname">${dualHTML(`من سورة ${s.ar}|From Surah ${s.en}`)}</div>`,speak:{t:v,l:'ar-SA',r:.7},fallback:'',
    choices:shuffle([nx,...ds]).map(x=>ch(`<span class="quran">${x}</span>`,x===nx,'quranc')),cols:1}}}
 const s=pick(pool.filter(x=>x.clue));return{key:'q4c:'+s.id,title:{ar:'خمّن السورة من التلميح',en:'Guess the surah from the clue'},visual:()=>`<div class="em">${s.clue.e}</div><div class="vname">${s.clue[state.lang]}</div>`,
  choices:shuffle([s,...sample(pool.filter(x=>x!==s),3)]).map(x=>ch(sname(x),x===s)),cols:2}}

const GEN={math:[null,mathL1,mathL2,mathL3,mathL4],english:[null],science:[null],arabic:[null,ar1,ar2,ar3,ar4],
 quran:[null,()=>quranOrder(1),()=>quranOrder(2),()=>quranOrder(3),quran4]};
const RECENT={};
function buildRound(subj,lvl){const n=ROUND_LEN(subj,lvl),used=new Set(),out=[],prev=new Set(RECENT[subj+lvl]||[]);
 for(let i=0;i<n;i++){let q,g=0;do{q=GEN[subj][lvl]();g++}while(g<60&&(used.has(q.key)||(g<25&&prev.has(q.key))));used.add(q.key);out.push(q)}
 RECENT[subj+lvl]=out.map(q=>q.key);return out}

