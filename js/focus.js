/* ===================== WEAK-SPOT MISSIONS (from the school quiz feedback) ===================== */
/* four new practice groups:  props (science) · wthr (science) · punct (English) · mfocus (math) */
const FOCUSG=[
 {id:'props',icon:'🧪',c:'#2ec27e',c2:'#14935a',name:{ar:'خصائص المواد',en:'Material Properties'},game:{ar:'مختبر الخصائص: يتمدّد · ينثني · مانع للماء',en:'Properties Lab: stretchy · bendy · waterproof'}},
 {id:'wthr',icon:'🌦️',c:'#3aa9ff',c2:'#1f6fd0',name:{ar:'الطقس والنباتات',en:'Weather & Plants'},game:{ar:'الطقس والشمس وماذا نلبس وماذا تعطينا النباتات',en:'Weather, sun, clothes & what plants give'}},
 {id:'punct',icon:'✍️',c:'#a66cff',c2:'#7b3fe4',name:{ar:'الجمل وعلامات الترقيم',en:'Sentences & Punctuation'},game:{ar:'ورشة كتابة الجمل',en:'Sentence Workshop'}},
 {id:'mfocus',icon:'🧮',c:'#4d9bff',c2:'#2f6fe0',name:{ar:'فردي/زوجي وأطول/أقصر',en:'Odd/Even & Length'},game:{ar:'تحدّي الزوجي والفردي والطول',en:'Odd/Even & Length Challenge'}}
];
ALLS.push(...FOCUSG,MISSION);
const GROUPS={science:['science','body','mats','mspell','mfun','props','wthr'],english:['english','punct'],math:['math','mfocus']};
function togsFor(id){
 if(GROUPS.science.includes(id))return [['science','🔬',L('مختبر العلوم','Science Lab')],['body','🧒',L('جسم الإنسان','Human Body')],['mats','🧱',L('مراجعة المواد','Materials')],['props','🧪',L('الخصائص','Properties')],['wthr','🌦️',L('الطقس والنباتات','Weather & Plants')],['mspell','✍️',L('تهجئة','Spelling')],['mfun','🎲',L('ألعاب','Games')]];
 if(GROUPS.english.includes(id))return [['english','🔤',L('الفونيكس والكلمات','Phonics & Words')],['punct','✍️',L('الجمل وعلامات الترقيم','Sentences & Punctuation')]];
 if(GROUPS.math.includes(id))return [['math','🚀',L('الأعداد والجمع والطرح','Numbers & Operations')],['mfocus','🧮',L('فردي/زوجي وأطول/أقصر','Odd/Even & Length')]];
 return []}
const TIPS={
 props:{ar:'💡 جرّب بيدك في البيت: اشدّ رباطًا مطّاطيًّا، اثنِ مشبك ورق، وصبّ ماءً على إسفنجة وعلى كيس بلاستيك.',en:'💡 Try it at home: stretch a rubber band, bend a paper clip, and pour water on a sponge and on a plastic bag.'},
 wthr:{ar:'💡 كل صباح اسأله: ما طقس اليوم؟ ماذا نلبس؟ وما الذي في طبقنا يأتي من نبات؟',en:'💡 Each morning ask: what is the weather today? What do we wear? Which food on our plate comes from a plant?'},
 punct:{ar:'💡 كل جملة تبدأ بحرف كبير وتنتهي بعلامة: نقطة (.) أو استفهام (؟) أو تعجّب (!). اكتب جملة واحدة كل يوم.',en:'💡 Every sentence starts with a capital letter and ends with a mark: . or ? or !  Write one sentence every day.'},
 mfocus:{ar:'💡 جرّب: ضع ١٣ مكعّبًا في أزواج — هل بقي واحد وحده؟ وقارن طول قلمين بوضع بدايتهما على نفس الخط.',en:'💡 Try it: put 13 cubes in pairs — is one left alone? Compare two pencils by starting both at the same line.'}};

/* extra words for the "words to review" box */
Object.assign(MAR,{stretchy:'يتمدّد',bendy:'ينثني',stiff:'جامد لا ينثني'});
const PROPW={
 stretchy:{id:'st',q:{ar:'هل يمكن شدّه ليصبح أطول؟ هل هو يتمدّد (stretchy)؟',en:'Can you stretch it? Is it stretchy?'}},
 bendy:{id:'be',q:{ar:'هل يمكن ثنيه بسهولة دون أن ينكسر؟ هل هو ينثني (bendy)؟',en:'Can you bend it easily without breaking? Is it bendy?'}},
 waterproof:{id:'wa',q:{ar:'هل هو مانع للماء؟ (الماء لا ينفذ منه)',en:'Is it waterproof? (Water cannot get through.)'}},
 absorbent:{id:'ab',q:{ar:'هل هو ماصّ؟ (يمتصّ الماء)',en:'Is it absorbent? (It soaks up water.)'}}};
Object.keys(PROPW).forEach(p=>MAR['not '+p]='ليس '+MAR[p]);
const P4=Object.keys(PROPW);

