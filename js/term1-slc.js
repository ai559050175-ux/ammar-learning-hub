/* ===================== STUDENT-LED CONFERENCE: PBLA SPEAKING PRACTICE ===================== */
/* Ammar's PBLA project is "My Weather-Ready UAE Park". These practice sentences are written for this app
   (the school's slides and script are not copied). The parent can edit any card so it matches the real model. */
const SLC_CARDS=[
 {id:'hello',e:'🏞️',ar:'مرحبًا بحديقتي',en:'Welcome to my park',
  sents:['My name is Ammar.','This is my UAE park.','I made it for my friends and my family.'],
  keys:['Ammar','UAE park','friends','family'],
  q:{ar:'لمن صنعت الحديقة؟',en:'Who is the park for?',a:'I made it for my friends and my family.'}},
 {id:'story',e:'📖',ar:'قصة زيارتنا',en:'Our park story',
  sents:['First, we walked in through the gate.','Next, we played on the slide.','Then, we had a picnic under the tree.','Finally, we went home happy.'],
  keys:['First','Next','Then','Finally'],
  q:{ar:'ماذا فعلتم بعد اللعب على المزلقة؟',en:'What did you do after the slide?',a:'Then, we had a picnic under the tree.'}},
 {id:'words',e:'🌳',ar:'أصف حديقتي',en:'Describing words',
  sents:['The tree is big and shady.','The slide is smooth and shiny.','The grass is soft and green.'],
  keys:['shady tree','smooth slide','soft grass'],
  q:{ar:'كيف تصف المزلقة؟',en:'How is the slide?',a:'The slide is smooth and shiny.'}},
 {id:'maths',e:'📐',ar:'الرياضيات في الحديقة',en:'Maths in the park',
  sents:['Turn left at the gate and go forwards to the slide.','Turn right to go to the swings, and go backwards to come back.','My park has circles, squares and triangles.','I cut the picnic blanket into two equal halves.'],
  keys:['left and right','forwards, backwards','shapes','two equal halves'],
  q:{ar:'ماذا يعني نصفان متساويان؟',en:'What are two equal halves?',a:'Two parts that are the same size.'}},
 {id:'senses',e:'👀',ar:'حواسّي في الحديقة',en:'My five senses',
  sents:['I use my eyes to see the flowers.','I use my ears to hear the birds.','I use my nose to smell the grass.','I use my hands to touch the slide.','I use my tongue to taste my snack.'],
  keys:['eyes see','ears hear','nose smells','hands touch','tongue tastes'],
  q:{ar:'أيّ جزء من الجسم نسمع به؟',en:'Which body part do we hear with?',a:'We hear with our ears.'}},
 {id:'roof',v:'roof',e:'🏠',ar:'سقف المظلّة',en:'The shelter roof',
  sents:['I chose a plastic roof for the shelter.','Plastic is waterproof, so the rain cannot come in.','A paper roof is not a good idea, because it gets wet.'],
  keys:['plastic roof','waterproof','rain','not paper'],
  q:{ar:'ماذا يحدث للسقف عندما تمطر؟',en:'What happens to the roof in the rain?',a:'Plastic is waterproof, so the rain cannot come in.'}},
 {id:'uae',e:'🇦🇪',ar:'علم الإمارات والطقس',en:'The UAE flag and weather',
  sents:['This is the UAE flag. It is red, green, white and black.','On a sunny day, we sit in the shade.','On a rainy day, we stand under the shelter.','On a windy day, we hold our hats.'],
  keys:['UAE flag','sunny: shade','rainy: shelter','windy: hold hats'],
  q:{ar:'ماذا نفعل في يوم مشمس؟',en:'What do we do on a sunny day?',a:'On a sunny day, we sit in the shade.'}},
 {id:'water',v:'water',e:'💧',ar:'سقي النباتات',en:'Watering the plants',
  sents:['I made a bottle with small holes to water the plants.','It gives a little water at a time.','So we do not waste water.'],
  keys:['bottle','small holes','little water','save water'],
  q:{ar:'لماذا نوفّر الماء؟',en:'Why do we save water?',a:'So we do not waste water.'}},
 {id:'bot',v:'bot',e:'🤖',ar:'روبوت الفرز',en:'My Sort-Bot',
  sents:['Sort-Bot is my friendly robot.','It helps us put paper, plastic and food waste in the right bins.','It keeps our park clean.'],
  keys:['Sort-Bot','right bins','clean park'],
  q:{ar:'ماذا يفعل روبوت الفرز؟',en:'What does Sort-Bot do?',a:'It helps us put waste in the right bins.'}},
 {id:'learn',e:'⭐',ar:'ماذا تعلّمت؟',en:'What I learned',
  sents:['I learned about shapes, directions and halves.','I learned about my senses and about weather.','I learned to save water and keep our park clean.'],
  keys:['maths','science','weather','clean park'],
  q:{ar:'ما أهمّ شيء تعلّمته؟',en:'What did you learn?',a:'I learned to save water and keep our park clean.'}}
];
/* The parent does not know exactly what Ammar built, so the "My model" screen lets Ammar choose.
   Cardboard is the default. Sentences stay true science for Year 1 (waterproof / not waterproof). */
