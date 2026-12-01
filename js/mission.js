/* ===================== MISSION: spaced repetition, topics, day numbers ===================== */
const BOX_DAYS=[0,1,3,7,14,30];
function dayNumber(date){const d=date||new Date();return Math.floor((d.getTime()-d.getTimezoneOffset()*60000)/86400000)}
function topicOf(subj,q){const kk=String(q.key).split(':')[0],t=(TOPIC[subj]||{})[kk];let ar,en;
 if(t){[ar,en]=t.split('|')}else{ar=cleanT(q.title&&q.title.ar)||cleanT(q.title);en=cleanT(q.title&&q.title.en)||ar}
 return{id:subj+'|'+en,ar,en}}
function srsRecord(subj,lvl,q,firstTry,today){const t=topicOf(subj,q);state.srs=state.srs&&typeof state.srs==='object'?state.srs:{};
 const o=state.srs[t.id]||(state.srs[t.id]={subj,lvl,ar:t.ar,en:t.en,box:0,due:today,seen:0,miss:0});
 o.box=firstTry?(o.seen?Math.min(5,o.box+1):2):1;
 o.due=today+BOX_DAYS[o.box];o.seen++;if(!firstTry)o.miss++;o.lvl=lvl;save()}
function srsDue(today){return Object.values(state.srs||{}).filter(e=>e.due<=today).sort((a,b)=>a.due-b.due||a.box-b.box||b.miss-a.miss)}

/* ---------- daily mission builder ---------- */
const MISSION_DEFAULTS=[['props',1],['humanities',1],['punct',1],['mfocus',1],['phonics',1],['science',1],['english',1],['math',1],['computing',1],['props',2],['humanities',2],['punct',2],['mfocus',2],['phonics',2],['science',2],['english',2],['math',2],['computing',2]];
const visibleIds=()=>ENABLED_SUBJECTS.flatMap(id=>GROUPS[id]||[id]);
const hasGen=(s,l)=>!!(GEN[s]&&typeof GEN[s][l]==='function');
function missionCandidates(today){const vis=new Set(visibleIds());
 let c=srsDue(today).filter(e=>vis.has(e.subj)&&hasGen(e.subj,e.lvl)).slice(0,5).map(e=>({subj:e.subj,lvl:e.lvl,id:e.subj+'|'+e.en}));
 if(!c.length)c=Object.values(state.stats||{}).filter(o=>vis.has(o.s)&&hasGen(o.s,o.l)&&o.n>=3&&o.w/o.n>=.3).sort((a,b)=>b.w/b.n-a.w/a.n||b.n-a.n).slice(0,5).map(o=>({subj:o.s,lvl:o.l,id:o.s+'|'+o.en}));
 const N=MISSION_DEFAULTS.length,off=((today%N)+N)%N;for(let i=0;i<N&&c.length<3;i++){const [s,l]=MISSION_DEFAULTS[(off+i)%N];c.push({subj:s,lvl:l,id:null})}
 return c}
function genForTopic(c,used){
 for(let g=0;g<200;g++){const q=GEN[c.subj][c.lvl]();if(used.has(q.key))continue;if(c.id===null||topicOf(c.subj,q).id===c.id)return q}
 for(let g=0;g<30;g++){const q=GEN[c.subj][c.lvl]();if(!used.has(q.key))return q}
 return GEN[c.subj][c.lvl]()}
function buildMission(today,n){n=n||10;const cands=missionCandidates(today),used=new Set(),out=[];
 for(let i=0;i<n;i++){const c=cands[i%cands.length],q=genForTopic(c,used);used.add(q.key);q.mtopic=topicOf(c.subj,q);q.msubj=c.subj;q.mlvl=c.lvl;out.push(q)}
 return out}

/* ---------- daily mission: stars, streak, home slot, flow ---------- */
const MISSION={id:'mission',icon:'🚨',c:'#ff7a3d',c2:'#e85d1c',name:{ar:'مهمة اليوم',en:"Today's Mission"},game:{ar:'مهمة اليوم',en:"Today's Mission"}};
function missionStatus(today){const d=state.daily,s=state.streak,vis=visibleIds();
 return{doneToday:!!(d&&d.day===today&&d.done),dueCount:srsDue(today).filter(e=>vis.includes(e.subj)).length,streak:s&&s.last>=today-1?s.n:0}}