/* ----- Properties lab ----- */
const RBAND='<svg viewBox="0 0 64 40" style="width:1em;height:.62em;vertical-align:-.05em"><ellipse cx="32" cy="20" rx="26" ry="12" fill="none" stroke="#e8505b" stroke-width="7"/></svg>';
const pi=(e,n,ar,T,F)=>({e,n,ar,T,F});
const PI=[
 pi('🎈','balloon','بالونة',['stretchy','waterproof'],['absorbent','hard','stiff','rough']),
 pi(RBAND,'rubber band','رباط مطّاطي',['stretchy','bendy'],['hard','stiff','absorbent','transparent']),
 pi('🧦','sock','جورب',['stretchy','soft','absorbent'],['hard','stiff','waterproof','shiny']),
 pi('🧤','woolly glove','قفّاز صوفي',['stretchy','soft','absorbent'],['hard','stiff','waterproof','shiny']),
 pi('🪨','rock','صخرة',['hard','stiff','rough'],['stretchy','bendy','soft','absorbent','transparent']),
 pi('🧱','brick','طوبة',['hard','stiff','rough'],['stretchy','bendy','soft','transparent','shiny']),
 pi('🪟','glass window','نافذة زجاج',['hard','stiff','transparent','shiny','waterproof'],['stretchy','bendy','soft','absorbent','rough']),
 pi('🔑','key','مفتاح',['hard','stiff','shiny'],['stretchy','bendy','soft','absorbent','transparent']),
 pi('📎','paper clip','مشبك ورق',['bendy','shiny'],['stretchy','absorbent','transparent','soft']),
 pi('📄','paper','ورق',['bendy','absorbent'],['stretchy','hard','waterproof','shiny','transparent']),
 pi('🧽','sponge','إسفنجة',['soft','absorbent','bendy'],['hard','waterproof','shiny','transparent']),
 pi('☂️','umbrella','مظلّة',['waterproof'],['absorbent','stretchy','transparent']),
 pi('🥾','wellies','حذاء مطر',['waterproof'],['absorbent','transparent','shiny']),
 pi('🧻','tissue paper','مناديل ورق',['soft','absorbent','bendy'],['hard','waterproof','shiny','transparent']),
 pi('🪣','plastic bucket','دلو بلاستيك',['waterproof','hard'],['absorbent','stretchy','soft']),
 pi('🪵','wooden log','جذع خشب',['hard','stiff','rough'],['stretchy','bendy','soft','transparent']),
 pi('🐚','shell','صدفة',['hard','rough'],['stretchy','bendy','soft','absorbent']),
 pi('🧸','teddy bear','دبدوب',['soft','bendy'],['hard','waterproof','shiny','transparent']),
 pi('🧣','scarf','وشاح',['soft','bendy','absorbent'],['hard','waterproof','shiny','transparent']),
 pi('🧥','raincoat','معطف مطر',['waterproof','bendy'],['absorbent','hard','transparent'])
];
const pvis=it=>()=>`<div class="em">${it.e}</div><div class="vname"><span dir="ltr">${it.n}</span><small dir="rtl" class="arab" style="display:block">${it.ar}</small></div>`;
const YESB=()=>`<span dir="ltr">✔ Yes</span><small dir="rtl" class="arab">نعم</small>`,NOB=()=>`<span dir="ltr">✘ No</span><small dir="rtl" class="arab">لا</small>`;
function pYN(p){const P=PROPW[p],el=PI.filter(i=>i.T.includes(p)||i.F.includes(p)),yes=Math.random()<.5,pool=el.filter(i=>yes?i.T.includes(p):i.F.includes(p)),it=pick(pool.length?pool:el),ok=it.T.includes(p);
 return{key:'p'+P.id+'y:'+it.n,rev:{e:it.e,n:it.n,a:ok?p:'not '+p},title:P.q,visual:pvis(it),speak:SP(it.n),choices:shuffle([true,false]).map(v=>ch(v?YESB:NOB,v===ok)),cols:2}}
function pOdd(p){const P=PROPW[p],neg=Math.random()<.5,T=PI.filter(i=>i.T.includes(p)),F=PI.filter(i=>i.F.includes(p)),one=pick(neg?F:T),rest=sample(neg?T:F,3);
 return{key:'p'+P.id+'o:'+one.n+(neg?'n':'y'),rev:{e:one.e,n:one.n,a:neg?'not '+p:p},title:neg?{ar:`أيّ شيء ليس ${MAR[p]}؟`,en:`Which one is NOT ${p}?`}:{ar:`أيّ شيء ${MAR[p]}؟`,en:`Which one is ${p}?`},visual:'<div class="em">🧩</div>',speak:SP('Which one is '+(neg?'not ':'')+p),choices:shuffle([one,...rest]).map(x=>picN(x.e,x.n,x===one)),cols:2}}
function pWhich(){const it=pick(PI.filter(i=>i.T.length&&i.F.length>=2)),a=pick(it.T),ds=sample(it.F,Math.min(3,it.F.length));
 return{key:'pdw:'+it.n+a,rev:{e:it.e,n:it.n,a},title:{ar:'أيّ كلمة تصف هذا الشيء؟',en:'Which word describes it?'},visual:pvis(it),speak:SP(it.n),choices:shuffle([a,...ds]).map(x=>ch(()=>wd(x),x===a)),cols:2}}
