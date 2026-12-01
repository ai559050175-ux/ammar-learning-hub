/* ===================== TERM 1 SCIENCE (school weeks W4–W12) ===================== */
/* Written fresh for this app from the school's Term 1 science objectives and vocabulary. */
Object.assign(MAR,{smooth:'أملس',rigid:'جامد',dull:'معتم',weak:'ضعيف',strong:'قوي',stretchy:'يتمدّد',bendy:'ينثني',hard:'صلب',soft:'ناعم',rough:'خشن',shiny:'لامع',flexible:'مرن',waterproof:'مانع للماء',absorbent:'ماصّ'});
const sPic=a=>()=>`<div class="em">${a[0]||'🔍'}</div><div class="vname"><span dir="ltr">${a[2]}</span><small dir="rtl" class="arab" style="display:block">${a[1]}</small></div>`;
const sLbl=a=>()=>`${a[0]?`<span class="ic">${a[0]}</span>`:''}<span dir="ltr" style="font-size:.58em;line-height:1.1">${a[2]}</span><small dir="rtl" class="arab">${a[1]}</small>`;

/* ----- W6–W8: groups of animals, vertebrates and invertebrates ----- */
const SGROUPS={mammal:{ar:'ثديي',en:'Mammal'},bird:{ar:'طائر',en:'Bird'},reptile:{ar:'زاحف',en:'Reptile'},amphibian:{ar:'برمائي',en:'Amphibian'},fish:{ar:'سمكة',en:'Fish'}};
/* [emoji, ar, en, group] */
const SANIMALS=[
 ['🐶','كلب','Dog','mammal'],['🐱','قطة','Cat','mammal'],['🐘','فيل','Elephant','mammal'],['🐒','قرد','Monkey','mammal'],['🦇','خفّاش','Bat','mammal'],['🐄','بقرة','Cow','mammal'],['🐰','أرنب','Rabbit','mammal'],['🦁','أسد','Lion','mammal'],
 ['🐦','عصفور','Sparrow','bird'],['🦅','نسر','Eagle','bird'],['🦆','بطة','Duck','bird'],['🦜','ببغاء','Parrot','bird'],['🐔','دجاجة','Hen','bird'],
 ['🐍','ثعبان','Snake','reptile'],['🦎','سحلية','Lizard','reptile'],['🐢','سلحفاة','Turtle','reptile'],['🐊','تمساح','Crocodile','reptile'],
 ['🐸','ضفدع','Frog','amphibian'],['','علجوم (ضفدع الطين)','Toad','amphibian'],['','سمندر الماء','Newt','amphibian'],
 ['🐟','سمكة','Fish','fish'],['🦈','قرش','Shark','fish'],['🐠','سمكة زينة','Goldfish','fish'],['🐡','سمكة منتفخة','Pufferfish','fish']];
const SFEAT={mammal:['لها فرو أو شعر وترضع صغارها','Has fur or hair and feeds milk to its babies'],bird:['له ريش ومنقار وجناحان','Has feathers, a beak and wings'],
 reptile:['له حراشف ويضع بيضه على اليابسة','Has scales and lays eggs on land'],amphibian:['يعيش على اليابسة وفي الماء','Lives on land and in water'],fish:['لها زعانف وخياشيم وتعيش في الماء','Has fins and gills and lives in water']};