function completeMission(stars,today){const d=state.daily;if(d&&(d.day>today||(d.day===today&&d.done)))return 0;
 state.mstars=(state.mstars||0)+stars;state.daily={day:today,done:true,stars};
 const s=state.streak;state.streak={last:today,n:s&&s.last===today-1?s.n+1:(s&&s.last===today?s.n:1)};save();return stars}
function missionSlotHTML(){const st=missionStatus(dayNumber()),fire=st.streak>=2?`<span class="ltr">🔥 ${st.streak}</span>`:'',
 sub=st.dueCount?L(`${N(st.dueCount)} موضوعات للمراجعة`,`${st.dueCount} topics to review`):L('تدريب على نقاط الضعف','Practice on your weak spots');
 return st.doneToday
  ?`<button class="mission done" data-act="mission"><b>✅ ${L('تمّت مهمة اليوم','Today’s mission is done')}</b><small>${L('العب مرة أخرى للتدريب (بدون نجوم إضافية)','Play again for practice (no extra stars)')} ${fire}</small></button>`
  :`<button class="mission" data-act="mission"><b>🚨 ${L('ابدأ مهمة اليوم','Start today’s mission')}</b><small>${sub} ${fire}</small></button>`}
function missionResultNote(){return `<p class="mnote">${S.awarded>0?L(`حصلت على ⭐ ${N(S.awarded)} من مهمة اليوم!`,`You earned ⭐ ${S.awarded} from today’s mission!`):L('مهمة اليوم تمّت من قبل — هذه الجولة للتدريب فقط','Today’s mission was already done — this round is just practice')}</p>`}
function startMission(){const qs=buildMission(dayNumber());setTheme(MISSION);S={screen:'play',subj:'mission',lvl:4,qs,i:0,score:0,lock:false,mission:true};renderPlay()}

/* ---------- school-format mock quizzes ---------- */
const QUIZZES=[
 {id:'math',ar:'الرياضيات',en:'Math',max:20,school:17,pools:[['math',1],['math',2],['math',3],['math',4],['mfocus',1],['mfocus',2],['mfocus',3],['mfocus',4]]},
 {id:'english',ar:'الإنجليزي',en:'English',max:20,school:17,pools:[['english',1],['english',2],['english',3],['english',4],['phonics',1],['phonics',2],['phonics',3],['phonics',4],['punct',1],['punct',2],['punct',4]]},
 {id:'science',ar:'العلوم',en:'Science',max:30,school:19,pools:[['science',1],['science',2],['science',3],['science',4],['props',1],['props',2],['props',3],['props',4],['mats',1],['mats',2],['mats',3]]},
 {id:'humanities',ar:'الدراسات الاجتماعية',en:'Humanities',max:20,school:14,pools:[['humanities',1],['humanities',2],['humanities',3],['humanities',4]]}];
function buildQuiz(id){const qz=QUIZZES.find(x=>x.id===id);if(!qz)return[];const used=new Set(),out=[];let shift=0;
 while(out.length<qz.max&&shift<qz.pools.length*qz.max){const [s,l]=qz.pools[(out.length+shift)%qz.pools.length];let got=null;
  for(let t=0;t<40&&!got;t++){const q=GEN[s][l]();if(!q.kind&&q.choices&&!used.has(q.key))got=q}
  if(got){used.add(got.key);got.part=id;got.max=1;got.qsubj=s;got.qlvl=l;out.push(got)}else shift++}
 return out}
function startQuiz(id){const qz=QUIZZES.find(x=>x.id===id);if(!qz)return;const qs=buildQuiz(id);setTheme(MISSION);
 S={screen:'play',subj:qz.pools[0][0],lvl:5,exam:true,quiz:id,qs,i:0,score:0,lock:false,ex:{pts:{},max:{[id]:qs.length}},t0:Date.now(),wr:new Map()};renderPlay();
 const iv=setInterval(()=>{if(!S.exam||S.quiz!==id||S.screen!=='play'){clearInterval(iv);return}const e=$('#ext');if(e)e.textContent='⏱ '+fmtT()},1000)}
