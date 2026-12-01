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
/* ---- drawing helpers ---- */
const cStar=(id,cx,cy,r)=>{const pts=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;pts.push(+(cx+rr*Math.cos(a)).toFixed(1),+(cy+rr*Math.sin(a)).toFixed(1))}return cPoly(id,...pts)};
const cWheel=(id,cx,cy,r)=>[cCirc(id+'-tyre',cx,cy,r),cCirc(id+'-hub',cx,cy,Math.round(r*.5))];
const cScenery=(sky,sun,cloud)=>[cRect('sky',0,0,400,300),cCirc('sun',sun[0],sun[1],sun[2]),cEll('cloud',cloud[0],cloud[1],cloud[2],cloud[3])];
const PICS=[
 /* 1 · police car, side view facing right */
 {id:'police-car',need:0,group:'free',title:{ar:'سيارة الشرطة',en:'Police car'},vb:[400,300],
  regions:[...cScenery(0,[340,52,26],[90,60,46,18]),cRect('road',0,228,400,72),
   cRect('body',58,150,286,66,18),cPoly('cabin',112,152,148,98,272,98,308,152),
   cPoly('win-back',124,148,156,108,200,108,200,148),cPoly('win-front',210,148,210,108,262,108,290,148),
   cRect('light-l',184,74,26,22,6),cRect('light-r',210,74,26,22,6),
   cRect('stripe',66,176,270,16),cStar('badge',166,184,14),
   cCirc('headlight',326,166,11),cRect('taillight',60,160,16,22,4),cRect('bumper',330,196,24,18,6),
   ...cWheel('w1',118,216,28),...cWheel('w2',286,216,28)],
  lines:[{d:'M200 152L200 212'},{d:'M212 168L236 168'}]},
 /* 2 · ambulance, side view facing right */
 {id:'ambulance',need:0,group:'free',title:{ar:'سيارة الإسعاف',en:'Ambulance'},vb:[400,300],
  regions:[...cScenery(0,[340,52,26],[80,56,46,18]),cRect('road',0,228,400,72),
   cRect('cargo',46,84,214,132,12),cRect('cab',260,118,92,98,14),cPoly('cab-win',272,128,272,164,338,164,322,128),
   cRect('siren',140,62,44,22,8),cRect('win',200,104,44,36,8),
   cRect('stripe',46,190,306,16),cRect('cross-v',104,100,26,76,4),cRect('cross-h',80,125,74,26,4),
   cCirc('headlight',342,196,10),cRect('taillight',46,166,16,24,4),
   ...cWheel('w1',112,216,28),...cWheel('w2',296,216,28)],
  lines:[{d:'M254 84L254 216'},{d:'M262 176L284 176'}]},
 /* 3 · police helicopter, side view facing right */
 {id:'helicopter',need:0,group:'free',title:{ar:'طائرة الشرطة المروحية',en:'Police helicopter'},vb:[400,300],
  regions:[...cScenery(0,[352,48,24],[86,252,48,18]),
   cPoly('boom',130,146,42,130,42,150,130,172),cPoly('fin',30,92,56,92,64,134,38,134),cCirc('tail-rotor',36,128,16),
   cEll('body',196,160,86,50),cEll('window',242,148,32,26),cRect('stripe',142,170,100,16,6),cCirc('badge',172,146,14),
   cRect('mast',188,102,16,22),cRect('rotor-l',50,86,146,14,7),cRect('rotor-r',196,86,146,14,7),
   cRect('strut-l',160,206,14,22),cRect('strut-r',236,206,14,22),cRect('skid',128,226,160,14,7)],
  lines:[{d:'M196 124L196 210'}]},
 /* 4 · police dog face */
 {id:'k9-dog',need:0,group:'free',title:{ar:'كلب الشرطة',en:'Police dog'},vb:[400,300],
  regions:[cRect('bg',0,0,400,300),cEll('ear-l',108,150,30,64),cEll('ear-r',292,150,30,64),cEll('head',200,162,86,80),
   cCirc('eye-l',164,140,15),cCirc('eye-r',236,140,15),cCirc('pupil-l',166,142,7),cCirc('pupil-r',234,142,7),
   cRect('tongue',186,214,28,40,12),cEll('muzzle',200,198,50,36),cEll('nose',200,178,24,15),
   cRect('cap-top',150,50,100,46,16),cRect('cap-brim',138,90,124,16,8),cStar('cap-badge',200,72,12),
   cRect('collar',138,242,124,30,10),cCirc('tag',200,276,14)],
  lines:[{d:'M200 192L200 206'},{d:'M170 212Q200 226 230 212'}]},
 /* 5 · fish */
 {id:'fish',need:0,group:'free',title:{ar:'السمكة',en:'Fish'},vb:[400,300],
  regions:[cRect('water',0,0,400,300),cRect('sand',0,252,400,48),cPoly('weed1',48,252,58,172,70,252),cPoly('weed2',82,252,96,194,108,252),
   cPoly('tail',112,150,42,92,54,150,42,208),cPoly('fin-top',172,96,218,50,252,104),cPoly('fin-bottom',192,206,218,246,242,204),
   cEll('body',204,150,102,62),cEll('belly',206,178,60,18),cCirc('eye',280,132,14),cCirc('pupil',283,133,7),
   cCirc('bubble1',334,80,18),cCirc('bubble2',358,42,13),cCirc('bubble3',312,40,11),cEll('shell',334,272,24,17)],
  lines:[{d:'M262 160Q276 172 262 184'}]},
 /* 6 · flower */
 {id:'flower',need:0,group:'free',title:{ar:'الوردة',en:'Flower'},vb:[400,300],
  regions:[...cScenery(0,[62,56,28],[326,70,44,17]),cRect('grass',0,232,400,68),cRect('stem',192,150,16,100),
   cPoly('leaf-l',192,230,126,198,150,226),cPoly('leaf-r',208,212,274,180,252,208),
   cCirc('petal-1',256,110,24),cCirc('petal-2',240,150,24),cCirc('petal-3',200,166,24),cCirc('petal-4',160,150,24),
   cCirc('petal-5',144,110,24),cCirc('petal-6',160,70,24),cCirc('petal-7',200,54,24),cCirc('petal-8',240,70,24),
   cCirc('center',200,110,27),cCirc('bug',322,264,15)],
  lines:[]}
];