/* Q: [emoji, arQ, enQ, answer, [distractors]] */
const PSC=[
 ['🎈','نشدّ البالونة فتصبح أكبر وأطول. ما اسم هذه الخاصية؟','When you pull a balloon it gets bigger and longer. What is this property?','يتمدّد|stretchy',['مانع للماء|waterproof','صلب|hard','لامع|shiny']],
 ['📎','نثني مشبك الورق ولا ينكسر. ما اسم هذه الخاصية؟','You can bend a paper clip and it does not break. What is this property?','ينثني|bendy',['يتمدّد|stretchy','ماصّ|absorbent','شفّاف|transparent']],
 ['🪨','نحاول ثني الصخرة ولكنها لا تنثني. كيف نصفها؟','You try to bend a rock but it will not bend. How can we describe it?','صلبة|hard',['تنثني|bendy','تتمدّد|stretchy','ماصّة|absorbent']],
 ['☔','الماء لا ينفذ من خلال المظلّة. ما اسم هذه الخاصية؟','Water cannot go through an umbrella. What is this property?','مانع للماء|waterproof',['ماصّ|absorbent','يتمدّد|stretchy','خشن|rough']],
 ['🧽','الإسفنجة تمتصّ الماء. ما اسم هذه الخاصية؟','A sponge soaks up water. What is this property?','ماصّ|absorbent',['مانع للماء|waterproof','صلب|hard','لامع|shiny']],
 ['🪟','نرى من خلال زجاج النافذة. ما اسم هذه الخاصية؟','We can see through a window. What is this property?','شفّاف|transparent',['خشن|rough','ماصّ|absorbent','يتمدّد|stretchy']],
 ['🧸','الدبدوب سهل الضغط عليه. ما اسم هذه الخاصية؟','A teddy is easy to squash. What is this property?','ناعم|soft',['صلب|hard','لامع|shiny','مانع للماء|waterproof']],
 ['💍','الخاتم يلمع في الضوء. ما اسم هذه الخاصية؟','A ring sparkles in the light. What is this property?','لامع|shiny',['خشن|rough','ماصّ|absorbent','ناعم|soft']],
 ['🐚','سطح الصدفة غير أملس ويخدش اليد. ما اسم هذه الخاصية؟','A shell feels scratchy and bumpy. What is this property?','خشن|rough',['ناعم|soft','شفّاف|transparent','ماصّ|absorbent']],
 ['🤏','نشدّ شيئًا من الطرفين فيصبح أطول. ماذا نفعل به؟','We pull something from both ends and it gets longer. What are we doing?','نمدّه|stretch',['نثنيه|bend','نضغطه|squash','نلفّه|twist']],
 ['🥤','نحرّك شيئًا ليصبح على شكل منحنى دون أن ينقطع. ماذا نفعل به؟','We make something curve into a new shape without breaking it. What are we doing?','نثنيه|bend',['نمدّه|stretch','نضغطه|squash','نبلّله|wet']],
 ['🫳','نضغط على شيء ناعم فيصبح أصغر. ماذا نفعل به؟','We press a soft thing and it gets smaller. What are we doing?','نضغطه|squash',['نمدّه|stretch','نثنيه|bend','نقطعه|cut']]
];
const pScene=()=>qFromEntry('psc:',pick(PSC));
const PUSE=[
 ['👖','نريد خامة للملابس تتمدّد عند اللبس. أيّها أفضل؟','We need a material for clothes that can stretch when we put them on. Which is best?','قماش مطّاطي|Stretchy fabric',['حجر|Stone','زجاج|Glass','معدن|Metal']],
 ['🥾','لماذا نصنع حذاء المطر من المطّاط؟','Why are wellies made of rubber?','لأنه مانع للماء|Because it is waterproof',['لأنه ماصّ للماء|Because it is absorbent','لأنه شفّاف|Because it is transparent','لأنه يلمع|Because it is shiny']],
 ['🧽','لماذا نستعمل الإسفنجة لتنظيف الماء المسكوب؟','Why do we use a sponge to clean up spills?','لأنها ماصّة|Because it is absorbent',['لأنها مانعة للماء|Because it is waterproof','لأنها صلبة|Because it is hard','لأنها شفّافة|Because it is transparent']],
 ['🪟','لماذا نصنع النوافذ من الزجاج؟','Why are windows made of glass?','لأنه شفّاف|Because it is transparent',['لأنه يتمدّد|Because it stretches','لأنه ماصّ|Because it is absorbent','لأنه ناعم|Because it is soft']],
 ['🎒','لماذا نصنع حقيبة المدرسة من قماش مانع للماء؟','Why is a school bag made of waterproof cloth?','ليبقى ما بداخلها جافًّا|To keep things inside dry',['ليبتلّ ما بداخلها|To make things wet inside','ليتمدّد|To make it stretch','ليصبح شفّافًا|To make it see-through']],
 ['🎈','لماذا تصلح البالونة للنفخ؟','Why can we blow up a balloon?','لأنها تتمدّد|Because it stretches',['لأنها صلبة|Because it is hard','لأنها ماصّة|Because it is absorbent','لأنها شفّافة|Because it is see-through']],
 ['🪑','لماذا نصنع ساق الكرسي من خشب صلب؟','Why is a chair leg made of hard wood?','ليحمل وزننا ولا ينثني|To hold our weight and not bend',['ليتمدّد|So it can stretch','ليمتصّ الماء|To soak up water','ليلمع|To make it shiny']]
];
const pUse=()=>qFromEntry('pus:',pick(PUSE));
const pyn=()=>pYN(pick(P4)),pod=()=>pOdd(pick(P4));
GEN.props=[null,
 ()=>pick([pScene,pScene,()=>pYN('stretchy'),()=>pYN('bendy'),()=>pYN('stretchy')])(),
 ()=>pick([()=>pYN('waterproof'),()=>pYN('absorbent'),()=>pYN('bendy'),()=>pYN('stretchy'),()=>pYN('waterproof')])(),
 ()=>pick([pWhich,pWhich,pod,pod])(),
 ()=>pick([pScene,pWhich,pod,pyn,pUse,pUse])()];
LVD.props=[{ar:'ماذا تعني: يتمدّد وينثني؟',en:'What do stretchy & bendy mean?'},{ar:'نعم أم لا: يتمدّد · ينثني · مانع للماء · ماصّ',en:'Yes or no: stretchy · bendy · waterproof · absorbent'},{ar:'اختر الكلمة الصحيحة + الغريب بينها',en:'Pick the describing word + odd one out'},{ar:'لماذا نستعمله؟ تحدٍّ مخلوط',en:'Why do we use it? Mixed challenge'}];

/* ----- Weather & plants ----- */
const WN={sunny:['☀️','مشمس','Sunny'],rainy:['🌧️','ممطر','Rainy'],windy:['💨','عاصف','Windy'],cloudy:['☁️','غائم','Cloudy'],snowy:['❄️','ثلجي','Snowy']};
const CL={
 sunny:[['👒','قبّعة شمس','Sun hat'],['🕶️','نظّارة شمس','Sunglasses'],['🩳','شورت','Shorts'],['🩴','صندل','Sandals'],['👕','تيشيرت','T-shirt']],
 rainy:[['☂️','مظلّة','Umbrella'],['🥾','حذاء مطر','Wellies'],['🧥','معطف مطر','Raincoat']],
 snowy:[['🧣','وشاح','Scarf'],['🧤','قفّازات','Gloves'],['👢','حذاء ثلج','Snow boots'],['🧦','جوارب دافئة','Warm socks']]};
const wthName=k=>WN[k][2].toLowerCase();
function wname(){const k=pick(Object.keys(WN)),ds=sample(Object.keys(WN).filter(x=>x!==k),3);
 return{key:'wnm:'+k,title:{ar:'ما هذا الطقس؟',en:'What is the weather?'},visual:`<div class="em">${WN[k][0]}</div>`,choices:shuffle([k,...ds]).map(x=>ch(()=>dualHTML(WN[x][1]+'|'+WN[x][2]),x===k)),cols:2}}
