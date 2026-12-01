/* ===================== TERM 1 PSHE (school weeks W4–W12) ===================== */
/* Values and wellbeing questions written for this app from the school's PSHE topics. */
/* entry = [emoji, arQuestion, enQuestion, 'ar|en' right, ['ar|en' wrong]] */
const PBANKS={
 feelings:[
  ['😊','ما هذا الشعور؟ وجه يبتسم','What feeling is a smiling face?','سعيد|happy',['حزين|sad','غاضب|angry','قلق|worried']],
  ['😢','ما هذا الشعور؟ وجه يبكي','What feeling is a crying face?','حزين|sad',['سعيد|happy','هادئ|calm','متحمّس|excited']],
  ['😟','طفل متوتّر قبل الامتحان. كيف يشعر؟','A child feels nervous before a test. How does he feel?','قلق|worried',['هادئ|calm','يضحك|laughing','نعسان|sleepy']],
  ['😠','وجه عابس وقبضة مشدودة. ما الشعور؟','A frowning face and tight fists. What feeling is it?','غاضب|angry',['سعيد|happy','هادئ|calm','حزين|sad']],
  ['😌','أخذ سامي نفسًا عميقًا وجلس ساكنًا. كيف يشعر؟','Sami took a deep breath and sat still. How does he feel?','هادئ|calm',['غاضب|angry','قلق|worried','حزين|sad']],
  ['🫶','هل كل المشاعر مقبولة؟','Is it okay to have all kinds of feelings?','نعم، كل المشاعر مقبولة|Yes, all feelings are okay',['لا، الحزن ممنوع|No, being sad is not allowed','لا، الغضب ممنوع|No, being angry is not allowed']],
  ['🗣️','تشعر بالقلق. ما الشيء الصحي الذي يمكنك فعله؟','You feel worried. What is a healthy thing to do?','أتحدّث مع شخص بالغ أثق به|Talk to a trusted adult',['أخبّئ شعوري ولا أقول شيئًا|Hide it and say nothing','أصرخ على الجميع|Shout at everyone','أرمي ألعابي|Throw my toys']],
  ['🌬️','تشعر بالغضب. ما الذي يساعدك على الهدوء؟','You feel angry. What helps you calm down?','أتنفّس ببطء وبعمق|Take slow, deep breaths',['أرمي ألعابي|Throw my toys','أصرخ|Shout','أدوس بقدمي|Stamp my feet']],
  ['👫','صديقك حزين. ماذا تفعل؟','Your friend is sad. What can you do?','أسأله وأبقى بجانبه|Ask him and stay with him',['أضحك عليه|Laugh at him','أتركه وحده|Leave him alone','أتجاهله|Ignore him']]],
 wellbeing:[
  ['👫','أيّ طريقة من طرق الرفاهية الخمس هي قضاء الوقت مع الأصدقاء والعائلة؟','Which of the 5 Ways to Wellbeing is spending time with friends and family?','تواصل|Connect',['كن نشيطًا|Be active','واصل التعلّم|Keep learning','لاحظ|Take notice']],
  ['🏃','الجري والرقص والقفز هي…','Running, dancing and jumping are…','كن نشيطًا|Be active',['تواصل|Connect','واصل التعلّم|Keep learning','أظهر اللطف|Show kindness']],
  ['📚','قراءة الكتب وحلّ الألغاز هي…','Reading books and solving puzzles are…','واصل التعلّم|Keep learning',['كن نشيطًا|Be active','تواصل|Connect','لاحظ|Take notice']],
  ['🌸','النظر إلى الزهور والاستماع إلى الطيور هو…','Looking at flowers and listening to birds is…','لاحظ ما حولك|Take notice',['كن نشيطًا|Be active','واصل التعلّم|Keep learning','أظهر اللطف|Show kindness']],
  ['🤝','مساعدة صديق ومشاركة ألعابك هي…','Helping a friend and sharing your toys is…','أظهر اللطف|Show kindness',['لاحظ|Take notice','كن نشيطًا|Be active','واصل التعلّم|Keep learning']],
  ['5️⃣','كم عدد طرق الرفاهية؟','How many Ways to Wellbeing are there?','5|5',['3|3','4|4','6|6']]],
 kindness:[
  ['🤗','ماذا يعني اللطف؟','What does kindness mean?','الاهتمام بالآخرين وإظهار ذلك بأفعالنا|Caring about others and showing it through our actions',['أخذ ألعاب الآخرين|Taking other children’s toys','التظاهر بعدم الاهتمام|Pretending not to care']],
  ['🧒','طفل جديد يشعر بالوحدة في المدرسة. ما التصرّف اللطيف؟','A new child feels lonely at school. What is the kind thing to do?','أدعوه ليلعب معنا|Invite him to play with us',['أتجاهله|Ignore him','أضحك عليه|Laugh at him','أطلب منه أن يذهب|Tell him to go away']],
  ['🍪','معك وجبة خفيفة وصديقك ليس معه. ما التصرّف اللطيف؟','You have a snack and your friend has none. What is kind?','أشاركه|Share it with him',['آكلها كلها|Eat it all','أخبّئها|Hide it','آخذ ما معه|Take his']],
  ['💬','أيّ هذه الكلمات لطيفة؟','Which of these are kind words?','شكرًا ومن فضلك|Thank you and please',['اذهب بعيدًا|Go away','أنت سيّئ|You are bad','لن ألعب معك|I will not play with you']],
  ['😊','كيف يشعر الشخص عندما نكون لطفاء معه؟','How does a person feel when we are kind to him?','سعيد|happy',['حزين|sad','خائف|scared']],
  ['🏫','أيّ هذه الأفعال تُظهر المساعدة والاهتمام؟','Which of these shows helping and caring?','أساعد زميلي على حمل حقيبته|Helping a classmate carry his bag',['أخفي حقيبته|Hiding his bag','أتركه يحملها وحده وأضحك|Laughing while he carries it alone']]],
 empathy:[
  ['🧱','لينا بنت برجًا عاليًا من المكعبات فسقط. كيف قد تشعر؟','Lina built a tall block tower and it fell down. How might she feel?','حزينة|sad',['سعيدة|happy','فخورة|proud']],
  ['👂','ماذا يعني التعاطف (empathy)؟','What does empathy mean?','أن نحاول فهم شعور شخص آخر|Trying to understand how another person feels',['أن ننسى مشاعر الآخرين|Forgetting about others’ feelings','أن نضحك|Laughing']],
  ['🤝','صديقك حزين لأنه أضاع لعبته. ما الاستجابة المتعاطفة؟','Your friend is sad because he lost his toy. What is an empathetic response?','أستمع إليه وأسأله كيف أساعده|Listen and ask how I can help',['أقول له "لا تهتم"|Tell him not to care','أضحك|Laugh','أغادر|Walk away']],
  ['🙋','لا تعرف كيف تساعد صديقًا حزينًا. ماذا تفعل؟','You do not know how to help a sad friend. What can you do?','أطلب المساعدة من شخص بالغ|Ask a grown-up for help',['أتجاهل الأمر|Ignore it','أصرخ|Shout']],
  ['👀','أيّ هذه الأشياء تساعدنا على فهم شعور الآخرين؟','Which of these helps us understand how others feel?','الاستماع والنظر إلى وجوههم|Listening and looking at their faces',['إغلاق العينين|Closing our eyes','رفع الصوت|Talking loudly']]],
 friendship:[
  ['👫','أيّ صفة تناسب الصديق الجيّد؟','Which quality does a good friend have?','لطيف ويشارك ويستمع|Kind, shares and listens',['يأخذ كل الألعاب|Takes all the toys','لا يسمح للآخرين بالانضمام|Does not let others join','يصرخ دائمًا|Always shouts']],
  ['🚫','ترك طفل وحده خارج اللعبة يمكن أن…','Leaving someone out of a game can…','يؤذي مشاعره|hurt his feelings',['يسعده دائمًا|always make him happy','لا يغيّر شيئًا|change nothing']],
  ['🧩','صديقك يحتاج مساعدة في ترتيب ألعابه. ماذا تفعل؟','Your friend needs help tidying his toys. What do you do?','أساعده|Help him',['أضحك|Laugh','أذهب بعيدًا|Walk away']],
  ['🙏','عندما يمدحك أحد، ماذا تقول؟','When someone pays you a compliment, what do you say?','شكرًا|Thank you',['لا شيء|Nothing','اذهب|Go away']],
  ['⚖️','اختلفتما أنت وصديقك على لعبة. ما الحلّ الجيّد؟','You and a friend disagree about a game. What is a good way to solve it?','نتحدّث ونتناوب|Talk and take turns',['نتشاجر|Quarrel','نكسر اللعبة|Break the game']]],
 hygiene:[
  ['🧼','متى يجب أن نغسل أيدينا؟','When should we wash our hands?','قبل الأكل وبعد استعمال الحمّام|Before eating and after using the toilet',['في العيد فقط|Only on holidays','أبدًا|Never']],
  ['🦠','الأشياء الصغيرة جدًّا التي قد تسبّب المرض وتنتقل بالأيدي المتّسخة تسمّى…','Tiny things that can make us ill and spread on dirty hands are called…','جراثيم|germs',['ألعابًا|toys','نباتات|plants']],
  ['🪥','كم مرة في اليوم يجب أن ننظّف أسناننا على الأقل؟','How many times a day should we brush our teeth at least?','مرتين|twice',['مرة في الشهر|once a month','أبدًا|never']],
  ['🛁','لماذا نستحمّ؟','Why do we have a bath or shower?','لنبقى نظيفين وأصحّاء|To stay clean and healthy',['لنصبح أكثر اتساخًا|To get dirtier','لا سبب|No reason']],
  ['🤧','عندما نعطس، ماذا نفعل؟','When we sneeze, what should we do?','نغطّي أنفنا وفمنا بمنديل أو بالكوع|Cover our nose and mouth with a tissue or elbow',['نعطس على الآخرين|Sneeze on others','لا نفعل شيئًا|Do nothing']],
  ['🦸','عادات النظافة الجيدة تجعلنا…','Good hygiene habits make us…','أصحّاء وواثقين|healthy and confident',['مرضى|ill','أقلّ نظافة|less clean']]],
 health:[
  ['😴','لماذا نحتاج إلى نوم كافٍ؟','Why do we need enough sleep?','ليرتاح جسمنا وعقلنا|So our body and mind can rest',['لنتغيّب عن المدرسة|To miss school','لا نحتاج إلى النوم|We do not need sleep']],
  ['🍎','أيّ طعام هو الصحي؟','Which food is healthy?','تفاح وخضروات|Apples and vegetables',['حلوى فقط|Only sweets','رقائق ومشروبات غازية طوال اليوم|Crisps and fizzy drinks all day']],
  ['💧','ماذا نشرب لنبقى بصحة جيدة؟','What should we drink to stay healthy?','ماء|Water',['مشروبات غازية فقط|Only fizzy drinks','لا شيء|Nothing']],
  ['❤️','أيّ جزء يضخّ الدم في جسمنا؟','Which part pumps blood around our body?','القلب|heart',['الأذن|ear','القدم|foot','اليد|hand']],
  ['🏃','كيف نحافظ على صحة القلب؟','How can we keep our heart healthy?','نتحرّك ونأكل طعامًا صحيًّا|Be active and eat healthy food',['نجلس طوال اليوم|Sit all day','نأكل الحلوى فقط|Eat only sweets']],
  ['🛌','ماذا نفعل عندما نتعب؟','What should we do when we feel tired?','نرتاح|Rest',['نركض أكثر|Run more','نصرخ|Shout']],
  ['🔔','عندما يرنّ جرس الإنذار في المدرسة، ماذا نفعل؟','When the school fire alarm rings, what do we do?','نستمع للمعلّم ونمشي بهدوء|Listen to the teacher and walk calmly',['نركض ونصرخ|Run and shout','نكمل اللعب|Keep playing']]],
 resilience:[
  ['🏀','ماذا تعني المرونة النفسية (resilience)؟','What does resilience mean?','أن ننهض من جديد عندما تصعب الأمور|Bouncing back when things are tough',['أن نستسلم|Giving up','أن نغضب|Getting angry']],
  ['🎯','أخطأتَ في حلّ مسألة. ماذا يقول عقل النموّ (growth mindset)؟','You made a mistake. What does a growth mindset say?','الأخطاء تساعدني على التعلّم، سأحاول مجدّدًا|Mistakes help me learn. I will try again',['لن أستطيع أبدًا|I can never do it','سأتوقّف|I will stop']],
  ['🔁','عندما يصعب علينا شيء، ماذا نفعل؟','When something is hard, what should we do?','نستمرّ في المحاولة|Keep trying',['نستسلم فورًا|Give up at once','نمزّق الورقة|Tear up the paper']],
  ['🌳','أيّ شيء يشبه المرونة؟','Which one is like resilience?','كرة تعود للارتفاع بعد أن تقع|A ball that bounces back up after it falls',['زجاج ينكسر|Glass that breaks','حجر لا يتحرّك|A stone that never moves']],
  ['💭','أيّ جملة هي تفكير إيجابي؟','Which sentence is positive thinking?','سأحاول مرة أخرى|I will try again',['لن أنجح أبدًا|I will never get it','أنا سيّئ|I am bad']]],
 rights:[
  ['🧒','في يوم الطفل العالمي، ماذا نتذكّر؟','On World Children’s Day, what do we remember?','لكل طفل حقّ أن يكون آمنًا وصحيًّا وسعيدًا|Every child has the right to be safe, healthy and happy',['الألعاب للكبار فقط|Toys are for adults only','لا أحد يهتمّ بالأطفال|Nobody cares about children']],
  ['🇦🇪','لماذا نحتفل بيوم العلَم؟','Why do we celebrate UAE Flag Day?','لأننا نفخر ببلدنا ورمزه|Because we are proud of our country and its symbol',['لأنه يوم نوم|Because it is a sleeping day','لا نعرف|We do not know']],
  ['🧯','أيّ شيء يساعدنا على أن نكون آمنين؟','What helps us stay safe?','اتباع تعليمات المعلّم|Following the teacher’s instructions',['تجاهل القواعد|Ignoring the rules','الجري في الممرات|Running in the corridors']],
  ['🏥','لكل طفل حقّ في…','Every child has the right to…','الصحة والتعليم|health and learning',['العمل فقط|work only','لا شيء|nothing']]]};
