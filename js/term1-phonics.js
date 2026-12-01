/* ===================== TERM 1 PHONICS AND GUIDED READING (school weeks W4–W12) ===================== */
/* Sounds follow the school's order: CVC/CCVC, j y, v w x z, ch sh, qu, z zz, soft/hard th, igh, ar, or.
   Practice sentences are written for this app; school stories are not copied. */
const PH_CVC=[['🐱','cat'],['🐶','dog'],['☀️','sun'],['👒','hat'],['🐷','pig'],['🐛','bug'],['🛏️','bed'],['🗺️','map'],['🖊️','pen'],['🥤','cup'],['🥅','net']];
const PH_CCVC=[['🛑','stop'],['📎','clip'],['🐸','frog'],['🚩','flag'],['🥁','drum'],['🦀','crab'],['🔌','plug']];
const PH_EXTRA=[['','hop'],['','sit'],['','mud'],['','log'],['','fan'],['','pot'],['','lip'],['','top'],['','nut'],['','hen']];
const PH_OTHER=[...PH_CVC,...PH_CCVC,...PH_EXTRA];
const PH_SOUNDS={
 j:[['🦘','jump'],['✈️','jet'],['🍓','jam'],['🫗','jug'],['🧥','jacket']],
 y:[['💛','yellow'],['🪀','yo-yo'],['🥱','yawn'],['','yes'],['','yell']],
 v:[['🚐','van'],['🩺','vet'],['🦺','vest'],['🌋','volcano'],['🏺','vase']],
 w:[['🕸️','web'],['💧','wet'],['🪱','worm'],['🪟','window'],['⌚','watch']],
 x:[['🦊','fox'],['📦','box'],['6️⃣','six'],['','mix'],['','wax']],
 z:[['🤐','zip'],['🦓','zebra'],['0️⃣','zero'],['','zoom'],['','zigzag']],
 ch:[['🍟','chip'],['🪑','chair'],['🧀','cheese'],['🐥','chick'],['','chin'],['','chop']],
 sh:[['🚢','ship'],['🏪','shop'],['🛖','shed'],['🐚','shell'],['🐑','sheep']],
 qu:[['👸','queen'],['🦆','quack'],['','quick'],['','quiz'],['','quilt']],
 zz:[['🐝','buzz'],['🥤','fizz'],['🎷','jazz'],['','fuzz']],
 th:[['👍','thumb'],['🤔','think'],['3️⃣','three'],['','thin'],['🛁','bath'],['','this'],['','that'],['👩','mother'],['👨','father']],
 igh:[['🌙','night'],['💡','light'],['','high'],['','right'],['','bright'],['','tight']],
 ar:[['🚗','car'],['⭐','star'],['🏞️','park'],['💪','arm'],['🌑','dark'],['🚜','farm'],['🫙','jar']],
 or:[['🚪','door'],['🌽','corn'],['🍴','fork'],['🌅','morning'],['⛈️','storm'],['🐴','horse']]};
const PH_TH={soft:[['👍','thumb'],['🤔','think'],['3️⃣','three'],['','thin'],['🙏','thank'],['🛁','bath']],hard:[['','this'],['','that'],['👩','mother'],['👨','father'],['','then'],['','they']]};
/* [emoji, word, sound to complete] */
const PH_MISS=[['🍟','chip','ch'],['🚢','ship','sh'],['👍','thumb','th'],['👸','queen','qu'],['🧀','cheese','ch'],['🐑','sheep','sh'],['3️⃣','three','th'],['🐚','shell','sh'],['🪑','chair','ch'],['🐝','buzz','zz'],
 ['🚗','car','ar'],['🍴','fork','or'],['🌙','night','igh'],['🌽','corn','or'],['⭐','star','ar'],['💡','light','igh']];