function renderQuizMenu(){S={screen:'quizmenu'};stopSpeech();setTheme(MISSION);renderTop();
 app().innerHTML=`<div class="lvhead"><button class="btn mini" data-act="home">${L('→ رجوع','← Back')}</button><h2>📝 ${L('اختبارات تجريبية','Mock quizzes')}</h2></div>
 <p class="note" style="text-align:start">${L('مثل اختبار المدرسة: سؤال واحد لكل درجة وبدون إعادة محاولة. قارن درجة عمّار بدرجة المدرسة.','Like the school quiz: one question per mark, no second tries. Compare Ammar’s mark with the school mark.')}</p>
 <div class="lvgrid">${QUIZZES.map(q=>{const b=state.quiz&&state.quiz[q.id];return `<button class="lv" data-act="quiz" data-id="${q.id}"><div class="n">📝</div><div style="flex:1"><h3>${tx(q)} · <span class="ltr">${q.max}</span></h3><p>${L('درجة المدرسة','School mark')}: <span class="ltr">${q.school} / ${q.max}</span></p><p>${b?`${L('أفضل درجة','Best')}: <span class="ltr">${b.best} / ${b.max}</span>`:L('لم تُجرَّب بعد','Not tried yet')}</p></div></button>`}).join('')}</div>`}
function renderQuizResult(again){const qz=QUIZZES.find(x=>x.id===S.quiz),id=qz.id,score=Math.min(qz.max,S.ex.pts[id]||0);
 if(!again){S.tFin=Math.floor((Date.now()-S.t0)/1000);state.quiz=state.quiz&&typeof state.quiz==='object'?state.quiz:{};const old=state.quiz[id];
  state.quiz[id]={max:qz.max,best:Math.max(old?old.best:0,score),last:score,at:dayNumber()};save();SFX.win();if(score>=qz.school)confetti()}
 S.screen='result';renderTop();stopSpeech();const b=state.quiz[id].best,
 msg=score>=qz.school?L('أحسنت! وصلت إلى درجة المدرسة أو تخطّيتها 🎉','Well done! You reached or beat the school mark 🎉'):L('قريب! راجع الكلمات بالأسفل وحاول مرة أخرى 💪','Close! Review the words below and try again 💪');
 app().innerHTML=`<div class="result"><div style="font-size:70px">${score>=qz.school?'🏆':'📝'}</div><h2>${L('نتيجة الاختبار التجريبي','Mock quiz result')} — ${tx(qz)}</h2><div style="font-size:54px;font-weight:bold" class="ltr">${score} / ${qz.max}</div>
 <p>${L('درجة المدرسة','School mark')}: <b class="ltr">${qz.school} / ${qz.max}</b> · ${L('أفضل درجة','Best')}: <b class="ltr">${b} / ${qz.max}</b> · ⏱ <span class="ltr">${fmtT()}</span></p><p>${msg}</p>
 ${revHTML()}<div class="acts"><button class="btn pri" data-act="quizagain">🔄 ${L('اختبار جديد','New quiz')}</button><button class="btn" data-act="quizmenu">📝 ${L('الاختبارات','Quizzes')}</button><button class="btn" data-act="home">🏠</button></div></div>`}

/* ---------- parent report cards ---------- */
function reportCardsHTML(){const today=dayNumber(),st=missionStatus(today),vis=visibleIds(),ar=state.lang==='ar',
 shown=srsDue(today).filter(e=>vis.includes(e.subj)).slice(0,5);
 const mission=`<h3 class="sech">📅 ${L('مهمة اليوم','Today’s mission')}</h3><div class="rcard"><div class="rrow"><div class="rt"><b>${st.doneToday?L('✅ تمّت اليوم','✅ Done today'):L('لم تتم بعد اليوم','Not done yet today')}</b><span class="rchip ltr">🔥 ${st.streak}</span></div></div>${shown.length?shown.map(e=>`<div class="rrow"><div class="rt"><b>${ar?e.ar:e.en}</b><span class="rchip">${L('الصندوق','Box')} <span class="ltr">${e.box}/5</span></span></div></div>`).join(''):`<p class="rok">🎉 ${L('لا توجد موضوعات مستحقة للمراجعة الآن','No topics are due for review right now')}</p>`}</div>`;
 const quizzes=`<h3 class="sech">📝 ${L('الاختبارات التجريبية','Mock quizzes')}</h3><div class="rcard">${QUIZZES.map(q=>{const b=state.quiz&&state.quiz[q.id];
  return `<div class="rrow"><div class="rt"><b>${tx(q)}</b><span class="rchip ltr">${L('المدرسة','School')} ${q.school}/${q.max}</span></div><div class="rm"><span>${b?`${L('أفضل','Best')}: <span class="ltr">${b.best}/${b.max}</span> · ${L('آخر','Last')}: <span class="ltr">${b.last}/${b.max}</span>`:L('لم تُجرَّب بعد','Not tried yet')}</span></div></div>`}).join('')}</div>`;
 return mission+quizzes}
