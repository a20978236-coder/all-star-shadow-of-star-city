/* Your own hero: a body you can shape, a skin you can paint anywhere, and blocks you can put anywhere.
   A picture can be turned into all three: its colours go on the body, and everything that sticks out (hair, ears, capes, tails) becomes blocks. */
(function(){
'use strict';
const AW=704,AH=512,FD=4,sin=Math.sin,cos=Math.cos,clamp=(v,a,b)=>v<a?a:v>b?b:v,lerp=(a,b,t)=>a+(b-a)*t;
/* ------------------------------------------------ the body: normalised, facing +x, +z is the hero's right hand (left in a picture) */
/* face order: 0 front, 1 back, 2 right (+z), 3 left (-z), 4 top, 5 bottom */
const isl=[];let sx=0,sy=0,sh=0;
const HIP=2.24,RY={0:0,1:.35,2:1.85};
/* where each bone rests, measured from the hips: [y, z] */
const REST=(()=>{const o={0:[0,0],1:[.35,0],2:[1.85,0]};for(const[g,u,f,t,s,a]of[[-1,3,4,7,8,11],[1,5,6,9,10,12]]){o[u]=[1.53,g*1.2];o[f]=[.61,g*1.2];o[t]=[-.05,g*.46];o[s]=[-1.17,g*.46];o[a]=[-2.29,g*.46];}return o;})();
const PX=(-(-3.2)),PROJ={x0:-3.2,x1:3.2,y0:-2.70,y1:4.10,w:204,h:217};PROJ.k=PROJ.w/6.4;
const RECT={};
(()=>{const want=[];const add=(n,w,h)=>want.push([n,w,h]);
 add('P',PROJ.w,PROJ.h);add('B',PROJ.w,PROJ.h);add('H',212,164);
 add('head0',100,100);add('head1',60,60);add('head2',60,60);add('head3',60,60);add('head4',52,52);add('head5',24,24);add('neck',28,14);
 add('tor0',96,98);add('tor1',96,98);add('tor2',44,98);add('tor3',44,98);add('tor4',40,24);add('tor5',30,20);
 for(const s of['r','l']){for(const f of[0,1,2,3]){add('ua'+s+f,34,44);add('fa'+s+f,30,40);add('ha'+s+f,20,22);add('th'+s+f,36,54);add('sn'+s+f,34,48);}add('ua'+s+4,16,16);add('ha'+s+5,14,14);add('ft'+s+0,36,18);add('ft'+s+1,30,16);add('ft'+s+2,46,18);add('ft'+s+3,46,18);add('ft'+s+4,36,46);add('ft'+s+5,18,22);}
 want.sort((a,b)=>b[2]-a[2]||b[1]-a[1]);const free=[{x:0,y:0,w:AW,h:AH}];
 for(const[n,w,h]of want){const W=w+4,H=h+4;let b=-1,bs=1e9;free.forEach((f,i)=>{if(f.w>=W&&f.h>=H){const s=Math.min(f.w-W,f.h-H);if(s<bs){bs=s;b=i;}}});if(b<0)throw new Error('atlas '+n);const f=free.splice(b,1)[0];RECT[n]=[f.x+2,f.y+2,w,h];if(f.w-W>f.h-H){free.push({x:f.x+W,y:f.y,w:f.w-W,h:f.h},{x:f.x,y:f.y+H,w:W,h:f.h-H});}else{free.push({x:f.x,y:f.y+H,w:f.w,h:f.h-H},{x:f.x+W,y:f.y,w:f.w-W,h:H});}}})();
/* picture layers for blocks: P all of it from the front, H the head up close, F the face itself, B what is behind */
const REG_={P:[RECT.P,PROJ.x0,PROJ.y1,PROJ.k,PROJ.k],B:[RECT.B,PROJ.x0,PROJ.y1,PROJ.k,PROJ.k],H:[RECT.H,-1.65,4.10,212/3.3,164/2.55],F:[RECT.head0,-.59,3.19,RECT.head0[2]/1.18,RECT.head0[3]/1.2]};
const layer=(o,a,s)=>{const B=o.B;if(a===0&&s<0||a===2||B.j===2)return'B';if(B.j===3)return'F';return o.b===2&&Math.abs(B.p[2])+B.h[2]<1.62&&B.p[1]-B.h[1]>-.27&&B.p[1]+B.h[1]<2.24?'H':'P';};
/* parts: bone, centre, half size, bevel, material, and which slice of its picture each face shows [island, v0, v1] */
const all=n=>[0,1,2,3].map(i=>[n+i,0,1]);
const PARTS=[
 {k:'head',n:'Head',b:2,c:[0,.74,0],h:[.59,.60,.59],bv:.12,m:'skin',f:[...all('head'),['head4',0,1],['head5',0,1]]},
 {k:'neck',n:'Neck',b:1,c:[0,1.55,0],h:[.24,.18,.25],bv:.05,m:'skin',f:[0,1,2,3,4,5].map(()=>['neck',0,1])},
 {k:'chest',n:'Chest',b:1,c:[0,1.05,0],h:[.55,.47,.93],bv:.12,m:'cloth',f:[...[0,1,2,3].map(i=>['tor'+i,0,.4105]),['tor4',0,1],['tor5',0,1]]},
 {k:'waist',n:'Waist',b:1,c:[0,.31,0],h:[.52,.33,.86],bv:.07,m:'cloth',f:[...[0,1,2,3].map(i=>['tor'+i,.384,.6725]),['tor5',0,1],['tor5',0,1]]},
 {k:'hips',n:'Hips',b:0,c:[0,0,0],h:[.51,.42,.88],bv:.10,m:'cloth',f:[...[0,1,2,3].map(i=>['tor'+i,.633,1]),['tor5',0,1],['tor5',0,1]]}];
for(const[s,g,u,f,t,h,a]of[['r',1,5,6,9,10,12],['l',-1,3,4,7,8,11]]){const N=s==='r'?'Right ':'Left ';PARTS.push(
 {k:'ua'+s,n:N+'upper arm',b:u,s:g,c:[0,-.42,0],h:[.38,.52,.38],bv:.09,m:'cloth',f:[...all('ua'+s),['ua'+s+4,0,1],['ua'+s+4,0,1]]},
 {k:'fa'+s,n:N+'forearm',b:f,s:g,c:[0,-.39,0],h:[.34,.48,.34],bv:.08,m:'cloth',f:[...all('fa'+s),['ha'+s+5,0,1],['ha'+s+5,0,1]]},
 {k:'ha'+s,n:N+'hand',b:f,s:g,c:[0,-.95,0],h:[.24,.24,.25],bv:.07,m:'skin',f:[...all('ha'+s),['ha'+s+5,0,1],['ha'+s+5,0,1]]},
 {k:'th'+s,n:N+'thigh',b:t,s:g,c:[0,-.52,0],h:[.42,.66,.42],bv:.09,m:'cloth',f:[...all('th'+s),['ft'+s+5,0,1],['ft'+s+5,0,1]]},
 {k:'sn'+s,n:N+'shin',b:h,s:g,c:[0,-.46,0],h:[.38,.56,.38],bv:.09,m:'cloth',f:[...all('sn'+s),['ft'+s+5,0,1],['ft'+s+5,0,1]]},
 {k:'ft'+s,n:N+'foot',b:a,s:g,c:[.17,-.05,0],h:[.60,.26,.39],bv:.09,m:'lea',f:[0,1,2,3,4,5].map(i=>['ft'+s+i,0,1])});}
const PART={};PARTS.forEach((p,i)=>{p.i=i;PART[p.k]=p;});
const MIR={r:'l',l:'r'},mirK=k=>/^(ua|fa|ha|th|sn|ft)[rl]/.test(k)?k.slice(0,2)+MIR[k[2]]+k.slice(3):k;
const MIRB={3:5,5:3,4:6,6:4,7:9,9:7,8:10,10:8,11:12,12:11,0:0,1:1,2:2};
const MATS={skin:[12,.46,0,1.5],cloth:[6,.52,0,1.6],lea:[7,.42,0,1.3],hair:[11,.38,0,1.7],pla:[5,.36,.10,.9]};
/* ------------------------------------------------ shape sliders: [key, name, min, max, group] */
const SHAPE=[['sc','Height',.72,1.28,'Whole body'],['hw','Head width',.65,1.7,'Head'],['hh','Head height',.65,1.7,'Head'],['hd','Head depth',.65,1.6,'Head'],['nk','Neck length',0,.55,'Head'],['tw','Shoulders and chest',.6,1.6,'Body'],['ww','Waist',.5,1.7,'Body'],['pw','Hips',.55,1.6,'Body'],['td','Body depth',.6,1.7,'Body'],['tl','Body length',.72,1.4,'Body'],['aw','Arm thickness',.55,1.8,'Arms and hands'],['al','Arm length',.75,1.35,'Arms and hands'],['hs','Hand size',.6,2,'Arms and hands'],['lw','Leg thickness',.55,1.6,'Legs and feet'],['ll','Leg length',.65,1.45,'Legs and feet'],['fs','Foot size',.6,1.7,'Legs and feet']];
const PR0={};for(const s of SHAPE)PR0[s[0]]=s[0]==='nk'?0:1;
/* how much each bone's things grow: [x, y, z] */
function scl(p){const o={0:[p.td,1,p.pw],1:[p.td,p.tl,p.tw],2:[p.hd,p.hh,p.hw]};for(const i of[3,5])o[i]=[p.aw,p.al,p.aw];for(const i of[4,6])o[i]=[p.aw,p.al,p.aw];for(const i of[7,9,8,10])o[i]=[p.lw,p.ll,p.lw];for(const i of[11,12])o[i]=[p.fs,Math.sqrt(p.fs),p.fs];return o;}
const fkOf=p=>({td:p.td,tw:p.tw,tl:p.tl,nk:p.nk,sw:(.93*p.tw+.38*p.aw-.11)/1.2,al:p.al,ll:p.ll,pw:p.pw,hk:(.05+2.24*p.ll+.31*Math.sqrt(p.fs))/2.6});
/* ------------------------------------------------ a design */
const srgb=v=>Math.pow(clamp(v,0,1),1/2.2),lin=v=>Math.pow(clamp(v,0,1),2.2),hex=c=>'#'+c.map(v=>Math.round(clamp(v,0,1)*255).toString(16).padStart(2,'0')).join(''),unhex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255);
function cv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
function blank(){const D={id:'',n:'',k:0,t:0,c1:[.27,.89,1],c2:[.55,.75,1],pr:{...PR0},base:1,bx:[],cp:null,lk:'',pn:'',rc:null,pw:null,wd:null,cv:cv(AW,AH),fv:cv(AW/FD,AH/FD)};D.g=D.cv.getContext('2d',{willReadFrequently:true});D.fg=D.fv.getContext('2d',{willReadFrequently:true});wipe(D);return D;}
/* a plain, unpainted body */
function wipe(D){const g=D.g;g.fillStyle='#b9bed0';g.fillRect(0,0,AW,AH);D.fg.fillStyle='#000';D.fg.fillRect(0,0,AW/FD,AH/FD);}
/* a block: b bone, p centre, r turn in degrees [x,y,z], h half size, c colour (sRGB 0..1), f finish 0 matte 1 shiny 2 metal 3 glow, j 1 when its colour comes from the picture layer */
const D2R=Math.PI/180;
const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qx=(x,y,z,a)=>{const s=sin(a*D2R/2);return[x*s,y*s,z*s,cos(a*D2R/2)];},qe=r=>qm(qx(0,1,0,r[1]),qm(qx(0,0,1,r[2]),qx(1,0,0,r[0])));
const qr=(q,v)=>{const x=q[0],y=q[1],z=q[2],w=q[3],a=y*v[2]-z*v[1]+w*v[0],b=z*v[0]-x*v[2]+w*v[1],c=x*v[1]-y*v[0]+w*v[2];return[v[0]+2*(y*c-z*b),v[1]+2*(z*a-x*c),v[2]+2*(x*b-y*a)];};
/* every box to draw or to touch, with the shape sliders applied */
function solids(D){const S=scl(D.pr),p=D.pr,o=[];if(D.base)for(const P of PARTS){const s=S[P.b];let c=P.c.map((v,i)=>v*s[i]),h=P.h.map((v,i)=>v*s[i]);
  if(P.k==='waist'){h[2]=P.h[2]*p.ww;}if(P.k==='hips')h[2]=P.h[2]*p.pw;if(P.k==='neck'){const e=p.nk;h=[P.h[0]*Math.sqrt(p.td),P.h[1]+e*.5,P.h[2]*Math.min(1.3,Math.sqrt(p.tw))];c=[0,1.5*p.tl+.05+e*.5,0];}
  if(P.k.startsWith('ha')){const q=p.hs;h=P.h.map(v=>v*q);c=[0,-.95*p.al+(q-1)*-.10,0];}
  if(P.k.startsWith('fa')){h[1]=.48*p.al;}
  o.push({P,b:P.b,c,h,q:[0,0,0,1],bv:P.bv*Math.min(1.2,Math.min(...h)/.3)});}
 D.bx.forEach((B,i)=>{const s=S[B.b],rot=B.r&&(B.r[0]||B.r[1]||B.r[2]),g=rot?Math.cbrt(s[0]*s[1]*s[2]):0;o.push({B,i,b:B.b,c:B.p.map((v,k)=>v*s[k]),h:B.h.map((v,k)=>Math.max(.004,v*(rot?g:s[k]))),q:rot?qe(B.r):[0,0,0,1],bv:B.j||Math.min(...B.h)<.034?0:/* thin plates have plain edges */Math.min(B.m?.12:.07,Math.min(...B.h)*.28)});});return o;}
/* where on the skin a point of a box is. a: axis, s: side, p: point in the box, unscaled 0..1 inside */
function faceUV(o,a,s,p){const h=o.h,z=(p[2]/h[2]),y=p[1]/h[1],x=p[0]/h[0];
 if(o.P){const i=a===0?(s>0?0:1):a===2?(s>0?2:3):s>0?4:5,[n,v0,v1]=o.P.f[i],R=RECT[n];let u,v;if(i===0)u=(1-z)/2;else if(i===1)u=(1+z)/2;else if(i===2)u=(1+x)/2;else if(i===3)u=(1-x)/2;else u=(1-z)/2;v=i<4?(1-y)/2:i===4?(1+x)/2:(1-x)/2;v=v0+(v1-v0)*v;return[(R[0]+.5+u*(R[2]-1))/AW,(R[1]+.5+v*(R[3]-1))/AH];}
 if(o.B.j){const r=REST[o.b],B=o.B,ins=a===0?.02:Math.min(.13,.02+Math.max(0,(a===2?B.h[2]:B.h[1])-.05));let zz=B.p[2]+clamp(z*B.h[2],-B.h[2]+ins,B.h[2]-ins),yy=B.p[1]+clamp(y*B.h[1],-B.h[1]+ins,B.h[1]-ins);let X=-(zz+r[1]);const Y=yy+r[0];if(a===2){/* round the side: keep reading the hair or cloth inwards, so it does not smear */const e=-(B.p[2]+B.h[2]*s+r[1]),k=Math.max(.03,(B.h[0]*(1-x))*.75);X=e-Math.sign(e||1)*Math.min(k,Math.abs(e)*.95);}const[R,x0,y1,kx,ky]=REG_[layer(o,a,s)];return[(R[0]+clamp((X-x0)*kx,.6,R[2]-.6))/AW,(R[1]+clamp((y1-Y)*ky,.6,R[3]-.6))/AH];}
 return null;}
/* ------------------------------------------------ mesh data: positions, normals, colours, materials, and skin coordinates */
function mesh(D){const P=[],N=[],C=[],M=[],B=[],TT=[],UV=[],A=[],I=[];
 for(const o of solids(D)){const h=o.h,bv=Math.min(o.bv,h[0]*.9,h[1]*.9,h[2]*.9),q=o.q,col=o.B?o.B.c.map(lin):[.5,.5,.5],f=o.B?o.B.f:0,mt=o.B?o.B.j?MATS.hair:o.B.m?[0,MATS.cloth,MATS.hair,MATS.skin][o.B.m]:MATS.pla:MATS[o.P.m],tt=[mt[0],f===1?.14:f===2?.20:o.B&&!o.B.j?.62:mt[1],f===2?1:mt[2],mt[3]],so=(o.c[1]*3.1+o.c[2]*5.7)%1,rot=q[3]!==1,soft=o.B&&o.B.j;
  const push=(p,n,ua,us)=>{const w=rot?qr(q,p):p;let m=rot?qr(q,n):n;if(soft){const rx=w[0]+o.c[0],ry=o.b===2?w[1]+o.c[1]-.74*D.pr.hh:0,rz=w[2]+o.c[2],l=Math.hypot(rx,ry,rz)||1;m=[m[0]*.38+rx/l*.62,m[1]*.38+ry/l*.62+(o.b===2?0:.05),m[2]*.38+rz/l*.62];const k=Math.hypot(m[0],m[1],m[2])||1;m=[m[0]/k,m[1]/k,m[2]/k];}P.push(w[0]+o.c[0],w[1]+o.c[1],w[2]+o.c[2]);N.push(...m);C.push(...col);TT.push(...tt);const ax=Math.abs(n[0])>.5?0:Math.abs(n[1])>.5?1:2;UV.push((ax===0?p[2]:p[0])+so,(ax===1?p[2]:p[1])+so*.7);const g=f===3&&!(o.B&&o.B.j);M.push(g?1:0,g?1.7:0,o.P||o.B&&o.B.j?5:2);B.push(o.b);const e=faceUV(o,ua,us,p);if(e)A.push(e[0],e[1]);else A.push(-1,-1);return P.length/3-1;};
  const tri=(i,j,k,n)=>{const e=(a,b,c)=>P[a*3+c]-P[b*3+c],u=[e(j,i,0),e(j,i,1),e(j,i,2)],v=[e(k,i,0),e(k,i,1),e(k,i,2)],c=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];c[0]*n[0]+c[1]*n[1]+c[2]*n[2]>0?I.push(i,j,k):I.push(i,k,j);};
  const vert=(a,t)=>{const p=[0,0,0],n=[0,0,0];for(let k=0;k<3;k++)p[k]=(k===a?h[k]:h[k]-bv)*t[k];n[a]=t[a];return[p,n];},S=[1,-1],wn=n=>rot?qr(q,n):n;
  for(let a=0;a<3;a++)for(const s of S){const u=(a+1)%3,w=(a+2)%3,g=(i,j)=>{const t=[0,0,0];t[a]=s;t[u]=i;t[w]=j;const[p,n]=vert(a,t);return push(p,n,a,s);};const n=[0,0,0];n[a]=s;const x=[g(1,1),g(-1,1),g(-1,-1),g(1,-1)],nn=wn(n);tri(x[0],x[1],x[2],nn);tri(x[0],x[2],x[3],nn);}
  if(bv>.004){for(let a=0;a<3;a++){const u=(a+1)%3,w=(a+2)%3,lead=u===0||w===0?0:2;for(const i of S)for(const j of S){const g=(f,s)=>{const t=[0,0,0];t[a]=s;t[u]=i;t[w]=j;const[p,n]=vert(f,t);return push(p,n,lead,t[lead]);};const n=[0,0,0];n[u]=i;n[w]=j;const nn=wn(n),x=[g(u,1),g(w,1),g(w,-1),g(u,-1)];tri(x[0],x[1],x[2],nn);tri(x[0],x[2],x[3],nn);}}
   for(const i of S)for(const j of S)for(const k of S){const t=[i,j,k],x=[0,1,2].map(a=>{const[p,n]=vert(a,t);return push(p,n,0,i);});tri(x[0],x[1],x[2],wn(t));}}}
 return{P,N,C,M,B,TT,UV,A,I};}