const phLbl=w=>()=>`${w[0]?`<span class="ic">${w[0]}</span>`:''}<span class="ltr" style="font-size:.85em">${w[1]}</span>`;
const phWordBig=w=>`<div class="word ltr">${w}</div>`;
function phHas(sound){const right=pick(PH_SOUNDS[sound]),wrong=sample(PH_OTHER.filter(w=>!w[1].includes(sound)),3);
 return{key:'ps:'+sound+right[1],chk:{kind:'has-sound',sound,answer:right[1],wrong:wrong.map(w=>w[1])},rev:{e:right[0],n:right[1],a:'/'+sound+'/'},
  title:{ar:`أيّ كلمة فيها صوت /${sound}/؟`,en:`Which word has the /${sound}/ sound?`},visual:phWordBig(sound),choices:shuffle([[right,true],...wrong.map(w=>[w,false])]).map(([w,ok])=>ch(phLbl(w),ok)),cols:2}}
function phBlend(){const ccvc=Math.random()<.5,list=ccvc?PH_CCVC:PH_CVC,right=pick(list),wrong=sample(list.filter(w=>w!==right),3);
 return{key:'pb:'+right[1],chk:{kind:'blend',letters:right[1].split(''),answer:right[1],wrong:wrong.map(w=>w[1])},rev:{e:right[0],n:right[1],a:right[1]},title:{ar:'ادمج الأصوات لتقرأ الكلمة',en:'Blend the sounds to read the word'},
  visual:`<div class="word ltr">${right[1].split('').join(' · ')}</div>`,choices:shuffle([[right,true],...wrong.map(w=>[w,false])]).map(([w,ok])=>ch(phLbl(w),ok)),cols:2}}
function phPic(){const all=[...PH_CVC,...PH_CCVC],right=pick(all),wrong=sample(all.filter(w=>w!==right),3);
 return{key:'pw:'+right[1],chk:{kind:'picture',answer:right[1]},rev:{e:right[0],n:right[1],a:right[1]},title:{ar:'أيّ كلمة تناسب هذه الصورة؟',en:'Which word matches the picture?'},visual:`<div class="em">${right[0]}</div>`,speak:SP(right[1]),
  choices:shuffle([[right,true],...wrong.map(w=>[w,false])]).map(([w,ok])=>ch(()=>`<span class="ltr" style="font-size:.95em">${w[1]}</span>`,ok)),cols:2}}
const PH_LETTERS='abcdefghijklmnopqrstuvwxyz'.split('');
function phLetter(){const vowel=Math.random()<.5,V='aeiou'.split(''),C=PH_LETTERS.filter(l=>!V.includes(l)),right=pick(vowel?V:C),wrong=sample(vowel?C:V,3);
 return{key:'pv:'+right+(vowel?'v':'c'),chk:{kind:'letter-type',letter:right,answer:vowel?'vowel':'consonant'},rev:{e:'',n:right,a:vowel?'vowel':'consonant'},title:vowel?{ar:'أيّ حرف من هذه الحروف هو حرف علّة صوتي (vowel)؟',en:'Which letter is a vowel?'}:{ar:'أيّ حرف من هذه الحروف هو حرف ساكن (consonant)؟',en:'Which letter is a consonant?'},
  visual:'<div class="em">🔤</div>',choices:shuffle([right,...wrong]).map(l=>ch(`<span class="ltr">${l.toUpperCase()} ${l}</span>`,l===right)),cols:2}}
function phTh(){const soft=Math.random()<.5,w=pick(soft?PH_TH.soft:PH_TH.hard);
 return{key:'pt:'+w[1],chk:{kind:'th',word:w[1],answer:soft?'soft':'hard'},rev:{e:w[0],n:w[1],a:soft?'soft th':'hard th'},title:{ar:'هل صوت th في هذه الكلمة خفيف (soft) أم ثقيل (hard)؟',en:'Is the th in this word soft or hard?'},
  visual:`${w[0]?`<div class="em">${w[0]}</div>`:''}${phWordBig(w[1])}`,speak:SP(w[1]),choices:shuffle([ch(D('خفيف soft — مثل thumb|soft — like thumb'),soft),ch(D('ثقيل hard — مثل this|hard — like this'),!soft)]),cols:1}}
