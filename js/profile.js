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
const ENABLED_SUBJECTS=['math','english','science'];
const visibleSubjects=()=>ENABLED_SUBJECTS.map(id=>SUBJ.find(s=>s.id===id)).filter(Boolean);

