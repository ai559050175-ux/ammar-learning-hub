/* ===================== TERM 1 HUMANITIES (school weeks W4–W11) ===================== */
/* Written fresh for this app from the school's Term 1 humanities objectives and vocabulary. */
/* entry = [emoji, arQuestion, enQuestion, 'ar|en' right answer, ['ar|en' wrong answers]] */
const HBANKS={
 family:[
  ['👵','الجدّ والجدّة هما الجيل…','Grandparents are the … generation','الأكبر|older',['الأصغر|younger','الأوسط|middle']],
  ['👨‍👩‍👧','الأب والأم هما الجيل…','Parents are the … generation','الأوسط|middle',['الأكبر|older','الأصغر|younger']],
  ['🧒','الأطفال هم الجيل…','Children are the … generation','الأصغر|younger',['الأكبر|older','الأوسط|middle']],
  ['👨‍👩‍👧‍👦','في العائلة أجداد وآباء وأطفال. كم جيلًا فيها؟','A family has grandparents, parents and children. How many generations is that?','3|3',['2|2','4|4','1|1']],
  ['🥛','انسكب الحليب على الأرض. إلى من تذهب لتطلب المساعدة؟','You spill milk on the floor. Who do you ask for help?','ماما أو شخص بالغ|Mum or an adult',['لا أحد|No one','الكلب|The dog','لعبتي|My toy']],
  ['😨','تشعر بالخوف في الليل. إلى من تذهب؟','You feel scared at night. Who do you go to?','أحد الوالدين أو الجدّ|A parent or grandparent',['أبقى وحدي|Stay alone','إلى لعبتي فقط|Only to my toy','إلى شخص غريب|To a stranger']],
  ['🩹','وقعتَ وجُرحت ركبتك. من يضع لك اللاصق الطبي؟','You fall and scrape your knee. Who can put a plaster on it?','ماما أو بابا أو جدّتي|Mum, dad or grandma',['كتاب|A book','سيارة|A car','قطتي|My cat']],
  ['👟','تريد ربط حذائك. من يساعدك؟','You need help tying your shoelace. Who can help?','بابا أو أخ أكبر أو شخص بالغ|Dad, an older sibling or an adult',['الطاولة|The table','الشمس|The sun','الحذاء نفسه|The shoe itself']],
  ['🏡','هل كل العائلات متشابهة تمامًا؟','Are all families exactly the same?','لا، لكل عائلة ما يميّزها|No, every family is special',['نعم، كلها متطابقة|Yes, all exactly the same','لا توجد عائلات|There are no families']],
  ['🎉','العائلات تحتفل بالمناسبات الخاصة…','Families can celebrate special occasions…','معًا|together',['وحدهم فقط|alone only','في الظلام|in the dark']]],
 air:[
  ['👀','هل نستطيع رؤية الهواء؟','Can we see air?','لا، الهواء لا يُرى|No, air is invisible',['نعم، دائمًا|Yes, always','فقط في الليل|Only at night']],
  ['🌬️','الهواء موجود…','Air is…','في كل مكان حولنا|all around us',['في الفصل فقط|in the classroom only','تحت الماء فقط|under water only']],
  ['🫁','من يحتاج الهواء ليعيش؟','Who needs air to live?','الناس والحيوانات والنباتات|People, animals and plants',['الناس فقط|People only','الحيوانات فقط|Animals only','لا أحد|Nobody']],
  ['🪁','ما الذي يجعل الطائرة الورقية ترتفع؟','What makes a kite fly up?','الهواء المتحرّك (الريح)|Moving air (wind)',['الماء|Water','الصخور|Rocks','الظلام|Darkness']],
  ['💨','الريح هي…','Wind is…','هواء متحرّك|moving air',['ماء يجري|running water','ضوء الشمس|sunlight','تراب|soil']],
  ['🎈','ما الذي يدفع بالون الصاروخ على الخيط؟','What pushes a balloon rocket along its string?','الهواء الخارج من البالون|Air rushing out of the balloon',['الماء|Water','الضوء|Light','الصوت|Sound']],
  ['🫧','فقاعات الصابون مملوءة بـ…','Soap bubbles are full of…','هواء|air',['ماء|water','تراب|soil','حجارة|stones']],
  ['😮‍💨','لو اختفى الهواء، ماذا يحدث؟','If there were no air, what would happen?','لا نستطيع التنفس|We could not breathe',['نطير|We would fly','نصبح أطول|We would grow taller','لا شيء|Nothing']],
  ['🍃','ريح خفيفة تحرّك العشب. ما اسمها؟','A light wind moves the grass. What is it called?','نسيم|a gentle breeze',['عاصفة|a storm','مطر|rain','ثلج|snow']],
  ['🕊️','الطيور تطير في…','Birds fly in the…','الهواء|air',['الماء|water','التراب|soil','الصخر|rock']]],
 water:[
  ['🐟','أيّ مصدر ماء تحتاجه السمكة؟','Which water source does a fish need?','المحيط أو النهر|The ocean or a river',['كوب فارغ|An empty cup','حجر|A stone','كتاب|A book']],
  ['🌱','لماذا يحتاج النبات إلى الماء؟','Why do plants need water?','ليكبر ويبقى بصحة جيدة|To grow and stay healthy',['ليصبح حجرًا|To turn into a stone','ليطير|To fly']],
  ['🐶','لماذا تحتاج الحيوانات إلى الماء؟','Why do animals need water?','لتشرب وتعيش|To drink and live',['لتلمع|To shine','لا تحتاجه|They do not need it']],
  ['👧','لماذا يحتاج الناس إلى الماء؟','Why do people need water?','ليعيشوا ويبقوا بصحة جيدة|To live and stay healthy',['للّعب فقط|Only for playing','لا يحتاجونه|They do not need it']],
  ['🌧️','من أين يأتي ماء المطر؟','Where does rain come from?','من السماء (الغيوم)|From the sky (clouds)',['من الصخور|From rocks','من التراب|From soil']],
  ['🌊','أين نجد الماء؟','Where do we find water?','في المحيطات والأنهار وصنابيرنا|In oceans, rivers and our taps',['في الصخور فقط|In rocks only','لا نجده|We do not find it']]],
 weather:[
  ['☀️','لماذا نحتاج قبّعة في الطقس المشمس؟','Why do we need a hat in sunny weather?','لأنها تحمينا من الشمس|It protects us from the sun',['لتبقينا مبتلّين|To keep us wet','لنشعر بالبرد|To make us cold']],
  ['☂️','لماذا نحتاج مظلّة في الطقس الممطر؟','Why do we need an umbrella in rainy weather?','لتبقينا جافّين|It keeps us dry',['لتحميني من الشمس|To keep the sun off','لنطير بها|To fly with it']],
  ['🧥','لماذا نحتاج معطفًا سميكًا في الطقس البارد؟','Why do we need a thick coat in cold weather?','ليبقينا دافئين|It keeps us warm',['ليبقينا مبتلّين|To keep us wet','لنشعر بالحرّ|To make us hot']],
  ['🌱','ماذا تحتاج النباتات لتعيش وتنمو؟','What do plants need to live and grow?','ضوء الشمس والماء|Sunlight and water',['الظلام فقط|Darkness only','الثلج فقط|Ice only']],
  ['☀️','كيف تغيّر الشمس القوية الأرض؟','How does bright sunshine change the ground?','تجعلها جافّة|It makes it dry',['تجعلها مبتلّة|It makes it wet','تحوّلها إلى ثلج|It turns it to snow']],
  ['🌧️','ماذا يحدث للنباتات بعد المطر؟','What happens to plants after rain?','تحصل على الماء لتنمو|They get water to grow',['تطير بعيدًا|They fly away','تتحوّل إلى حجر|They turn into stone']],
  ['🏜️','الجوّ حارّ وجافّ لفترة طويلة في الإمارات. ماذا يحتاج الناس؟','The UAE has a long hot and dry time. What do people need?','شرب الكثير من الماء والبقاء في الظلّ|To drink plenty of water and stay in the shade',['الخروج بلا ماء|To go out without water','لبس معطف سميك|To wear a thick coat']],
  ['🌥️','السماء غائمة والمطر يسقط. ما أفضل نشاط؟','The sky is cloudy and rain is falling. What is the best activity?','قراءة كتاب داخل البيت|Read a book indoors',['نزهة تحت المطر|Have a picnic in the rain','اللعب خارجًا بلا معطف|Play outside without a coat']],
  ['💨','الجوّ عاصف وبارد. ماذا نلبس؟','It is windy and cool. What should we wear?','جاكيت أو ملابس أدفأ|A jacket or warmer clothes',['ملابس سباحة رقيقة|A thin swimsuit','قبّعة شمس فقط|Only a sun hat']],
  ['🌤️','الطقس يؤثّر على…','Weather changes things for…','النباتات والحيوانات والناس|plants, animals and people',['الصخور فقط|rocks only','لا أحد|nobody']]],
 rocks:[
  ['🪨','هل الصخور صلبة أم سائلة؟','Are rocks solid or liquid?','صلبة|solid',['سائلة|liquid']],
  ['🏔️','هل الصخور طبيعية أم من صنع الإنسان؟','Are rocks natural or made by people?','طبيعية|natural',['من صنع الإنسان|made by people']],
  ['🌍','هل الصخور جزء من الأرض؟','Do rocks make up part of the Earth?','نعم|yes',['لا|no']],
  ['🏢','أين يستعمل الناس الصخور؟','Where do people use rocks?','في بناء المباني والطرق|To build buildings and paths',['لصنع الملابس|To make clothes','لصنع الورق|To make paper']],
  ['🛣️','أيّ مادة طبيعية مفيدة لبناء طريق قوي؟','Which natural material is useful for building a strong path?','الصخور|Rocks',['منديل ورقي|Tissue paper','قطن|Cotton wool']],
  ['🎨','هل يمكن أن تكون للصخور ألوان مختلفة؟','Can rocks have different colours?','نعم|yes',['لا، كلها رمادية|no, all grey']],
  ['💎','أيّ شيء قد يوجد داخل الصخور؟','Which of these can be found inside rocks?','معادن|Minerals',['ألعاب|Toys','حلوى|Sweets']],
  ['🤲','كيف قد يكون ملمس الصخر؟','How might a rock feel?','خشن أو أملس|rough or smooth',['سائل|runny','مثل الماء|like water']]],
 soil:[
  ['🌱','التربة مادة…','Soil is a … material','طبيعية|natural',['مصنوعة في مصنع|made in a factory']],
  ['🌍','أين نجد التربة؟','Where is soil found?','على سطح الأرض|On the surface of the Earth',['في السماء|In the sky','داخل الغيوم|Inside clouds']],
  ['🪴','لماذا التربة مهمة للنباتات؟','Why is soil important for plants?','تساعدها على النمو|It helps plants grow',['تجعلها تطير|It makes them fly','تحوّلها إلى حجر|It turns them to stone']],
  ['🌧️','هل يستطيع ماء المطر أن يتسرّب داخل الأرض؟','Can rainwater soak into the ground?','نعم|yes',['لا أبدًا|no, never']],
  ['🏖️','أيّ تربة ملمسها خشن مثل حبّات الرمل؟','Which soil feels gritty, like grains of sand?','التربة الرملية|sandy soil',['التربة الطينية|clay soil']],
  ['🏺','أيّ تربة ملمسها لزج وتلتصق ببعضها عندما تبتلّ؟','Which soil feels sticky and holds together when it is wet?','التربة الطينية|clay soil',['التربة الرملية|sandy soil']],
  ['🌾','نستعمل التربة في…','We use soil to…','زراعة النباتات والمحاصيل|grow plants and crops',['صنع الزجاج|make glass','صنع الأحذية|make shoes']]],
 uae:[
  ['🇦🇪','كم لونًا في علم الإمارات؟','How many colours does the UAE flag have?','4|4',['2|2','3|3','5|5']],
  ['🇦🇪','أيّ لون تراه على علم الإمارات؟','Which colour can you see on the UAE flag?','أخضر|green',['بنفسجي|purple','وردي|pink','برتقالي|orange']],
  ['🇦🇪','أيّ لون في علم الإمارات يرتبط بالقوة؟','Which UAE flag colour is linked with strength?','أسود|black',['برتقالي|orange','بنفسجي|purple','وردي|pink']],
  ['🦅','أيّ طائر هو رمز من رموز تراث الإمارات؟','Which bird is a symbol of UAE heritage?','الصقر|falcon',['الببغاء|parrot','البطريق|penguin','البجعة|swan']],
  ['🐪','أيّ حيوان صحراويّ مهمّ في تراث الإمارات؟','Which desert animal is important to UAE heritage?','الجمل|camel',['البطريق|penguin','الدبّ القطبي|polar bear','الدلفين|dolphin']],
  ['⛵','ما المادة التي كانت تُستعمل عادةً لبناء سفن الداو التقليدية؟','What material was commonly used to build traditional dhows?','الخشب|wood',['الطوب البلاستيكي|plastic bricks','الورق|paper','الزجاج|glass']],
  ['🌊','ما الذي كان يُستعمل قديمًا للغوص بحثًا عن اللؤلؤ والصيد؟','What was used in the past for pearl diving and fishing?','الداو (سفينة خشبية)|a dhow',['طائرة|a plane','قطار|a train','سيارة سباق|a race car']],
  ['🏳️','الرمز هو شيء…','A symbol is something that…','يمثّل بلدًا|represents a country',['نأكله|we eat','نلبسه فقط|we only wear']],
  ['🇦🇪','الصقر والعلم والجمل والداو هي…','The falcon, the flag, the camel and the dhow are…','رموز من الإمارات|symbols of the UAE',['ألعاب|toys','أسماء حلويات|names of sweets']]],
 rashid:[
  ['👳','من هو الشيخ راشد بن سعيد آل مكتوم؟','Who was Sheikh Rashid bin Saeed Al Maktoum?','حاكم دبي ومن الآباء المؤسّسين للإمارات|The ruler of Dubai and a founding father of the UAE',['لاعب كرة|A footballer','طبيب أسنان|A dentist','قبطان فضاء|A spaceship captain']],
  ['🏙️','ماذا فعل الشيخ راشد لدبي؟','What did Sheikh Rashid do for Dubai?','ساعد في جعلها مدينة حديثة|He helped make it a modern city',['هدمها|He knocked it down','تركها|He left it','حوّلها إلى غابة|He turned it into a forest']],
  ['🏫','ماذا بُني في عهد الشيخ راشد؟','What was built when Sheikh Rashid led Dubai?','طرق ومدارس ومستشفيات|Roads, schools and hospitals',['محطات فضاء|Space stations','ملاعب ثلج|Ice rinks','قلاع رمل|Sand castles']],
  ['🤝','مع من عمل الشيخ راشد لإقامة دولة الإمارات؟','Who did Sheikh Rashid work with to form the UAE?','الشيخ زايد|Sheikh Zayed',['مع نفسه فقط|Only himself','مع الصقر|The falcon']],
  ['🗓️','في أيّ عام قامت دولة الإمارات؟','In which year was the UAE formed?','1971|1971',['1901|1901','2021|2021','1801|1801']],
  ['🌟','أيّ صفة تناسب القائد الحكيم؟','Which quality fits a wise leader?','حكيم ومجتهد|Wise and hard-working',['كسول|Lazy','غاضب دائمًا|Always angry','لا يهتمّ|Does not care']],
  ['🚢','أيّ مكان بُني ليساعد التجارة على النموّ؟','Which place was built to help trade grow?','ميناء راشد|Port Rashid',['حديقة ألعاب|A fun park','ملعب ثلج|An ice rink','مطعم|A restaurant']]],
 shopping:[
  ['🛍️','ما اسم المبنى الكبير الذي فيه محلّات كثيرة؟','What do we call a large building with many shops inside?','مركز تسوّق (مول)|A shopping centre (mall)',['مدرسة|A school','مستشفى|A hospital','مزرعة|A farm']],
  ['🏺','أين كانت العائلات تتسوّق قديمًا قبل المراكز التجارية؟','Where did families often shop before shopping centres?','في السوق (السوق التقليدي)|At a souq',['في لعبة إلكترونية|In an online game','على تطبيق|On a shopping app']],
  ['📱','أيّ جهاز يساعدنا على طلب البقالة عبر الإنترنت؟','Which device can help us order groceries online?','جهاز لوحي أو هاتف|A tablet or phone',['دراجة|A bicycle','قلم|A pencil','مكنسة|A broom']],
  ['💵','بماذا ندفع ثمن الأشياء؟','What do we use to pay for things?','نقود|money',['صخور|rocks','رمل|sand']],
  ['🏠','سارة في البيت وتحتاج حليبًا. كيف تتسوّق دون أن تخرج؟','Sara is at home and needs milk. How can she shop without going out?','تستعمل تطبيق توصيل البقالة|Use a grocery delivery app',['تمشي إلى سوق بعيد|Walk to a faraway market','تنتظر المطر|Wait for rain']],
  ['🥖','هل يبيع المخبز ومحلّ الألعاب الأشياء نفسها؟','Do a bakery and a toy shop sell the same things?','لا، يبيعان أشياء مختلفة|No, they sell different things',['نعم، الأشياء نفسها|Yes, the same things']],
  ['🛸','ماذا قد نستعمل في التسوّق في المستقبل؟','What might we use for shopping in the future?','طائرات توصيل (درون) وروبوتات|Delivery drones and robots',['خيولًا فقط|Only horses','طيورًا|Birds']],
  ['⏳','كلمة "الماضي" تعني…','"Past" means…','وقتًا مضى منذ زمن بعيد|a time long ago',['الوقت الذي نعيش فيه الآن|the time we live in now','غدًا|tomorrow']],
  ['🕒','كلمة "الحاضر" تعني…','"Present" means…','الوقت الذي نعيش فيه الآن|the time we live in now',['وقتًا مضى منذ زمن بعيد|a time long ago','العام الماضي فقط|only last year']]]};