function phMiss(set){const it=pick(PH_MISS.filter(m=>set.includes(m[2]))),all=['ch','sh','th','qu','zz','igh','ar','or'].filter(s=>set.includes(s)||set.length<4),wrong=sample(all.filter(s=>s!==it[2]),3),word=it[1].replace(it[2],'<span class="gap">?</span>');
 return{key:'pm:'+it[1],chk:{kind:'missing-sound',sound:it[2],word:it[1]},rev:{e:it[0],n:it[1],a:it[2]},title:{ar:'أكمل الكلمة بالصوت الصحيح',en:'Complete the word with the right sound'},visual:`<div class="em">${it[0]}</div><div class="sent ltr">${word}</div>`,speak:SP(it[1]),
  choices:shuffle([it[2],...wrong]).map(s=>ch(`<span class="ltr">${s}</span>`,s===it[2])),cols:2}}
/* sight words */
const PH_SIGHT=[['I ___ going to school.','am',['is','are']],['He ___ my friend.','is',['am','are']],['We ___ playing outside.','are',['is','am']],['The cat ___ on the mat.','was',['were','are']],['The children ___ at the park.','were',['was','is']],
 ['___ have a red bag.','I',['me','my']],['This is ___ bag.','my',['me','I']],['Give the ball to ___.','me',['I','my']],['Ali has a pencil. This is ___ pencil.','his',['him','he']],['I ___ to play with my friends.','like',['likes','is']],
 ['___ is a red apple.','This',['These','Them']],['I am ___ happy today.','very',['much','many']],['Wash your hands ___ you eat.','before',['after','during']],['Have you got ___ pets?','any',['my','his']],['I like ___ the toys.','all',['any','are']]];
function phSight(){const e=pick(PH_SIGHT);
 return{key:'psw:'+e[1]+e[0],chk:{kind:'sight',sentence:e[0],answer:e[1],wrong:e[2]},rev:{e:'',n:e[1],a:e[0].replace('___',e[1])},title:{ar:'اختر كلمة النظر الصحيحة',en:'Choose the correct sight word'},visual:`<div class="sent ltr">${e[0].replace('___','<span class="gap">?</span>')}</div>`,speak:SP(e[0].replace('___','')),
  choices:shuffle([e[1],...e[2]]).map(w=>ch(`<span class="ltr">${w}</span>`,w===e[1])),cols:3}}
/* guided reading: opinions with because */
const PH_OPIN=['I like the park because it has big slides.','I dislike the rain because I get wet.','I like cats because they are soft.','I dislike loud noises because they scare me.','I like the beach because I can swim.','I like apples because they are sweet.'];
const PH_FACT=['The park has big slides.','It is raining today.','Cats have four legs.','The beach has sand.','Apples are red.','Noises can be loud.'];
function phOpinion(){const right=pick(PH_OPIN),wrong=sample(PH_FACT,3);
 return{key:'pop:'+right,chk:{kind:'opinion',answer:right,wrong},rev:{e:'',n:right,a:'opinion + because'},title:{ar:'أيّ جملة تعبّر عن رأي مع سبب؟ (تستعمل because)',en:'Which sentence gives an opinion with a reason?'},visual:'<div class="em">💬</div>',
  choices:shuffle([right,...wrong]).map(s=>ch(`<span class="ltr" style="font-size:.7em;line-height:1.3">${s}</span>`,s===right)),cols:1}}
/* guided reading: finding information (short practice sentences) */
const PH_FIND=[['The big red hen sat on a mat.','ما لون الدجاجة؟','What colour is the hen?','red',['blue','green','black']],['Tom has a green bag.','ما لون حقيبة توم؟','What colour is Tom’s bag?','green',['red','yellow','pink']],
 ['Mia ran to the shop.','إلى أين ركضت ميا؟','Where did Mia run?','shop',['park','zoo','school']],['A small dog sat on the mat. It was wet.','ما الذي كان مبتلًّا؟','What was wet?','dog',['cat','hen','pig']],
 ['Sam can run fast. He won the race.','من فاز بالسباق؟','Who won the race?','Sam',['Tom','Mia','Ali']],['The sun is hot. We swim in the pool.','أين نسبح؟','Where do we swim?','pool',['sea','bath','lake']],
 ['Dad made a big pot of soup.','ماذا صنع بابا؟','What did Dad make?','soup',['cake','jam','rice']],['Zoe has two cats and a dog.','كم قطة عند زوي؟','How many cats does Zoe have?','two',['three','four','five']]];