const SLC_VAR={
 roof:{ar:'مادة سقف المظلّة',en:'Shelter roof material',def:'cardboard',opts:[
  {id:'cardboard',e:'📦',ar:'كرتون',en:'cardboard',s:['I used cardboard for the roof.','Cardboard is strong and light.','Rain can make cardboard soft, because it is not waterproof.'],k:['cardboard roof','strong, light','not waterproof','rain'],a:'Rain can make cardboard soft, because it is not waterproof.'},
  {id:'plastic',e:'🛍️',ar:'بلاستيك',en:'plastic',s:['I chose a plastic roof for the shelter.','Plastic is waterproof, so the rain cannot come in.','A paper roof is not a good idea, because it gets wet.'],k:['plastic roof','waterproof','rain','not paper'],a:'Plastic is waterproof, so the rain cannot come in.'},
  {id:'fabric',e:'👚',ar:'قماش',en:'fabric',s:['I used fabric for the roof.','Fabric is soft and it gives us shade.','Fabric can soak up the rain, so it is not waterproof.'],k:['fabric roof','soft','shade','soaks up rain'],a:'Fabric can soak up the rain, so it is not waterproof.'},
  {id:'paper',e:'📄',ar:'ورق',en:'paper',s:['I used paper for the roof.','Paper is light.','Paper soaks up the rain and gets soft, so it is not waterproof.'],k:['paper roof','light','soaks up rain','not waterproof'],a:'Paper soaks up the rain and gets soft, so it is not waterproof.'}]},
 water:{ar:'طريقة سقي النباتات',en:'Watering idea',def:'bottle',opts:[
  {id:'bottle',e:'🧴',ar:'زجاجة بثقوب',en:'bottle with holes',s:['I made a bottle with small holes to water the plants.','It gives a little water at a time.','So we do not waste water.'],k:['bottle','small holes','little water','save water'],a:'So we do not waste water.'},
  {id:'cup',e:'🥤',ar:'كوب بثقوب',en:'cup with holes',s:['I made a cup with small holes to water the plants.','The water comes out slowly.','So we do not waste water.'],k:['cup','small holes','slow water','save water'],a:'So we do not waste water.'}]},
 bot:{ar:'مادة روبوت الفرز',en:'Sort-Bot material',def:'cardboard',opts:[
  {id:'cardboard',e:'📦',ar:'كرتون',en:'cardboard',s:['Sort-Bot is my friendly robot. I made it from cardboard.','It helps us put paper, plastic and food waste in the right bins.','It keeps our park clean.'],k:['Sort-Bot','cardboard','right bins','clean park'],a:'It helps us put waste in the right bins.'},
  {id:'plastic',e:'🧴',ar:'عبوات بلاستيك',en:'plastic bottles',s:['Sort-Bot is my friendly robot. I made it from plastic bottles.','It helps us put paper, plastic and food waste in the right bins.','It keeps our park clean.'],k:['Sort-Bot','plastic bottles','right bins','clean park'],a:'It helps us put waste in the right bins.'},
  {id:'paper',e:'📄',ar:'ورق',en:'paper',s:['Sort-Bot is my friendly robot. I made it from paper.','It helps us put paper, plastic and food waste in the right bins.','It keeps our park clean.'],k:['Sort-Bot','paper','right bins','clean park'],a:'It helps us put waste in the right bins.'}]}
};
/* every sentence a card can say (used by tools/collect-speech.js to build the voice clips) */
function slcAllSpeech(){const o=[];SLC_CARDS.forEach(c=>{o.push(...c.sents);o.push(c.q.a);o.push(c.q.en)});Object.values(SLC_VAR).forEach(v=>v.opts.forEach(x=>{o.push(...x.s);o.push(x.a)}));return o}
/* recordings are kept on this device only (IndexedDB), never uploaded */
function slcDB(){return new Promise((ok,no)=>{try{const r=indexedDB.open('ammar_slc',1);r.onupgradeneeded=()=>r.result.createObjectStore('rec');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}})}
function slcPut(id,blob){return slcDB().then(db=>new Promise((ok,no)=>{const t=db.transaction('rec','readwrite');t.objectStore('rec').put(blob,id);t.oncomplete=ok;t.onerror=()=>no(t.error)}))}
function slcGet(id){return slcDB().then(db=>new Promise((ok,no)=>{const r=db.transaction('rec').objectStore('rec').get(id);r.onsuccess=()=>ok(r.result||null);r.onerror=()=>no(r.error)}))}
const SLCUI={mode:'read',rec:null,url:null,stream:null,mr:null};
function slcState(){if(!state.slc)state.slc={n:{},r:{},ed:{}};const t=state.slc;t.ch=t.ch||{};t.rec=t.rec||{};return t}
function slcOpt(c){if(!c.v)return null;const V=SLC_VAR[c.v],id=slcState().ch[c.v]||V.def;return V.opts.find(x=>x.id===id)||V.opts[0]}
function slcKeys(c){const o=slcOpt(c);return o?o.k:c.keys}
function slcQA(c){const o=slcOpt(c);return o?o.a:c.q.a}
function slcSents(c){const ed=slcState().ed[c.id];if(ed&&ed.length)return ed;const o=slcOpt(c);return o?o.s:c.sents}
function slcEsc(t){return String(t).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]))}
function slcSay(list){stopSpeech();list=list.slice();const go=()=>{const t=list.shift();if(!t)return;
 if(playClip(t)){AU.onended=()=>{AU.onended=null;if(list.length)setTimeout(go,350)}}
 else if(speak(t,'en-GB',.85)){if(list.length)setTimeout(go,Math.max(1500,t.length*85))}};go()}