const VERTS=[...SANIMALS,['🧒','إنسان','Human','mammal'],['🦖','ديناصور','Dinosaur','reptile'],['🦒','زرافة','Giraffe','mammal']];
/* [emoji, ar, en] — animals without a backbone */
const INVERTS=[['🕷️','عنكبوت','Spider'],['🐙','أخطبوط','Octopus'],['🦋','فراشة','Butterfly'],['🐜','نملة','Ant'],['','نجمة البحر','Starfish'],['🪱','دودة','Worm'],['🐌','حلزون','Snail'],['','قنديل البحر','Jellyfish']];
const gLbl=g=>D(SGROUPS[g].ar+'|'+SGROUPS[g].en);
function sGroupOf(){const a=pick(SANIMALS),wrong=sample(Object.keys(SGROUPS).filter(g=>g!==a[3]),3);
 return{key:'ag:'+a[2],chk:{kind:'group-of',animal:a[2],group:a[3]},rev:{e:a[0],n:a[2],a:SGROUPS[a[3]].en},title:{ar:'إلى أيّ مجموعة ينتمي هذا الحيوان؟',en:'Which group does this animal belong to?'},visual:sPic(a),speak:SP(a[2]),
  choices:shuffle([a[3],...wrong]).map(g=>ch(gLbl(g),g===a[3])),cols:2}}
function sAnimalIn(){const g=pick(Object.keys(SGROUPS)),right=pick(SANIMALS.filter(a=>a[3]===g)),wrong=sample(SANIMALS.filter(a=>a[3]!==g),3);
 return{key:'ai:'+g+right[2],chk:{kind:'animal-in-group',animal:right[2],group:g,wrong:wrong.map(a=>a[2])},rev:{e:right[0],n:right[2],a:SGROUPS[g].en},
  title:{ar:`أيّ حيوان من هذه الحيوانات هو ${SGROUPS[g].ar}؟`,en:`Which of these animals is ${/^[AEIOU]/.test(SGROUPS[g].en)?'an':'a'} ${SGROUPS[g].en.toLowerCase()}?`},visual:`<div class="em">🔎</div>`,
  choices:shuffle([[right,true],...wrong.map(a=>[a,false])]).map(([a,ok])=>ch(sLbl(a),ok)),cols:2}}
function sFeature(){const g=pick(Object.keys(SGROUPS)),wrong=sample(Object.keys(SGROUPS).filter(x=>x!==g),3);
 return{key:'af:'+g,chk:{kind:'feature',group:g},rev:{e:'',n:SGROUPS[g].en,a:SFEAT[g][1]},title:{ar:'أيّ مجموعة من الحيوانات هذه؟',en:'Which group of animals is this?'},
  visual:`<div class="sent" style="font-size:30px">${tx({ar:SFEAT[g][0],en:SFEAT[g][1]})}</div>`,choices:shuffle([g,...wrong]).map(x=>ch(gLbl(x),x===g)),cols:2}}
const sGroups=()=>pick([sGroupOf,sGroupOf,sAnimalIn,sAnimalIn,sFeature])();
function sVertOrInvert(){const vert=Math.random()<.5,a=vert?pick(VERTS):pick(INVERTS);
 return{key:'vi:'+a[2],chk:{kind:'vert-or-invert',animal:a[2],answer:vert?'vertebrate':'invertebrate'},rev:{e:a[0],n:a[2],a:vert?'vertebrate':'invertebrate'},
  title:{ar:'هل لهذا الحيوان عمود فقري؟ هل هو فقاري أم لافقاري؟',en:'Does it have a backbone? Is it a vertebrate or an invertebrate?'},visual:sPic(a),speak:SP(a[2]),
  choices:shuffle([ch(D('فقاري — له عمود فقري|Vertebrate — has a backbone'),vert),ch(D('لافقاري — بلا عمود فقري|Invertebrate — no backbone'),!vert)]),cols:1}}