function wcloth(){const w=pick(['sunny','rainy','snowy']),no=['sunny','rainy','snowy'].filter(x=>x!==w).flatMap(x=>CL[x]);
 return dyn('wcl:',`الجوّ ${WN[w][1]}. ماذا نلبس أو نأخذ معنا؟`,`It is ${wthName(w)}. What should we wear or take?`,CL[w],no,WN[w][0])}
function wrevc(){const w=pick(['sunny','rainy','snowy']),it=pick(CL[w]),ds=['sunny','rainy','snowy'].filter(x=>x!==w);
 return{key:'wrc:'+it[2],title:{ar:`متى نستعمل أو نلبس: ${it[1]}؟`,en:`When do we use or wear: ${it[2].toLowerCase()}?`},visual:`<div class="em">${it[0]}</div><div class="vname">${dualHTML(it[1]+'|'+it[2])}</div>`,choices:shuffle([w,...ds]).map(x=>ch(()=>`<span class="ic">${WN[x][0]}</span>${dualHTML(WN[x][1]+'|'+WN[x][2])}`,x===w)),cols:3}}
function wnot(){const snow=Math.random()<.5,bad=snow?CL.sunny:[CL.sunny[0],CL.sunny[1],CL.sunny[3]],good=snow?CL.snowy:CL.rainy,a=pick(bad);
 return{key:'wno:'+(snow?'s':'r')+a[2],title:snow?{ar:'أيّ شيء لا يناسب يومًا ثلجيًّا؟',en:'Which one is NOT good for a snowy day?'}:{ar:'أيّ شيء لا يناسب يومًا ممطرًا؟',en:'Which one is NOT good for a rainy day?'},visual:`<div class="em">${snow?'❄️':'🌧️'}</div>`,
  choices:shuffle([[a,true],...sample(good,3).map(x=>[x,false])]).map(([x,ok])=>ch(()=>`<span class="ic">${x[0]}</span>${dualHTML(x[1]+'|'+x[2])}`,ok)),cols:2}}
const WSUN=[
 ['☀️','ماذا تعطينا الشمس؟','What does the sun give us?','ضوءًا وحرارة|Light and heat',['ماءً وثلجًا|Water and snow','صوتًا عاليًا|Loud noise','أوراقًا|Leaves']],
 ['👕','لماذا تجفّ الملابس المبلّلة بسرعة تحت الشمس؟','Why do wet clothes dry quickly in the sun?','لأن الشمس تسخّنها|Because the sun warms them',['لأن المطر يغسلها|Because rain washes them','لأن الثلج يلمسها|Because snow touches them','لا سبب|No reason']],
 ['🌻','ماذا يحتاج النبات من الشمس لكي ينمو؟','What does a plant need from the sun to grow?','الضوء|Light',['الثلج|Snow','الصوت|Sound','الظلام|Darkness']],
 ['🧴','لماذا نضع واقي الشمس ونلبس قبّعة في يوم مشمس؟','Why do we wear sun cream and a hat on a sunny day?','لنحمي بشرتنا من الشمس|To protect our skin from the sun',['لنشعر بالبرد|To feel cold','لنصبح ثلجًا|To turn into snow','لنبلّل ملابسنا|To get our clothes wet']],
 ['🏖️','من أين تأتي الحرارة في يوم مشمس؟','Where does the heat come from on a sunny day?','من الشمس|From the sun',['من القمر|From the moon','من الثلج|From the snow','من الغيوم|From the clouds']],
 ['🌡️','كيف يكون الجوّ عادةً في الصيف؟','What is the weather usually like in summer?','حارًّا ومشمسًا|Hot and sunny',['باردًا وثلجيًّا|Cold and snowy','متجمّدًا|Freezing','ثلجيًّا|Full of snow']],
 ['🌞','متى نرى الشمس في السماء؟','When can we see the sun in the sky?','في النهار|In the daytime',['في منتصف الليل|At midnight','تحت الأرض|Under the ground','داخل الثلاجة|In the fridge']]
];
const WSC=[
 ['🪁','ماذا نطيّر في يوم عاصف؟','What can we fly on a windy day?','طائرة ورقية|A kite',['رجل ثلج|A snowman','قلعة رمل|A sandcastle','سمكة|A fish']],
 ['☔','في أيّ طقس نحتاج مظلّة؟','In which weather do we need an umbrella?','ممطر|Rainy',['مشمس|Sunny','صافٍ|Clear sky','حارّ جدًّا|Very hot']],
 ['☁️','السماء رمادية ولا يسقط مطر. ما الطقس؟','The sky is grey and no rain is falling. What is the weather?','غائم|Cloudy',['مشمس|Sunny','ثلجي|Snowy','ممطر|Rainy']],
 ['⛄','في أيّ طقس نصنع رجل الثلج؟','In which weather can we build a snowman?','ثلجي|Snowy',['حارّ|Hot','ممطر|Rainy','مشمس وحارّ|Hot and sunny']],
 ['🌈','ماذا نرى عندما تجتمع الشمس والمطر؟','What do we see when sun and rain come together?','قوس قزح|A rainbow',['ثلج|Snow','رعد|Thunder','ضباب|Fog']],
 ['🍃','أوراق الشجر تتحرّك والريح تهبّ بقوّة. ما الطقس؟','Leaves are moving and the wind blows hard. What is the weather?','عاصف|Windy',['ثلجي|Snowy','مشمس|Sunny','غائم|Cloudy']]
];
const wsun=()=>qFromEntry('wsu:',pick(WSUN)),wsc=()=>qFromEntry('wsc:',pick(WSC));
const PLANT=[['🍎','تفّاح','Apples'],['🥕','جزر','Carrots'],['🍞','خبز (من القمح)','Bread (from wheat)'],['👕','قميص قطني','Cotton T-shirt'],['📄','ورق','Paper'],['🪵','خشب','Wood'],['💐','زهور','Flowers']];
const NOTPLANT=[['🥛','حليب','Milk'],['🥚','بيض','Eggs'],['🔑','مفتاح معدني','Metal key'],['🧸','لعبة بلاستيك','Plastic toy'],['🥩','لحم','Meat'],['🐟','سمك','Fish']];
const wplant=()=>dyn('wpl:','أيّ هذه الأشياء يأتي من النباتات؟','Which of these comes from plants?',PLANT,NOTPLANT,'🌱');
const wnotp=()=>dyn('wnp:','أيّ هذه الأشياء لا يأتي من النباتات؟','Which of these does NOT come from plants?',NOTPLANT,PLANT,'🚫');
const WPG=[
 ['🍎','شجرة التفّاح تعطينا…','An apple tree gives us…','فاكهة|Fruit',['حجارة|Stones','حليبًا|Milk','معدنًا|Metal']],
 ['🌳','ماذا تعطينا الأشجار في يوم حارّ؟','What do trees give us on a hot day?','ظلًّا|Shade',['ثلجًا|Snow','مطرًا|Rain','نارًا|Fire']],
 ['🌾','ماذا نصنع من القمح؟','What do we make from wheat?','خبزًا|Bread',['حليبًا|Milk','بلاستيكًا|Plastic','زجاجًا|Glass']],
 ['🌬️','ماذا تعطينا النباتات لنتنفّسه؟','What do plants give us to breathe?','هواءً نقيًّا (أكسجين)|Fresh air (oxygen)',['دخانًا|Smoke','غبارًا|Dust','ثلجًا|Snow']],
 ['🌳','ماذا نحصل عليه من جذع الشجرة؟','What do we get from the trunk of a tree?','خشبًا|Wood',['حليبًا|Milk','زجاجًا|Glass','حديدًا|Iron']],
 ['🥕','أين ينمو الجزر؟','Where do carrots grow?','تحت التراب|Under the ground',['في السماء|In the sky','في البحر|In the sea','على الجدار|On a wall']],
 ['🌻','ماذا تعطينا زهرة دوّار الشمس؟','What do sunflowers give us?','بذورًا وزيتًا|Seeds and oil',['حليبًا|Milk','ثلجًا|Snow','صوفًا|Wool']],
 ['🌿','ماذا تعطينا النباتات للحيوانات؟','What do plants give to animals?','طعامًا ومأوًى|Food and homes',['ثلجًا|Snow','معدنًا|Metal','كهرباء|Electricity']],
 ['🌱','ماذا نصنع من نبات القطن؟','What do we make from the cotton plant?','ملابس|Clothes',['زجاجًا|Glass','حجارة|Stones','بلاستيكًا|Plastic']]
];
const wpg=()=>qFromEntry('wpg:',pick(WPG));
GEN.wthr=[null,
 ()=>pick([wname,wsun,wsun,wsc,wsc])(),
 ()=>pick([wcloth,wcloth,wrevc,wnot])(),
 ()=>pick([wplant,wnotp,wpg,wpg])(),
 ()=>pick([wname,wsun,wsc,wcloth,wrevc,wnot,wplant,wnotp,wpg])()];
