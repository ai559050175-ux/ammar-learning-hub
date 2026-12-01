/* ===================== TERM 1 MATHS: gaps found against the school decks (W10 addition facts, commutative addition) ===================== */
function m3fact(){const a=rnd(11,19),b=rnd(1,Math.min(9,20-a)),ans=a+b;
 return{key:'m3a:'+a+'+'+b,chk:{kind:'fact',a,b,answer:ans},title:{ar:'قل حقيقة العدد بصوت عالٍ ثم احسب',en:'Say the number fact aloud, then solve'},visual:eqv(`${a} + ${b} = ?`),choices:numCh(ans,0,20),cols:4}}
function m3comm(){const f=pick(['complete','truefalse','pair']);let a=rnd(2,9),b=rnd(2,Math.min(11,20-a));if(a===b)b=b<11?b+1:b-1;
 if(f==='complete')return{key:'m3k:c'+a+'+'+b,chk:{kind:'swap',form:'complete',a,b,c:a,answer:b},title:{ar:'أكمل بتبديل مكان العددين',en:'Complete by swapping the numbers'},visual:eqv(`${a} + ${b} = ? + ${a}`),choices:numCh(b,0,20),cols:4};
 if(f==='truefalse'){const same=Math.random()<.5;let c=same?a:(a>2?a-1:a+1);if(!same&&b+c>20)c=a-1;
  return{key:'m3k:t'+a+'+'+b+(same?'y':'n'),chk:{kind:'swap',form:'truefalse',a,b,c,answer:same},title:{ar:'صح أم خطأ؟',en:'True or false?'},visual:eqv(`${a} + ${b} = ${b} + ${c}`),choices:tfCh(same),cols:2}}
 let c=a+1;if(c===b)c=a+2;if(a+c>20)c=Math.max(1,a-1);if(c===b)c=Math.max(1,b-2);
 const good=`${a} + ${b} and ${b} + ${a}`,bad=`${a} + ${b} and ${a} + ${c}`;
 return{key:'m3k:p'+a+'+'+b,chk:{kind:'swap',form:'pair',a,b,c,answer:good},title:{ar:'أيّ زوج يوضّح قاعدة التبديل؟',en:'Which pair shows the swap rule?'},visual:'<div class="em">🔁</div>',choices:shuffle([good,bad]).map(t=>ch(`<span class="ltr" style="font-size:.8em">${t}</span>`,t===good)),cols:1}}
const mathL3Old=GEN.math[3];
GEN.math[3]=()=>pick([mathL3Old,mathL3Old,mathL3Old,m3fact,m3comm,m3comm])();
Object.assign(TOPIC.math,{m3a:'حقائق الجمع (عدد من رقم + عدد من رقم واحد)|Addition facts (1-digit + 2-digit)',m3k:'تبديل العددين عند الجمع|Swapping the numbers when adding'});
regTopics('math','W4–W12',{m3a:'W10',m3k:'W10'});
Object.keys(CURRICULUM).filter(k=>k.startsWith('math|')).forEach(k=>{if(!/^W\d/.test(CURRICULUM[k].week))CURRICULUM[k].week='W4–W12'});