const SINV=[
 ['🦴','الحيوان الذي له عمود فقري يسمّى…','An animal with a backbone is called a…','فقاري|vertebrate',['لافقاري|invertebrate','ثديي|mammal','طائر|bird']],
 ['🦴','الحيوان الذي ليس له عمود فقري يسمّى…','An animal without a backbone is called an…','لافقاري|invertebrate',['فقاري|vertebrate','برمائي|amphibian','سمكة|fish']],
 ['🐚','ما اسم الغطاء الصلب خارج جسم الحيوان الذي يحميه؟','What is the hard covering on the outside of an animal that protects it?','الهيكل الخارجي|exoskeleton',['قرون الاستشعار|antennae','الأجزاء|segments','العمود الفقري|backbone']],
 ['🦋','ما اسم القرنين الطويلين اللذين يساعدان الفراشة على الشمّ واللمس؟','What are the long feelers that help a butterfly smell and touch called?','قرون الاستشعار|antennae',['الأجزاء|segments','الهيكل الخارجي|exoskeleton','الأجنحة|wings']],
 ['🪱','جسم الدودة الطويل مكوّن من أقسام كثيرة. ماذا نسمّيها؟','A worm’s long body is made of many sections. What are they called?','أجزاء|segments',['أجنحة|wings','قرون استشعار|antennae','أرجل|legs']],
 ['🦋','كم رجلًا للفراشة؟','How many legs does a butterfly have?','6|6',['4|4','8|8','2|2']],
 ['🐌','للحلزون قوقعة صلبة على ظهره. لماذا يحتاجها؟','A snail has a hard shell on its back. Why does it need it?','ليختبئ داخلها ويبقى آمنًا|To hide inside and stay safe',['ليجري بسرعة|To run away fast','ليطير|To fly','ليسبح|To swim']],
 ['🪱','أيّ حيوان له جسم طويل ناعم من أقسام كثيرة وبلا أرجل ولا أجنحة؟','Which animal has a long soft body with many segments and no legs or wings?','الدودة|worm',['الفراشة|butterfly','النسر|eagle','الكلب|dog']],
 ['🦋','أيّ حيوان له أجنحة ملوّنة وستّ أرجل وقرون استشعار؟','Which animal has colourful wings, six legs and antennae?','الفراشة|butterfly',['الدودة|worm','الحلزون|snail','القرش|shark']]];
const sInvert=()=>Object.assign(qFromEntry('vx:',pick(SINV)),{chk:{kind:'invertebrate-facts'}});
const sVert=()=>pick([sVertOrInvert,sVertOrInvert,sVertOrInvert,sInvert])();

/* ----- W9: objects and materials ----- */
const SMATS={wood:['خشب','Wood'],metal:['معدن','Metal'],plastic:['بلاستيك','Plastic'],glass:['زجاج','Glass'],fabric:['قماش','Fabric'],paper:['ورق','Paper'],cardboard:['كرتون','Cardboard'],rock:['صخر','Rock']};
/* [emoji, ar, en, material] — one clear material each */
const SOBJECTS=[['🪟','نافذة','Window','glass'],['🫙','برطمان الزيتون','Olive jar','glass'],['🥫','علبة الطعام','Food can','metal'],['🔑','مفتاح','Key','metal'],['🪙','عملة','Coin','metal'],['🥄','ملعقة معدنية','Metal spoon','metal'],
 ['🛍️','كيس التسوّق','Carrier bag','plastic'],['🪥','فرشاة الأسنان','Toothbrush','plastic'],['📰','جريدة','Newspaper','paper'],['📦','صندوق كرتون','Cardboard box','cardboard'],['✏️','قلم رصاص','Pencil','wood'],['🚪','باب','Door','wood'],
 ['👕','تيشيرت','T-shirt','fabric'],['🧦','جورب','Sock','fabric'],['🪨','حصاة','Pebble','rock']];
const mLbl=m=>D(SMATS[m][0]+'|'+SMATS[m][1]);
function sMadeOf(){const o=pick(SOBJECTS),wrong=sample(Object.keys(SMATS).filter(m=>m!==o[3]),3);
 return{key:'om:'+o[2],chk:{kind:'made-of',object:o[2],material:o[3],wrong},rev:{e:o[0],n:o[2],a:SMATS[o[3]][1].toLowerCase()},title:{ar:'من أيّ مادة صُنع هذا الشيء؟',en:'What material is this object made of?'},visual:sPic(o),speak:SP(o[2]),
  choices:shuffle([o[3],...wrong]).map(m=>ch(mLbl(m),m===o[3])),cols:2}}