function slcDone(){return SLC_CARDS.filter(c=>(slcState().n[c.id]||0)>0).length}
function slcTheme(){setTheme({c:'#2e8b57',c2:'#1d6b40'})}

function renderSLC(){S={screen:'slc'};stopSpeech();slcTheme();renderTop();const st=slcState(),d=slcDone();
 app().innerHTML=`<div class="lvhead"><button class="btn mini" data-act="home">${L('→ رجوع','← Back')}</button><h2>🎤 ${L('عرض مشروعي أمام المدرسة','My project talk')}</h2></div>
 <div class="rcard" style="margin-bottom:14px;padding:16px"><b>🏞️ ${L('مشروعي: حديقتي الإماراتية الجاهزة لكل الطقس','My project: My Weather-Ready UAE Park')}</b>
 <p class="note" style="text-align:start">${L('تدرّب على كل بطاقة: استمع، ثم أخفِ الكلام وقُل الفكرة بكلماتك أنت. المهم أن تفهم ما تقوله، لا أن تحفظه.','Practise each card: listen, then hide the words and say the idea in your own words. Understanding matters more than memorising.')}</p>
 <div class="pr"><span>✅</span><span class="ltr">${d} / ${SLC_CARDS.length}</span><span class="bar"><i style="width:${Math.round(d/SLC_CARDS.length*100)}%"></i></span></div></div>
 <button class="btn" data-act="slcmodel" style="width:100%;margin-bottom:14px">🧰 ${L('مجسّمي: اختر المواد التي استخدمتها','My model: choose the materials I used')}</button>
 <div class="lvgrid">${SLC_CARDS.map((c,i)=>{const n=st.n[c.id]||0,r=st.r[c.id]||0;return `<button class="lv" data-act="slccard" data-i="${i}"><div class="n">${c.e}</div><div style="flex:1"><h3>${i+1}. ${tx(c)}</h3><p>${n?L(`تدرّب ${N(n)} مرّة`,`Practised ${n} time${n>1?'s':''}`):L('لم يتدرّب بعد','Not practised yet')}</p>${starsHTML(r)}</div><div class="badge">${n?'✅':''}${st.rec[c.id]?'🎙️':''}</div></button>`}).join('')}</div>
 <button class="btn pri" data-act="slcall" style="width:100%;margin-top:14px">🔊 ${L('استمع إلى العرض كاملًا','Listen to the whole talk')}</button>
 <div class="note">${L('الافتتاحية والخاتمة تتدرّب عليهما في المدرسة. هنا العرض الخاص بالمشروع فقط. ✏️ يمكن لوليّ الأمر تعديل أي بطاقة لتناسب مجسّم عمّار.','Opening and closing are practised at school. This is the project part only. ✏️ A parent can edit any card to match Ammar’s real model.')}</div>`}