const pSimple=(pre,bank)=>()=>qFromEntry(pre,pick(bank));
GEN.pshe=[null,
 ()=>pick([pSimple('qf:',PBANKS.feelings),pSimple('qf:',PBANKS.feelings),pSimple('qw:',PBANKS.wellbeing)])(),
 ()=>pick([pSimple('qk:',PBANKS.kindness),pSimple('qe:',PBANKS.empathy),pSimple('qd:',PBANKS.friendship)])(),
 ()=>pick([pSimple('qh:',PBANKS.hygiene),pSimple('qs:',PBANKS.health)])(),
 ()=>pick([pSimple('qz:',PBANKS.resilience),pSimple('qg:',PBANKS.rights),pSimple('qf:',PBANKS.feelings),pSimple('qk:',PBANKS.kindness),pSimple('qh:',PBANKS.hygiene)])()];
LVD.pshe=[{ar:'المشاعر وطرق الرفاهية الخمس',en:'Feelings & the 5 Ways to Wellbeing'},{ar:'اللطف والتعاطف والصداقة',en:'Kindness, empathy & friendship'},{ar:'النظافة والنوم والصحة والسلامة',en:'Hygiene, sleep, health & safety'},{ar:'المرونة وحقوق الطفل ويوم العلم',en:'Resilience, children’s rights & Flag Day'}];
TOPIC.pshe={qf:'المشاعر|Feelings',qw:'طرق الرفاهية الخمس|The 5 Ways to Wellbeing',qk:'اللطف|Kindness',qe:'التعاطف|Empathy',qd:'الصداقة|Friendship',qh:'النظافة الشخصية|Personal hygiene',qs:'النوم والطعام والصحة والسلامة|Sleep, food, health and safety',qz:'المرونة وعقل النموّ|Resilience and growth mindset',qg:'حقوق الطفل ويوم العلم|Children’s rights and Flag Day'};
regTopics('pshe','W4–W12',{qf:'W11',qw:'W11',qk:'W8',qe:'W8',qd:'W9',qh:'W10',qs:'W5–W12',qz:'W4',qg:'W9–W12'});