LVD.wthr=[{ar:'أنواع الطقس وفائدة الشمس',en:'Weather types & what the sun is for'},{ar:'ماذا نلبس في كل طقس؟',en:'What do we wear in each weather?'},{ar:'ماذا تعطينا النباتات؟',en:'What do plants give us?'},{ar:'تحدٍّ مخلوط',en:'Mixed challenge'}];

/* ----- Sentences & punctuation ----- */
const PS=[['The cat sat on the mat','🐱'],['I can see a red bus','🚌'],['We go to school','🏫'],['The sun is hot','☀️'],['My dog likes to run','🐶'],['Mum has a big hat','👒'],['I like to eat apples','🍎'],['The bird can fly','🐦'],['We play in the park','🛝'],['Dad drives a blue car','🚗'],['Ammar has a new bike','🚲']];
const PQ=[['Where is my hat','🎩'],['What is your name','🙋'],['Can you help me','🤝'],['Do you like cake','🍰'],['Who is at the door','🚪'],['How old are you','🎂'],['Is it raining','🌧️'],['Can I come in','🚪']];
const PE=[['What a big dog','🐕'],['Wow, that is so tall','🦒'],['Hooray, we won','🏆'],['Ouch, that hurt','🤕'],['What a lovely day','🌞'],['Look out','⚠️']];
const MK={'.':['full stop','نقطة'],'?':['question mark','علامة استفهام'],'!':['exclamation mark','علامة تعجّب']};
const pSent=()=>{const r=Math.random(),t=r<.4?'.':r<.75?'?':'!',b=t==='.'?PS:t==='?'?PQ:PE,[s,e]=pick(b);return{s,e,t}};
const lowFirst=s=>s[0].toLowerCase()+s.slice(1);
function pEnd(){const {s,e,t}=pSent();
 return{key:'pen:'+s,rev:{e,n:s+t,a:MK[t][0]+' ('+t+')'},title:{ar:'أيّ علامة نضعها في نهاية الجملة؟',en:'Which mark goes at the end of the sentence?'},
  visual:`<div class="sent ltr">${s}<span class="gap">&nbsp;</span></div><div class="ptip"><span class="ltr"><b>.</b> tells</span><span class="ltr"><b>?</b> asks</span><span class="ltr"><b>!</b> shows strong feeling</span></div>`,
  choices:['.','?','!'].map(m=>ch(()=>`<span class="ltr" style="font-size:56px;line-height:1">${m}</span><small dir="ltr">${MK[m][0]}</small><small dir="rtl" class="arab">${MK[m][1]}</small>`,m===t)),cols:3}}