function renderSLCModel(){S={screen:'slcmodel'};slcTheme();renderTop();const st=slcState();
 app().innerHTML=`<div class="lvhead"><button class="btn mini" data-act="slc">${L('→ رجوع','← Back')}</button><h2>🧰 ${L('مجسّمي','My model')}</h2></div>
 <p class="note" style="text-align:start">${L('اسأل عمّار أو ماما: ما المواد التي استعملتموها؟ اختر الأقرب، وستتغيّر الجُمل لتناسب مجسّمه.','Ask Ammar or Mum what you used. Pick the closest one and the sentences will change to match his model.')}</p>
 ${Object.keys(SLC_VAR).map(k=>{const V=SLC_VAR[k],cur=st.ch[k]||V.def;return `<div class="qcard" style="margin-bottom:12px"><b>${tx(V)}</b><div class="slcchips">${V.opts.map(o=>`<button class="slcchip${o.id===cur?' sel':''}" data-act="slcchoose" data-k="${k}" data-o="${o.id}">${o.e} ${tx(o)}</button>`).join('')}</div></div>`}).join('')}
 <button class="btn pri" data-act="slc" style="width:100%">${L('تمّ','Done')}</button>`}
function renderSLCCard(i){const c=SLC_CARDS[i];if(!c)return renderSLC();S={screen:'slccard',i};slcTheme();renderTop();SLCUI.revealQ=false;SLCUI.peek=false;SLCUI.cid=c.id;SLCUI.url=null;if(slcState().rec[c.id])slcGet(c.id).then(b=>{if(b&&S.screen==='slccard'&&SLCUI.cid===c.id){SLCUI.url=URL.createObjectURL(b);const pl=$('#slcplay');if(pl)pl.disabled=false}}).catch(()=>{});
 const st=slcState(),ss=slcSents(c),kw=SLCUI.mode==='keys';
 app().innerHTML=`<div class="lvhead"><button class="btn mini" data-act="slc">${L('→ رجوع','← Back')}</button><h2>${c.e} ${tx(c)}</h2></div>
 <div class="toggle"><button data-act="slcmode" data-v="read" class="${kw?'':'on'}">📖 ${L('اقرأ واستمع','Read & listen')}</button><button data-act="slcmode" data-v="keys" class="${kw?'on':''}">🧠 ${L('كلمات فقط','Keywords only')}</button></div>
 <div class="qcard">${kw?`<div class="slcchips">${slcKeys(c).map(k=>`<span class="slcchip ltr">${slcEsc(k)}</span>`).join('')}</div>
   <p class="note">${L('انظر إلى الكلمات وقُل الجُمل بكلماتك أنت 🎙️','Look at the keywords and say it in your own words 🎙️')}</p>
   <div id="slcpeek"><button class="btn mini" data-act="slcpeek">👀 ${L('أرني الجُمل','Show the sentences')}</button></div>`
  :`<div class="slcsents">${ss.map((t,k)=>`<div class="slcrow"><button class="listen" data-act="slcone" data-k="${k}" aria-label="listen">🔊</button><span class="ltr slctxt">${slcEsc(t)}</span></div>`).join('')}</div>`}
  <div class="rowc" style="margin-top:12px"><button class="listen" data-act="slclisten">🔊 ${L('استمع للبطاقة','Listen to the card')}</button><button class="btn mini" data-act="slcedit">✏️ ${L('تعديل','Edit')}</button></div></div>
 <div class="qcard" style="margin-top:12px"><b>🤔 ${L('سؤال للتفكير','Think about it')}</b><div class="slcq ltr">${slcEsc(c.q.en)}</div><div class="arab" style="margin:4px 0">${c.q.ar}</div>
  <div id="slcans"><button class="btn mini" data-act="slcreveal">${L('أرني مثال الإجابة','Show an example answer')}</button></div></div>
 <div class="qcard" style="margin-top:12px"><b>🎙️ ${L('سجّل صوتك واستمع لنفسك','Record yourself and listen')}</b>
  <div class="rowc" style="margin-top:10px"><button class="btn" id="slcrecbtn" data-act="slcrec">⏺ ${L('ابدأ التسجيل','Record')}</button><button class="btn" id="slcplay" data-act="slcplay" ${SLCUI.url?'':'disabled'}>▶ ${L('استمع لتسجيلي','Play mine')}</button></div>
  <div class="note" id="slcrecnote">${st.rec[c.id]?'✅ '+L('يوجد تسجيل محفوظ لهذه البطاقة','A recording is saved for this card')+' · ':''}${L('التسجيل يبقى على هذا الجهاز فقط','Recordings stay on this device only')}</div></div>
 <div class="qcard" style="margin-top:12px;text-align:center"><button class="btn pri" data-act="slcdone" style="width:100%">✅ ${L('قلتها بكلماتي','I said it in my own words')}</button>
  <div style="margin-top:12px"><b>${L('تقييم وليّ الأمر','Parent rating')}</b><div class="slcstars">${[1,2,3].map(n=>`<button class="slcstar ${n<=(st.r[c.id]||0)?'on':''}" data-act="slcrate" data-n="${n}">⭐</button>`).join('')}</div></div></div>
 <div class="acts" style="margin-top:12px">${i>0?`<button class="btn" data-act="slccard" data-i="${i-1}">${L('← السابقة','← Previous')}</button>`:''}${i<SLC_CARDS.length-1?`<button class="btn pri" data-act="slccard" data-i="${i+1}">${L('التالية →','Next →')}</button>`:''}</div>`}

