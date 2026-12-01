/* ===================== TERM 1 COMPUTING (parts, types, input/output, PowerPoint) ===================== */
/* Questions written for this app from the school's Computing topics (computer parts, types of computers,
   input and output devices, PowerPoint: slides, design, text, animation). Nothing is copied from the school slides. */
/* entry = [emoji, arQuestion, enQuestion, 'ar|en' right, ['ar|en' wrong]] */
const CBANKS={
 parts:[
  ['🖥️','أيّ جزء في الحاسوب يشبه شاشة التلفاز ونرى عليه الصور والألعاب؟','Which part of the computer is like a TV screen?','الشاشة|monitor',['الفأرة|mouse','لوحة المفاتيح|keyboard','الطابعة|printer']],
  ['⌨️','أيّ جزء عليه أزرار نكتب بها الحروف؟','Which part has buttons we press to type letters?','لوحة المفاتيح|keyboard',['الشاشة|monitor','الفأرة|mouse','وحدة النظام|system unit']],
  ['🖱️','أيّ أداة صغيرة نحرّكها بيدنا لنضغط على الأشياء؟','Which small tool do we move with our hand to click?','الفأرة|mouse',['لوحة المفاتيح|keyboard','الشاشة|monitor','وحدة النظام|system unit']],
  ['🧠','أيّ جزء هو «عقل» الحاسوب ويخبر الأجزاء الأخرى ماذا تفعل؟','Which part is the “brain” of the computer and tells the other parts what to do?','وحدة النظام|system unit',['الفأرة|mouse','الشاشة|monitor','لوحة المفاتيح|keyboard']],
  ['✍️','ماذا نستخدم لنكتب أسماءنا على الحاسوب؟','What do we use to type our names on the computer?','لوحة المفاتيح|keyboard',['الشاشة|monitor','الفأرة|mouse']],
  ['👆','ماذا نستخدم لنشير ونضغط على ما نحبّ على الشاشة؟','What do we use to point and click on things we like?','الفأرة|mouse',['لوحة المفاتيح|keyboard','وحدة النظام|system unit']],
  ['💡','الحاسوب هو…','A computer is…','آلة تساعدنا في العمل واللعب والتعلّم|a machine that helps us work, play and learn',['كائن حيّ يفكّر مثلنا|a living thing that thinks like us','لعبة من الورق|a toy made of paper']],
  ['🏠','ما الأجزاء الأربعة التي تعلّمناها؟','Which four parts did we learn about?','الشاشة ولوحة المفاتيح والفأرة ووحدة النظام|monitor, keyboard, mouse and system unit',['الطابعة والكتاب والقلم والمسطرة|printer, book, pencil and ruler','الشاشة والسرير والكرسي والباب|monitor, bed, chair and door']]],
 types:[
  ['🖥️','أيّ حاسوب يبقى على المكتب وله شاشة ولوحة مفاتيح وفأرة منفصلة؟','Which computer stays on a desk and has a separate screen, keyboard and mouse?','حاسوب مكتبي|desktop computer',['هاتف ذكي|smartphone','ساعة ذكية|smartwatch','لوحي|tablet']],
  ['💻','أيّ حاسوب ينطوي مثل الكتاب وله بطارية لنحمله معنا؟','Which computer folds like a book and has a battery so we can carry it?','حاسوب محمول|laptop',['حاسوب مكتبي|desktop computer','ساعة ذكية|smartwatch','شاشة التلفاز|television']],
  ['📱','أيّ حاسوب لوح زجاجي مسطّح بلا لوحة مفاتيح ونلمس شاشته؟','Which computer is flat glass with no keyboard, and we tap its screen?','حاسوب لوحي|tablet',['حاسوب مكتبي|desktop computer','حاسوب محمول|laptop','طابعة|printer']],
  ['⌚','أيّ حاسوب صغير جدًّا نلبسه على اليد؟','Which tiny computer do we wear on our wrist?','ساعة ذكية|smartwatch',['حاسوب مكتبي|desktop computer','حاسوب محمول|laptop','حاسوب لوحي|tablet']],
  ['🔌','أيّ حاسوب لا يمكن حمله بسهولة لأنه يُوصَّل بمقبس الكهرباء؟','Which computer is not easy to carry because it plugs into the wall?','حاسوب مكتبي|desktop computer',['حاسوب محمول|laptop','حاسوب لوحي|tablet','ساعة ذكية|smartwatch']],
  ['✈️','ستسافر بالطائرة. أيّ حاسوب تضعه في حقيبتك الصغيرة؟','You are travelling on an aeroplane. Which computer fits in your small bag?','حاسوب لوحي|tablet',['حاسوب مكتبي|desktop computer','لا شيء|none of them']],
  ['🔋','أيّ حاسوب له بطارية فنستخدمه في أيّ مكان؟','Which computer has a battery so we can use it anywhere?','حاسوب محمول|laptop',['حاسوب مكتبي|desktop computer','مصباح|lamp']]],
 use:[
  ['🛒','في المتجر، ماذا يفعل الماسح الضوئي (scanner)؟','In a shop, what does the scanner do?','يقرأ الأسعار|reads the prices',['يطبخ الطعام|cooks the food','يغسل السيارات|washes cars']],
  ['🚉','في المحطة، ماذا تقرأ الآلات؟','At a station, what do the machines read?','بطاقات السفر|travel cards',['الكتب|books','الأحذية|shoes']],
  ['🏥','أين نجد الحواسيب المكتبية؟','Where do we find desktop computers?','في المكاتب ومعامل المدرسة والمستشفيات|in offices, school labs and hospitals',['في قاع البحر فقط|only at the bottom of the sea','في حديقة اللعب فقط|only on the playground']],
  ['⚡','لماذا نستخدم الحواسيب؟','Why do we use computers?','لتساعدنا على إنجاز العمل أسرع|to help us do jobs faster',['لتأكل بدلًا منّا|to eat for us','لتنام بدلًا منّا|to sleep for us']],
  ['🌍','هل الحاسوب موجود في أشكال مختلفة؟','Do computers come in different shapes?','نعم، من ساعة صغيرة إلى مكتب كبير|Yes, from a tiny watch to a big desk',['لا، شكل واحد فقط|No, only one shape','لا، كلها متشابهة|No, they are all the same']]],
 io:[
  ['🖱️','الفأرة تُدخل المعلومات إلى الحاسوب. هي جهاز…','The mouse puts information into the computer. It is an…','إدخال|input',['إخراج|output','لا شيء|nothing']],
  ['⌨️','لوحة المفاتيح جهاز…','The keyboard is an…','إدخال|input',['إخراج|output','لا شيء|nothing']],
  ['🎤','الميكروفون يُدخل صوتك إلى الحاسوب. هو جهاز…','The microphone sends your voice into the computer. It is an…','إدخال|input',['إخراج|output','لا شيء|nothing']],
  ['🖥️','الشاشة تعرض لنا الصور والكلمات. هي جهاز…','The screen shows us pictures and words. It is an…','إخراج|output',['إدخال|input','لا شيء|nothing']],
  ['🔊','مكبّرات الصوت تُسمعنا الأصوات. هي جهاز…','Speakers let us hear sounds. They are an…','إخراج|output',['إدخال|input','لا شيء|nothing']],
  ['🖨️','الطابعة تطبع على الورق. هي جهاز…','The printer prints onto paper. It is an…','إخراج|output',['إدخال|input','لا شيء|nothing']],
  ['👆','شاشة اللمس نلمسها (إدخال) ونرى عليها (إخراج). هي جهاز…','A touchscreen: we touch it (in) and we see it (out). It is…','إدخال وإخراج معًا|both input and output',['إدخال فقط|input only','إخراج فقط|output only']],
  ['📷','كاميرا الويب (webcam) تُدخل صورتك إلى الحاسوب. هي جهاز…','A webcam sends your picture into the computer. It is an…','إدخال|input',['إخراج|output','لا شيء|nothing']],
  ['🔈','أيّ جهاز إخراج يجعلنا نسمع الأصوات؟','Which output device lets you hear sounds?','مكبّرات الصوت|speakers',['الفأرة|mouse','لوحة المفاتيح|keyboard','كاميرا الويب|webcam']],
  ['📄','أيّ جهاز إخراج يعطينا الصورة على الورق؟','Which output device gives us a picture on paper?','الطابعة|printer',['الميكروفون|microphone','الفأرة|mouse','لوحة المفاتيح|keyboard']],
  ['🗣️','أيّ جهاز إدخال يُدخل صوتنا؟','Which input device sends our voice in?','الميكروفون|microphone',['الشاشة|screen','الطابعة|printer','مكبّرات الصوت|speakers']],
  ['📥','ماذا تعني كلمة الإدخال (input)؟','What does input mean?','وضع المعلومات داخل الحاسوب|putting information into the computer',['إخراج المعلومات منه|getting information out of it','إطفاء الحاسوب|turning the computer off']],
  ['📤','ماذا تعني كلمة الإخراج (output)؟','What does output mean?','خروج المعلومات من الحاسوب إلينا|getting information out of the computer',['وضع المعلومات داخله|putting information into it','إطفاء الحاسوب|turning the computer off']],
  ['🤖','لماذا يحتاج الروبوت إلى أجهزة إدخال وإخراج معًا؟','Why does a robot need both input and output devices?','ليستقبل المعلومات ثم يتحرّك|to take information in, then move',['ليبدو جميلًا فقط|only to look nice','لا يحتاج إليها|it does not need them']]],
 slide:[
  ['📊','ما هو بوربوينت (PowerPoint)؟','What is PowerPoint?','برنامج حاسوب لصنع العروض التقديمية|a computer program for making presentations',['لعبة في الملعب|a game in the playground','زرّ في لوحة المفاتيح|a keyboard button']],
  ['📄','ما هي الشريحة (slide)؟','What is a slide?','صفحة واحدة من العرض على الشاشة|one page of a presentation on the screen',['زرّ في الفأرة|a mouse button','ورقة في كتاب المكتبة|a piece of paper in a library book']],
  ['🏷️','ما هو العنوان (title)؟','What is the title?','الاسم الكبير في أعلى الشريحة|the big name at the top of the slide',['صورة في أسفل الشريحة|a picture at the bottom of the slide','زرّ الطباعة|the print button']],
  ['🐱','شريحتك عن قطّة أليفة. أيّ عنوان هو الأنسب؟','Your slide is about a pet cat. Which title is best?','حيواني المفضّل|My Favourite Animal',['السوبر ماركت|The Supermarket','حقيبتي المدرسية|My School Bag','يوم ممطر|A Rainy Day']],
  ['🇦🇪','أيّ عنوان هو الأنسب لشريحة عن بلدنا؟','Which title is best for a slide about our country?','بلدي الإمارات|My UAE',['سمكتي الصغيرة|My Little Fish','حفلة البيتزا|Pizza Party']],
  ['🖱️','ما أول خطوة لصنع عرض جديد؟','What is the first step to make a new presentation?','أضغط على أيقونة بوربوينت|click the PowerPoint icon',['أضغط على زرّ الطابعة|click the printer','أطفئ الشاشة|turn off the screen']],
  ['📑','أيّ خيار نختاره لنبدأ بشريحة فارغة؟','Which choice do we click to start with an empty presentation?','عرض فارغ|Blank Presentation',['طباعة|Print','حذف|Delete']],
  ['📖','الكتاب له صفحات. وعرض بوربوينت له…','A book has pages. A PowerPoint presentation has…','شرائح|slides',['فئران|mice','طابعات|printers']]],
 design:[
  ['🎨','أيّ تبويب نستخدمه لاختيار تصميم الشريحة؟','Which tab do we use to choose a design for our slide?','تبويب التصميم|Design tab',['تبويب الرئيسية|Home tab','تبويب إدراج|Insert tab','تبويب عرض الشرائح|Slide Show tab']],
  ['✨','لماذا نستخدم التصميم في بوربوينت؟','Why do we use designs in PowerPoint?','لنجعل الشرائح جذّابة|to make slides look attractive',['لنحذف كل الشرائح|to delete all the slides','لنُطفئ الحاسوب|to turn off the computer']],
  ['🌈','ما هو القالب (theme)؟','What is a theme?','نمط جاهز بألوان وأشكال|a ready-made style with colours and shapes',['نوع من لوحات المفاتيح|a type of keyboard','نقرة بالفأرة|a click of the mouse']],
  ['🖼️','ما هي الخلفية (background)؟','What is a background?','اللون أو الصورة خلف الكلمات|the colour or picture behind our words',['الكلمات نفسها|the words themselves','زرّ التشغيل|the power button']],
  ['👍','أيّ شريحة نريها لمعلّمنا؟','Which slide would we show our teacher?','شريحة بتصميم ملوّن|a slide with a colourful theme',['شريحة بيضاء بكلمات صغيرة|a plain white slide with tiny words','شريحة فارغة|an empty slide']],
  ['🪄','عندما نختار قالبًا جديدًا، ماذا يحدث لكلماتنا؟','When we click a new theme, what happens to our words?','تبقى كلماتنا وتتغيّر الألوان والأشكال|our words stay and the colours and patterns change',['تختفي كلماتنا|our words disappear','يُطفأ الحاسوب|the computer turns off']],
  ['📐','أيّ كلمة تعني كيف يبدو الشيء وكيف يُرتَّب؟','Which word means how something looks and is arranged?','التصميم|design',['الفأرة|mouse','الطابعة|printer']]],
 newslide:[
  ['➕','أيّ زرّ يصنع صفحة جديدة لعملنا؟','Which button makes a brand new page for our work?','شريحة جديدة|New Slide',['حذف|Delete','إغلاق|Close','طباعة|Print']],
  ['🏠','أيّ تبويب فيه زرّ الشريحة الجديدة؟','Which tab has the New Slide button?','تبويب الرئيسية|Home tab',['تبويب التصميم|Design tab','تبويب الحركة|Animations tab','تبويب عرض الشرائح|Slide Show tab']],
  ['📃','عندما تمتلئ الشريحة، ماذا نفعل؟','When a slide is full, what do we do?','نضيف شريحة جديدة|add a new slide',['نُطفئ الحاسوب|turn off the computer','نمسح كل شيء|delete everything']],
  ['1️⃣','لإضافة شريحة جديدة، ما أول خطوة؟','To add a new slide, what is the first step?','نبحث عن تبويب الرئيسية|find the Home tab',['نضغط على الطابعة|click the printer','نغلق البرنامج|close the program']],
  ['📽️','فيمَ نستخدم شرائح العرض؟','What do we use presentation slides for?','لنعرض الكلمات والصور على الشاشة|to show words and pictures on the screen',['لنسمع الموسيقى بالسمّاعات|to listen to music with headphones','لنغسل أيدينا قبل الغداء|to wash our hands before lunch']],
  ['🎨','أيّ شيء يجعل الشريحة واضحة وجميلة؟','What makes a slide clear and wonderful to read?','ألوان وقالب مناسب|bright colours and a good theme',['كلمات صغيرة رمادية|tiny grey words','شريحة فارغة|an empty slide']]],
 text:[
  ['🏠','أيّ تبويب فيه أزرار «سحر النص» (الخط والحجم والغامق واللون)؟','Which tab has the text magic buttons (font, size, bold and colour)?','تبويب الرئيسية|Home tab',['تبويب عرض الشرائح|Slide Show tab','تبويب إدراج|Insert tab','تبويب الحركة|Animations tab']],
  ['🅱️','أيّ أداة تجعل كلماتنا أغمق وأسمك وتبرز؟','Which tool makes our words darker and thicker so they stand out?','زرّ B للخط الغامق|the Bold button B',['الممحاة|the eraser','زرّ شريحة جديدة|the New Slide button']],
  ['🔠','عنوان الشريحة صغير ورمادي. أيّ أداة تجعله كبيرًا وواضحًا؟','A slide title is tiny and grey. Which tool makes it big and clear?','حجم الخط|Font Size',['شريحة جديدة|New Slide','الطباعة|Print']],
  ['🔤','ماذا يعني «نوع الخط» (font)؟','What does font mean?','شكل أو تصميم الحروف التي نكتبها|the style or design of our typed letters',['الفأرة|the mouse','شاشة الحاسوب|the computer screen']],
  ['📏','كلما كبر رقم حجم الخط، تصبح الكلمات…','The bigger the font size number, the more the words become…','أكبر|bigger',['أصغر|smaller','تختفي|invisible']],
  ['🖍️','ماذا نفعل أولًا قبل تغيير شكل الكلمات؟','What do we do first before changing how words look?','نحدّد الكلمات بالفأرة|highlight the words with the mouse',['نغلق الشريحة|close the slide','نفصل الحاسوب|unplug the computer']],
  ['🌈','أيّ زرّ يغيّر لون الكلمات؟','Which button changes the colour of our words?','لون الخط (حرف A الملوّن)|Font Colour (the coloured A)',['الممحاة|the eraser','زرّ الطباعة|the print button']],
  ['📣','لماذا نجعل العنوان أكبر من باقي الكلمات؟','Why do we make the title bigger than the other words?','ليعرف الناس موضوع الشريحة فورًا|so people know what the slide is about right away',['لنحذف الصور|to delete the pictures','لا سبب|for no reason']],
  ['🇦🇪','أيّ ألوان نستخدمها في شريحة عن الإمارات؟','Which colours match a slide about the UAE?','الأحمر والأخضر والأبيض والأسود|red, green, white and black',['الوردي والبنفسجي والبرتقالي|pink, purple and orange','الأصفر والبنّي فقط|only yellow and brown']],
  ['3️⃣','ما الخطوة الأولى لتنسيق الكلمات؟','What is the first of the three steps to format words?','نحدّد الكلمات|highlight the text',['نغلق البرنامج|close the program','نضغط على الطابعة|click the printer']]],
 anim:[
  ['🎞️','أيّ تبويب يضيف الحركة إلى الكلمات والصور؟','Which tab adds animation to words and pictures?','تبويب الحركات|Animations tab',['تبويب التصميم|Design tab','تبويب الرئيسية|Home tab']],
  ['🦋','ما معنى الحركة (animation) في بوربوينت؟','What does animation mean in PowerPoint?','جعل الكلمات أو الصور تتحرّك|making words or pictures move',['طباعة الشريحة|printing the slide','حذف الشريحة|deleting the slide']],
  ['💫','ما هو التأثير (effect)؟','What is an effect?','الطريقة الخاصة التي تتحرّك بها الكلمة أو الصورة|the special way a word or picture moves',['مفتاح في لوحة المفاتيح|a key on the keyboard','نوع من الورق|a type of paper']],
  ['🦋','أيّ صورة تستخدم الحركة؟','Which picture uses animation?','فراشة تتحرّك|a moving butterfly',['زهرة ثابتة|a still flower','صورة مطبوعة|a printed picture']],
  ['▶️','ما الذي يبدأ عرض الشرائح على الشاشة كلها؟','What starts the slide show on the whole screen?','عرض الشرائح ثم من البداية|Slide Show, then From Beginning',['حذف|Delete','طباعة|Print']],
  ['⌨️','أيّ مفتاح في لوحة المفاتيح يبدأ العرض؟','Which keyboard key starts the presentation?','F5|F5',['Delete|Delete','Caps Lock|Caps Lock']],
  ['✈️','أيّ تأثير يجعل الصورة تطير من حافة الشاشة إلى الداخل؟','Which effect zooms the picture in from the edge of the screen?','يطير إلى الداخل|Fly In',['يدور|Spin','يقفز|Bounce']],
  ['🏀','أيّ تأثير يجعل الصورة تقفز للأعلى وللأسفل؟','Which effect hops up and down on the spot?','يقفز|Bounce',['يطير إلى الداخل|Fly In','يدور|Spin']],
  ['🌀','أيّ تأثير يجعل الصورة تلفّ في دائرة؟','Which effect twirls the picture in a circle?','يدور|Spin',['يقفز|Bounce','يطير إلى الداخل|Fly In']],
  ['🏁','ما الخطوة الأخيرة بعد اختيار التأثير؟','What is the last step after choosing the effect?','نعاين ثم نعرض الشرائح|preview, then Slide Show',['نحذف الشريحة|delete the slide','نُطفئ الحاسوب|turn off the computer']]]};