const SOBJWORDS=[['table','object'],['spoon','object'],['window','object'],['bag','object'],['pencil','object'],['door','object'],['wood','material'],['glass','material'],['metal','material'],['plastic','material'],['fabric','material'],['paper','material']];
function sObjOrMat(){const [w,k]=pick(SOBJWORDS);
 return{key:'ob:'+w,chk:{kind:'object-or-material',word:w,answer:k},rev:{e:'',n:w,a:k},title:{ar:'هل هذه الكلمة شيء (object) أم مادة (material)؟',en:'Is this word an object or a material?'},visual:`<div class="word ltr">${w}</div>`,speak:SP(w),
  choices:shuffle([ch(D('شيء — نراه ونلمسه|Object — we can see and touch it'),k==='object'),ch(D('مادة — صُنع منها الشيء|Material — what an object is made from'),k==='material')]),cols:1}}
const SGUESS=[['🪵','مادة صلبة ليفية من جذع الشجرة، ويمكن نحتها بأشكال مختلفة.','A hard material from a tree trunk. It can be carved into shapes.','wood'],
 ['🪟','مادة صلبة لامعة وشفافة مثل الماء، وتُصنع من الرمل.','A hard, shiny material that is clear like water. It is made from sand.','glass'],
 ['🛍️','مادة خفيفة وقوية بألوان كثيرة. يجب أن نعيد تدويرها.','A light, strong material in many colours. We should recycle it.','plastic'],
 ['👕','مادة تُصنع من النباتات أو الحيوانات، ونستعملها في الملابس.','A material made from plants or animals. We use it for clothes.','fabric']];
function sGuess(){const g=pick(SGUESS),wrong=sample(Object.keys(SMATS).filter(m=>m!==g[3]),3);
 return{key:'gm:'+g[3],chk:{kind:'guess',material:g[3],wrong},rev:{e:g[0],n:g[3],a:g[3]},title:{ar:'خمّن المادة',en:'Guess the material'},visual:`<div class="sent" style="font-size:28px">${tx({ar:g[1],en:g[2]})}</div>`,
  choices:shuffle([g[3],...wrong]).map(m=>ch(mLbl(m),m===g[3])),cols:2}}
const sMaterials=()=>pick([sMadeOf,sMadeOf,sMadeOf,sObjOrMat,sGuess])();

/* ----- W9–W11: properties of materials ----- */
const PROPWORDS=['hard','soft','rough','smooth','flexible','rigid','shiny','dull','weak','strong','stretchy','bendy','waterproof','absorbent'];
const PAIR={hard:'soft',soft:'hard',rough:'smooth',smooth:'rough',flexible:'rigid',rigid:'flexible',shiny:'dull',dull:'shiny',weak:'strong',strong:'weak',waterproof:'absorbent',absorbent:'waterproof'};
const PW_ID={stretchy:'st',bendy:'be',waterproof:'wa',absorbent:'ab',hard:'ha',soft:'so',rough:'ro',smooth:'sm',flexible:'fl',rigid:'ri',shiny:'sh',dull:'du',weak:'we',strong:'sg'};
const PW_HINT={hard:['لا ينضغط بسهولة','does not squash easily'],soft:['ينضغط بسهولة','squashes easily'],rough:['سطحه غير أملس','bumpy to feel'],smooth:['سطحه مستوٍ بلا نتوءات','flat with no bumps'],
 flexible:['يمكن ثنيه أو شدّه أو لفّه','can bend, stretch or twist'],rigid:['لا ينثني ويحافظ على شكله','stays stiff and keeps its shape'],shiny:['يعكس الضوء','reflects light'],dull:['لا يعكس الضوء جيدًا','does not reflect light well'],
 weak:['ينكسر أو يتمزّق بسهولة','breaks or tears easily'],strong:['لا ينكسر بسهولة ويحمل أشياء ثقيلة','is not easily broken and can hold heavy things'],stretchy:['يصبح أطول عندما نشدّه','gets longer when we pull it'],
 bendy:['يمكن ثنيه دون أن ينكسر','can be bent without breaking'],waterproof:['لا يدع الماء يمرّ من خلاله','does not let water pass through'],absorbent:['يمتصّ الماء','soaks up water']};