async function slcRecord(){const b=$('#slcrecbtn');if(SLCUI.mr&&SLCUI.mr.state==='recording'){SLCUI.mr.stop();return}
 if(!navigator.mediaDevices||!window.MediaRecorder){toast(L('التسجيل غير متاح على هذا الجهاز','Recording is not available on this device'),1);return}
 try{stopSpeech();const s=await navigator.mediaDevices.getUserMedia({audio:true});SLCUI.stream=s;const ch=[],mr=new MediaRecorder(s);SLCUI.mr=mr;
  mr.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};
  mr.onstop=()=>{s.getTracks().forEach(t=>t.stop());if(SLCUI.url)URL.revokeObjectURL(SLCUI.url);const bl=new Blob(ch,{type:mr.mimeType||'audio/mp4'}),cid=SLCUI.cid;SLCUI.url=URL.createObjectURL(bl);if(cid)slcPut(cid,bl).then(()=>{slcState().rec[cid]=Date.now();save()}).catch(()=>toast(L('تعذّر حفظ التسجيل','Could not save the recording'),1));const bb=$('#slcrecbtn'),pl=$('#slcplay');if(bb)bb.textContent='⏺ '+L('سجّل مرّة أخرى','Record again');if(pl)pl.disabled=false};
  mr.start();if(b)b.textContent='⏹ '+L('إيقاف','Stop')}
 catch(e){toast(L('لم يُسمح باستخدام الميكروفون','Microphone permission was not given'),1)}}