/* long answers get one full-width column so Arabic words never break across lines */
const cSimple=(pre,bank)=>()=>{const e=pick(bank),q=qFromEntry(pre,e);if([e[3],...e[4]].some(x=>Math.max(...x.split('|').map(t=>t.length))>22))q.cols=1;return q};
GEN.computing=[null,
 ()=>pick([cSimple('cp:',CBANKS.parts),cSimple('cp:',CBANKS.parts),cSimple('ct:',CBANKS.types)])(),
 ()=>pick([cSimple('cu:',CBANKS.use),cSimple('ci:',CBANKS.io),cSimple('ci:',CBANKS.io)])(),
 ()=>pick([cSimple('ps:',CBANKS.slide),cSimple('pd:',CBANKS.design),cSimple('pn:',CBANKS.newslide)])(),
 ()=>pick([cSimple('px:',CBANKS.text),cSimple('pa:',CBANKS.anim),cSimple('pd:',CBANKS.design),cSimple('ci:',CBANKS.io),cSimple('cp:',CBANKS.parts)])()];
LVD.computing=[{ar:'أجزاء الحاسوب وأنواعه',en:'Parts & types of computers'},{ar:'الحاسوب حولنا وأجهزة الإدخال والإخراج',en:'Computers around us & input/output devices'},{ar:'بوربوينت: الشرائح والتصميم',en:'PowerPoint: slides, design & new slides'},{ar:'بوربوينت: النص والحركة والمراجعة',en:'PowerPoint: text, animation & revision'}];
TOPIC.computing={cp:'أجزاء الحاسوب|Parts of a computer',ct:'أنواع الحواسيب|Types of computers',cu:'الحاسوب حولنا|Computers around us',ci:'أجهزة الإدخال والإخراج|Input and output devices',
 ps:'بوربوينت والشريحة والعنوان|PowerPoint, slides and titles',pd:'تصميم الشرائح|Slide design and themes',pn:'إضافة شريحة جديدة|Adding a new slide',px:'تنسيق النص: الخط والحجم والغامق واللون|Text formatting: font, size, bold and colour',pa:'الحركة وعرض الشرائح|Animation and Slide Show'};
regTopics('computing','W3–W12',{cp:'W1',ct:'W1',cu:'W1',ci:'W2'});
