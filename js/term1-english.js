/* ===================== TERM 1 ENGLISH (school weeks W4–W12) ===================== */
/* Story parts, time words, past tense, days of the week, diary, postcards, recount, holiday news.
   Sentences are written for this app; school stories and slides are not copied. */
/* entry = [emoji, arQuestion, enQuestion, 'ar|en' right, ['ar|en' wrong]] */
const EBANKS={
 story:[
  ['👤','من هم الأشخاص أو الحيوانات في القصة؟ ماذا نسمّيهم؟','Who is in the story? What do we call them?','الشخصيات|characters',['المكان|setting','المشكلة|problem','الحلّ|solution']],
  ['🏞️','المكان الذي تحدث فيه القصة يسمّى…','Where the story happens is called the…','المكان|setting',['الشخصية|character','النهاية|ending','الحلّ|solution']],
  ['⚠️','الشيء الذي يسير بشكل خاطئ في القصة يسمّى…','Something that goes wrong in a story is the…','المشكلة|problem',['الحلّ|solution','المكان|setting','العنوان|title']],
  ['✅','كيف تُحلّ المشكلة في القصة؟ ماذا نسمّي ذلك؟','How the trouble is fixed in a story is called the…','الحلّ|solution',['المشكلة|problem','الشخصية|character','المكان|setting']],
  ['📖','كيف تبدأ القصة؟','Which part of a story comes first?','البداية|beginning',['النهاية|ending','الوسط|middle']],
  ['🧩','أين تحدث المشكلة في القصة غالبًا؟','Where does the problem usually happen in a story?','في الوسط|in the middle',['بعد النهاية|after the ending','قبل البداية|before the beginning']],
  ['🎉','أين تُحلّ المشكلة؟','Where is the problem solved?','في النهاية|at the ending',['في البداية|at the beginning','قبل القصة|before the story']],
  ['📚','القصة المروية بالترتيب تسمّى…','A story told in order is called a…','حكاية|narrative',['قائمة|list','لوحة|painting']],
  ['🔮','عندما نخمّن ماذا سيحدث بعد ذلك في القصة، فنحن…','When we guess what will happen next in a story, we…','نتوقّع|predict',['ننسى|forget','نمزّق|tear','نعدّ|count']],
  ['🗣️','عندما نحكي القصة مرة أخرى بكلماتنا، فنحن…','When we tell a story again in our own words, we…','نعيد السرد|retell',['نكتب العنوان فقط|only write the title','نغنّي|sing','نرسم فقط|only draw']]],
 time:[
  ['1️⃣','أيّ كلمة تدلّ على أول شيء يحدث؟','Which word tells us the very first thing that happens?','أولًا|First',['أخيرًا|Finally','بعد ذلك|Next','ثم|Then']],
  ['🏁','أيّ كلمة تدلّ على آخر شيء يحدث؟','Which word tells us the very last thing that happens?','أخيرًا|Finally',['أولًا|First','بعد ذلك|Next','ثم|Then']],
  ['➡️','أيّ كلمة تدلّ على الحدث الذي يأتي مباشرة بعد البداية؟','Which word tells us what happens straight after the start?','بعد ذلك|Next',['أولًا|First','أخيرًا|Finally','أمس|Yesterday']],
  ['🔢','ماذا تفيد كلمات First وNext وThen وFinally؟','What do the words First, Next, Then and Finally help us do?','ترتيب الأحداث|put events in order',['عدّ الأشياء|count things','تلوين الصور|colour pictures','تهجئة الكلمات|spell words']],
  ['⏭️','أيّ كلمة تعني الحدث النهائي في آخر الرحلة؟','Which word means the final event at the end of a journey?','أخيرًا (last)|Last',['أولًا|First','ثم|Then','بعد ذلك|Next']],
  ['⏳','الكلمة التي تعني "اليوم الذي قبل اليوم"','Which word means "the day before today"?','أمس|Yesterday',['غدًا|Tomorrow','اليوم|Today','الأسبوع|Week']]],
 postcard:[
  ['💌','كلمات بداية البطاقة مثل "Dear Grandma" تسمّى…','The words at the start of a postcard, like "Dear Grandma", are the…','التحية|greeting',['الرسالة|message','الخاتمة|closing','العنوان|address']],
  ['✉️','الجزء الذي نحكي فيه أخبار الإجازة يسمّى…','The main part where we share our holiday news is the…','الرسالة|message',['التحية|greeting','الخاتمة|closing','العنوان|address']],
  ['👋','كلمات النهاية مثل "Love, Sam" تسمّى…','The words at the end, like "Love, Sam", are the…','الخاتمة|closing',['التحية|greeting','الرسالة|message','العنوان|address']],
  ['🏠','الجزء الذي يكتب فيه أين يسكن المستلم ليصل إليه ساعي البريد يسمّى…','The part that says where the person lives, so the postman can deliver it, is the…','العنوان|address',['التحية|greeting','الرسالة|message','الخاتمة|closing']],
  ['🖼️','ماذا نجد على وجه بطاقة البريد؟','What can we find on the front of a postcard?','صورة للمكان|a picture of the place',['العنوان فقط|only the address','سطور للكتابة|lines for writing']],
  ['💬','لماذا يرسل الناس بطاقات البريد؟','Why do people send postcards?','ليشاركوا الأخبار|To share news',['ليأكلوها|To eat them','لتصبح ثقيلة|To make a bag heavy']],
  ['📮','أيّ جملة تصلح في رسالة بطاقة عن رحلة إلى الشاطئ؟','Which sentence fits in a postcard message about a beach trip?','I built a big sandcastle.|I built a big sandcastle.',['Dear Grandma,|Dear Grandma,','Love, Sam|Love, Sam','House 12, Palm Street|House 12, Palm Street']],
  ['👋','أيّ جملة تصلح كخاتمة للبطاقة؟','Which one is a good closing for a postcard?','Love, Sam|Love, Sam',['Dear Grandma,|Dear Grandma,','I saw a crab.|I saw a crab.','Palm Street|Palm Street']]],
 recount:[
  ['🔤','أيّ كلمات تساعدنا على ترتيب الأحداث في القصة الواقعية (recount)؟','Which words help put events in order in a recount?','أولًا، بعد ذلك، أخيرًا|First, Next, Finally',['أحمر، أزرق، أخضر|red, blue, green','كبير، صغير، طويل|big, small, tall']],
  ['⏪','في الـ recount نكتب الأفعال بصيغة…','In a recount, we write the actions in the…','الماضي|past tense',['المستقبل|future','الأمر|command']],
  ['🔠','بماذا نبدأ كل جملة في الكتابة؟','What do we start every sentence with?','حرف كبير|a capital letter',['رقم|a number','صورة|a picture']],
  ['⏺️','بماذا ننهي الجملة الخبرية؟','What do we put at the end of a telling sentence?','نقطة|a full stop',['حرف كبير|a capital letter','نجمة|a star']],
  ['📝','ماذا نسمّي الكتابة عن شيء حدث فعلًا؟','What do we call writing about something that really happened?','recount|recount',['قصة خيالية|a made-up story','قصيدة|a poem']],
  ['📔','دفتر نكتب فيه عن يومنا يسمّى…','A book where we write about our day is a…','مذكرات (diary)|diary',['خريطة|map','قاموس|dictionary']],
  ['📰','أخبار الإجازة (holiday news) هي…','Holiday news is…','معلومات عمّا فعلناه في الإجازة|information about what we did on holiday',['قائمة مشتريات|a shopping list','واجب رياضيات|maths homework']],
  ['✏️','أيّ كلمة تصف الأشياء وتضيف تفاصيل؟ (مثل tall وplayful)','Which words add detail to people and things, like tall and playful?','الصفات (adjectives)|adjectives',['الأرقام|numbers','الأيام|days']]]};