function pCorrect(adv){const {s,e,t}=pSent(),good=s+t,w=new Set(),mk=[lowFirst(s)+t,s,lowFirst(s)];
 if(adv){const o=['.','?','!'].filter(x=>x!==t);mk.push(s+pick(o))}
 const bad=sample([...new Set(mk)].filter(x=>x!==good),3);
 return{key:'pco:'+s,rev:{e,n:good,a:'capital letter + '+MK[t][0]},title:{ar:'أيّ جملة مكتوبة بشكل صحيح؟ (حرف كبير في البداية وعلامة في النهاية)',en:'Which sentence is written correctly? (capital letter at the start and the right mark at the end)'},visual:`<div class="em">${e}</div>`,
  choices:shuffle([good,...bad]).map(x=>ch(`<span class="ltr" style="font-size:.78em;line-height:1.3">${x}</span>`,x===good)),cols:1}}
const PCAP=[['I play with sara at school.','sara',['play','with','school']],['We saw omar at the zoo.','omar',['saw','at','zoo']],['Today i went to the park.','i',['went','park','to']],['My friend layla has a cat.','layla',['friend','has','cat']],['Mum and ammar like cake.','ammar',['and','like','cake']],['Then i ate my lunch.','i',['ate','lunch','my']],['We went with noor to school.','noor',['went','with','school']]];
function pCap(){const [s,w,ds]=pick(PCAP),fixed=s.replace(new RegExp('\\b'+w+'\\b'),w.toUpperCase()===w?w:w[0].toUpperCase()+w.slice(1));
 return{key:'pca:'+w+s,rev:{e:'🔠',n:fixed,a:'capital letter'},title:{ar:'أيّ كلمة تحتاج حرفًا كبيرًا (Capital letter)؟',en:'Which word needs a capital letter?'},
  visual:`<div class="sent ltr">${s}</div><div class="ptip"><span>👤 Names · <b class="ltr">I</b></span></div>`,speak:SP(fixed,.75),
  choices:shuffle([w,...ds]).map(x=>ch(`<span class="ltr">${x}</span>`,x===w)),cols:2}}
function pKind(){const q=Math.random()<.5,pool=[...PS.map(x=>[x[0],'.']),...PQ.map(x=>[x[0],'?']),...PE.map(x=>[x[0],'!'])],one=pick(pool.filter(x=>q?x[1]==='?':x[1]==='.')),rest=sample(pool.filter(x=>q?x[1]!=='?':x[1]!=='.'),3);
 return{key:'pki:'+one[0]+(q?'q':'s'),rev:{e:'✍️',n:one[0]+one[1],a:q?'question (?)':'telling sentence (.)'},title:q?{ar:'أيّ جملة هي سؤال؟ (تسأل عن شيء)',en:'Which sentence is a question? (it asks something)'}:{ar:'أيّ جملة تخبرنا بشيء (جملة خبرية)؟ تنتهي بنقطة',en:'Which sentence tells us something? (it ends with a full stop)'},visual:`<div class="em">${q?'❓':'💬'}</div>`,
  choices:shuffle([one,...rest]).map(x=>ch(`<span class="ltr" style="font-size:.8em">${x[0]}${x[1]}</span>`,x===one)),cols:1}}
function pBuild(){const {s,e,t}=pSent();const ws=s.split(' ');if(ws.length>5)return pBuild();const units=[...ws,t];
 return{kind:'spell',key:'pbu:'+s,word:units.join(' '),units,say:s+t,rev:{e,n:s+t,a:'capital letter + '+MK[t][0]},title:{ar:'رتّب الكلمات لتكوّن جملة (ابدأ بحرف كبير وانتهِ بعلامة)',en:'Put the words in order to make a sentence (start with a capital letter, end with a mark)'},visual:`<div class="em">${e}</div>`,speak:SP(s+t,.75),fallback:''}}
GEN.punct=[null,
 ()=>pick([()=>pCorrect(false),()=>pCorrect(false),pCap])(),
 ()=>pick([pEnd,pEnd,pKind])(),
 pBuild,
 ()=>pick([()=>pCorrect(true),pEnd,pBuild,pBuild,pCap,pKind])()];
LVD.punct=[{ar:'حرف كبير في البداية ونقطة في النهاية',en:'Capital letter at the start, full stop at the end'},{ar:'اختر العلامة: . أو ؟ أو !',en:'Choose the mark: . or ? or !'},{ar:'رتّب الكلمات واكتب الجملة',en:'Build the sentence'},{ar:'تحدٍّ مخلوط: اكتبها صح',en:'Mixed: write it right'}];

/* ----- Odd & even · longer & shorter ----- */
const BARC=['#ff6b6b','#4d9bff','#2ec27e','#ffb703','#a66cff','#ff8fab'];
const bar=(w,c)=>`<div dir="ltr" style="width:100%;display:flex"><div class="lenbar" style="width:${w}%;background:${c}"></div></div>`;
function oe1(){const n=rnd(1,10),pr=[];for(let i=0;i<n;i+=2)pr.push(`<span class="pr"><i></i>${i+1<n?'<i></i>':''}</span>`);
 return{key:'oe1:'+n,title:{ar:`هل العدد ${N(n)} فردي أم زوجي؟`,en:`Is ${N(n)} odd or even?`},visual:`<div class="pairs">${pr.join('')}</div><div class="ptip"><span>${L('زوجي = لكل واحد رفيق · فردي = واحد وحده','Even = everyone has a buddy · Odd = one is left alone')}</span></div>`,
  choices:shuffle([ch(D('زوجي — لكل واحد رفيق|Even — everyone has a buddy'),n%2===0),ch(D('فردي — واحد وحده|Odd — one is left alone'),n%2===1)]),cols:1}}
function oe2(max){const ev=Math.random()<.5,nums=Array.from({length:max},(_,i)=>i+1),ok=pick(nums.filter(x=>(x%2===0)===ev)),ds=sample(nums.filter(x=>(x%2===0)!==ev),3);
 return{key:'oe2:'+(ev?'e':'o')+ok,title:{ar:`أيّ عدد من هذه الأعداد ${ev?'زوجي':'فردي'}؟`,en:`Which of these numbers is ${ev?'even':'odd'}?`},visual:`<div class="em">${ev?'👫':'☝️'}</div>`,choices:shuffle([ok,...ds]).map(n=>ch(`<span class="ltr">${n}</span>`,n===ok)),cols:4}}
