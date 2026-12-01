/* ----- English ----- */
const blankW=(w,d)=>{const i=w.indexOf(d);return w.slice(0,i)+`<span class="gap">${d}</span>`+w.slice(i+d.length)};
const wChoice=(w,e)=>ch(`${e?`<span class="ic">${e}</span>`:''}<span class="ltr">${w}</span>`,false);
const SP=(t,r)=>({t,l:'en-GB',r:r||.75});
function eng1(){if(Math.random()<.55){const cand=Object.keys(DIG).flatMap(k=>DIG[k].filter(x=>x[1]||DIG_A_OK.includes(x[0])).map(x=>[k,x]));const [d,[w,e]]=pick(cand);
  return{key:'e1a:'+w,title:{ar:'اسمع الكلمة واختر الصوت الناقص',en:'Listen and pick the missing sound'},speak:SP(w),auto:1,fallback:`<b class="ltr">${w}</b>`,
  visual:`${e?`<div class="em">${e}</div>`:''}<div class="word ltr">${blankW(w,d)}</div>`,choices:shuffle(['sh','ch','th']).map(x=>ch(`<span class="ltr">${x}</span>`,x===d)),cols:3}}
 const d=pick(Object.keys(DIG)),ds=Object.keys(DIG),others=ds.filter(x=>x!==d);const cw=pick(DIG[d]);
 const set=[[cw,true],...others.map(o=>[pick(DIG[o]),false])];
 return{key:'e1b:'+cw[0],title:{ar:`أيّ كلمة فيها الصوت <b class="ltr">${d}</b>؟`,en:`Which word has the sound <b class="ltr">${d}</b>?`},visual:`<div class="word ltr">${d}</div>`,
  choices:shuffle(set).map(([wd,ok])=>{const c=wChoice(wd[0],wd[1]);c.ok=ok;return c}),cols:3}}
function eng2(){const ts=Object.keys(VOW);if(Math.random()<.55){const cand=ts.flatMap(k=>VOW[k].filter(x=>x[1]||VOW_A_OK.includes(x[0])).map(x=>[k,x]));const [d,[w,e]]=pick(cand);
  return{key:'e2a:'+w,title:{ar:'اسمع الكلمة واختر الصوت الناقص',en:'Listen and pick the missing sound'},speak:SP(w),auto:1,fallback:`<b class="ltr">${w}</b>`,
  visual:`${e?`<div class="em">${e}</div>`:''}<div class="word ltr">${blankW(w,d)}</div>`,choices:shuffle(ts).map(x=>ch(`<span class="ltr">${x}</span>`,x===d)),cols:2}}
 const d=pick(ts),cw=pick(VOW[d]);const set=[[cw,true],...ts.filter(x=>x!==d).map(o=>[pick(VOW[o]),false])];
 return{key:'e2b:'+cw[0],title:{ar:`أيّ كلمة فيها الصوت <b class="ltr">${d}</b>؟`,en:`Which word has the sound <b class="ltr">${d}</b>?`},visual:`<div class="word ltr">${d}</div>`,
  choices:shuffle(set).map(([wd,ok])=>{const c=wChoice(wd[0],wd[1]);c.ok=ok;return c}),cols:2}}
function eng3(){const w=pick(TRICKY);if(Math.random()<.5){
  return{key:'e3a:'+w,title:{ar:'اسمع واضغط على الكلمة الصحيحة',en:'Listen and tap the right word'},speak:SP(w,.7),auto:1,fallback:`<b class="ltr">${w}</b>`,visual:'<div class="em">👂</div>',
  choices:shuffle([w,...sample(TRICKY.filter(x=>x!==w),3)]).map(x=>ch(`<span class="ltr">${x}</span>`,x===w)),cols:2}}
 const s=SENT[w];return{key:'e3b:'+w,title:{ar:'اسمع الجملة واختر الكلمة الناقصة',en:'Listen to the sentence and pick the missing word'},speak:SP(s.replace('___',w),.7),auto:1,fallback:`<span class="ltr">${s.replace('___','<b>'+w+'</b>')}</span>`,
  visual:`<div class="sent ltr">${s.replace('___','<span class="gap">the</span>')}</div>`,choices:shuffle([w,...TWRONG[w]]).map(x=>ch(`<span class="ltr">${x}</span>`,x===w)),cols:2}}