Object.keys(PW_ID).forEach(p=>MAR['not '+p]='ليس '+MAR[p]);
const RBAND='<svg viewBox="0 0 64 40" style="width:1em;height:.62em;vertical-align:-.05em"><ellipse cx="32" cy="20" rx="26" ry="12" fill="none" stroke="#e8505b" stroke-width="7"/></svg>';
const pi=(e,n,ar,props)=>{const T=props.split(' ').filter(Boolean),F=new Set(T.map(w=>PAIR[w]).filter(Boolean));if(T.includes('rigid')){F.add('bendy');F.add('stretchy')}return{e,n,ar,T,F:[...F]}};
const PI=[
 pi('🪙','coin','عملة','hard shiny smooth rigid strong'),pi('🔑','key','مفتاح','hard shiny smooth rigid strong'),pi('🥄','metal spoon','ملعقة معدنية','hard shiny smooth rigid strong'),
 pi('💍','ring','خاتم','hard shiny smooth rigid'),pi('🪟','glass window','نافذة زجاج','hard shiny smooth rigid'),pi('🪞','mirror','مرآة','hard shiny smooth rigid'),
 pi('🪨','pebble','حصاة','hard dull rough rigid strong'),pi('🧱','brick','طوبة','hard dull rough rigid strong'),pi('🪵','wooden log','جذع خشب','hard dull rough rigid strong'),pi('🐚','shell','صدفة','hard rough rigid'),
 pi('✏️','pencil','قلم رصاص','hard smooth rigid'),pi('📏','plastic ruler','مسطرة بلاستيك','hard smooth rigid'),
 pi('📦','cardboard box','صندوق كرتون','dull weak'),pi('📄','paper','ورق','dull weak flexible bendy absorbent'),pi('🧻','tissue paper','مناديل ورق','soft dull weak flexible bendy absorbent'),
 pi('🧣','scarf','وشاح','soft dull flexible bendy absorbent'),pi('🧦','sock','جورب','soft dull flexible stretchy bendy absorbent'),pi('🧸','teddy bear','دبدوب','soft dull flexible bendy'),
 pi('🧽','sponge','إسفنجة','soft dull flexible bendy absorbent'),pi(RBAND,'rubber band','رباط مطّاطي','flexible stretchy bendy'),pi('🎈','balloon','بالونة','flexible stretchy smooth waterproof'),
 pi('☂️','umbrella','مظلّة','waterproof flexible'),pi('🥾','wellies','حذاء مطر','waterproof'),pi('🧥','raincoat','معطف مطر','waterproof flexible bendy'),
 pi('🛍️','plastic bag','كيس بلاستيك','waterproof flexible bendy weak smooth'),pi('🪣','plastic bucket','دلو بلاستيك','waterproof hard rigid smooth')];
const pvis=(it,hint)=>()=>`<div class="em">${it.e}</div><div class="vname"><span dir="ltr">${it.n}</span><small dir="rtl" class="arab" style="display:block">${it.ar}</small></div>${hint?`<div class="ptip"><span>${tx({ar:hint[0],en:hint[1]})}</span></div>`:''}`;
const YESB=()=>`<span dir="ltr">✔ Yes</span><small dir="rtl" class="arab">نعم</small>`,NOB=()=>`<span dir="ltr">✘ No</span><small dir="rtl" class="arab">لا</small>`;
const pTitle=p=>({ar:`هل هو ${MAR[p]}؟`,en:`Is it ${p}?`});
function pYN(p){const el=PI.filter(i=>i.T.includes(p)||i.F.includes(p)),yes=Math.random()<.5,pool=el.filter(i=>yes?i.T.includes(p):i.F.includes(p)),it=pick(pool.length?pool:el),ok=it.T.includes(p);
 return{key:'p'+PW_ID[p]+'y:'+it.n,rev:{e:it.e,n:it.n,a:ok?p:'not '+p},title:pTitle(p),visual:pvis(it,[`${MAR[p]}: ${PW_HINT[p][0]}`,`${p}: ${PW_HINT[p][1]}`]),speak:SP(it.n),choices:shuffle([true,false]).map(v=>ch(v?YESB:NOB,v===ok)),cols:2}}