function oe3(){const n=rnd(3,13),odd=n%2===1;
 return{key:'oe3:'+n,title:{ar:`لدينا ${N(n)} بسكويتة. نوزّعها على صديقين بالتساوي. هل تبقى واحدة؟`,en:`We have ${N(n)} cookies. We share them between 2 friends fairly. Is one left over?`},visual:erow('🍪',n),
  choices:shuffle([ch(D('نعم، تبقّت واحدة — العدد فردي|Yes, one is left — odd'),odd),ch(D('لا، لم يتبقَّ شيء — العدد زوجي|No, none left — even'),!odd)]),cols:1}}
function oe4(){const n=rnd(11,49),t=Math.floor(n/10),o=n%10;
 return{key:'oe4:'+n,title:{ar:`انظر إلى رقم الآحاد. هل العدد ${N(n)} فردي أم زوجي؟`,en:`Look at the last digit. Is ${N(n)} odd or even?`},visual:`<div class="eq ltr">${t}<span class="hl">${o}</span></div>`,
  choices:shuffle([ch(D('زوجي — آخره <span class="ltr">0 2 4 6 8</span>|Even — ends in 0 2 4 6 8'),o%2===0),ch(D('فردي — آخره <span class="ltr">1 3 5 7 9</span>|Odd — ends in 1 3 5 7 9'),o%2===1)]),cols:1}}
function oe5(){const odd=Math.random()<.5,a=odd?pick([1,3,5]):pick([2,4,6]),seq=[a,a+2,a+4],ans=a+6;
 return{key:'oe5:'+a,title:{ar:'نعدّ بالاثنين. ما العدد التالي؟',en:'We count in twos. What number comes next?'},visual:eqv(seq.join(', ')+', ?'),choices:numCh(ans,0,20),cols:4}}
const LEN_Q=(longer)=>longer?{ar:'اضغط على الشريط الأطول',en:'Tap the LONGER bar'}:{ar:'اضغط على الشريط الأقصر',en:'Tap the SHORTER bar'};
function ln1(){const longer=Math.random()<.5,w1=rnd(25,95);let w2;do{w2=rnd(25,95)}while(Math.abs(w2-w1)<15);const [c1,c2]=sample(BARC,2),bars=[[w1,c1],[w2,c2]],best=longer?(w1>w2?0:1):(w1<w2?0:1);
 return{key:'ln1:'+w1+'-'+w2+longer,title:LEN_Q(longer),visual:'<div class="em">📏</div>',choices:bars.map(([w,c],i)=>ch(bar(w,c),i===best)),cols:1}}
function ln2(){const longest=Math.random()<.5,ws=[];while(ws.length<3){const w=rnd(25,95);if(ws.every(x=>Math.abs(x-w)>=14))ws.push(w)}const cs=sample(BARC,3),best=ws.indexOf(longest?Math.max(...ws):Math.min(...ws));
 return{key:'ln2:'+ws.join('-')+longest,title:longest?{ar:'اضغط على الشريط الأطول بينهم',en:'Tap the LONGEST bar'}:{ar:'اضغط على الشريط الأقصر بينهم',en:'Tap the SHORTEST bar'},visual:'<div class="em">📏</div>',choices:ws.map((w,i)=>ch(bar(w,cs[i]),i===best)),cols:1}}
const LOB=[['🚂','قطار','train','🚗','سيارة','car','len'],['🚌','حافلة','bus','🚲','دراجة','bicycle','len'],['🛏️','سرير','bed','🧸','دبدوب','teddy','len'],['🦒','زرافة','giraffe','🐭','فأر','mouse','tall'],['🌳','شجرة','tree','🌷','زهرة','flower','tall'],['🏢','مبنى','tall building','🏠','بيت','house','tall']];
function ln3(){const [e1,a1,n1,e2,a2,n2,k]=pick(LOB),big=Math.random()<.5,w=k==='len'?(big?'longer':'shorter'):(big?'taller':'shorter'),aw={longer:'أطول',shorter:'أقصر',taller:'أطول (ارتفاعًا)'}[w],ans=big?0:1,items=[[e1,a1,n1],[e2,a2,n2]];
 return{key:'ln3:'+n1+w,rev:{e:big?e1:e2,n:big?n1:n2,a:w},title:{ar:`أيّهما ${aw}؟`,en:`Which is ${w}?`},visual:`<div class="em">${w==='shorter'?'🤏':'📏'}</div>`,choices:shuffle(items.map((x,i)=>[x,i===ans])).map(([x,ok])=>ch(()=>`<span class="ic">${x[0]}</span>${dualHTML(x[1]+'|'+x[2])}`,ok)),cols:2}}
const CUBEC=[['🟥','red','أحمر','#ff6b6b'],['🟦','blue','أزرق','#4d9bff'],['🟩','green','أخضر','#2ec27e'],['🟨','yellow','أصفر','#ffd23f'],['🟪','purple','بنفسجي','#a66cff'],['🟧','orange','برتقالي','#ff9f43']];
function ln4(){const longer=Math.random()<.5,[A,B]=sample(CUBEC,2),a=rnd(3,9);let b;do{b=rnd(2,9)}while(b===a);const best=longer?(a>b?0:1):(a<b?0:1),row=(c,n)=>`<div class="cubes" dir="ltr" style="--cc:${c[3]}"><span class="ic">${c[0]}</span>${Array(n).fill('<i></i>').join('')}</div>`;
 return{key:'ln4:'+a+b+A[1]+longer,title:{ar:`قلم ${A[2]} طوله ${N(a)} مكعّبات، وقلم ${B[2]} طوله ${N(b)} مكعّبات. أيّهما ${longer?'أطول':'أقصر'}؟`,en:`The ${A[1]} pencil is ${N(a)} cubes long. The ${B[1]} pencil is ${N(b)} cubes long. Which is ${longer?'longer':'shorter'}?`},visual:`<div class="cubewrap">${row(A,a)}${row(B,b)}</div>`,
  choices:[A,B].map((c,i)=>ch(()=>`<span class="ic">${c[0]}</span>${dualHTML(c[2]+'|'+c[1]+' pencil')}`,i===best)),cols:2}}
