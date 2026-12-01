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
const MISSION_DEFAULTS=[['props',1],['wthr',1],['punct',1],['mfocus',1],['props',2],['wthr',2],['punct',2],['mfocus',2]];
const visibleIds=()=>ENABLED_SUBJECTS.flatMap(id=>GROUPS[id]||[id]);
const hasGen=(s,l)=>!!(GEN[s]&&typeof GEN[s][l]==='function');
function missionCandidates(today){const vis=new Set(visibleIds());
 let c=srsDue(today).filter(e=>vis.has(e.subj)&&hasGen(e.subj,e.lvl)).slice(0,5).map(e=>({subj:e.subj,lvl:e.lvl,id:e.subj+'|'+e.en}));
 if(!c.length)c=Object.values(state.stats||{}).filter(o=>vis.has(o.s)&&hasGen(o.s,o.l)&&o.n>=3&&o.w/o.n>=.3).sort((a,b)=>b.w/b.n-a.w/a.n||b.n-a.n).slice(0,5).map(o=>({subj:o.s,lvl:o.l,id:o.s+'|'+o.en}));
 const off=((today%8)+8)%8;for(let i=0;i<8&&c.length<3;i++){const [s,l]=MISSION_DEFAULTS[(off+i)%8];c.push({subj:s,lvl:l,id:null})}
 return c}
function genForTopic(c,used){
 for(let g=0;g<200;g++){const q=GEN[c.subj][c.lvl]();if(used.has(q.key))continue;if(c.id===null||topicOf(c.subj,q).id===c.id)return q}
 for(let g=0;g<30;g++){const q=GEN[c.subj][c.lvl]();if(!used.has(q.key))return q}
 return GEN[c.subj][c.lvl]()}
function buildMission(today,n){n=n||10;const cands=missionCandidates(today),used=new Set(),out=[];
 for(let i=0;i<n;i++){const c=cands[i%cands.length],q=genForTopic(c,used);used.add(q.key);q.mtopic=topicOf(c.subj,q);q.msubj=c.subj;q.mlvl=c.lvl;out.push(q)}
 return out}