function pOdd(p){const neg=Math.random()<.5,T=PI.filter(i=>i.T.includes(p)),F=PI.filter(i=>i.F.includes(p)),one=pick(neg?F:T),rest=sample(neg?T:F,3);
 return{key:'p'+PW_ID[p]+'o:'+one.n+(neg?'n':'y'),rev:{e:one.e,n:one.n,a:neg?'not '+p:p},title:neg?{ar:`أيّ شيء ليس ${MAR[p]}؟`,en:`Which one is NOT ${p}?`}:{ar:`أيّ شيء ${MAR[p]}؟`,en:`Which one is ${p}?`},visual:'<div class="em">🧩</div>',speak:SP('Which one is '+(neg?'not ':'')+p),
  choices:shuffle([one,...rest]).map(x=>picN(x.e,x.n,x===one)),cols:2}}
function pWhich(){const it=pick(PI.filter(i=>i.T.length&&i.F.length>=2)),a=pick(it.T),ds=sample(it.F,Math.min(3,it.F.length));
 return{key:'pdw:'+it.n+a,rev:{e:it.e,n:it.n,a},title:{ar:'أيّ كلمة تصف هذا الشيء؟',en:'Which word describes it?'},visual:pvis(it),speak:SP(it.n),choices:shuffle([a,...ds]).map(x=>ch(()=>wd(x),x===a)),cols:2}}
function pOpp(){const w=pick(Object.keys(PAIR)),o=PAIR[w],ds=sample(PROPWORDS.filter(x=>x!==o&&x!==w),3);
 return{key:'pop:'+w,rev:{e:'',n:w,a:o},title:{ar:`ما عكس "${MAR[w]}"؟`,en:`What is the opposite of "${w}"?`},visual:`<div class="word ltr">${w}</div>`,speak:SP(w),choices:shuffle([o,...ds]).map(x=>ch(()=>wd(x),x===o)),cols:2}}
function pDef(){const p=pick(PROPWORDS),ds=sample(PROPWORDS.filter(x=>x!==p),3);
 return{key:'pdf:'+p,rev:{e:'',n:p,a:p},title:{ar:`أيّ كلمة تعني: ${PW_HINT[p][0]}؟`,en:`Which word means: ${PW_HINT[p][1]}?`},visual:'<div class="em">💡</div>',speak:SP(p),choices:shuffle([p,...ds]).map(x=>ch(()=>wd(x),x===p)),cols:2}}