function slcPlayMine(){if(!SLCUI.url)return;stopSpeech();try{const a=new Audio(SLCUI.url);a.play()}catch(e){}}

document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t||!/^slc/.test(t.dataset.act))return;ac();const a=t.dataset.act,st=slcState(),c=SLC_CARDS[S.i];
 switch(a){
  case 'slc':SFX.tap();renderSLC();break;
  case 'slcmodel':SFX.tap();renderSLCModel();break;
  case 'slcchoose':{const V=SLC_VAR[t.dataset.k];if(V&&V.opts.some(o=>o.id===t.dataset.o)){st.ch[t.dataset.k]=t.dataset.o;delete st.ed[({roof:'roof',water:'water',bot:'bot'})[t.dataset.k]];save();SFX.ok();renderSLCModel()}break}
  case 'slccard':SFX.tap();renderSLCCard(+t.dataset.i);break;
  case 'slcmode':SLCUI.mode=t.dataset.v==='keys'?'keys':'read';SFX.tap();renderSLCCard(S.i);break;
  case 'slcone':if(c)slcSay([slcSents(c)[+t.dataset.k]]);break;
  case 'slclisten':if(c)slcSay(slcSents(c));break;
  case 'slcall':slcSay(SLC_CARDS.flatMap(slcSents));break;
  case 'slcpeek':{const el=$('#slcpeek');if(el&&c)el.innerHTML=slcSents(c).map(x=>`<div class="slcrow"><span class="ltr slctxt">${slcEsc(x)}</span></div>`).join('');break}
  case 'slcreveal':{const el=$('#slcans');if(el&&c)el.innerHTML=`<div class="slcrow"><button class="listen" data-act="slcqa">🔊</button><span class="ltr slctxt">${slcEsc(slcQA(c))}</span></div>`;break}
  case 'slcqa':if(c)slcSay([slcQA(c)]);break;
  case 'slcrec':slcRecord();break;
  case 'slcplay':slcPlayMine();break;
  case 'slcdone':if(c){st.n[c.id]=(st.n[c.id]||0)+1;save();SFX.ok();confetti();toast(L('أحسنت يا بطل! ⭐','Well done, hero! ⭐'));renderSLCCard(S.i)}break;
  case 'slcrate':if(c){st.r[c.id]=+t.dataset.n;save();SFX.tap();renderSLCCard(S.i)}break;
  case 'slcedit':if(c){const cur=slcSents(c).join(' '),v=prompt(L('عدّل الجُمل (افصل بينها بنقطة) — اترك الحقل فارغًا للرجوع إلى الأصل','Edit the sentences — leave empty to restore the original'),cur);
   if(v===null)break;const ss=v.split(/(?<=[.!?])\s+/).map(x=>x.trim()).filter(Boolean);if(ss.length)st.ed[c.id]=ss;else delete st.ed[c.id];save();renderSLCCard(S.i)}break;
 }});
