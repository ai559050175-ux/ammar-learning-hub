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