const EDAYS=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];
const EDAYAR={Monday:'الاثنين',Tuesday:'الثلاثاء',Wednesday:'الأربعاء',Thursday:'الخميس',Friday:'الجمعة',Saturday:'السبت',Sunday:'الأحد'};
const EVERBS=[['go','went'],['see','saw'],['eat','ate'],['feel','felt'],['swim','swam'],['run','ran'],['play','played'],['walk','walked'],['skate','skated'],['cook','cooked'],['travel','travelled']];
const dayLbl=d=>D(EDAYAR[d]+'|'+d);
function eDay(){const d=pick(EDAYS),after=Math.random()<.5,i=EDAYS.indexOf(d),ans=EDAYS[(i+(after?1:6))%7],wrong=sample(EDAYS.filter(x=>x!==ans&&x!==d),3);
 return{key:'ed:'+d+(after?'a':'b'),chk:{kind:'day',day:d,dir:after?'after':'before',answer:ans,wrong},rev:{e:'',n:ans,a:after?'after '+d:'before '+d},
  title:after?{ar:`أيّ يوم يأتي بعد ${EDAYAR[d]} (${d})؟`,en:`What day comes after ${d}?`}:{ar:`أيّ يوم يأتي قبل ${EDAYAR[d]} (${d})؟`,en:`What day comes before ${d}?`},visual:'<div class="em">📅</div>',speak:SP(d),choices:shuffle([ans,...wrong]).map(x=>ch(dayLbl(x),x===ans)),cols:2}}
function ePast(){const [pres,past]=pick(EVERBS),others=sample(EVERBS.filter(v=>v[0]!==pres),2),wrong=[pres,...others.map(v=>v[1])];
 return{key:'ep:'+pres,chk:{kind:'past',verb:pres,answer:past,wrong},rev:{e:'',n:past,a:'past of '+pres},title:{ar:`ما صيغة الماضي للفعل "${pres}"؟ (حدث بالأمس)`,en:`Which word is the past tense of "${pres}"? (it already happened)`},visual:`<div class="word ltr">${pres} → ?</div>`,speak:SP(pres),
  choices:shuffle([past,...wrong]).map(w=>ch(`<span class="ltr">${w}</span>`,w===past)),cols:2}}