/* ------------------------------------------------ touch: a ray (in the space of each bone) against every box */
function pick(D,o,d,bone,only){let best=null;const L=solids(D);for(const s of L){if(only&&!only(s))continue;const T=bone(s.b);if(!T)continue;const iq=[-T.q[0],-T.q[1],-T.q[2],T.q[3]];let a=qr(iq,o.map((v,i)=>v-T.p[i])).map(v=>v/T.s),b=qr(iq,d).map(v=>v/T.s);a=a.map((v,i)=>v-s.c[i]);if(s.q[3]!==1){const j=[-s.q[0],-s.q[1],-s.q[2],s.q[3]];a=qr(j,a);b=qr(j,b);}
  let t0=-1e9,t1=1e9,ax=-1,sg=0;for(let i=0;i<3;i++){if(Math.abs(b[i])<1e-9){if(Math.abs(a[i])>s.h[i]){t0=1e9;break;}continue;}let u=(-s.h[i]-a[i])/b[i],v=(s.h[i]-a[i])/b[i],g=-1;if(u>v){const w=u;u=v;v=w;g=1;}if(u>t0){t0=u;ax=i;sg=g;}if(v<t1)t1=v;}if(t0>t1||t1<0||ax<0||t0<0)continue;if(!best||t0<best.t){const p=a.map((v,i)=>v+b[i]*t0);best={t:t0,s,a:ax,g:sg,p,uv:faceUV(s,ax,sg,p)};}}
 return best;}