/* [emoji, arQ, enQ, answer, [distractors]] — why a material suits the job */
const PUSE=[
 ['🧥','أيّ خاصية يحتاجها معطف المطر؟','Which property does a raincoat need?','مانع للماء|waterproof',['ماصّ|absorbent','ضعيف|weak','خشن|rough']],
 ['🧽','انسكب ماء على المكتب. أيّ خاصية تفيدنا لتنظيفه؟','You spill water on your desk. Which property helps you clean it up?','ماصّ|absorbent',['مانع للماء|waterproof','صلب|hard','لامع|shiny']],
 ['🌉','نبني جسرًا. أيّ خاصية نحتاجها في المادة؟','We build a bridge. Which property do we need in the material?','قوي|strong',['ضعيف|weak','ناعم|soft','معتم|dull']],
 ['🧸','نريد دبدوبًا نحتضنه. أيّ خاصية نريدها؟','We want a cuddly teddy bear. Which property do we want?','ناعم|soft',['صلب|hard','خشن|rough','جامد|rigid']],
 ['🥾','لماذا نصنع الجزء الخارجي من حذاء المطر مانعًا للماء؟','Why is the outside of a welly waterproof?','ليبقى الماء خارجه وقدمنا جافّة|To keep water out and our feet dry',['ليمتصّ الماء|To soak up water','ليلمع|To make it shiny','ليتمدّد|To make it stretch']],
 ['🎈','لماذا تصلح البالونة للنفخ؟','Why can we blow up a balloon?','لأنها تتمدّد|Because it is stretchy',['لأنها صلبة|Because it is hard','لأنها ماصّة|Because it is absorbent','لأنها خشنة|Because it is rough']],
 ['🪟','نريد مادة للنافذة. أيّ مادة نختار؟','We need a material for a window. Which do we choose?','زجاج|Glass',['ورق|Paper','قماش|Fabric','كرتون|Cardboard']],
 ['🚲','لماذا يلبس راكب الدراجة سترة لامعة؟','Why does a cyclist wear a shiny jacket?','ليراه الناس بسهولة|So people can see him easily',['ليمتصّ الماء|To soak up water','ليصبح أثقل|To get heavier','ليتمدّد|To stretch']]];
const pUse=()=>Object.assign(qFromEntry('pus:',pick(PUSE)),{});
/* how we test materials (W11) */
const STEST=[
 ['💧','كيف نعرف أن مادة ما مانعة للماء؟','How can we find out if a material is waterproof?','نصبّ عليها ماءً ونرى هل يمرّ|Pour water on it and see if it goes through',['ننظر إليها فقط|Only look at it','نضعها في الظلام|Put it in the dark','نشدّها|Pull it']],
 ['🧪','هل يمكننا اختبار كل الخصائص بالنظر واللمس فقط؟','Can we test every property just by looking and touching?','لا، بعضها يحتاج تجربة|No, some need an experiment',['نعم، دائمًا|Yes, always','لا يوجد اختبار|There is no test','نسأل صديقًا فقط|Ask a friend only']],
 ['🧽','المادة الماصّة…','An absorbent material…','تمتصّ الماء|soaks up water',['لا تدع الماء يمرّ|does not let water pass','لا تنثني أبدًا|never bends','تلمع|is shiny']],
 ['☂️','المادة المانعة للماء…','A waterproof material…','لا تدع الماء يمرّ|does not let water pass through',['تمتصّ الماء|soaks up water','تتمزّق بسهولة|tears easily','خشنة دائمًا|is always rough']]];
const pTest=()=>qFromEntry('ptt:',pick(STEST));
const pyn=()=>pYN(pick(PROPWORDS.concat(['stretchy','bendy']))),pod=()=>pOdd(pick(PROPWORDS.concat(['stretchy','bendy'])));
const sProps=()=>pick([pyn,pyn,pod,pWhich,pOpp,pUse,pTest,pDef])();

/* ----- levels ----- */
GEN.science=[null,sGroups,sVert,sMaterials,sProps];
LVD.science=[{ar:'مجموعات الحيوانات الخمس',en:'The five animal groups'},{ar:'فقاريات ولافقاريات',en:'Vertebrates & invertebrates'},{ar:'الأشياء والمواد',en:'Objects & materials'},{ar:'خصائص المواد',en:'Properties of materials'}];
GEN.props=[null,()=>pick([pDef,pDef,()=>pYN('flexible'),()=>pYN('stretchy'),()=>pYN('bendy')])(),
 ()=>pYN(pick(PROPWORDS.concat(['stretchy','bendy']))),()=>pick([pWhich,pWhich,pod,pOpp])(),()=>pick([pDef,pWhich,pod,pyn,pUse,pTest])()];
