/* ===================== TERM 1 CURRICULUM REGISTRY ===================== */
/* Every topic the app may ask about is listed here with the school week it belongs to.
   Questions are written fresh for this app (school slides, images and stories are not copied). */
const CURRICULUM={};
function regTopics(subj,week,weekByPrefix){const T=TOPIC[subj]||{};
 Object.keys(T).forEach(pre=>{const [ar,en]=T[pre].split('|');CURRICULUM[subj+'|'+en]={subj,week:(weekByPrefix&&weekByPrefix[pre])||week,ar,en,pre}})}
/* topics for the body subject and games that had no label yet */
TOPIC.body={bt:'تسمية أجزاء الجسم|Naming body parts',bs:'الحواس وأعضاء الحواس|The five senses and sense organs',bn:'اسم الجزء المميّز|Name the highlighted body part',
 bc:'ماذا يفعل كل جزء|What body parts do',br:'وظيفة أجزاء الجسم|Functions of body parts',bk:'عدّ أجزاء الجسم|Counting body parts',bo:'الأعضاء|Organs of the body'};
Object.assign(TOPIC.mfun,{ro:'ألغاز: ما الشيء؟|Riddles: what object am I?',lq:'اسمع واختر الشيء|Listen and pick the object'});
/* Maths: weeks follow the school decks */
regTopics('math','W4–W12',{m1c:'W4',m1ba:'W8',m1pm:'W8',m1oe:'W11',m1o:'W6',m1s:'W6',m2t:'W5',m2b:'W5',m2w:'W5',m2v:'W6',m2c:'W6',m2p:'W6',
 m3p:'W8–W9',m3pm:'W9',m3i:'W9',m3n:'W9',m3f:'W9',m3fs:'W9',m3m:'W9',m3z:'W10',m3zc:'W10',m3w:'W10',m4t:'W11',m4b:'W12',m4d:'W12',m4z:'W12',m4w:'W12',
 s2n:'W11',s2c:'W11',s2w:'W11',s2tf0:'W11',s2tf1:'W11',s3n:'W12',s3o:'W12',s3w:'W12',s3c:'W12',s3tf1:'W12',s3tf2:'W12'});
regTopics('mfocus','W11 · teacher feedback');
regTopics('punct','W6–W12');
regTopics('props','W9–W11');
regTopics('body','W4–W5');
regTopics('mats','W9–W11');
regTopics('mspell','W9–W11');
regTopics('mfun','W9–W11');