function eng4(){const it=pick(PATTERNS),[w,e,s]=it;
 if(Math.random()<.6){const ds=[s,...sample(it[3],3)];
  return{key:'e4a:'+w,title:{ar:'أكمل الكلمة بالصوت الصحيح',en:'Complete the word with the right sound'},speak:SP(w),auto:1,fallback:`<b class="ltr">${w}</b>`,visual:`<div class="em">${e}</div><div class="word ltr">${blankW(w,s)}</div>`,choices:shuffle(ds).map(x=>ch(`<span class="ltr">${x}</span>`,x===s)),cols:2}}
 const others=sample(PATTERNS.filter(p=>p[0]!==w&&p[1]!==e),3);
 return{key:'e4b:'+w,title:{ar:'أيّ صورة تطابق الكلمة؟',en:'Which picture matches the word?'},speak:SP(w),visual:`<div class="word ltr">${w}</div>`,fallback:'',
  choices:shuffle([[e,true],...others.map(o=>[o[1],false])]).map(([em,ok])=>ch(`<span class="em" style="font-size:64px">${em}</span>`,ok)),cols:2}}

/* ----- Science ----- */
const animalVis=a=>()=>`<div class="em">${a[0]}</div><div class="vname">${dualHTML(a[1]+'|'+a[2])}</div>`;
function sci1(){const k=pick(Object.keys(ANIMALS)),a=pick(ANIMALS[k]);
 return{key:'s1:'+a[2],title:{ar:'ماذا يأكل هذا الحيوان؟',en:'What does this animal eat?'},visual:animalVis(a),
  choices:['carn','herb','omni'].map(x=>ch(()=>`<span class="ic">${DIETS[x][0]}</span>${dualHTML(DIETS[x][1]+'|'+DIETS[x][2])}`,x===k)),cols:3}}
function sci2(){const o=pick(OBJS);
 return{key:'s2:'+o[2],title:{ar:'من أيّ مادة صُنع هذا الشيء؟',en:'What material is this object made of?'},visual:()=>`<div class="em">${o[0]}</div><div class="vname">${dualHTML(o[1]+'|'+o[2])}</div>`,
  choices:shuffle(Object.keys(MATS)).map(m=>ch(()=>`<span class="ic">${MATS[m][0]}</span>${dualHTML(MATS[m][1]+'|'+MATS[m][2])}`,m===o[3])),cols:2}}
function qFromEntry(pre,e){return{key:pre+e[2]+e[3],title:{ar:e[1],en:e[2]},visual:`<div class="em">${e[0]}</div>`,choices:shuffle([e[3],...e[4]]).map(x=>ch(D(x),x===e[3])),cols:2}}
const sci3=()=>qFromEntry('s3:',pick(SCI3));
function dyn(pre,ar,en,yes,no,em){const a=pick(yes);return{key:pre+a[2],title:{ar,en},visual:`<div class="em">${em}</div>`,choices:shuffle([[a,true],...sample(no,3).map(x=>[x,false])]).map(([x,ok])=>ch(()=>`<span class="ic">${x[0]}</span>${dualHTML(x[1]+'|'+x[2])}`,ok)),cols:2}}
function sci4(){const t=rnd(0,9);
 if(t===7)return dyn('s4e:','أيّ حيوان يضع بيضًا؟','Which animal lays eggs?',EGG,NOEGG,'🥚');
 if(t===8)return dyn('s4f:','أيّ حيوان له ريش؟','Which animal has feathers?',FEATH,NOFEATH,'🪶');
 if(t===9)return dyn('s4w:','أيّ حيوان يعيش في الماء؟','Which animal lives in water?',WATER,LAND,'🌊');
 return qFromEntry('s4:',SCI4[rnd(0,SCI4.length-1)])}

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

const GEN={math:[null,mathL1,mathL2,mathL3,mathL4],english:[null,eng1,eng2,eng3,eng4],science:[null,sci1,sci2,sci3,sci4],arabic:[null,ar1,ar2,ar3,ar4],
 quran:[null,()=>quranOrder(1),()=>quranOrder(2),()=>quranOrder(3),quran4]};
const RECENT={};
function buildRound(subj,lvl){const n=ROUND_LEN(subj,lvl),used=new Set(),out=[],prev=new Set(RECENT[subj+lvl]||[]);
 for(let i=0;i<n;i++){let q,g=0;do{q=GEN[subj][lvl]();g++}while(g<60&&(used.has(q.key)||(g<25&&prev.has(q.key))));used.add(q.key);out.push(q)}
 RECENT[subj+lvl]=out.map(q=>q.key);return out}