/* [emoji, ar, en] */
const HWATER={natural:[['🌊','المحيط','Ocean'],['🏞️','النهر','River'],['🌧️','المطر','Rain'],['🏝️','البحر','Sea']],
 human:[['🚰','الصنبور','Tap'],['🏊','حمّام السباحة','Swimming pool'],['⛲','النافورة','Fountain'],['🛁','حوض الاستحمام','Bathtub']]};
const HROCKS={rock:[['🪨','حصاة','Pebble'],['⛰️','جبل صخري','Rocky mountain']],notRock:[['🧸','دبدوب','Teddy bear'],['🪵','جذع خشب','Wooden log'],['🫙','برطمان زجاج','Glass jar'],['🔑','مفتاح معدني','Metal key'],['🛍️','كيس بلاستيك','Plastic bag']]};
const HWEATHER={sunny:['☀️','مشمس','Sunny'],rainy:['🌧️','ممطر','Rainy'],cold:['❄️','بارد','Cold'],windy:['💨','عاصف','Windy']};
const HCLOTHES={sunny:[['👒','قبّعة شمس','Sun hat'],['🕶️','نظّارة شمس','Sunglasses'],['🩳','شورت','Shorts'],['🩴','صندل','Sandals']],
 rainy:[['☂️','مظلّة','Umbrella'],['🥾','حذاء مطر','Wellies'],['🧥','معطف مطر','Raincoat']],
 cold:[['🧣','وشاح','Scarf'],['🧤','قفّازات','Gloves'],['🧦','جوارب دافئة','Warm socks'],['🧶','قبّعة صوف','Woolly hat']]};