/* ------------------------------------------------ save, send, load */
const enc=new TextEncoder(),dec=new TextDecoder();
const toBlob=(c,t,q)=>new Promise(r=>c.toBlob(r,t,q));
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8190)s+=String.fromCharCode.apply(null,u.subarray(i,i+8190));return btoa(s);},ub64=s=>{const a=atob(s),u=new Uint8Array(a.length);for(let i=0;i<a.length;i++)u[i]=a.charCodeAt(i);return u;};
function hash(u){let a=0x811c9dc5,b=0x9e3779b9;for(let i=0;i<u.length;i++){a=Math.imul(a^u[i],16777619)>>>0;b=Math.imul(b^(u[i]+i),2246822519)>>>0;b=(b<<13|b>>>19)>>>0;}return'u'+a.toString(36).padStart(7,'0')+b.toString(36).padStart(7,'0');}
const isId=s=>typeof s==='string'&&/^u[0-9a-z]{14}$/.test(s);
const cl8=v=>clamp(Math.round(v),0,255);
async function pack(D){const h={v:1,n:D.n,k:D.k,t:D.t,c1:D.c1.map(v=>+v.toFixed(3)),c2:D.c2.map(v=>+v.toFixed(3)),pr:SHAPE.map(s=>+D.pr[s[0]].toFixed(3)),base:D.base,cp:D.cp,lk:D.lk||undefined,pn:D.pn||undefined,pw:D.pw?window.POWER.strip(D.pw):undefined,wd:D.wd||undefined,rc:D.rc?window.FORGE.strip(D.rc):undefined,nb:D.bx.length};
 const hd=enc.encode(JSON.stringify(h)),bb=new Uint8Array(D.bx.length*20),dv=new DataView(bb.buffer);D.bx.forEach((B,i)=>{const o=i*20;bb[o]=B.b;bb[o+1]=B.f|B.j<<4|(B.m||0)<<6;for(let k=0;k<3;k++){dv.setInt16(o+2+k*2,clamp(Math.round(B.p[k]*2000),-32000,32000),true);dv.setUint16(o+8+k*2,clamp(Math.round(B.h[k]*4000),1,65000),true);bb[o+14+k]=((Math.round((B.r?B.r[k]:0)/1.5)%240)+240)%240;bb[o+17+k]=cl8(B.c[k]*255);}});
 const J=new Uint8Array(await(await toBlob(D.cv,'image/jpeg',.88)).arrayBuffer());let F=new Uint8Array(0);{const d=D.fg.getImageData(0,0,AW/FD,AH/FD).data;let any=0;for(let i=0;i<d.length;i+=4)if(d[i]|d[i+1]|d[i+2]){any=1;break;}if(any)F=new Uint8Array(await(await toBlob(D.fv,'image/png')).arrayBuffer());}
 const out=new Uint8Array(20+hd.length+bb.length+J.length+F.length),d=new DataView(out.buffer);out.set([67,67,72,49]);d.setUint32(4,hd.length,true);d.setUint32(8,bb.length,true);d.setUint32(12,J.length,true);d.setUint32(16,F.length,true);let o=20;for(const x of[hd,bb,J,F]){out.set(x,o);o+=x.length;}return out;}