const EDIARY=[['On Monday, I ___ to the library.','went',['go','goes']],['On Tuesday, I ___ on my roller skates.','skated',['skate','skates']],['On Saturday, I ___ in the pool.','swam',['swim','swims']],['Yesterday, I ___ a big sandcastle.','built',['build','builds']],
 ['Last week, we ___ pasta for lunch.','cooked',['cook','cooks']],['On Friday, Mum and I ___ to the park.','walked',['walk','walks']]];
function eDiary(){const e=pick(EDIARY);
 return{key:'ey:'+e[0],chk:{kind:'diary',sentence:e[0],answer:e[1],wrong:e[2]},rev:{e:'',n:e[1],a:e[0].replace('___',e[1])},title:{ar:'أكمل جملة المذكرات بصيغة الماضي',en:'Complete the diary sentence with a past-tense word'},visual:`<div class="sent ltr">${e[0].replace('___','<span class="gap">?</span>')}</div>`,speak:SP(e[0].replace('___','')),
  choices:shuffle([e[1],...e[2]]).map(w=>ch(`<span class="ltr">${w}</span>`,w===e[1])),cols:3}}
const EORDER=[['First, we went to the beach.','Next, we built a sandcastle.','Finally, we ate ice cream.'],['First, I got on the bus.','Then, I looked out of the window.','Finally, I got to school.'],['First, Mum made the dough.','Next, she baked the bread.','Finally, we ate the bread.']];
function eOrder(){const o=pick(EORDER),first=Math.random()<.5,ans=first?o[0]:o[o.length-1],wrong=o.filter(x=>x!==ans);
 return{key:'eo:'+o[0]+(first?'f':'l'),chk:{kind:'order',which:first?'first':'last',order:o,answer:ans,wrong},rev:{e:'',n:ans,a:first?'first':'last'},title:first?{ar:'أيّ جملة تأتي أولًا؟',en:'Which sentence comes first?'}:{ar:'أيّ جملة تأتي أخيرًا؟',en:'Which sentence comes last?'},visual:'<div class="em">🔢</div>',
  choices:shuffle([ans,...wrong]).map(s=>ch(`<span class="ltr" style="font-size:.62em;line-height:1.3">${s}</span>`,s===ans)),cols:1}}
const EPOSTFILL=[['Dear Ann, I ___ to the zoo today. Love, Ara','went',['go','goes']],['Dear Grandma, I ___ a crab at the beach. Love, Sam','saw',['see','sees']],['Dear Sara, I ___ ice cream today. Love, Noor','ate',['eat','eats']]];
function ePostFill(){const e=pick(EPOSTFILL);
 return{key:'ef:'+e[0],chk:{kind:'postcard-gap',answer:e[1]},rev:{e:'',n:e[1],a:'past tense'},title:{ar:'أكمل البطاقة بكلمة في الماضي',en:'Complete the postcard with a past-tense word'},visual:`<div class="sent ltr" style="font-size:30px">${e[0].replace('___','<span class="gap">?</span>')}</div>`,speak:SP(e[0].replace('___','')),
  choices:shuffle([e[1],...e[2]]).map(w=>ch(`<span class="ltr">${w}</span>`,w===e[1])),cols:3}}
const eSimple=(pre,bank)=>()=>qFromEntry(pre,pick(bank));
GEN.english=[null,
 eSimple('es:',EBANKS.story),
 ()=>pick([eSimple('et:',EBANKS.time),eOrder,eOrder])(),
 ()=>pick([ePast,ePast,eDay,eDay,eDiary])(),
 ()=>pick([eSimple('ec:',EBANKS.postcard),eSimple('ec:',EBANKS.postcard),ePostFill,eSimple('er:',EBANKS.recount),eSimple('er:',EBANKS.recount)])()];
LVD.english=[{ar:'أجزاء القصة: الشخصيات والمكان والمشكلة والحلّ',en:'Story parts: characters, setting, problem, solution'},{ar:'كلمات الترتيب وترتيب الأحداث',en:'Time words & ordering events'},{ar:'الزمن الماضي وأيام الأسبوع والمذكرات',en:'Past tense, days of the week & diary'},{ar:'بطاقة البريد وكتابة الأحداث وأخبار الإجازة',en:'Postcards, recount & holiday news'}];
TOPIC.english={es:'أجزاء القصة|Story parts',et:'كلمات الترتيب|Time words',eo:'ترتيب الجمل|Putting sentences in order',ep:'الزمن الماضي|Past tense',ed:'أيام الأسبوع|Days of the week',ey:'المذكرات|Diary sentences',ec:'أجزاء بطاقة البريد|Parts of a postcard',ef:'إكمال بطاقة البريد|Completing a postcard',er:'كتابة الأحداث وأخبار الإجازة|Recount and holiday news'};
regTopics('english','W4–W12',{es:'W10',et:'W10–W11',eo:'W10',ep:'W10',ed:'W11',ey:'W11',ec:'W12',ef:'W12',er:'W11–W12'});
