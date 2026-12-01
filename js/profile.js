/* ===================== PROFILE: photo, ranks, visible subjects ===================== */
/* Ammar's photo is private: it lives only in this device's localStorage, outside the
   progress state and the backup code. Never write it to files or send it anywhere. */
const PHOTO_KEY='ammar_photo_v1',PHOTO_MAX=200000,PHOTO_RE=/^data:image\/jpeg;base64,[A-Za-z0-9+\/=]+$/;
const isPhoto=v=>typeof v==='string'&&v.length<=PHOTO_MAX&&PHOTO_RE.test(v);
function cropRect(imgW,imgH,zoom,cx,cy){
 const side=Math.min(imgW,imgH),z=Number.isFinite(zoom)?Math.max(1,Math.min(zoom,8)):1,sw=side/z,
  clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),fr=v=>Number.isFinite(v)?clamp(v,0,1):.5;
 return{sx:clamp(fr(cx)*imgW-sw/2,0,imgW-sw),sy:clamp(fr(cy)*imgH-sw/2,0,imgH-sw),sw,sh:sw}}
function saveProfilePhoto(dataUrl){if(!isPhoto(dataUrl))return false;try{localStorage.setItem(PHOTO_KEY,dataUrl);return true}catch(e){return false}}
function loadProfilePhoto(){try{const v=localStorage.getItem(PHOTO_KEY);return isPhoto(v)?v:null}catch(e){return null}}
function clearProfilePhoto(){try{localStorage.removeItem(PHOTO_KEY)}catch(e){}}
const RANK_AT=[0,12,36,72];
function rankIdx(t){t=Number(t);if(!Number.isFinite(t)||t<0)return 0;let i=0;RANK_AT.forEach((n,k)=>{if(t>=n)i=k});return i}
function rankProgress(t){t=Number(t);if(!Number.isFinite(t)||t<0)t=0;const idx=rankIdx(t),next=idx+1<RANK_AT.length?RANK_AT[idx+1]:null;
 return{idx,next,pct:next===null?100:Math.round((t-RANK_AT[idx])/(next-RANK_AT[idx])*100)}}
const ENABLED_SUBJECTS=['math','phonics','english','science','humanities','pshe','computing'];
const visibleSubjects=()=>ENABLED_SUBJECTS.map(id=>SUBJ.find(s=>s.id===id)).filter(Boolean);

/* ---- photo editor (needs a browser; the maths above is what tests cover) ---- */
let PH=null;
const photoSize=img=>[img.naturalWidth||img.width,img.naturalHeight||img.height];
function applyPhotoDataUrl(url){if(!saveProfilePhoto(url)){toast(L('الصورة كبيرة أو غير مناسبة','That picture is not suitable'),true);return false}return true}
function removeProfilePhoto(){clearProfilePhoto()}
function photoCropToDataUrl(img,zoom,cx,cy){const [w,h]=photoSize(img),r=cropRect(w,h,zoom,cx,cy),c=document.createElement('canvas');c.width=c.height=256;c.getContext('2d').drawImage(img,r.sx,r.sy,r.sw,r.sh,0,0,256,256);return c.toDataURL('image/jpeg',.85)}
function closePhotoEditor(){if(PH&&PH.url){try{URL.revokeObjectURL(PH.url)}catch(e){}}PH=null;closeModal()}
function drawPhotoPreview(){const c=$('#phc');if(!c||!PH)return;const g=c.getContext&&c.getContext('2d');if(!g)return;const [w,h]=photoSize(PH.img),r=cropRect(w,h,PH.zoom,PH.cx,PH.cy);g.clearRect(0,0,280,280);g.drawImage(PH.img,r.sx,r.sy,r.sw,r.sh,0,0,280,280)}
function photoModal(img,url){closeModal();PH={img,url,zoom:1,cx:.5,cy:.5};const m=document.createElement('div');m.className='modal';m.id='modal';
 m.innerHTML=`<div class="mbox pm"><h3>📷 ${L('صورة عمّار','Ammar’s photo')}</h3><p>${L('حرّك الصورة بإصبعك لتضع الوجه في الدائرة، وكبّرها بالشريط.','Drag the picture so the face sits in the circle, and zoom with the slider.')}</p>
 <canvas id="phc" class="phc" width="280" height="280"></canvas>
 <input id="phz" type="range" min="1" max="3" step="0.05" value="1" aria-label="zoom" style="width:100%">
 <div class="acts"><button class="btn" data-act="photocancel">${L('إلغاء','Cancel')}</button><button class="btn" data-act="photoclear">🗑️ ${L('إزالة','Remove')}</button><button class="btn pri" data-act="photosave">✔ ${L('حفظ','Save')}</button></div></div>`;
 document.body.appendChild(m);
 const c=$('#phc');if(c&&c.addEventListener){let d=null;
  c.addEventListener('pointerdown',e=>{d={x:e.clientX,y:e.clientY};try{c.setPointerCapture(e.pointerId)}catch(_){}});
  c.addEventListener('pointermove',e=>{if(!d||!PH)return;const [w,h]=photoSize(PH.img),r=cropRect(w,h,PH.zoom,PH.cx,PH.cy),k=r.sw/280;
   PH.cx=Math.max(0,Math.min(1,(r.sx+r.sw/2-(e.clientX-d.x)*k)/w));PH.cy=Math.max(0,Math.min(1,(r.sy+r.sh/2-(e.clientY-d.y)*k)/h));d={x:e.clientX,y:e.clientY};drawPhotoPreview()});
  const up=()=>{d=null};c.addEventListener('pointerup',up);c.addEventListener('pointercancel',up)}
 drawPhotoPreview()}
function pickPhotoFile(){const i=document.createElement('input');i.type='file';i.accept='image/*';
 i.onchange=()=>{const f=i.files&&i.files[0];if(!f)return;const url=URL.createObjectURL(f),img=new Image();img.onload=()=>photoModal(img,url);img.onerror=()=>{try{URL.revokeObjectURL(url)}catch(e){}toast(L('تعذّر فتح الصورة','Could not open that picture'),true)};img.src=url};i.click()}
document.addEventListener('input',e=>{if(e.target&&e.target.id==='phz'&&PH){PH.zoom=+e.target.value;drawPhotoPreview()}});