const MAXB=1600;
async function unpack(u){if(u.length<24||u.length>460000||u[0]!==67||u[1]!==67||u[2]!==72||u[3]!==49)return null;const d=new DataView(u.buffer,u.byteOffset,u.byteLength),L=[4,8,12,16].map(i=>d.getUint32(i,true));if(20+L[0]+L[1]+L[2]+L[3]!==u.length||L[0]>30000||L[1]%20||L[1]/20>MAXB)return null;let o=20;const cut=n=>{const x=u.subarray(o,o+n);o+=n;return x;};let h;try{h=JSON.parse(dec.decode(cut(L[0])));}catch(e){return null;}
 const D=blank(),nm=(v,a,b,q)=>typeof v==='number'&&isFinite(v)?clamp(v,a,b):q,c3=(c,q)=>Array.isArray(c)&&c.length===3?c.map((v,i)=>nm(v,0,1,q[i])):q;D.n=String(h.n||'').replace(/[^\p{L}\p{N} _.-]/gu,'').trim().slice(0,14);D.pn=String(h.pn||'').replace(/[^\p{L}\p{N} !'_.-]/gu,'').trim().slice(0,20);D.k=nm(h.k,0,6,0)|0;if(h.rc&&typeof h.rc==='object')D.rc=window.FORGE.norm(h.rc);if(h.pw&&typeof h.pw==='object'){D.pw=window.POWER.norm(h.pw);if(D.pw)D.k=0;}if(h.wd&&typeof h.wd==='object')D.wd=window.GWORLD.norm(h.wd);D.t=nm(h.t,0,5,0)|0;D.c1=c3(h.c1,D.c1);D.c2=c3(h.c2,D.c2);if(Array.isArray(h.pr))SHAPE.forEach((s,i)=>{D.pr[s[0]]=nm(h.pr[i],s[2],s[3],D.pr[s[0]]);});D.base=h.base?1:0;if(h.cp&&Array.isArray(h.cp)&&h.cp.length>=3)D.cp=[0,1,2].map(i=>c3(h.cp[i],[.5,.5,.5]));if(typeof h.lk==='string'&&window.LOOKS.parse(h.lk))D.lk=h.lk;
 const bb=cut(L[1]),dv=new DataView(bb.buffer,bb.byteOffset,bb.byteLength);for(let i=0;i<L[1]/20;i++){const q=i*20;D.bx.push({b:Math.min(12,bb[q]),f:bb[q+1]&3,j:bb[q+1]>>4&3,m:bb[q+1]>>6,p:[0,1,2].map(k=>dv.getInt16(q+2+k*2,true)/2000).map(v=>clamp(v,-7,7)),h:[0,1,2].map(k=>clamp(dv.getUint16(q+8+k*2,true)/4000,.004,4)),r:[0,1,2].map(k=>{const v=bb[q+14+k]*1.5;return v>180?v-360:v;}),c:[0,1,2].map(k=>bb[q+17+k]/255)});}
 const img=async(b,t,g,w,hh)=>{const url=URL.createObjectURL(new Blob([b],{type:t}));try{await new Promise((res,rej)=>{const m=new Image();m.onload=()=>{if(m.width>1400||m.height>1400){rej();return;}g.drawImage(m,0,0,w,hh);res();};m.onerror=rej;m.src=url;});}finally{URL.revokeObjectURL(url);}};
 try{const J=cut(L[2]);if(J.length)await img(J.slice(),'image/jpeg',D.g,AW,AH);const F=cut(L[3]);if(F.length)await img(F.slice(),'image/png',D.fg,AW/FD,AH/FD);}catch(e){return null;}
 D.id=hash(u);D.raw=u;return D;}
/* the made heroes this game knows about */
const REG=new Map(),wait=new Map();
const get=id=>REG.get(id)||null;
async function learn(u,id){const D=await unpack(u);if(!D||id&&D.id!==id)return null;if(!REG.has(D.id))REG.set(D.id,D);const f=wait.get(D.id);wait.delete(D.id);if(f)for(const q of f)q(D);if(api.onReady)api.onReady(D);return REG.get(D.id);}
const KEY='crew.hero.';
const store=(id,u)=>{try{localStorage.setItem(KEY+id,b64(u));return true;}catch(e){return false;}},fetchS=async id=>{if(REG.has(id))return REG.get(id);let s=null;try{s=localStorage.getItem(KEY+id);}catch(e){}return s?learn(ub64(s),id):null;},forget=id=>{try{localStorage.removeItem(KEY+id);}catch(e){}};
async function seal(D){const u=await pack(D),id=hash(u);if(!REG.has(id)){const E=await unpack(u);if(!E)return null;REG.set(id,E);}return{id,u};}
/* an old hero, made from the first creator, becomes blocks you can change */
function fromLook(code){const LK=window.LOOKS,L=LK.parse(code);if(!L)return null;const D=blank();D.base=0;D.lk=code;D.k=L.kit;D.t=L.trv;const c=LK.AURA[L.au];D.c1=c.map(v=>srgb(v/1.25));D.c2=D.c1.map((v,i)=>v*.55+[.75,.95,1][i]*.45);D.pr.sc=[.86,.94,1.02][L.tall]/.94;
 const eul=q=>{const[x,y,z,w]=q;/* turn order y, z, x */const m10=2*(x*y+w*z),m00=1-2*(y*y+z*z),m20=2*(x*z-w*y),m11=1-2*(x*x+z*z),m12=2*(y*z-w*x);return[Math.atan2(-m12,m11)/D2R,Math.atan2(-m20,m00)/D2R,Math.asin(clamp(m10,-1,1))/D2R];};
 for(const m of LK.model(L)){const c=[m[12],m[13],m[14]],e=Math.max(1,...c),f=m[15]===3?3:m.bm&&m.bm[3]>.5?2:0;D.bx.push({b:m[0],p:[m[1],m[2],m[3]],r:eul([m[4],m[5],m[6],m[7]]),h:[m[8],m[9],m[10]],c:c.map(v=>srgb(v/e)),f,j:0});}return D;}
/* a small picture for the buttons: the front of the head with its hair */
function pic(D){const c=cv(120,120),g=c.getContext('2d'),bg=g.createRadialGradient(60,50,8,60,60,84);bg.addColorStop(0,hex(D.c1.map(v=>v*.8)));bg.addColorStop(1,'#0b0a24');g.fillStyle=bg;g.fillRect(0,0,120,120);if(D.lk&&!D.base){const m=new Image();return window.LOOKS.pic(window.LOOKS.parse(D.lk));}
 const S=scl(D.pr),k=38,L=solids(D).filter(o=>o.b===2||o.b===1).sort((a,b)=>(a.c[0]+a.h[0]+(a.b===2?.01:-3))-(b.c[0]+b.h[0]+(b.b===2?.01:-3)));for(const o of L){const y0=o.b===2?0:-1.5*D.pr.tl-D.pr.nk,cx=60-o.c[2]*k,cy=72-(o.c[1]+y0-.62)*k;g.save();g.translate(cx,cy);const w=o.h[2]*k,h=o.h[1]*k;if(o.q[3]!==1){const u=qr(o.q,[0,1,0]);g.rotate(Math.atan2(-u[2],u[1]));}const a=faceUV(o,0,1,[o.h[0],o.h[1],o.h[2]]),b=faceUV(o,0,1,[o.h[0],-o.h[1],-o.h[2]]);if(a)g.drawImage(D.cv,a[0]*AW,a[1]*AH,Math.max(1,(b[0]-a[0])*AW),Math.max(1,(b[1]-a[1])*AH),-w,-h,w*2+.4,h*2+.4);else{g.fillStyle=hex(o.B.c);g.fillRect(-w,-h,w*2,h*2);}g.restore();}
 return c.toDataURL('image/jpeg',.86);}
const api=window.DESIGN={REG_,layer,AW,AH,FD,RECT,PROJ,PARTS,PART,SHAPE,PR0,REST,MIRB,mirK,blank,wipe,solids,faceUV,mesh,pick,scl,fkOf,pack,unpack,learn,get,REG,store,load:fetchS,forget,seal,fromLook,isId,pic,hex,unhex,lin,srgb,b64,ub64,qe,qr,qm,cv,onReady:null,MAXB};
})();