const hSimple=(pre,bank)=>()=>qFromEntry(pre,pick(bank));
function hWaterSource(){const nat=Math.random()<.5,it=pick(nat?HWATER.natural:HWATER.human);
 return{key:'hn:'+it[2],chk:{kind:'water-source',item:it[2],answer:nat?'natural':'human'},rev:{e:it[0],n:it[2],a:nat?'natural':'human-made'},title:{ar:'هل مصدر الماء هذا طبيعي أم من صنع الإنسان؟',en:'Is this water source natural or human-made?'},
  visual:`<div class="em">${it[0]}</div><div class="vname">${dualHTML(it[1]+'|'+it[2])}</div>`,speak:SP(it[2]),choices:shuffle([ch(D('طبيعي|natural'),nat),ch(D('من صنع الإنسان|human-made'),!nat)]),cols:2}}
function hWeatherName(){const k=pick(Object.keys(HWEATHER)),ds=sample(Object.keys(HWEATHER).filter(x=>x!==k),3);
 return{key:'hm:'+k,title:{ar:'ما هذا الطقس؟',en:'What is the weather?'},visual:`<div class="em">${HWEATHER[k][0]}</div>`,speak:SP(HWEATHER[k][2]),choices:shuffle([k,...ds]).map(x=>ch(()=>dualHTML(HWEATHER[x][1]+'|'+HWEATHER[x][2]),x===k)),cols:2}}