function ln5(){const asc=Math.random()<.5,ws=[];while(ws.length<3){const w=rnd(25,95);if(ws.every(x=>Math.abs(x-w)>=16))ws.push(w)}const cs=sample(BARC,3),idx=[0,1,2],sorted=[...idx].sort((x,y)=>ws[x]-ws[y]),good=asc?sorted:[...sorted].reverse();
 const perms=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]].filter(p=>p.join()!==good.join()),stack=p=>`<div class="stk">${p.map(i=>`<div dir="ltr" style="width:100%;display:flex"><div class="lenbar sm" style="width:${ws[i]}%;background:${cs[i]}"></div></div>`).join('')}</div>`;
 return{key:'ln5:'+ws.join('-')+asc,title:asc?{ar:'أيّ ترتيب يبدأ بالأقصر في الأعلى وينتهي بالأطول في الأسفل؟',en:'Which stack goes from SHORTEST (top) to LONGEST (bottom)?'}:{ar:'أيّ ترتيب يبدأ بالأطول في الأعلى وينتهي بالأقصر في الأسفل؟',en:'Which stack goes from LONGEST (top) to SHORTEST (bottom)?'},visual:'<div class="em">📏</div>',
  choices:shuffle([good,...sample(perms,3)]).map(p=>ch(stack(p),p.join()===good.join())),cols:2}}
GEN.mfocus=[null,
 ()=>pick([oe1,oe1,()=>oe2(10)])(),
 ()=>pick([oe4,oe3,()=>oe2(20),oe5,oe4])(),
 ()=>pick([ln1,ln1,ln3,ln3])(),
 ()=>pick([ln2,ln4,ln5,ln1,ln3,()=>oe2(20),oe4])()];
LVD.mfocus=[{ar:'فردي وزوجي بالأزواج واختيار العدد',en:'Odd & even: pairs and picking the number'},{ar:'فردي وزوجي حتى ٥٠: رقم الآحاد',en:'Odd & even up to 50: the last digit'},{ar:'أطول وأقصر',en:'Longer & shorter'},{ar:'الأطول والأقصر والترتيب والمكعبات',en:'Longest, shortest, order & cubes'}];

/* ----- parent report wiring ----- */
const OEL='فردي وزوجي|Odd and even',LNL='أطول وأقصر|Longer and shorter';
const TP={props:{pdw:'وصف الشيء بكلمة|Describing an object with a word',psc:'معنى كلمات الخصائص|Meaning of property words',pus:'لماذا نستعمل هذه الخامة|Why this material is used'},
 wthr:{wnm:'أسماء الطقس|Weather names',wsu:'فائدة الشمس|What the sun is for',wsc:'الطقس والنشاطات|Weather facts',wcl:'ماذا نلبس في كل طقس|What to wear in each weather',wrc:'ماذا نلبس في كل طقس|What to wear in each weather',wno:'ماذا نلبس في كل طقس|What to wear in each weather',wpl:'ماذا تعطينا النباتات|What plants give us',wnp:'ماذا تعطينا النباتات|What plants give us',wpg:'ماذا تعطينا النباتات|What plants give us'},
 punct:{pen:'علامة نهاية الجملة (. ? !)|End mark of a sentence (. ? !)',pco:'الحرف الكبير وعلامة النهاية|Capital letter and end mark',pca:'الحرف الكبير للأسماء وI|Capital letters for names and I',pki:'جملة سؤال أم خبر|Question or telling sentence',pbu:'كتابة الجملة بترتيب صحيح|Building a sentence'},
 mfocus:{oe1:OEL,oe2:OEL,oe3:OEL,oe4:OEL,oe5:OEL,ln1:LNL,ln2:LNL,ln3:LNL,ln4:LNL,ln5:'ترتيب الأشياء بالطول|Ordering by length'}};
P4.forEach(p=>{const id=PROPW[p].id,t=`خصائص المواد: ${MAR[p]}|Materials: ${p}`;TP.props['p'+id+'y']=t;TP.props['p'+id+'o']=t});
Object.assign(TOPIC,TP);Object.assign(SUBGRP,{props:'science',wthr:'science',punct:'english',mfocus:'math'});
const FOCUS=[
 {id:'props',ic:'🔬',mark:'Science 19/30',ar:'خصائص المواد: يتمدّد · ينثني · مانع للماء',en:'Material properties: stretchy · bendy · waterproof'},
 {id:'wthr',ic:'🌦️',mark:'Humanities 14/20',ar:'الطقس · فائدة الشمس · ماذا نلبس · ماذا تعطينا النباتات',en:'Weather · what the sun is for · what to wear · what plants give'},
 {id:'punct',ic:'✍️',mark:'English 17/20',ar:'كتابة الجمل وعلامات الترقيم',en:'Writing sentences & punctuation marks'},
 {id:'mfocus',ic:'🧮',mark:'Math 17/20',ar:'فردي وزوجي · أطول وأقصر',en:'Odd & even · longer & shorter'}];
function focusCard(){const st=Object.values(state.stats||{});
 return `<h3 class="sech">🏫 ${L('ملاحظات المدرسة (اختبار الكويز) — تدرّب عليها','School quiz feedback — practise these')}</h3><div class="rcard">${FOCUS.map(f=>{const a=st.filter(o=>o.s===f.id),n=a.reduce((x,o)=>x+o.n,0),w=a.reduce((x,o)=>x+o.w,0),acc=n?Math.round((n-w)/n*100):null,stars=subjStars(f.id);
  return `<div class="rrow"><div class="rt"><b>${f.ic} ${state.lang==='ar'?f.ar:f.en}</b><span class="rchip ltr">${f.mark}</span></div><div class="rm"><span>${n?L(`${acc}٪ صحيحة من ${n} سؤال`,`${acc}% right of ${n} q`):L('لم يبدأ بعد','Not started yet')} · <span class="ltr">⭐ ${stars}/12</span></span><button class="btn mini" data-act="subj" data-id="${f.id}">${L('تدرّب','Practise')} ➜</button></div></div>`}).join('')}</div>`}