function phFind(){const e=pick(PH_FIND);
 return{key:'pfi:'+e[0]+e[3],chk:{kind:'find-info',text:e[0],answer:e[3],wrong:e[4]},rev:{e:'',n:e[3],a:e[2]},title:{ar:e[1],en:e[2]},visual:`<div class="sent ltr" style="font-size:34px">${e[0]}</div>`,speak:SP(e[0],.75),
  choices:shuffle([e[3],...e[4]]).map(w=>ch(`<span class="ltr">${w}</span>`,w===e[3])),cols:2}}
/* guided reading: sequencing events */
const PH_SEQ=[[['⏰','wake up'],['🪥','brush teeth'],['🥣','eat breakfast'],['🎒','go to school']],[['🥣','mix the cake'],['🔥','bake the cake'],['🍰','eat the cake']],[['🍞','take two slices of bread'],['🧀','add the cheese'],['🥪','eat the sandwich']]];
function phSeq(){const seq=pick(PH_SEQ),first=Math.random()<.5,ans=first?seq[0]:seq[seq.length-1],wrong=seq.filter(x=>x!==ans);
 return{key:'pse:'+seq[0][1]+(first?'f':'l'),chk:{kind:'sequence',which:first?'first':'last',order:seq.map(x=>x[1]),answer:ans[1],wrong:wrong.map(x=>x[1])},rev:{e:ans[0],n:ans[1],a:first?'first':'last'},
  title:first?{ar:'ماذا يحدث أولًا؟',en:'What happens first?'}:{ar:'ماذا يحدث أخيرًا؟',en:'What happens last?'},visual:`<div class="seqrow">${[...seq].reverse().sort(()=>Math.random()-.5).map(x=>`<span class="em" style="font-size:54px">${x[0]}</span>`).join('')}</div>`,
  choices:shuffle([[ans,true],...wrong.map(x=>[x,false])]).map(([x,ok])=>ch(()=>`<span class="ic">${x[0]}</span><span class="ltr" style="font-size:.7em">${x[1]}</span>`,ok)),cols:2}}
const PH_L3=['ch','sh','qu','zz'],PH_L4=['igh','ar','or'];
GEN.phonics=[null,
 ()=>pick([phBlend,phBlend,phPic,phPic,phLetter])(),
 ()=>phHas(pick(['j','y','v','w','x','z'])),
 ()=>pick([()=>phHas(pick(PH_L3)),()=>phHas(pick(PH_L3)),phTh,phTh,()=>phMiss(['ch','sh','th','qu'])])(),
 ()=>pick([()=>phHas(pick(PH_L4)),()=>phMiss(PH_L4),phSight,phSight,phOpinion,phFind,phSeq])()];
LVD.phonics=[{ar:'كلمات CVC وCCVC وحروف العلّة',en:'CVC & CCVC words, vowels & consonants'},{ar:'أصوات j y v w x z',en:'Sounds j · y · v · w · x · z'},{ar:'ch sh qu zz وth الخفيفة والثقيلة',en:'ch · sh · qu · zz and soft/hard th'},{ar:'igh ar or + كلمات النظر + مهارات القراءة',en:'igh · ar · or + sight words + reading skills'}];
TOPIC.phonics={pb:'دمج الأصوات (CVC وCCVC)|Blending CVC and CCVC words',pw:'ربط الصورة بالكلمة|Picture to word',pv:'حروف العلّة والحروف الساكنة|Vowels and consonants',ps:'الكلمة التي فيها الصوت|Which word has the sound',pm:'أكمل الكلمة بالصوت|Complete the word with the sound',
 pt:'th الخفيفة والثقيلة|Soft and hard th',psw:'كلمات النظر|Sight words',pop:'الرأي مع السبب (because)|Opinion with because',pfi:'إيجاد المعلومات في النص|Finding information',pse:'ترتيب الأحداث|Sequencing events'};
regTopics('phonics','W4–W12',{pb:'W4',pw:'W4',pv:'W4',ps:'W5–W12',pm:'W8–W12',pt:'W10',psw:'W6',pop:'W8',pfi:'W9',pse:'W12'});