function hClothes(){const w=pick(Object.keys(HCLOTHES)),no=Object.keys(HCLOTHES).filter(x=>x!==w).flatMap(x=>HCLOTHES[x]);
 return Object.assign(dyn('hc:',`الجوّ ${HWEATHER[w][1]}. ماذا نلبس أو نأخذ معنا؟`,`It is ${HWEATHER[w][2].toLowerCase()}. What should we wear or take?`,HCLOTHES[w],no,HWEATHER[w][0]),{chk:{kind:'clothes',weather:w}})}
function hRockOrNot(){const rock=Math.random()<.5,it=pick(rock?HROCKS.rock:HROCKS.notRock);
 return{key:'hr:'+it[2],chk:{kind:'rock-or-not',item:it[2],answer:rock},rev:{e:it[0],n:it[2],a:rock?'rock':'not a rock'},title:{ar:'هل هذا صخر أم ليس صخرًا؟',en:'Is this a rock or not a rock?'},visual:`<div class="em">${it[0]}</div><div class="vname">${dualHTML(it[1]+'|'+it[2])}</div>`,speak:SP(it[2]),
  choices:shuffle([ch(D('صخر|rock'),rock),ch(D('ليس صخرًا|not a rock'),!rock)]),cols:2}}
function hRockOrNot2(){const q=hRockOrNot();q.key=q.key.replace('hr:','hr2:');return q}
GEN.humanities=[null,
 ()=>pick([hSimple('hf:',HBANKS.family),hSimple('hf:',HBANKS.family),hSimple('ha:',HBANKS.air),hSimple('ha:',HBANKS.air)])(),
 ()=>pick([hSimple('hw:',HBANKS.water),hWaterSource,hWaterSource,hSimple('hm:',HBANKS.weather),hWeatherName,hClothes])(),
 ()=>pick([hSimple('hk:',HBANKS.rocks),hSimple('hk:',HBANKS.rocks),hRockOrNot,hSimple('hs:',HBANKS.soil),hSimple('hs:',HBANKS.soil)])(),
 ()=>pick([hSimple('hu:',HBANKS.uae),hSimple('hu:',HBANKS.uae),hSimple('hsr:',HBANKS.rashid),hSimple('hsr:',HBANKS.rashid),hSimple('hsh:',HBANKS.shopping),hSimple('hsh:',HBANKS.shopping)])()];
TOPIC.humanities={hf:'عائلتي والأجيال|My family and generations',ha:'الهواء|Air',hw:'الماء ومن يحتاجه|Water and who needs it',hn:'مصادر الماء: طبيعي أم من صنع الإنسان|Water sources: natural or human-made',hm:'الطقس وتأثيره|Weather and its effects',
 hc:'ماذا نلبس في كل طقس|What to wear in each weather',hk:'الصخور|Rocks',hr:'صخر أم ليس صخرًا|Rock or not a rock',hr2:'صخر أم ليس صخرًا|Rock or not a rock',hs:'التربة|Soil',hu:'رموز الإمارات|Symbols of the UAE',hsr:'الشيخ راشد|Sheikh Rashid',hsh:'التسوّق قديمًا واليوم|Shopping then and now'};
regTopics('humanities','W4–W11',{hf:'W4',ha:'W5',hw:'W8',hn:'W8',hm:'W11',hc:'W11',hk:'W10',hr:'W10',hr2:'W10',hs:'W10',hu:'W9',hsr:'W6',hsh:'W9'});