LVD.props=[{ar:'ماذا تعني كلمات الخصائص؟',en:'What do the property words mean?'},{ar:'نعم أم لا: صلب · ناعم · مرن · لامع…',en:'Yes or no: hard · soft · flexible · shiny…'},{ar:'اختر الكلمة + العكس + الغريب',en:'Pick the word, the opposite & the odd one out'},{ar:'لماذا نستعمل هذه المادة؟ وكيف نختبرها؟',en:'Why use this material? How do we test it?'}];
Object.assign(TOPIC,{science:{ag:'مجموعات الحيوانات|Animal groups',ai:'مجموعات الحيوانات|Animal groups',af:'مجموعات الحيوانات|Animal groups',vi:'فقاريات ولافقاريات|Vertebrates and invertebrates',vx:'خصائص اللافقاريات|Invertebrate features',
 om:'من أيّ مادة صُنع الشيء|What objects are made of',ob:'شيء أم مادة|Object or material',gm:'خمّن المادة|Guess the material',pus:'أفضل مادة للغرض|Best material for the job',ptt:'كيف نختبر المواد|Testing materials',pdw:'وصف الشيء بكلمة|Describing materials',pop:'عكس الخاصية|Opposite properties',pdf:'معنى كلمات الخصائص|Meaning of property words'}});
PROPWORDS.concat(['stretchy','bendy']).forEach(p=>{const id=PW_ID[p],t=`خصائص المواد: ${MAR[p]}|Properties: ${p}`;TOPIC.science['p'+id+'y']=t;TOPIC.science['p'+id+'o']=t});
TOPIC.props={};Object.keys(TOPIC.science).filter(k=>/^p/.test(k)).forEach(k=>{TOPIC.props[k]=TOPIC.science[k]});
regTopics('science','W6–W11',{ag:'W6',ai:'W6',af:'W6',vi:'W8',vx:'W8',om:'W9',ob:'W9',gm:'W9',pus:'W10',ptt:'W11',pdw:'W9–W11',pop:'W9–W11',pdf:'W9–W11'});
regTopics('props','W9–W11');

/* ----- W4: same but different (body subject) ----- */
const SSAME=[
 ['👫','أيّ كلمة تعني "غير متشابه"؟','Which word means "not alike"?','مختلف|different',['متشابه|same','سريع|fast','كبير|big']],
 ['👬','أيّ كلمة تعني "متشابه"؟','Which word means "alike"?','متشابه|same',['مختلف|different','بطيء|slow','صغير|small']],
 ['🌟','كل واحد منّا مميّز بطريقته. ماذا تعني كلمة "فريد" (unique)؟','Everyone is special in their own way. What does "unique" mean?','النوع الوحيد من نوعه|the only one of its kind',['مثل كل الناس|just like everyone else','سريع جدًّا|very fast','كبير جدًّا|very big']],
 ['👀','كلنا نستعمل العيون لنرى حتى لو اختلفت ألوانها. ما وجه التشابه؟','We all use our eyes to see, even if our eye colours are different. How are we the same?','كلنا نرى بعيوننا|We all see with our eyes',['كلنا لنا لون العين نفسه|We all have the same eye colour','كلنا نلبس الملابس نفسها|We all wear the same clothes','كلنا لنا الطول نفسه|We are all the same height']],
 ['❤️','كل الأطفال متشابهون في شيء مهم. ما هو؟','All children are the same in one important way. What is it?','كلنا لنا قلب ينبض|We all have a heart that beats',['كلنا شعرنا بلون واحد|We all have the same hair colour','كلنا نلبس الملابس نفسها|We all wear the same clothes','كلنا لنا الاسم نفسه|We all have the same name']]];
const sameDiff=()=>qFromEntry('sd:',pick(SSAME));
Object.assign(TOPIC.body,{sd:'متشابه ومختلف|Same but different'});
regTopics('body','W4–W5',{sd:'W4'});
