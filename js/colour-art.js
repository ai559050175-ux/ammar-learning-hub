/* ===================== COLOURING ART: palette, shapes, pictures ===================== */
/* Original drawings for this app. A picture is data: closed regions (tappable) + decorative lines. */
const PALETTE=[
 {hex:'#ff6b6b',ar:'أحمر',en:'Red'},{hex:'#ff9f43',ar:'برتقالي',en:'Orange'},{hex:'#ffd93d',ar:'أصفر',en:'Yellow'},{hex:'#a3e635',ar:'أخضر فاتح',en:'Lime'},
 {hex:'#34d399',ar:'أخضر',en:'Green'},{hex:'#22d3ee',ar:'سماوي',en:'Cyan'},{hex:'#4d9bff',ar:'أزرق',en:'Blue'},{hex:'#818cf8',ar:'نيلي',en:'Indigo'},
 {hex:'#c084fc',ar:'بنفسجي',en:'Purple'},{hex:'#f472b6',ar:'وردي',en:'Pink'},{hex:'#a0602a',ar:'بنّي',en:'Brown'},{hex:'#f2c9a0',ar:'لون البشرة',en:'Skin'},
 {hex:'#94a3b8',ar:'رمادي',en:'Grey'},{hex:'#1e293b',ar:'أسود',en:'Black'},{hex:'#7a8f4e',ar:'زيتي',en:'Olive'},{hex:'#ffffff',ar:'ممحاة',en:'Eraser'}];
const KAPPA=.5523;
function shapeD(r){
 if(r.t==='rect'){const{x,y,w,h}=r,c=Math.max(0,Math.min(r.r||0,w/2,h/2));if(!c)return `M${x} ${y}L${x+w} ${y}L${x+w} ${y+h}L${x} ${y+h}Z`;const k=c*KAPPA;
  return `M${x+c} ${y}L${x+w-c} ${y}C${x+w-c+k} ${y} ${x+w} ${y+c-k} ${x+w} ${y+c}L${x+w} ${y+h-c}C${x+w} ${y+h-c+k} ${x+w-c+k} ${y+h} ${x+w-c} ${y+h}L${x+c} ${y+h}C${x+c-k} ${y+h} ${x} ${y+h-c+k} ${x} ${y+h-c}L${x} ${y+c}C${x} ${y+c-k} ${x+c-k} ${y} ${x+c} ${y}Z`}
 if(r.t==='circle'||r.t==='ell'){const cx=r.x,cy=r.y,rx=r.t==='circle'?r.r:r.rx,ry=r.t==='circle'?r.r:r.ry,kx=rx*KAPPA,ky=ry*KAPPA;
  return `M${cx+rx} ${cy}C${cx+rx} ${cy+ky} ${cx+kx} ${cy+ry} ${cx} ${cy+ry}C${cx-kx} ${cy+ry} ${cx-rx} ${cy+ky} ${cx-rx} ${cy}C${cx-rx} ${cy-ky} ${cx-kx} ${cy-ry} ${cx} ${cy-ry}C${cx+kx} ${cy-ry} ${cx+rx} ${cy-ky} ${cx+rx} ${cy}Z`}
 if(r.t==='poly'){let d='';for(let i=0;i<r.pts.length;i+=2)d+=(i?'L':'M')+r.pts[i]+' '+r.pts[i+1];return d+'Z'}
 return r.d}
function regionBBox(r){
 if(r.t==='rect')return{x:r.x,y:r.y,w:r.w,h:r.h};
 if(r.t==='circle')return{x:r.x-r.r,y:r.y-r.r,w:2*r.r,h:2*r.r};
 if(r.t==='ell')return{x:r.x-r.rx,y:r.y-r.ry,w:2*r.rx,h:2*r.ry};
 let xs=[],ys=[];
 if(r.t==='poly'){for(let i=0;i<r.pts.length;i+=2){xs.push(r.pts[i]);ys.push(r.pts[i+1])}}
 else{const tk=r.d.match(/[MLHVQCZ]|-?\d*\.?\d+/g)||[];let cx=0,cy=0,cmd='',nums=[];
  const flush=()=>{if(cmd==='H'){nums.forEach(n=>{cx=n;xs.push(cx);ys.push(cy)})}else if(cmd==='V'){nums.forEach(n=>{cy=n;xs.push(cx);ys.push(cy)})}else if(cmd&&cmd!=='Z'){for(let i=0;i+1<nums.length;i+=2){xs.push(nums[i]);ys.push(nums[i+1]);cx=nums[i];cy=nums[i+1]}}nums=[]};
  tk.forEach(t=>{if(/[A-Z]/.test(t)){flush();cmd=t}else nums.push(+t)});flush()}
 const x0=Math.min(...xs),y0=Math.min(...ys);return{x:x0,y:y0,w:Math.max(...xs)-x0,h:Math.max(...ys)-y0}}
const paletteHex=hex=>typeof hex==='string'&&PALETTE.some(p=>p.hex===hex)?hex:'#ffffff';
function pictureSVG(pic,fills,opts){const f=fills||{},thumb=opts&&opts.thumb;
 return `<svg viewBox="0 0 ${pic.vb[0]} ${pic.vb[1]}" xmlns="http://www.w3.org/2000/svg" class="csvg" role="img">`
  +pic.regions.map(r=>`<path ${thumb?'':`data-r="${r.id}" `}d="${shapeD(r)}" fill="${paletteHex(f[r.id])}" class="cr"/>`).join('')
  +(pic.lines||[]).map(l=>`<path class="cl" d="${l.d}" fill="none" pointer-events="none"/>`).join('')+'</svg>'}
const cRect=(id,x,y,w,h,r)=>({id,t:'rect',x,y,w,h,r}),cCirc=(id,x,y,r)=>({id,t:'circle',x,y,r}),cEll=(id,x,y,rx,ry)=>({id,t:'ell',x,y,rx,ry}),cPoly=(id,...pts)=>({id,t:'poly',pts}),cPath=(id,d)=>({id,t:'path',d});
const PICS=[
 {id:'starter-square',need:0,group:'free',title:{ar:'مربعات',en:'Squares'},vb:[400,300],
  regions:[cRect('b1',20,20,100,100),cRect('b2',150,20,100,100),cRect('b3',280,20,100,100),cRect('b4',20,160,100,100),cRect('b5',150,160,100,100),cRect('b6',280,160,100,100)],lines:[]}
];
