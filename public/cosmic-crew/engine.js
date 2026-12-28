/* All-Star engine: the videos' sky, light, wet ground, bloom, blocky bodies, cape and effects. */
window.makeEngine=function(T,canvas){
'use strict';
const V3=T.Vector3,clamp=(x,a,b)=>x<a?a:x>b?b:x,lerp=(a,b,t)=>a+(b-a)*t;
const ren=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance',stencil:false,depth:true});
ren.autoClear=false;ren.outputColorSpace=T.LinearSRGBColorSpace;ren.toneMapping=T.NoToneMapping;
const scene=new T.Scene();scene.matrixWorldAutoUpdate=false;
const cam=new T.PerspectiveCamera(60,1,.35,3400);cam.matrixWorldAutoUpdate=true;
const U={uSun:{value:new V3(.16,.60,.78).normalize()},uMoon:{value:new V3(.10,.30,.95).normalize()},uT:{value:0},uDusk:{value:.5},uEcl:{value:0},uAmb:{value:1},
 uShadow:{value:null},uSM:{value:new T.Matrix4()},uSon:{value:1},uPL:{value:Array.from({length:6},()=>new T.Vector4(0,-999,0,1))},uPC:{value:Array.from({length:6},()=>new V3())},
 uRefl:{value:null},uRM:{value:new T.Matrix4()},uRon:{value:0},uEye:{value:new V3()},uPx:{value:.001},uTex:{value:null},uEnv:{value:null},uEnvOn:{value:0},uDet:{value:1},uEnvP:{value:new V3()},
 uHz:{value:new V3()},uMd:{value:new V3()},uZn:{value:new V3()},uLow:{value:new V3()},uSunC:{value:new V3(1,1,1.8)},uAmbG:{value:new V3()},uAmbS:{value:new V3()},uFill:{value:new V3()},uRim:{value:new V3()},uGlowC:{value:new V3()},uCl1:{value:new V3()},uCl2:{value:new V3()},uClS:{value:new V3()},uDiscC:{value:new V3()},uStars:{value:1},uClA:{value:1},uSunD:{value:0},uFog:{value:560},
 uWR:{value:null},uWM:{value:new T.Matrix4()},uWP:{value:new T.Vector4(0,0,0,0)},uWon:{value:0},uHub:{value:new T.Vector2(0,860)}};
/* ------------------------------------------------ shared GLSL (ported from the video renderer) */
const G_HASH=`
float hsh(vec2 p,float k){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)+k*.1371);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(hsh(i,0.),hsh(i+vec2(1,0),0.),f.x),mix(hsh(i+vec2(0,1),0.),hsh(i+vec2(1,1),0.),f.x),f.y);}
#define ss smoothstep
`;
const G_SKY=G_HASH+`
uniform vec3 uSun,uMoon,uHz,uMd,uZn,uLow,uGlowC,uCl1,uCl2,uClS,uDiscC;uniform float uT,uDusk,uEcl,uStars,uClA,uSunD,uFog;
vec3 skyb(vec3 d,out float an){float t=clamp(d.y,-1.,1.);vec3 hz=uHz,md=uMd,zn=uZn;
 if(uEcl>0.){float k=1.-.80*uEcl;hz=mix(hz,vec3(.10,.035,.17),.8*uEcl);md*=k;zn*=k;}
 vec3 c=t<0.?mix(hz,uLow*(1.-.6*uEcl),ss(0.,.42,-t)):mix(mix(hz,md,ss(0.,.30,t)),zn,ss(.2,.95,t));an=acos(clamp(dot(d,uMoon),-1.,1.));return c+uGlowC*(1.-.9*uEcl)*exp(-an*3.4);}
vec3 skyc(vec3 d,bool stars){float an;vec3 c=skyb(d,an);const float R=.185;vec3 mx=normalize(cross(vec3(0,1,0),uMoon)),my=cross(uMoon,mx);float disc=0.;
 if(stars&&uStars>.02&&(an>R||uSunD>.5)){vec2 s=vec2(atan(d.x,d.z),asin(clamp(d.y,-1.,1.)))*95.,i=floor(s);float h=hsh(i,1.);if(h>.984){vec2 o=s-i-.5;float b=ss(.42,.0,length(o));float w=hsh(i,4.);c+=mix(vec3(.7,.85,1.3),vec3(1.2,1.,.8),hsh(i,9.))*b*(.35+1.3*w*w*w)*ss(-.05,.25,abs(d.y))*(.7+.3*sin(uT*3.+h*900.))*uStars;}
  /* a soft band of nebula */float q=dot(d,normalize(vec3(.35,.55,.75)));float nb=exp(-q*q*9.)*(.35+.65*vn(d.xz*3.+d.y*2.+5.))*vn(d.zy*6.+9.);c+=mix(vec3(.10,.05,.26),vec3(.05,.10,.30),vn(d.xy*4.))*nb*1.5*uStars;}
 if(uSunD>.5){float k=1.-ss(.040,.052,an);c+=uDiscC*(k*5.+exp(-an*9.)*.55+exp(-an*30.)*1.2);}
 else if(an<R*1.02){float sr=sin(R);float x=dot(d,mx)/sr,y=dot(d,my)/sr,r2=x*x+y*y;disc=1.-ss(.985,1.,sqrt(r2));float zz=sqrt(max(0.,1.-r2));float n=vn(vec2(x*2.1+7.,y*2.1+3.))*.55+vn(vec2(x*4.7+1.,y*4.7+9.))*.28+vn(vec2(x*10.+14.,y*10.+20.))*.17;float mare=ss(.42,.62,n),cr=0.;
  for(int k=0;k<9;k++){float f=float(k);vec2 q0=vec2(hsh(vec2(f,3.),2.),hsh(vec2(f,5.),2.))*1.56-.78;float rr=.05+.10*hsh(vec2(f,7.),2.);float q=length(vec2(x,y)-q0)/rr;cr+=.20*ss(1.25,1.,q)*ss(.72,1.,q)-.12*(1.-ss(.6,.95,q));}
  vec3 mc=uDiscC*(1.02-.36*mare+cr)*(.80+.20*zz);c=mix(c,mc*1.12,disc);if(uEcl>0.){float ox=x-(1.-uEcl)*2.15;c=mix(c,vec3(.006,.002,.016),(1.-ss(.985,1.02,sqrt(ox*ox+y*y)))*disc);}}
 if(uEcl>.55&&an>R*.985&&an<R*4.5){float x=dot(d,mx),y=dot(d,my),q=ss(.55,1.,uEcl),a=atan(y,x),e=(an-R)/R,st=.55*vn(vec2(a*4.2+20.,uT*.35+3.))+.45*vn(vec2(a*11.+50.,uT*.6));float g=exp(-e*(5.6-3.4*st))*(.55+.9*st)+2.6*exp(-abs(e)*26.);c+=mix(vec3(1.15,.66,.17),vec3(.62,.20,1.25),ss(-.10,.10,x))*g*q*1.15;}
 if(d.y>0.){float k=1./(d.y+.12),x=d.x*k*.9+uT*.010,y=d.z*k*.9;float f=vn(vec2(x*1.3+40.,y*2.6+30.))*.55+vn(vec2(x*3.+49.,y*6.+30.))*.28+vn(vec2(x*7.+70.,y*13.+53.))*.17;float a=ss(.52,.80,f)*ss(0.,.10,d.y)*(1.-ss(.45,.8,d.y));
  vec3 cc=mix(mix(uCl1,uCl2,1.-ss(.05,.42,d.y)),uClS,exp(-max(an-R*.8,0.)*4.5))*(1.-.72*uEcl);c=mix(c,cc,a*(.62-.25*disc)*uClA);}
 return c;}
`;
const G_LIT=G_SKY+`
precision highp sampler2DShadow;
uniform sampler2DShadow uShadow;uniform mat4 uSM;uniform float uSon,uAmb;uniform vec3 uSunC,uAmbG,uAmbS,uFill,uRim,uEnvP;uniform vec4 uPL[6];uniform vec3 uPC[6];
float shadow(vec3 p,vec3 n){if(uSon<.5)return 1.;vec4 q=uSM*vec4(p+n*.12,1.);vec3 s=q.xyz*.5+.5;vec2 e=abs(q.xy);float m=max(e.x,e.y);if(m>.98||s.z>1.)return 1.;s.z-=.0011;const float t=1./1536.;
 float r=texture(uShadow,s+vec3(-t,-t,0))+texture(uShadow,s+vec3(t,-t,0))+texture(uShadow,s+vec3(-t,t,0))+texture(uShadow,s+vec3(t,t,0));return mix(r*.25,1.,ss(.85,.98,m));}
uniform mediump sampler2DArray uTex;uniform samplerCube uEnv;uniform float uEnvOn,uDet;
/* tangent-space bump from any uv, by screen derivatives */
vec3 bump(vec3 n,vec3 p,vec2 uv,vec2 nm){vec3 a=dFdx(p),b=dFdy(p);vec2 c=dFdx(uv),d=dFdy(uv);vec3 q=cross(b,n),r=cross(n,a);vec3 T=q*c.x+r*d.x,B=q*c.y+r*d.y;float k=inversesqrt(max(max(dot(T,T),dot(B,B)),1e-12));return normalize(n+T*k*nm.x+B*k*nm.y);}
vec4 tx(float layer,vec2 uv){return texture(uTex,vec3(uv,layer));}
vec2 brdf(float r,float nv){vec4 q=r*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04);float a=min(q.x*q.x,exp2(-9.28*nv))*q.x+q.y;return vec2(-1.04,1.04)*a+q.zw;}
/* what a surface sees around it: the live city probe, or the sky when that is off */
vec3 envc(vec3 r,float rough){float an;vec3 sk=skyb(r,an)+uDiscC*1.5*(1.-ss(uSunD>.5?.03:.14,.19+rough*.5,an))*(1.-rough)*(1.-.9*uEcl);if(uEnvOn<.5)return r.y<0.?sk*.35:sk;return textureLod(uEnv,r,rough*6.).rgb;}
/* the probe corrected for where the surface is, so street lights and roads line up in the glass */
vec3 envp(vec3 p,vec3 r,float rough){if(uEnvOn<.5)return envc(r,rough);vec3 o=p-uEnvP;const float RR=58.;float b=dot(o,r),c=dot(o,o)-RR*RR;if(c<0.){r=o+r*(-b+sqrt(b*b-c));}else r=r+o*.004;return textureLod(uEnv,normalize(r),rough*6.).rgb;}
float ggx(vec3 n,vec3 l,vec3 v,float a2,float nv){vec3 h=normalize(l+v);float nh=clamp(dot(n,h),0.,1.),nl=clamp(dot(n,l),0.,1.),d=nh*nh*(a2-1.)+1.;float vis=.5/mix(2.*nl*nv,nl+nv,sqrt(a2)+.0001);return min(a2/(d*d)*vis*nl,24.);}
vec3 lit(vec3 alb,vec3 n,vec3 p,vec3 vd,float flag,float rough,float metal,float ao){float nv=clamp(-dot(n,vd),.04,1.),nl=dot(n,uSun);vec3 sunC=uSunC*(1.-.72*uEcl);float sh=nl>0.?shadow(p,n):0.;nl=clamp(nl,0.,1.);
 rough=clamp(rough,.045,1.);float a2=rough*rough;a2*=a2;a2=max(a2,.0004);vec3 F0=mix(vec3(.04),min(alb*2.4+.10,vec3(1.)),metal),df=alb*(1.-metal*.72);
 float hy=n.y*.5+.5;vec3 amb=mix(uAmbG,uAmbS,hy);float fl=clamp(dot(n,normalize(vec3(-.35,.42,-.84)))*.8+.2,0.,1.);amb+=uFill*fl*(flag>2.5?.80:flag>1.5?1.1:.50);amb*=uAmb*(1.-.38*uEcl)*ao;
 vec3 c=df*(sunC*nl*sh+amb);if(nl>0.)c+=sunC*F0*ggx(n,uSun,-vd,a2,nv)*sh*.9;
 for(int i=0;i<6;i++){float r=uPL[i].w;vec3 d=uPL[i].xyz-p;float d2=dot(d,d);if(d2>r*r*4.)continue;float D=sqrt(d2)+1e-4;vec3 l=d/D;float w=dot(n,l)*.75+.25;if(w<=0.)continue;float at=r*r/(d2+r*r*.35)*.35*clamp(1.5-D/(r*2.),0.,1.);c+=(df+vec3(.004,.004,.006))*uPC[i]*w*at*ao;c+=uPC[i]*F0*ggx(n,l,-vd,max(a2,.004),nv)*at*.55;}
 vec2 ab=brdf(rough,nv);vec3 e=envc(reflect(vd,n),rough);c+=e*(F0*ab.x+ab.y)*(.35+.65*ao);
 if(flag>1.5){float fr=pow(1.-nv,2.8),bk=.35+.65*clamp(dot(n,uSun)*.6+.5,0.,1.);c+=uRim*fr*(flag>2.5?.50:.28)*bk*(.45+.55*hy);}
 return c;}
vec3 fogc(vec3 c,vec3 vd,float dist,float k){float f=1.-exp(-pow(dist/uFog,1.35));float an;vec3 s=skyb(normalize(vec3(vd.x,abs(vd.y)*.25,vd.z)),an);return mix(c,s*.97,f*k);}
`;
const QROT=`vec3 qrot(vec4 q,vec3 v){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}\n`;
/* ------------------------------------------------ materials */
const STAT_V=QROT+`attribute vec3 iP,iC;attribute vec4 iH,iQ,iM,iT;varying vec3 vW;varying vec3 vL;varying vec3 vN;flat varying vec4 vH,vQ,vM,vT;flat varying vec3 vC;
void main(){vec3 l=position*iH.xyz;vec3 p=iP+qrot(iQ,l);vW=p;vL=l;vN=normal;vH=iH;vQ=iQ;vM=iM;vC=iC;vT=iT;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const STAT_F=G_LIT+QROT+`uniform sampler2D uRefl,uWR;uniform mat4 uRM,uWM;uniform float uRon,uWon;uniform vec4 uWP;uniform vec2 uHub;
varying vec3 vW;varying vec3 vL;varying vec3 vN;flat varying vec4 vH,vQ,vM,vT;flat varying vec3 vC;
float grid(float x,float c,float w,float fw){float f=abs(x/c-floor(x/c+.5))*c;return (1.-ss(w-fw*.7,w+fw*.7,f))*clamp(1.6-fw*3./c,0.,1.);}
vec3 mirror(vec3 p,vec3 vd,vec3 n,float rough){if(uRon>.5){vec4 q=uRM*vec4(p,1.);vec2 uv=q.xy/q.w+n.xz*vec2(.10,.16);return textureLod(uRefl,clamp(uv,.002,.998),rough*7.).rgb;}vec3 r=reflect(vd,n);r.y=max(r.y,.02);return envc(normalize(r),rough);}
/* a little room behind every window */
vec3 room(vec2 f,vec3 rd,vec2 id,float sd){vec3 o=vec3(f*2.-1.,0.);rd.z=max(rd.z,.04);vec3 t=(vec3(sign(rd.xy),2.2)-o)/rd;float k=min(min(abs(t.x),abs(t.y)),t.z);vec3 h=o+rd*k;float l=length((h-vec3(0.,.92,1.1))*vec3(.8,1.,.8));vec3 c=vec3(.42+.95/(1.+l*l*1.6));if(t.z<=min(abs(t.x),abs(t.y))){float q=hsh(floor(vec2(h.x*2.5+2.5,1.))+id,sd);c*=mix(.42,1.,step(-1.+q*1.1,h.y));c*=1.-.25*step(.93,abs(h.x));}else if(abs(t.y)<abs(t.x)&&rd.y<0.)c*=.55;return c;}
void main(){vec3 vd=normalize(vW-cameraPosition);float dist=distance(vW,cameraPosition);float m=vM.x;vec3 alb=vC;
 if(m>2.5&&m<3.5){vec3 c=alb*vM.y;gl_FragColor=vec4(fogc(c,vd,dist,.6),1.);return;}
 if(m>16.5&&m<18.5){vec3 g=qrot(vQ,vN);vec3 c;
  if(m<17.5){vec2 p=abs(g.y)>.5?vW.xz:vec2(vW.x+vW.z,vW.y+uT*3.);vec2 w=vec2(vn(p*.11+uT*.10),vn(p*.13-uT*.08+7.))*3.;float a=vn(p*.22+w),b=vn(p*.7+w*1.7-uT*.15);float k=ss(.30,.78,a*.7+b*.3);float cr=1.-ss(.0,.10,abs(a-.52));c=mix(vec3(.10,.008,.006),vec3(1.15,.19,.025),k)+vec3(1.6,.62,.12)*cr*(.6+.4*b);c*=.85+.15*sin(uT*1.3+p.x*.2);}
  else{float u=abs(g.x)>.5?vW.z:vW.x;float a=vn(vec2(u*1.7,vW.y*.10+uT*2.4)),b=vn(vec2(u*5.5+9.,vW.y*.22+uT*4.6)),e=vn(vec2(u*.6,vW.y*.05+uT*1.3));float k=clamp(a*.75+b*.5+e*.3-.45,0.,1.);float an;c=vC*vM.y*(.35+.9*k)+mix(vec3(1.),vC*1.4,.35)*vM.y*pow(k,3.)*1.5;c*=mix(uSunC*.22+.35,vec3(1.),.45);float dn=ss(vL.y>0.?0.:0.,1.,-vL.y/vH.y);c=mix(c,skyb(vd,an),dn*dn*.75);}
  gl_FragColor=vec4(fogc(c,vd,dist,.7),1.);return;}
 vec3 fn=vN;float bv=vH.w;vec3 q=abs(vL)-(vH.xyz-bv);vec3 bn=vec3(q.x>0.?q.x*sign(vL.x):0.,q.y>0.?q.y*sign(vL.y):0.,q.z>0.?q.z*sign(vL.z):0.);vec3 ln=bv>.001&&dist<140.?normalize(mix(normalize(bn+fn*1e-4),fn,ss(60.,140.,dist))):fn;vec3 n=qrot(vQ,ln),gn=qrot(vQ,fn);
 float fw=length(fwidth(vW.xz))*.7+.0001;vec3 emi=vec3(0);float rough=vT.y,metal=vT.z,ao=1.,F=0.,pud=0.,layer=vT.x;vec2 uv=(abs(fn.x)>.5?vL.zy:abs(fn.y)>.5?vL.xz:vL.xy)*vT.w+vM.z*.137;bool up=gn.y>.7;float ns=.8;
 float wfu=vW.x/3.6,wfy=vW.y/4.4;if(abs(gn.x)>.5)wfu=vW.z/3.6;float eu0=fwidth(wfu),ev0=fwidth(wfy);
 float win=0.,frm=0.,gls=0.;vec2 pid=vec2(0);
 if(m>1.5&&m<2.5){if(abs(gn.y)<.5){vec2 id=floor(vec2(wfu,wfy)),f=vec2(wfu,wfy)-id;float eu=eu0*.7+.004,ev=ev0*.7+.004;float b=fract(vM.z*.317),gw=step(.66,b);vec4 wb=mix(vec4(.14,.86,.2,.84),vec4(.035,.965,.055,.955),gw);float a=ss(wb.x-eu,wb.x+eu,f.x)*(1.-ss(wb.y-eu,wb.y+eu,f.x))*ss(wb.z-ev,wb.z+ev,f.y)*(1.-ss(wb.w-ev,wb.w+ev,f.y));float far=ss(.35,1.2,max(eu,ev)/.7);a=mix(a,mix(.46,.86,gw),far);
   float r=hsh(id,vM.z),k2=hsh(id,vM.z+7.7);bool on=r>mix(.58,.76,gw);vec3 g=on?(k2<.42?vec3(1.,.62,.26):k2<.74?vec3(.20,.78,1.):k2<.88?vec3(.95,.25,.80):vec3(.8,.85,1.))*(.50+.6*r):vec3(.018,.024,.055);
   if(dist<150.){vec2 w=(f-wb.xz)/(wb.yw-wb.xz);vec3 in_=-gn;float rx=abs(gn.x)>.5?vd.z:vd.x;vec3 k=room(clamp(w,0.,1.),vec3(rx,vd.y,dot(vd,in_)),id,vM.z);g*=mix(on?k*1.12:k*.8,vec3(1.),ss(90.,150.,dist));}
   g=mix(g,mix(vec3(.26,.27,.36),vec3(.15,.16,.24),gw),far);
   float fr=a*(1.-ss(wb.x+.010-eu,wb.x+.010+eu,f.x)*(1.-ss(wb.y-.010-eu,wb.y-.010+eu,f.x))*ss(wb.z+.012-ev,wb.z+.012+ev,f.y)*(1.-ss(wb.w-.012-ev,wb.w-.012+ev,f.y))*(1.-(1.-ss(.012,.012+eu,abs(f.x-.5)))));fr*=(1.-far);
   win=a*(1.-fr);emi=g*win*vM.y*(vW.y<4.4?1.2:1.);gls=mix(on?.30:.60,on?.42:.74,gw)*(1.-.30*far);pid=id;
   /* wall: brick, concrete or metal cladding, by building */layer=b<.38?3.:b<.72?1.:5.;uv=vec2(wfu*3.6,vW.y)*(layer>4.?.16:.17);alb*=layer>4.?1.5:1.25;rough=layer>4.?.42:.80;metal=layer>4.?.75:0.;ns=1.1;ao=.55+.45*ss(0.,5.,vW.y);
   /* sill shadow under each window */ao*=1.-.35*(1.-far)*ss(.10,.19,f.y)*(1.-ss(.19,.20,f.y))*step(.14,f.x)*step(f.x,.86);
   frm=fr;if(layer>4.)ns=.45;if(fr>0.){alb=mix(alb,vec3(.05,.052,.07),fr);rough=mix(rough,.35,fr);metal=mix(metal,.9,fr);}}
  else{alb=alb*.6+vec3(.075,.075,.115);float g=max(grid(vW.x,6.,.06,fw),grid(vW.z,6.,.06,fw));alb*=(.86+.26*hsh(floor(vW.xz/6.),3.))*(1.-.35*g);layer=1.;uv=vW.xz*.15;rough=mix(.34,.75,ss(.35,.65,vn(vW.xz*.14)));ns=.9;}}
 else if(m>7.5&&m<8.5){if(up){float oz=floor(vW.z/3.+.5);float px=vW.x+mod(oz,2.)*2.5;layer=14.;uv=vec2(vW.x+2.5,vW.z+1.5)/vec2(10.,6.);alb*=(.78+.44*hsh(vec2(floor(px/5.+.5),oz),3.))*1.05;rough=.42;pud=ss(.44,.70,vn(vW.xz*.23+3.)*.7+vn(vW.xz*.8)*.3);F=1.;ns=1.;}else{layer=9.;}}
 else if(m>12.5&&m<13.5){if(up){vec2 c=vW.xz/84.;vec2 f=abs(c-floor(c+.5))*84.;float rx=42.-f.x,rz=42.-f.y;float onx=step(31.,f.x),onz=step(31.,f.y);float d=0.;
   float da=step(.5,fract(vW.z/9.)),db=step(.5,fract(vW.x/9.));if(onx>.5&&onz<.5)d=max(d,(1.-ss(.14,.14+fw*1.5,rx))*da);if(onz>.5&&onx<.5)d=max(d,(1.-ss(.14,.14+fw*1.5,rz))*db);
   float cw=0.;if(onx>.5&&f.y>24.5&&f.y<29.5)cw=step(.5,fract(vW.x/2.6));if(onz>.5&&f.x>24.5&&f.x<29.5)cw=max(cw,step(.5,fract(vW.z/2.6)));
   float k=clamp(1.-fw*.8,0.,1.);layer=2.;uv=vW.xz*.17;float wear=vn(vW.xz*1.7);alb=mix(alb*1.15,vec3(.34,.33,.42),cw*.8*k*ss(.12,.4,wear));alb=mix(alb,vec3(.10,.60,.80),d*k);emi=vec3(.03,.32,.45)*d*k;pud=ss(.40,.62,vn(vW.xz*.16+13.)*.7+vn(vW.xz*.6)*.3);F=1.;rough=.55;ns=1.15;}}
 else if(m>9.5&&m<10.5){layer=9.;rough=.72;uv=(abs(gn.y)>.5?vW.xz:abs(gn.x)>.5?vW.zy:vW.xy)*.22;}
 else if(m>6.5&&m<7.5){float s=fract(vW.x/9.);alb=(s<.5?vec3(.165,.385,.085):vec3(.125,.315,.065));layer=13.;uv=vW.xz*.30;rough=.62;ns=1.2;}
 else if(m>13.5&&m<14.5){float r=vn(vW.xz*.35);alb*=.7+.6*r;layer=13.;uv=vW.xz*.22;rough=.8;ns=1.2;}
 else if(m>15.5&&m<16.5){/* water */vec2 p=vW.xz;float k=exp(-dist/140.);vec2 w=vec2(vn(p*.32+uT*.45)+.6*vn(p*.95-uT*.6)*k,vn(p.yx*.32-uT*.4+9.)+.6*vn(p.yx*.95+uT*.55+4.)*k)-.8;if(up)n=normalize(vec3(w.x*.16,1.,w.y*.16));float sh=vn(p*.05+3.);alb=mix(vC,vC*vec3(2.6,2.,1.6)+.01,ss(.35,.7,sh));float ca=1.-ss(.0,.07,abs(vn(p*.42+w*1.2+uT*.12)-.5));emi=vC*(uAmbS+uSunC*.18)*(.35+1.5*ca*k);rough=.06;pud=1.;F=1.;layer=-1.;}
 else if(m>18.5&&m<19.5){/* crystal */float nv=clamp(-dot(gn,vd),0.,1.);float k=vn(vW.xy*.5+vW.zz*.3),l=ss(.45,.5,abs(fract(vW.y*.07+k*.3-uT*.10)-.5));emi=vC*vM.y*(.30+.55*pow(1.-nv,2.)+.40*k+.35*l);alb=vC*.4;rough=.07;metal=.55;layer=-1.;}
 else if(m>19.5&&m<20.5){/* scorched rock with fire in the cracks */layer=17.;uv=(abs(gn.y)>.5?vW.xz:abs(gn.x)>.5?vW.zy:vW.xy)*.075;rough=.55;ns=1.3;if(up){F=1.;pud=.55*ss(.5,.75,vn(vW.xz*.11));}}
 else if(m>20.5&&m<21.5){/* the hub */if(up){vec2 p=vW.xz-uHub;float r=length(p),a=atan(p.y,p.x);layer=5.;uv=p*.12;float w=fw*1.4;float rg=0.,rp=0.;for(int i=0;i<4;i++){float q=22.+float(i)*22.;float d=abs(r-q);rg=max(rg,1.-ss(.28,.28+w,d));rp=max(rp,(1.-ss(.10,.10+w,abs(d-1.6))));}
   float seg=6.28318/12.,b=abs(mod(a+seg*.5,seg)-seg*.5)*r;float sp=(1.-ss(.16,.16+w,b))*step(23.6,r)*step(r,88.);float st=0.;{float s5=6.28318/8.;float bb=mod(a+s5*.5,s5)-s5*.5;vec2 e=vec2(cos(bb),abs(sin(bb)))*r;vec2 A=vec2(19.,0.),B=vec2(cos(s5*.5),sin(s5*.5))*8.;vec2 ab=B-A;float s=((e.x-A.x)*ab.y-(e.y-A.y)*ab.x)/length(ab);st=(1.-ss(.2,.2+w,abs(s)))*step(r,20.);}
   float fl=.7+.5*sin(a*3.-uT*1.6+r*.12);emi=vec3(.52,.20,1.25)*(rg*1.25+st)*fl+vec3(.10,.62,1.15)*(sp+rp)*.8;alb=alb*(.75+.5*hsh(floor(vec2(r/7.3,a*r/9.)),3.));rough=.22;metal=.7;pud=.45+.4*ss(.4,.7,vn(p*.12));F=1.;ns=.6;}else{layer=5.;rough=.35;metal=.8;}}
 else if(m>21.5&&m<22.5){/* polished marble */if(up){vec2 q=vW.xz/8.,i=floor(q);float ck=mod(i.x+i.y,2.);alb=mix(alb,vec3(.50,.44,.50),ck*.55);float g=max(grid(vW.x,8.,.09,fw),grid(vW.z,8.,.09,fw));alb=mix(alb,vec3(.95,.62,.20),g*.85);metal=g*.9;layer=16.;uv=vW.xz*.06+hsh(i,2.)*3.;rough=.16;pud=.72*(1.-g);F=1.;ns=.35;}else{layer=16.;uv*=.8;rough=.25;ns=.4;}}
 else if(m>14.5&&m<15.5){vec2 p=vW.xz;float r=length(p),a=atan(p.y,p.x);float g=max(grid(p.x,5.,.05,fw),grid(p.y,5.,.05,fw));alb*=(.8+.4*hsh(floor(p/5.+.5),3.))*(1.-.5*g);float seg=6.28318/5.;float b=mod(a+1.5708+seg*.5,seg)-seg*.5;vec2 e=vec2(cos(b),abs(sin(b)))*r;vec2 A=vec2(24.,0.),B=vec2(cos(seg*.5),sin(seg*.5))*10.;vec2 ab=B-A;float s=((e.x-A.x)*ab.y-(e.y-A.y)*ab.x)/length(ab);float ln=1.-ss(.22,.22+fw*1.5,abs(s));float rg=1.-ss(.25,.25+fw*1.5,abs(r-28.));float dash=step(.5,fract(a*8.));emi=vec3(.10,.75,1.)*ln*1.1*step(r,24.5)+mix(vec3(.95,.70,.22),vec3(.5,.25,1.),dash)*rg*.8;alb=mix(alb,vec3(.04,.10,.16),step(s,0.)*.5*step(r,24.));layer=9.;uv=p*.16;ns=.45;rough=mix(.40,.20,step(s,0.)*step(r,24.));pud=.7*ss(.42,.7,vn(p*.2+3.));F=1.;}
 /* the texture itself */
 vec4 t=vec4(.5,.5,.5,.5);float lodk=1.-ss(90.,190.,dist);if(layer>-.5&&lodk>0.&&uDet>.5){t=mix(t,tx(layer,uv),lodk*(1.-frm));vec2 nm=(t.rg*2.-1.)*ns*(1.-win)*(1.-.92*pud);n=bump(n,vW,uv,-nm);}
 alb*=.55+.9*t.a;ao*=.62+.76*t.a>1.?1.:.62+.76*t.a;rough=clamp(rough+(t.b-.5)*.55,.05,1.);
 if(m>19.5&&m<20.5){float ht=(1.-ss(.04,.42,t.b))*lodk;emi+=vec3(1.9,.24,.03)*ht*(.55+.45*sin(uT*.9+vn(vW.xz*.08)*9.));}
 if(win>0.){alb=mix(alb,vec3(.01,.012,.02),win);rough=mix(rough,.07,win);metal*=1.-win;n=normalize(mix(n,gn,win));}
 if(pud>0.){alb*=1.-.45*pud;rough=mix(rough,.05,pud);}
 vec3 c=lit(alb,n,vW,vd,vM.w,rough,metal,ao)+emi;
 /* glass: every pane hangs at its own tiny angle, so the city breaks up across it the way it does on a real tower */
 if(win>0.&&gls>0.){vec2 h=vec2(hsh(pid,vM.z+3.),hsh(pid,vM.z+5.))-.5;vec3 tq=abs(gn.x)>.5?vec3(0.,h.y,h.x):vec3(h.x,h.y,0.);float wob=ss(170.,30.,dist);vec3 gq=normalize(gn+tq*.013+vec3(vn(vW.xy*.8+vW.z)-.5,vn(vW.yz*.8+vW.x)-.5,vn(vW.zx*.8+vW.y)-.5)*.0032*wob);vec3 rv=reflect(vd,gq);float cs=clamp(-dot(gq,vd),0.,1.);float fr=gls+(1.-gls)*pow(1.-cs,5.);vec3 rc=envp(vW,rv,.03);
  if(uWon>.5&&dot(gn,uWP.xyz)>.9&&abs(dot(vW,uWP.xyz)-uWP.w)<.3){vec4 q=uWM*vec4(vW,1.);vec2 u=q.xy/q.w+(gq-gn).xy*vec2(1.6)+(gq-gn).zy*vec2(1.6,0.);vec2 ed=ss(vec2(0.),vec2(.05),u)*ss(vec2(1.),vec2(.95),u);rc=mix(rc,textureLod(uWR,clamp(u,.002,.998),.4+dist*.006).rgb,ed.x*ed.y);}
  c=mix(c,rc*vec3(.93,.98,1.06),win*fr);}
 if(F>0.&&vW.y<.9&&up){float cs=clamp(-vd.y,0.,1.);float f=.12+.66*pow(1.-cs,3.);f*=.50+.75*pud;f*=exp(-dist/(m>15.5?260.:130.));if(m>15.5&&m<16.5){f=(.08+.86*pow(1.-cs,3.2))*exp(-dist/420.);}vec2 rp=vec2(vn(vW.xz*2.6+uT*.5)-.5,vn(vW.zx*2.6-uT*.4)-.5)*.02*pud;vec3 rn=normalize(vec3(n.x*(.30-.22*pud)+rp.x,1.,n.z*(.30-.22*pud)+rp.y));vec3 rc=mirror(vW,vd,rn,mix(.30,.0,pud)+rough*.12);c=c*(1.-f*.55)+rc*f*1.12;}
 gl_FragColor=vec4(fogc(c,vd,dist,1.),1.);}`;
const DEPTH_F=`void main(){gl_FragColor=vec4(1.);}`;
const BODY_V=QROT+`attribute float aB;attribute vec3 aC;attribute vec3 aM;attribute vec4 aT;attribute vec2 aU;uniform vec4 uQ[14];uniform vec4 uP[14];varying vec3 vW,vN,vC;varying vec3 vM;varying vec4 vT;varying vec2 vU;
void main(){int b=int(aB+.5);vec4 q=uQ[b],P=uP[b];vec3 p=P.xyz+qrot(q,position)*P.w;vW=p;vN=qrot(q,normal);vC=aC;vM=aM;vT=aT;vU=aU;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`;
const BODY_F=G_LIT+`uniform float uGlow,uFade;uniform vec4 uFlash;varying vec3 vW,vN,vC;varying vec3 vM;varying vec4 vT;varying vec2 vU;
void main(){if(uFade<.99&&hsh(floor(gl_FragCoord.xy),3.)>uFade)discard;vec3 vd=normalize(vW-cameraPosition);float dist=distance(vW,cameraPosition);vec3 c;if(vM.x>.5)c=fogc(vC*vM.y*uGlow,vd,dist,.6);else{vec3 n=normalize(vN),alb=vC;float rough=vT.y,ao=1.;float k=1.-ss(26.,60.,dist);if(k>0.&&uDet>.5){vec4 t=tx(vT.x,vU*vT.w);n=bump(n,vW,vU*vT.w,-(t.rg*2.-1.)*k*.85);alb*=mix(1.,.55+.9*t.a,k);rough=clamp(rough+(t.b-.5)*.5*k,.06,1.);ao=mix(1.,min(1.,.6+.8*t.a),k);}
  c=lit(alb,n,vW,vd,vM.z,rough,vT.z,ao);if(vT.x>11.5&&vT.x<12.5){/* skin: light bleeds red at the edge of shadow */float w=clamp(dot(n,uSun)*.5+.5,0.,1.);c+=alb*vec3(.55,.12,.05)*w*(1.-w)*1.1;}c=fogc(c,vd,dist,1.);}
 c=mix(c,uFlash.rgb,uFlash.a);gl_FragColor=vec4(c,1.);}`;
const CLOTH_V=`attribute vec2 aUV;varying vec3 vW,vN;varying vec2 vU;void main(){vW=position;vN=normal;vU=aUV;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const CLOTH_F=G_LIT+`uniform float uGlow,uKind;varying vec3 vW,vN;varying vec2 vU;
void main(){vec3 vd=normalize(vW-cameraPosition);float dist=distance(vW,cameraPosition);vec3 n=normalize(vN);bool back=dot(n,vd)<0.;if(!back)n=-n;
 float f=clamp(vU.y/3.75,0.,1.),f1=clamp((f-.15)/.85,0.,1.),hem=pow(clamp((f-.74)/.26,0.,1.),1.9);bool outer=!back;vec3 alb=outer?vec3(.014,.014,.024)+f1*vec3(.014,.020,.052):vec3(.055,.055,.115)+pow(f1,1.4)*vec3(.13,.15,.36);vec3 emi=hem*vec3(.02,.36,.62)*(.55*uGlow+.15);float rough=outer?.50:.40;
 if(uKind>1.5){/* Light: torn black coat, blood red inside */float L=vU.y/3.;float tr=vn(vec2(vU.x*3.1+4.,1.))*.55+vn(vec2(vU.x*9.+4.,2.))*.25;if(L>.72+tr*.55)discard;float eg=ss(.10,.0,.72+tr*.55-L);alb=outer?vec3(.016,.013,.019):vec3(.30,.010,.018);float sp=ss(.55,.72,vn(vU*2.3))*f1;alb=mix(alb,vec3(.34,.012,.02),outer?sp:0.);emi=vec3(1.1,.05,.06)*eg*(.35+.5*uGlow);rough=.5;}
 else if(uKind>.5){/* Sylthara: white and gold, red and green inside */float vx=vn(vU*1.5+3.)*.9;float v=min(abs(vn(vU*1.9+vx)-.5),abs(vn(vU.yx*2.7+vx*1.3+8.)-.5)*1.25);float g=1.-ss(.012,.034,v);float L=clamp(vU.y/4.15,0.,1.);float edge=max(ss(.955,.965,L),ss(.468,.482,abs(vU.x)/(2.6+2.9*pow(L,.85))));alb=outer?vec3(.50,.485,.465):(vU.x>0.?vec3(.30,.010,.022):vec3(.006,.150,.062));float gg=max(outer?g*.9:g*.25,edge);alb=mix(alb,vec3(.62,.30,.045),gg);emi=vec3(.05,.024,.003)*gg*uGlow;rough=mix(.55,.28,gg);}
 vec4 t=tx(6.,vU*1.05);if(uDet>.5){n=bump(n,vW,vU*1.05,-(t.rg*2.-1.)*.55*(1.-ss(20.,45.,dist)));alb*=.55+.9*t.a;}
 if(outer&&uKind<.5){vec2 q=vec2(vU.x,vU.y-1.72);vec2 a=abs(q);float s=pow(a.x/.62,.62)+pow(a.y/.98,.62);float k=1.-ss(.90,1.02,s);alb=mix(alb,vec3(.02,.05,.2),k);emi+=k*vec3(.08,.38,1.25)*(.5+.6*uGlow);rough=mix(rough,.25,k);}
 vec3 c=lit(alb,n,vW,vd,3.,rough,0.,1.)+emi;float nv=clamp(-dot(n,vd),0.,1.);c+=uRim*.28*pow(1.-nv,3.)*(outer?.55:.35);gl_FragColor=vec4(fogc(c,vd,dist,1.),1.);}`;
const FX_V=`attribute vec4 aC;attribute vec2 aUV;varying vec4 vC;varying vec2 vU;void main(){vC=aC;vU=aUV;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const FX_F=`varying vec4 vC;varying vec2 vU;void main(){float r=length(vU);if(r>=1.)discard;float f=1.-smoothstep(0.,1.,r);gl_FragColor=vec4(vC.rgb*f,vC.a*f);}`;
const SKY_V=`varying vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position*100.,1.);gl_Position=p.xyww;}`;
const SKY_F=G_SKY+`varying vec3 vD;uniform float uFull;void main(){gl_FragColor=vec4(skyc(normalize(vD),uFull>.5),1.);}`;
const WATER_F=G_LIT+`varying vec3 vW;void main(){vec3 vd=normalize(vW-cameraPosition);float dist=distance(vW,cameraPosition);vec2 p=vW.xz*.0042;vec2 w=vec2(vn(p*1.3+uT*.012),vn(p*1.3+9.-uT*.010));float a=vn(p*2.+w*1.6+uT*.02)*.5+vn(p*4.6+w*2.2)*.28+vn(p*10.+w*3.)*.15+vn(p*22.)*.07;float k=ss(.36,.72,a);vec3 lit_=mix(uCl2,uCl1,.35)*1.25+uClS*.22;vec3 c=mix(uLow*.85,lit_,k*.88);c+=lit_*pow(ss(.55,.85,a),2.)*.55;float an;vec3 h=skyb(vd,an);c=mix(c,h,ss(500.,2600.,dist));gl_FragColor=vec4(c,1.);}`;
const WATER_V=`varying vec3 vW;void main(){vW=position;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`;
const mat=(v,f,u={},o={})=>new T.ShaderMaterial({vertexShader:v,fragmentShader:f,uniforms:Object.assign({},U,u),...o});
const statMat=mat(STAT_V,STAT_F),statDepth=mat(STAT_V,DEPTH_F,{},{side:T.DoubleSide});
/* ------------------------------------------------ static boxes, one instanced mesh per chunk */
const cube=(()=>{const P=[],N=[],I=[];for(let a=0;a<3;a++)for(const s of[1,-1]){const b=(a+1)%3,c=(a+2)%3,o=P.length/3;for(const[u,v]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=[0,0,0];p[a]=s;p[b]=u;p[c]=v;P.push(...p);const n=[0,0,0];n[a]=s;N.push(...n);}I.push(...(s>0?[o,o+1,o+2,o,o+2,o+3]:[o,o+2,o+1,o,o+3,o+2]));}return{P:new Float32Array(P),N:new Float32Array(N),I};})();
function boxMesh(list,dyn){ // list of {p,h,q,c,m,e,s,f,b}
 const n=list.length||dyn,g=new T.InstancedBufferGeometry();g.setIndex(cube.I);g.setAttribute('position',new T.BufferAttribute(cube.P,3));g.setAttribute('normal',new T.BufferAttribute(cube.N,3));
 const a={iP:new Float32Array(n*3),iH:new Float32Array(n*4),iQ:new Float32Array(n*4),iC:new Float32Array(n*3),iM:new Float32Array(n*4),iT:new Float32Array(n*4)};
 for(const k in a){const at=new T.InstancedBufferAttribute(a[k],a[k].length/n);if(dyn)at.setUsage(T.DynamicDrawUsage);g.setAttribute(k,at);}
 g.instanceCount=n;const me=new T.Mesh(g,statMat);me.matrixAutoUpdate=false;me.userData.depth=statDepth;
 let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;
 list.forEach((b,i)=>{a.iP.set(b.p,i*3);a.iH.set([b.h[0],b.h[1],b.h[2],b.b],i*4);a.iQ.set(b.q,i*4);a.iC.set(b.c,i*3);a.iM.set([b.m,b.e,b.s,b.f],i*4);a.iT.set(b.t||[0,.6,0,.4],i*4);const r=b.q[3]===1?b.h:[1,1,1].map(()=>Math.hypot(...b.h));x0=Math.min(x0,b.p[0]-r[0]);x1=Math.max(x1,b.p[0]+r[0]);y0=Math.min(y0,b.p[1]-r[1]);y1=Math.max(y1,b.p[1]+r[1]);z0=Math.min(z0,b.p[2]-r[2]);z1=Math.max(z1,b.p[2]+r[2]);});
 if(dyn){me.frustumCulled=false;g.instanceCount=0;}else{g.boundingSphere=new T.Sphere(new V3((x0+x1)/2,(y0+y1)/2,(z0+z1)/2),Math.hypot(x1-x0,y1-y0,z1-z0)/2);g.boundingBox=new T.Box3(new V3(x0,y0,z0),new V3(x1,y1,z1));}
 me.userData.a=a;me.userData.stat=!dyn;scene.add(me);return me;}
const chunks=[];
function addStatic(list,size=130){for(const small of[0,1]){const m=new Map();for(const b of list){if((Math.max(b.h[0],b.h[1],b.h[2])<1.45&&!b.far?1:0)!==small)continue;const k=Math.floor(b.p[0]/size)+','+Math.floor(b.p[2]/size);(m.get(k)||m.set(k,[]).get(k)).push(b);}for(const l of m.values()){const q=boxMesh(l,0);q.userData.small=small;chunks.push(q);}}}
const _cc=new V3();function cullSmall(){const D=[330,270,210,170,130][Q.lv||0];for(const q of chunks)if(q.userData.small){const g=q.geometry.boundingSphere;_cc.copy(g.center).sub(cam.position);q.visible=_cc.length()-g.radius<D;}else if(Q.lv>1){const g=q.geometry.boundingSphere;_cc.copy(g.center).sub(cam.position);q.visible=_cc.length()-g.radius<(Q.lv>2?900:1500);}}
/* dynamic boxes: debris, petals, people */
const DT=[0,.55,0,.8],DYN=3000,dyn=boxMesh([],DYN);dyn.userData.cast=true;let dn=0;
function dbox(px,py,pz,hx,hy,hz,q,c,m=0,e=0,f=2,b=.03,t=DT){if(dn>=DYN)return;const a=dyn.userData.a,i=dn++;a.iP[i*3]=px;a.iP[i*3+1]=py;a.iP[i*3+2]=pz;a.iH[i*4]=hx;a.iH[i*4+1]=hy;a.iH[i*4+2]=hz;a.iH[i*4+3]=b;a.iQ[i*4]=q[0];a.iQ[i*4+1]=q[1];a.iQ[i*4+2]=q[2];a.iQ[i*4+3]=q[3];a.iC[i*3]=c[0];a.iC[i*3+1]=c[1];a.iC[i*3+2]=c[2];a.iM[i*4]=m;a.iM[i*4+1]=e;a.iM[i*4+2]=0;a.iM[i*4+3]=f;a.iT[i*4]=t[0];a.iT[i*4+1]=t[1];a.iT[i*4+2]=t[2];a.iT[i*4+3]=t[3];}
/* ------------------------------------------------ quaternions as plain arrays */
const qmul=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]];
const qrot=(q,v)=>{const x=q[0],y=q[1],z=q[2],w=q[3],a=y*v[2]-z*v[1]+w*v[0],b=z*v[0]-x*v[2]+w*v[1],c=x*v[1]-y*v[0]+w*v[2];return[v[0]+2*(y*c-z*b),v[1]+2*(z*a-x*c),v[2]+2*(x*b-y*a)];};
const qax=(x,y,z,a)=>{const s=Math.sin(a/2);return[x*s,y*s,z*s,Math.cos(a/2)];};
const qyaw=a=>[0,-Math.sin(a/2),0,Math.cos(a/2)]; // forward = (cos a,0,sin a)
/* ------------------------------------------------ bodies */
const MV=window.MOVES;
const BM=[[[.013,.013,.021],6,.46,0,1.5],[[.028,.028,.044],6,.40,.15,1.9],[[.062,.060,.088],7,.46,0,1.4],[[.15,.145,.20],5,.27,.95,.9],[[.19,.175,.27],7,.44,.05,1.3],[[.47,.185,.068],12,.46,0,1.5],[[.012,.012,.022],11,.33,0,1.6],[[.045,.043,.085],11,.30,0,1.6],[[.50,.56,.70],5,.13,1,.7],[[1,.62,.12],5,.22,1,.8],[[.028,.030,.05],7,.25,.1,1.2],[[.03,.032,.055],7,.5,0,1.6],[[.16,.17,.27],6,.55,0,2],
 [[.026,.007,.010],7,.42,0,1.2],[[.050,.009,.014],6,.55,0,1.4],[[.028,.012,.050],7,.42,0,1.2],[[.060,.026,.105],6,.55,0,1.4],[[.30,.24,.22],9,.42,0,.8],[[.55,.45,.40],9,.35,0,.8],[[.055,.012,.018],5,.34,.85,.7],[[.16,.03,.10],6,.5,0,1.5],
 [[.60,.37,.12],6,.55,0,1.3],[[.74,.50,.20],6,.42,.1,1.5],[[.030,.008,.056],6,.42,0,1.4],[[.068,.019,.120],6,.35,.1,1.6],[[.019,.007,.036],6,.55,0,1.3],[[.80,.42,.25],12,.45,0,1.5],[[.20,.050,.34],12,.38,0,1.5],[[.74,.44,.13],11,.36,0,1.6],[[.92,.64,.26],11,.33,0,1.6],[[.062,.011,.135],11,.33,0,1.6],[[.16,.045,.31],11,.30,0,1.6],[[.82,.80,.80],6,.40,0,1.4],
 [[.86,.55,.15],5,.30,.55,.8],[[.62,.36,.08],5,.34,.55,.8],[[.80,.78,.75],16,.24,.05,.5],[[.66,.63,.60],16,.28,.05,.5],[[.013,.012,.017],7,.34,0,1.4],[[.034,.031,.042],7,.38,0,1.4],[[.40,.012,.020],11,.30,0,1.5],[[.62,.035,.040],11,.28,0,1.5],[[.006,.170,.070],11,.30,0,1.5],[[.018,.310,.125],11,.28,0,1.5],[[.64,.31,.165],12,.44,0,1.5],[[.28,.008,.022],6,.7,0,1.8],
 [[.86,.60,.50],12,.44,0,1.5],[[.88,.87,.90],11,.42,0,1.5],[[.70,.69,.75],11,.42,0,1.5],[[.46,.010,.016],7,.34,0,1.4],[[.70,.020,.026],7,.32,0,1.4],[[.60,.62,.68],5,.16,1,.7],[[.016,.014,.020],6,.52,0,1.7],[[.030,.027,.036],6,.46,0,1.7],[[.020,.018,.025],6,.60,0,1.5]];
const bmat=c=>{let b=null,bd=1e9;for(const m of BM){let d=0;for(let k=0;k<3;k++){const q=Math.sqrt(c[k])-Math.sqrt(m[0][k]);d+=q*q;}if(d<bd){bd=d;b=m;}}return b;};
function bodyGeo(boxes){const P=[],N=[],C=[],M=[],B=[],I=[],TT=[],UV=[];
 const push=(b,p,n,q,c,x)=>{const w=qrot(q,p),m=qrot(q,n);P.push(w[0]+x[1],w[1]+x[2],w[2]+x[3]);N.push(...m);C.push(x[12],x[13],x[14]);const bm=x.bm||(x.bm=bmat([x[12],x[13],x[14]]));TT.push(bm[1],bm[2],bm[3],bm[4]);const ax=Math.abs(n[0])>.5?0:Math.abs(n[1])>.5?1:2,so=(x[1]*3.1+x[3]*5.7)%1;UV.push((ax===0?p[2]:p[0])+so,(ax===1?p[2]:p[1])+so*.7);const em=x[15]===3||x[15]===9;M.push(em?1:0,x[16],x[17]||2);B.push(b);return P.length/3-1;};
 for(const x of boxes){const b=x[0],q=[x[4],x[5],x[6],x[7]],h=[x[8],x[9],x[10]],bv=x[15]===9?0:Math.min(x[11],h[0]*.95,h[1]*.95,h[2]*.95);
  if(x[15]===9){const Ns=Math.round(x[11]),n2=Ns*2;for(const s of[1,-1]){const c0=push(b,[h[0]*s,0,0],[s,0,0],q,0,x),r=[];for(let i=0;i<n2;i++){const a=i*Math.PI/Ns,R=i&1?h[2]:h[1];r.push(push(b,[0,R*Math.cos(a),R*Math.sin(a)],[s,0,0],q,0,x));}for(let i=0;i<n2;i++){const j=(i+1)%n2;s>0?I.push(c0,r[i],r[j]):I.push(c0,r[j],r[i]);}}continue;}
  const id={};for(let a=0;a<3;a++)for(const s of[1,-1])for(const u of[1,-1])for(const v of[1,-1]){const o=(a+1)%3,w=(a+2)%3,p=[0,0,0],n=[0,0,0];p[a]=h[a]*s;p[o]=(h[o]-bv)*u;p[w]=(h[w]-bv)*v;n[a]=s;const sg=[0,0,0];sg[a]=s;sg[o]=u;sg[w]=v;id[a+':'+sg]=push(b,p,n,q,0,x);}
  const tri=(i,j,k,n)=>{const e=(a,b,c)=>P[a*3+c]-P[b*3+c];const u=[e(j,i,0),e(j,i,1),e(j,i,2)],v=[e(k,i,0),e(k,i,1),e(k,i,2)];const c=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];c[0]*n[0]+c[1]*n[1]+c[2]*n[2]>0?I.push(i,j,k):I.push(i,k,j);};
  const S=[1,-1];for(let a=0;a<3;a++)for(const s of S){const o=(a+1)%3,w=(a+2)%3,g=(u,v)=>{const t=[0,0,0];t[a]=s;t[o]=u;t[w]=v;return id[a+':'+t];};const n=[0,0,0];n[a]=s;const nn=qrot(q,n);tri(g(1,1),g(-1,1),g(-1,-1),nn);tri(g(1,1),g(-1,-1),g(1,-1),nn);}
  if(bv>.004){for(let a=0;a<3;a++){const o=(a+1)%3,w=(a+2)%3;for(const u of S)for(const v of S){const g=(f,s)=>{const t=[0,0,0];t[a]=s;t[o]=u;t[w]=v;return id[f+':'+t];};const n=[0,0,0];n[o]=u;n[w]=v;const nn=qrot(q,n);tri(g(o,1),g(w,1),g(w,-1),nn);tri(g(o,1),g(w,-1),g(o,-1),nn);}}
   for(const i of S)for(const j of S)for(const k of S){const t=[i,j,k];tri(id['0:'+t],id['1:'+t],id['2:'+t],qrot(q,t));}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('aC',new T.Float32BufferAttribute(C,3));g.setAttribute('aM',new T.Float32BufferAttribute(M,3));g.setAttribute('aB',new T.Float32BufferAttribute(B,1));g.setAttribute('aT',new T.Float32BufferAttribute(TT,4));g.setAttribute('aU',new T.Float32BufferAttribute(UV,2));g.setIndex(I);return g;}
const plain=(g,t)=>{const n=g.attributes.position.count,a=new Float32Array(n*4),u=new Float32Array(n*2),p=g.attributes.position;for(let i=0;i<n;i++){a.set(t,i*4);u[i*2]=p.getX(i);u[i*2+1]=p.getY(i);}g.setAttribute('aT',new T.BufferAttribute(a,4));g.setAttribute('aU',new T.BufferAttribute(u,2));};
const geos={};const body=n=>geos[n]||(geos[n]=bodyGeo(MV.models[n]));
class Rig{constructor(name,cast=true){this.q=Array.from({length:14},()=>new T.Vector4(0,0,0,1));this.p=Array.from({length:14},()=>new T.Vector4(0,0,0,1));this.glow={value:1};this.flash={value:new T.Vector4(1,1,1,0)};this.fade={value:1};const u={uQ:{value:this.q},uP:{value:this.p},uGlow:this.glow,uFlash:this.flash,uFade:this.fade};
  this.mesh=new T.Mesh(body(name),mat(BODY_V,BODY_F,u));this.mesh.frustumCulled=false;this.mesh.matrixAutoUpdate=false;this.mesh.userData.depth=mat(BODY_V,DEPTH_F,u);this.mesh.userData.cast=cast;scene.add(this.mesh);}
 set(i,q,p,s){this.q[i].set(q[0],q[1],q[2],q[3]);this.p[i].set(p[0],p[1],p[2],s);}
 get visible(){return this.mesh.visible;}set visible(v){this.mesh.visible=v;}
 dispose(){scene.remove(this.mesh);this.mesh.material.dispose();this.mesh.userData.depth.dispose();}}
/* ------------------------------------------------ moves */
const RAW=(()=>{const s=atob(MV.b64),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return new Int16Array(a.buffer);})();MV.b64='';
const SW=[0,1,2,5,6,3,4,9,10,7,8,12,11,13];
class Pose{constructor(){this.r=[0,2.1,0];this.m=[0,0,0];this.q=Array.from({length:13},()=>[0,0,0,1]);this.sw=null;this.sp=null;}
 copy(o){for(let i=0;i<3;i++){this.r[i]=o.r[i];this.m[i]=o.m[i];}for(let i=0;i<13;i++)for(let k=0;k<4;k++)this.q[i][k]=o.q[i][k];this.sw=o.sw&&o.sw.slice();this.sp=o.sp&&o.sp.slice();return this;}
 sample(name,t,mir){const c=MV.clips[name],n=c.n,w=c.w;let f=c.l?((t/c.d)%1+1)%1*n:clamp(t/c.d,0,1)*(n-1);const i=Math.min(Math.floor(f),n-1),j=c.l?(i+1)%n:Math.min(i+1,n-1),u=f-i,a=c.o+i*w,b=c.o+j*w,z=mir?-1:1;
  for(let k=0;k<3;k++){this.r[k]=lerp(RAW[a+k],RAW[b+k],u)/400;this.m[k]=lerp(RAW[a+3+k],RAW[b+3+k],u)/400;}this.r[2]*=z;this.m[2]*=z;
  const rd=(s,q)=>{let d=0,l=0;for(let k=0;k<4;k++)d+=RAW[a+s+k]*RAW[b+s+k];const g=d<0?-1:1;for(let k=0;k<4;k++){const v=lerp(RAW[a+s+k],RAW[b+s+k]*g,u);q[k]=v;l+=v*v;}l=1/Math.sqrt(l);q[0]*=l*z;q[1]*=l*z;q[2]*=l;q[3]*=l;};
  for(let k=0;k<13;k++)rd(6+k*4,this.q[mir?SW[k]:k]);
  if(w>58){this.sw=this.sw||[0,0,0,1];rd(58,this.sw);this.sp=this.sp||[0,0,0];for(let k=0;k<3;k++)this.sp[k]=lerp(RAW[a+62+k],RAW[b+62+k],u)/400;this.sp[2]*=z;}else{this.sw=null;this.sp=null;}return this;}
 blend(o,w){if(w>=1)return this;for(let k=0;k<3;k++)this.r[k]=lerp(o.r[k],this.r[k],w);for(let i=0;i<13;i++)nl(o.q[i],this.q[i],w,this.q[i]);if(this.sw&&o.sw){nl(o.sw,this.sw,w,this.sw);for(let k=0;k<3;k++)this.sp[k]=lerp(o.sp[k],this.sp[k],w);}return this;}}
function nl(a,b,t,o){const d=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],g=d<0?-1:1;let l=0;for(let k=0;k<4;k++){const v=a[k]+(b[k]*g-a[k])*t;o[k]=v;l+=v*v;}l=1/Math.sqrt(l||1);for(let k=0;k<4;k++)o[k]*=l;}
const dur=n=>MV.clips[n].d;
/* a character: pose -> bones in the world */
class Actor{constructor(model,scale=1){this.rig=new Rig(model);this.s=scale;this.pose=new Pose();this.prev=new Pose();this.clip='';this.t=0;this.bl=0;this.bt=1;this.rate=1;this.mir=false;this.lean=[0,0,0,1];this.J={};this.sword=null;this.pos=[0,0,0];this.yaw=0;this.hy=0;this.hp=0;}
 play(name,{t=0,bl=.09,rate=1,mir=false,force=false}={}){if(this.clip===name&&!force&&this.mir===mir){this.rate=rate;return;}this.prev.copy(this.pose);this.bt=bl;this.bl=bl>0?0:1;this.clip=name;this.t=t;this.rate=rate;this.mir=mir;}
 get done(){return this.t>=dur(this.clip);}
 update(dt){this.t+=dt*this.rate;this.pose.sample(this.clip,this.t,this.mir);if(this.bl<1){this.bl=this.bt>0?Math.min(1,this.bl+dt/this.bt):1;const w=this.bl*this.bl*(3-2*this.bl);this.pose.blend(this.prev,w);if(this.bl<1&&w<1){/* keep prev fixed */}}}
 fk(){const P=this.pose,s=this.s,Y=qmul(qyaw(this.yaw),this.lean),J=this.J,o=this.pos,add=(a,q,x,y,z)=>{const v=qrot(q,[x,y,z]);return[a[0]+v[0]*s,a[1]+v[1]*s,a[2]+v[2]*s];};
  const W=P.q.map(q=>qmul(Y,q));if(this.hy||this.hp)W[2]=qmul(W[2],qmul(qax(0,-1,0,this.hy),qax(0,0,1,this.hp)));
  const hip=add(o,Y,P.r[0],P.r[1],P.r[2]),wp=add(hip,W[0],0,.35,0),nk=add(wp,W[1],0,1.5,0);J.hip=hip;J.wp=wp;J.nk=nk;J.hd=add(nk,W[2],0,.74,0);J.W=W;J.Y=Y;const R=this.rig;R.set(0,W[0],hip,s);R.set(1,W[1],wp,s);R.set(2,W[2],nk,s);
  for(const[k,g,u,f,th,sh,ft]of[['l',-1,3,4,7,8,11],['r',1,5,6,9,10,12]]){const S=add(wp,W[1],0,1.18,g*1.2),E=add(S,W[u],0,-.92,0),H=add(E,W[f],0,-.95,0);const j=add(hip,W[0],0,-.05,g*.46),K=add(j,W[th],0,-1.12,0),A=add(K,W[sh],0,-1.12,0);J[k+'sh']=S;J[k+'el']=E;J[k+'hn']=H;J[k+'hj']=j;J[k+'kn']=K;J[k+'an']=A;R.set(u,W[u],S,s);R.set(f,W[f],E,s);R.set(th,W[th],j,s);R.set(sh,W[sh],K,s);R.set(ft,W[ft],A,s);}
  if(this.sword){const sw=this.sword;if(this.swordMode==='hide')sw.visible=false;else{sw.visible=true;if(P.sw&&this.swordMode!=='seat'){const q=qmul(Y,P.sw),p=add(o,Y,P.sp[0],P.sp[1],P.sp[2]);J.swq=q;J.swp=p;sw.set(0,q,p,s);}else{const q=qmul(W[1],MV.seat.slice(3)),p=add(wp,W[1],MV.seat[0],MV.seat[1],MV.seat[2]);sw.set(0,q,p,s);J.swq=q;J.swp=p;}}}
 }
 show(v){this.rig.visible=v;if(this.sword)this.sword.visible=v&&this.swordMode!=='hide';}
 dispose(){this.rig.dispose();if(this.sword)this.sword.dispose();}}
/* ------------------------------------------------ cape */
const NC=9,NR=11,CAPL=3.75;
class Cape{constructor(kind=0,sc=1){this.k=kind;this.sc=sc;const CL=kind===2?3.0:kind===1?4.15:CAPL;const n=NC*NR;this.x=new Float64Array(n*3);this.v=new Float64Array(n*3);this.o=new Float64Array(n*3);this.f=new Float64Array(n*3);this.W=Array.from({length:NR},(_,r)=>(kind===2?1.75+1.25*Math.pow(r/(NR-1),.9):kind===1?2.6+2.9*Math.pow(r/(NR-1),.85):2.35+2.75*Math.pow(r/(NR-1),.85))*sc);this.h=CL/(NR-1)*sc;this.glow={value:1};
  const g=new T.BufferGeometry();this.P=new Float32Array(n*3);this.N=new Float32Array(n*3);const uv=[],I=[];for(let r=0;r<NR;r++)for(let c=0;c<NC;c++)uv.push((c/(NC-1)-.5)*this.W[r]/sc,r*this.h/sc);for(let r=0;r<NR-1;r++)for(let c=0;c<NC-1;c++){const i=r*NC+c;I.push(i,i+NC,i+1,i+1,i+NC,i+NC+1);}
  g.setAttribute('position',new T.BufferAttribute(this.P,3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(this.N,3).setUsage(T.DynamicDrawUsage));g.setAttribute('aUV',new T.Float32BufferAttribute(uv,2));g.setIndex(I);
  this.mesh=new T.Mesh(g,mat(CLOTH_V,CLOTH_F,{uGlow:this.glow,uKind:{value:kind}},{side:T.DoubleSide}));this.mesh.frustumCulled=false;this.mesh.matrixAutoUpdate=false;this.mesh.userData.depth=mat(CLOTH_V,DEPTH_F,{},{side:T.DoubleSide});this.mesh.userData.cast=true;scene.add(this.mesh);this.ok=false;this.last=[0,0,0];}
 get visible(){return this.mesh.visible;}set visible(v){this.mesh.visible=v;}
 dispose(){scene.remove(this.mesh);this.mesh.geometry.dispose();this.mesh.material.dispose();this.mesh.userData.depth.dispose();}
 anchors(J){const o=[];if(this.k===2){for(let c=0;c<NC;c++){const s=c/(NC-1)*2-1,v=qrot(J.W[0],[(-.62+.22*s*s)*this.sc,.52*this.sc,s*.86*this.sc]);o.push(J.hip[0]+v[0],J.hip[1]+v[1],J.hip[2]+v[2]);}return o;}
  for(let c=0;c<NC;c++){const s=c/(NC-1)*2-1,a=Math.abs(s),v=qrot(J.W[1],[(-.62+.36*a*a*a)*this.sc,(-.10-.20*s*s)*this.sc,s*(this.k===1?1.26:1.12)*this.sc]);o.push(J.nk[0]+v[0],J.nk[1]+v[1],J.nk[2]+v[2]);}return o;}
 reset(J){const a=this.anchors(J),bk=qrot(J.Y,[-1,0,0]),sd=qrot(J.Y,[0,0,1]);for(let r=0;r<NR;r++)for(let c=0;c<NC;c++){const i=(r*NC+c)*3,s=(c/(NC-1)*2-1)*this.W[r]/2;for(let k=0;k<3;k++)this.x[i+k]=(this.k===2?J.hip:J.nk)[k]+sd[k]*s+bk[k]*(.7+.09*r)+(k===1?-this.h*r*.98:0);}this.v.fill(0);this.ok=true;this.last=J.nk.slice();}
 step(J,wind,dt,floor){if(!this.ok)this.reset(J);const x=this.x,v=this.v;/* ride along with fast movement so it streams instead of stretching */
  const mv=[J.nk[0]-this.last[0],J.nk[1]-this.last[1],J.nk[2]-this.last[2]];const sp=Math.hypot(...mv);if(sp>12){this.reset(J);return this.push();}const k=clamp(1-18*dt/(sp+1e-6),0,.94);for(let i=0;i<x.length;i+=3){x[i]+=mv[0]*k;x[i+1]+=mv[1]*k;x[i+2]+=mv[2]*k;}
  const last=this.last;this.last=J.nk.slice();const A=this.anchors(J),S=2,h=dt/S;const caps=[];const C=qrot(J.W[1],[0,0,1]),CY=qrot(J.W[1],[0,1,0]),CX=qrot(J.W[1],[1,0,0]);
  for(const z of[-.45,0,.45])caps.push([J.hip[0]+C[0]*z,J.hip[1]+C[1]*z,J.hip[2]+C[2]*z,J.nk[0]-CY[0]*.25+C[0]*z,J.nk[1]-CY[1]*.25+C[1]*z,J.nk[2]-CY[2]*.25+C[2]*z,.62]);for(const q of['l','r'])caps.push([...J[q+'hj'],...J[q+'kn'],.5],[...J[q+'kn'],...J[q+'an'],.46],[...J[q+'sh'],...J[q+'el'],.42]);
  for(let s=0;s<S;s++)this.sub(A,caps,wind,h,floor,J.nk,CX,CY,C);this.push();}
 sub(A,caps,w,dt,floor,nk,CX,CY,CZ){const x=this.x,v=this.v,o=this.o,f=this.f,n=NC*NR;o.set(x);f.fill(0);
  for(let r=0;r<NR-1;r++)for(let c=0;c<NC-1;c++){const a=(r*NC+c)*3,b=a+3,d=a+NC*3+3,e=a+NC*3;const e0=[x[d]-x[a],x[d+1]-x[a+1],x[d+2]-x[a+2]],e1=[x[e]-x[b],x[e+1]-x[b+1],x[e+2]-x[b+2]],m=[0,1,2].map(i=>w[i]-.25*(v[a+i]+v[b+i]+v[d+i]+v[e+i]));const N=[e0[1]*e1[2]-e0[2]*e1[1],e0[2]*e1[0]-e0[0]*e1[2],e0[0]*e1[1]-e0[1]*e1[0]],l=Math.hypot(N[0],N[1],N[2])+1e-9,p=(m[0]*N[0]+m[1]*N[1]+m[2]*N[2])/l;for(let i=0;i<3;i++){const q=(p*N[i]/l*2.3+m[i]*.16)*.5;f[a+i]+=q;f[b+i]+=q;f[d+i]+=q;f[e+i]+=q;}}
  for(let k=0;k<n;k++){const i=k*3;v[i]+=dt*f[i]*2.2;v[i+1]+=dt*(f[i+1]*2.2-30);v[i+2]+=dt*f[i+2]*2.2;const s=Math.hypot(v[i],v[i+1],v[i+2]);if(s>60){const g=60/s;v[i]*=g;v[i+1]*=g;v[i+2]*=g;}x[i]+=dt*v[i];x[i+1]+=dt*v[i+1];x[i+2]+=dt*v[i+2];}
  const con=(a,b,L,k,wa,wb)=>{const d0=x[b]-x[a],d1=x[b+1]-x[a+1],d2=x[b+2]-x[a+2],l=Math.sqrt(d0*d0+d1*d1+d2*d2)+1e-9,s=k*(l-L)/l/(wa+wb);x[a]+=wa*s*d0;x[a+1]+=wa*s*d1;x[a+2]+=wa*s*d2;x[b]-=wb*s*d0;x[b+1]-=wb*s*d1;x[b+2]-=wb*s*d2;};
  const W=this.W,h=this.h;for(let t=0;t<5;t++){for(let i=0;i<NC*3;i++)x[i]=A[i];
   for(let r=0;r<NR;r++){const sp=W[r]/(NC-1),wr=r?1:0;for(let c=0;c<NC;c++){const i=(r*NC+c)*3;if(r&&c<NC-1)con(i,i+3,sp,.9,1,1);if(r&&c<NC-2)con(i,i+6,2*sp,.22,1,1);if(r<NR-1){const u=c/(NC-1)-.5,of=u*(W[r+1]-W[r]);con(i,i+NC*3,Math.sqrt(h*h+of*of),1,wr,1);if(c<NC-1){const u1=(c+1)/(NC-1)-.5,o1=u1*W[r+1]-u*W[r],o2=u*W[r+1]-u1*W[r];con(i,i+NC*3+3,Math.sqrt(h*h+o1*o1),.5,wr,1);con(i+3,i+NC*3,Math.sqrt(h*h+o2*o2),.5,wr,1);}}if(r<NR-2)con(i,i+NC*6,2*h,.12,wr,1);}}
   for(let k=NC;k<n;k++){const i=k*3;for(const C of caps){const a0=C[3]-C[0],a1=C[4]-C[1],a2=C[5]-C[2],p0=x[i]-C[0],p1=x[i+1]-C[1],p2=x[i+2]-C[2];let u=(a0*p0+a1*p1+a2*p2)/(a0*a0+a1*a1+a2*a2+1e-9);u=u<0?0:u>1?1:u;const e0=p0-u*a0,e1=p1-u*a1,e2=p2-u*a2,s=Math.sqrt(e0*e0+e1*e1+e2*e2)+1e-9;if(s<C[6]){const g=(C[6]-s)/s;x[i]+=e0*g;x[i+1]+=e1*g;x[i+2]+=e2*g;}}if(x[i+1]<floor+.07)x[i+1]=floor+.07;}}
  for(let k=NC;k<n;k++){const i=k*3,d0=x[i]-nk[0],d1=x[i+1]-nk[1],d2=x[i+2]-nk[2],fx=d0*CX[0]+d1*CX[1]+d2*CX[2],fz=Math.abs(d0*CZ[0]+d1*CZ[1]+d2*CZ[2]),fy=d0*CY[0]+d1*CY[1]+d2*CY[2],m=clamp((fx+.35)/.6,0,1)*clamp((1.75-fz)/.5,0,1)*clamp((fy+(this.k===2?4.6:2.6))/.8,0,1);for(let q=0;q<3;q++)x[i+q]-=m*.16*CX[q];}
  for(let i=0;i<n*3;i++)v[i]=(x[i]-o[i])/dt*.9985;}
 push(){const x=this.x,P=this.P,N=this.N;for(let i=0;i<x.length;i++)P[i]=x[i];for(let r=0;r<NR;r++)for(let c=0;c<NC;c++){const i=(r*NC+c)*3,a=(r*NC+Math.max(c-1,0))*3,b=(r*NC+Math.min(c+1,NC-1))*3,d=(Math.max(r-1,0)*NC+c)*3,e=(Math.min(r+1,NR-1)*NC+c)*3;const u0=x[b]-x[a],u1=x[b+1]-x[a+1],u2=x[b+2]-x[a+2],w0=x[e]-x[d],w1=x[e+1]-x[d+1],w2=x[e+2]-x[d+2];const n0=u1*w2-u2*w1,n1=u2*w0-u0*w2,n2=u0*w1-u1*w0,l=1/(Math.hypot(n0,n1,n2)+1e-9);N[i]=n0*l;N[i+1]=n1*l;N[i+2]=n2*l;}const g=this.mesh.geometry;g.attributes.position.needsUpdate=true;g.attributes.normal.needsUpdate=true;}}
/* ------------------------------------------------ glowing effects: one buffer of triangles */
const FM=27000,fxP=new Float32Array(FM*3),fxC=new Float32Array(FM*4),fxU=new Float32Array(FM*2);let fn=0;const fxg=new T.BufferGeometry();fxg.setAttribute('position',new T.BufferAttribute(fxP,3).setUsage(T.DynamicDrawUsage));fxg.setAttribute('aC',new T.BufferAttribute(fxC,4).setUsage(T.DynamicDrawUsage));fxg.setAttribute('aUV',new T.BufferAttribute(fxU,2).setUsage(T.DynamicDrawUsage));
const fxm=new T.Mesh(fxg,mat(FX_V,FX_F,{},{transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,blendEquation:T.AddEquation,side:T.DoubleSide}));fxm.frustumCulled=false;fxm.matrixAutoUpdate=false;fxm.renderOrder=9;scene.add(fxm);
const F={cov:0,gain:1,r:[1,0,0],u:[0,1,0],e:[0,0,0],
 v(p,c,a,u=0,w=0){if(fn>=FM)return;const i=fn++;fxP[i*3]=p[0];fxP[i*3+1]=p[1];fxP[i*3+2]=p[2];const g=a*F.gain;fxC[i*4]=c[0]*g;fxC[i*4+1]=c[1]*g;fxC[i*4+2]=c[2]*g;fxC[i*4+3]=Math.min(1,a)*F.cov;fxU[i*2]=u;fxU[i*2+1]=w;},
 tri(a,b,c,col,x,y,z){F.v(a,col,x);F.v(b,col,y);F.v(c,col,z);},
 quad(a,b,c,d,col,x,y,z,w){F.tri(a,b,c,col,x,y,z);F.tri(a,c,d,col,x,z,w);},
 at(p,x,y,z=0){const r=F.r,u=F.u;return[p[0]+r[0]*x+u[0]*y,p[1]+r[1]*x+u[1]*y+z,p[2]+r[2]*x+u[2]*y];},
 spr(p,s,col,a=1){const n=fn;if(n+6>FM)return;const A=F.at(p,-s,-s),B=F.at(p,s,-s),C=F.at(p,s,s),D=F.at(p,-s,s);F.v(A,col,a,-1,-1);F.v(B,col,a,1,-1);F.v(C,col,a,1,1);F.v(A,col,a,-1,-1);F.v(C,col,a,1,1);F.v(D,col,a,-1,1);},
 rib(pts,al,wd,col){const n=pts.length;if(n<2)return;let pL,pR,pA;for(let i=0;i<n;i++){const a=pts[Math.max(i-1,0)],b=pts[Math.min(i+1,n-1)],p=pts[i];const d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],e=[F.e[0]-p[0],F.e[1]-p[1],F.e[2]-p[2]];let q=[d[1]*e[2]-d[2]*e[1],d[2]*e[0]-d[0]*e[2],d[0]*e[1]-d[1]*e[0]];const l=1/(Math.hypot(...q)+1e-9),w=typeof wd==='function'?wd(i/(n-1)):wd,A=typeof al==='function'?al(i/(n-1)):al;q=[q[0]*l*w,q[1]*l*w,q[2]*l*w];const L=[p[0]-q[0],p[1]-q[1],p[2]-q[2]],R=[p[0]+q[0],p[1]+q[1],p[2]+q[2]];if(i){const o=pts[i-1];F.quad(o,p,L,pL,col,pA,A,0,0);F.quad(o,p,R,pR,col,pA,A,0,0);}pL=L;pR=R;pA=A;}},
 star(p,R,r,rot,w,col,a,N=5){const pt=[];for(let i=0;i<=N*2;i++){const an=rot+i*Math.PI/N+Math.PI/2,q=i&1?r:R;pt.push(F.at(p,Math.cos(an)*q,Math.sin(an)*q));}F.rib(pt,a,w,col);},
 ring(p,R,w,col,a,n=36){const pt=[];for(let i=0;i<=n;i++){const an=i/n*6.2832;pt.push(F.at(p,Math.cos(an)*R,Math.sin(an)*R));}F.rib(pt,a,w,col);},
 disc(p,R,w,col,a,n=40){let pi,po,pc;for(let i=0;i<=n;i++){const an=i/n*6.2832,c=Math.cos(an),s=Math.sin(an),A=[p[0]+c*Math.max(R-w,0),p[1],p[2]+s*Math.max(R-w,0)],B=[p[0]+c*(R+w*.5),p[1],p[2]+s*(R+w*.5)],C=[p[0]+c*R,p[1],p[2]+s*R];if(i){F.quad(pi,A,C,pc,col,0,0,a,a);F.quad(pc,C,B,po,col,a,a,0,0);}pi=A;po=B;pc=C;}},
 fill(p,R,r,rot,col,a,N=5){for(let i=0;i<N*2;i++){const q=k=>{const an=rot+k*Math.PI/N+Math.PI/2,z=k&1?r:R;return F.at(p,Math.cos(an)*z,Math.sin(an)*z);};F.tri(p,q(i),q(i+1),col,a,a,a);}},
 bolt(a,b,w,col,al,seed,amp=1){const n=9,pt=[];for(let i=0;i<=n;i++){const u=i/n,k=Math.sin(u*Math.PI)*amp,h=(s)=>{const x=Math.sin(seed*12.9+i*78.2+s*37.7)*43758.5;return x-Math.floor(x)-.5;};pt.push([lerp(a[0],b[0],u)+h(1)*k,lerp(a[1],b[1],u)+h(2)*k,lerp(a[2],b[2],u)+h(3)*k]);}F.rib(pt,al,w,col);}};
/* ------------------------------------------------ sky, water, crescent */
const skyU={uFull:{value:1}};const sky=new T.Mesh(new T.BoxGeometry(2,2,2),mat(SKY_V,SKY_F,skyU,{side:T.BackSide,depthWrite:false,depthFunc:T.LessEqualDepth}));sky.frustumCulled=false;sky.renderOrder=5;sky.matrixAutoUpdate=false;scene.add(sky);
const water=new T.Mesh((()=>{const g=new T.PlaneGeometry(9000,9000,1,1);g.rotateX(-Math.PI/2);g.translate(0,-118,700);return g;})(),mat(WATER_V,WATER_F));water.matrixAutoUpdate=false;water.frustumCulled=false;scene.add(water);
const surfY=(x,s=1)=>{const R0=3.05;x=Math.min(Math.abs(x)/s,2);for(let i=0;i<160;i++){const a=i/159*1.92,w=1.42*Math.pow(Math.max(Math.cos(a*.8),0),.85)+.02;if(Math.sin(a)*(R0-w)>=x)return(R0-1.30-Math.cos(a)*(R0-w))*s;}return s;};
function crescentGeo(){const P=[],N=[],C=[],M=[],B=[],n=26,R0=3.05,a=i=>-1.92+3.84*i/n,w=i=>1.42*Math.pow(clamp(Math.cos(a(i)*.8),0,1),.85)+.02,d=i=>.46*clamp(Math.cos(a(i)*.8),0,1)+.03,pt=(i,f,z)=>[Math.sin(a(i))*(R0-f*w(i)),R0-1.30-Math.cos(a(i))*(R0-f*w(i)),z*d(i)];
 const G1=[.86,.58,.20],G2=[.95,.78,.46],VI=[.10,.028,.20];const quad=(p,nn,col,em)=>{for(const k of[0,1,2,0,2,3]){P.push(...p[k]);N.push(...nn);C.push(...(em?em:col));M.push(em?1:0,em?1:0,2);B.push(0);}};
 for(let i=0;i<n;i++){for(const z of[-1,1])for(const[f0,f1,ty]of[[0,.24,0],[.24,.86,1],[.86,1,0]]){const q=[pt(i,f0,z),pt(i+1,f0,z),pt(i+1,f1,z),pt(i,f1,z)],h=(Math.sin(i*12.9+f0*78.2)*43758.5%1+1)%1;if(!ty||Math.abs(a(i))>1.35)quad(q,[0,0,z],0,(h<.5?G1:G2).map((c,k)=>c*.42+[.30,.17,.04][k]));else quad(q,[0,0,z],0,VI.map((c,k)=>c*(1+.8*h)*.45+[.055,.014,.13][k]*(.9+h)));}
  const m=(a(i)+a(i+1))/2,o=[Math.sin(m),-Math.cos(m),0];quad([pt(i,0,-1),pt(i+1,0,-1),pt(i+1,0,1),pt(i,0,1)],o,0,G2.map((c,k)=>c*.4+[.34,.20,.05][k]));quad([pt(i,1,-1),pt(i+1,1,-1),pt(i+1,1,1),pt(i,1,1)],o.map(v=>-v),0,G1.map((c,k)=>c*.4+[.30,.17,.04][k]));}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('aC',new T.Float32BufferAttribute(C,3));g.setAttribute('aM',new T.Float32BufferAttribute(M,3));g.setAttribute('aB',new T.Float32BufferAttribute(B,1));plain(g,[5,.2,.9,.5]);return g;}
geos.crescent=crescentGeo();
class Crescent{constructor(){this.a=new Rig('crescent');this.b=new Rig('moonmarks',false);this.a.mesh.material.side=T.DoubleSide;this.visible=false;}
 set(p,q,s){this.a.set(0,q,p,s);this.b.set(0,q,p,s);}get visible(){return this.a.visible;}set visible(v){this.a.visible=v;this.b.visible=v;}}
/* ------------------------------------------------ passes */
const SMN=1536,sRT=new T.WebGLRenderTarget(SMN,SMN,{depthTexture:new T.DepthTexture(SMN,SMN,T.UnsignedIntType),generateMipmaps:false});sRT.depthTexture.compareFunction=T.LessEqualCompare;sRT.depthTexture.minFilter=sRT.depthTexture.magFilter=T.LinearFilter;U.uShadow.value=sRT.depthTexture;
const sCam=new T.OrthographicCamera(-62,62,62,-62,1,520);
let wRT=null,needW=true,rRT=null,hdr=null,bA=null,bB=null,bC=null,bD=null,W=0,H=0,dpr=1;const rCam=new T.PerspectiveCamera();
const quadG=new T.PlaneGeometry(2,2),qScene=new T.Scene(),qCam=new T.Camera(),qMesh=new T.Mesh(quadG);qMesh.frustumCulled=false;qScene.add(qMesh);const QV=`varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}`;
const pm=(f,u)=>new T.ShaderMaterial({vertexShader:QV,fragmentShader:f,uniforms:u,depthTest:false,depthWrite:false});
const bloomT={value:1.05};const mDown=pm(`varying vec2 vU;uniform sampler2D t;uniform vec2 px;uniform float thr;void main(){vec3 s=vec3(0);for(int j=0;j<2;j++)for(int i=0;i<2;i++)s+=min(texture2D(t,vU+(vec2(i,j)*2.-1.)*px).rgb,vec3(8));s*=.25;float l=max(s.r,max(s.g,s.b));gl_FragColor=vec4(s*(l>thr?(l-thr)/l:0.),1.);}`,{t:{value:null},px:{value:new T.Vector2()},thr:bloomT});
const mBlur=pm(`varying vec2 vU;uniform sampler2D t;uniform vec2 px;void main(){vec3 s=texture2D(t,vU).rgb*.196;s+=(texture2D(t,vU+px*1.41).rgb+texture2D(t,vU-px*1.41).rgb)*.297;s+=(texture2D(t,vU+px*3.29).rgb+texture2D(t,vU-px*3.29).rgb)*.0945;s+=(texture2D(t,vU+px*5.2).rgb+texture2D(t,vU-px*5.2).rgb)*.0105;gl_FragColor=vec4(s,1.);}`,{t:{value:null},px:{value:new T.Vector2()}});
/* ------------------------------------------------ surface textures (normal, roughness, tone), drawn once at start */
const TN=18,TS=512;const texRT=new T.WebGLArrayRenderTarget(TS,TS,TN,{depthBuffer:false,generateMipmaps:false});{const t=texRT.texture;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=Math.min(8,ren.capabilities.getMaxAnisotropy());}
const TEX_F=`varying vec2 vU;uniform float L;
float h1(vec2 p,float P){p=mod(p,P);vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973)+L*.0917);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p,float P){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return mix(mix(h1(i,P),h1(i+vec2(1,0),P),f.x),mix(h1(i+vec2(0,1),P),h1(i+vec2(1,1),P),f.x),f.y);}
float fbm(vec2 u,float P){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(u*P,P);P*=2.;a*=.5;}return s;}
vec2 cell(vec2 u,float P){vec2 p=u*P,i=floor(p),f=p-i;float d=9.,id=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),c=i+g;vec2 o=vec2(h1(c,P),h1(c+37.,P));float q=length(g+o-f);if(q<d){d=q;id=h1(c+11.,P);}}return vec2(d,id);}
float S(float a,float b,float x){return smoothstep(a,b,x);}
/* x height, y roughness, z tone */
vec3 mt(vec2 u){float l=floor(L+.5);
 if(l==0.){float n=fbm(u,6.);float sc=S(.985,1.,vn(vec2(u.x*3.+u.y*.0,u.y*220.),220.)*S(.45,.7,fbm(u+.3,4.)));return vec3(vn(u*90.,90.)*.10+n*.05-sc*.35,.45+.25*(n-.5)+sc*.4,.50+.12*(n-.5)-sc*.10);}
 if(l==1.){float n=fbm(u,4.),f=fbm(u,24.);vec2 c=cell(u,26.);float pit=(1.-S(.10,.22,c.x))*step(.72,c.y);float st=fbm(u*vec2(1.,1.),3.);float cr=1.-S(.0,.012,abs(fbm(u+.17,5.)-.5));return vec3(n*.5+f*.35-pit*.9-cr*.6,.5+.5*(f-.5)+pit*.2,.50+.55*(st-.5)+.25*(f-.5)-pit*.18-cr*.16);}
 if(l==2.){vec2 c=cell(u,64.),d=cell(u+.31,110.);float g=1.-S(.0,.62,c.x),k=1.-S(.0,.6,d.x);float n=fbm(u,5.);float cr=1.-S(.0,.010,abs(fbm(u+.4,4.)-.5));return vec3(g*(.55+.6*c.y)+k*.35-cr*1.2,.55+.35*(.5-g)+.2*(n-.5),.42+.30*c.y*g+.22*(n-.5)-cr*.2);}
 if(l==3.){vec2 p=vec2(u.x*6.,u.y*16.);float r=floor(p.y);p.x+=mod(r,2.)*.5;vec2 i=floor(p),f=p-i;vec2 e=min(f,1.-f)*vec2(1.,.40);float m=S(.020,.055,min(e.x,e.y));float id=h1(vec2(mod(i.x,6.),i.y),64.);float n=fbm(u,20.);return vec3(m*(1.+.25*id)+n*.45*m+(1.-m)*n*.3,.62-.18*id*m+.2*(n-.5),mix(.34,.42+.26*id+.3*(n-.5),m));}
 if(l==4.){float w=fbm(u*vec2(1.,1.),3.);float r=vn(vec2(u.x*46.+w*5.,u.y*3.),46.);float g=vn(vec2(u.x*170.,u.y*8.),170.);float pl=fract(u.x*4.);float gp=S(.0,.018,min(pl,1.-pl));return vec3(r*.5+g*.35+gp*1.1,.55+.3*(r-.5),(.40+.26*r+.10*g)*mix(.45,1.,gp)+.06*h1(vec2(floor(u.x*4.),3.),4.));}
 if(l==5.){float b=vn(vec2(u.x*4.,u.y*260.),260.),n=fbm(u,5.),s=0.;for(int i=0;i<3;i++){float q=float(i);vec2 v=u*mat2(2.,1.+q,-1.-q,2.);s=max(s,S(.93,1.,vn(vec2(v.x*4.,v.y*90.),90.))*S(.5,.75,fbm(u+q*.23,5.)));}float w=S(.52,.75,fbm(u+.6,7.));return vec3(b*.10-s*.5-w*.10,.42+.20*(b-.5)+.35*w+.25*s,.52+.08*(b-.5)-.18*w+.10*s);}
 if(l==6.){vec2 p=u*40.;float a=mod(floor(p.x)+floor(p.y),4.);vec2 f=fract(p);bool wp=a<2.;float t=wp?f.x:f.y,o=wp?f.y:f.x;float h=sin(3.14159*t)*(.7+.3*sin(3.14159*o));float n=fbm(u,5.);return vec3(h*.85+.15*vn(u*160.,160.),.50+.24*(.5-h)+.2*(n-.5),.36+.22*h+.18*(n-.5));}
 if(l==7.){vec2 c=cell(u,34.),d=cell(u+.2,60.);float g=S(.02,.5,c.x),k=S(.0,.5,d.x),n=fbm(u,5.);return vec3(-g*.55-k*.25+n*.6,.45+.3*(g-.4)+.25*(n-.5),.54-.16*g+.24*(n-.5));}
 if(l==8.){vec2 p=vec2(u.x*8.,u.y*6.);float r=floor(p.y);vec2 f=fract(p);float a=sin(3.14159*f.x);float lp=f.y;float e=S(.0,.09,lp);float n=fbm(u,12.);float id=h1(vec2(floor(p.x),r),48.);return vec3(a*1.5+(1.-lp)*.9*e+n*.2,.45-.15*a+.2*(n-.5),(.28+.26*a+.12*id)*mix(.4,1.,e)+.12*(n-.5));}
 if(l==9.){float n=fbm(u,5.),f=fbm(u+.4,22.);vec2 c=cell(u,7.);float cr=1.-S(.0,.02,abs(fbm(u+.1,4.)-.5));return vec3(n*1.1+f*.55-cr*.8+c.y*.12,.6+.35*(f-.5),.48+.45*(n-.5)+.35*(f-.5)-cr*.18);}
 if(l==10.){vec2 c=cell(u,14.),d=cell(u+.37,22.);float g=1.-S(.0,.75,c.x),k=1.-S(.0,.7,d.x);return vec3(max(g,k*.8)*1.6,.55-.2*g,.26+.36*max(g*(.6+.6*c.y),k*(.5+.5*d.y)));}
 if(l==11.){float w=fbm(u,4.)*1.6;float a=vn(vec2(u.x*60.+w*8.,u.y*4.),60.),b=vn(vec2(u.x*150.+w*20.,u.y*6.),150.);return vec3(a*.9+b*.45,.45+.35*(.5-a),.32+.34*a+.14*b);}
 if(l==12.){vec2 c=cell(u,46.);float n=fbm(u,5.);return vec3(-(1.-S(.05,.22,c.x))*.35+n*.22,.48+.25*(n-.5),.50+.14*(n-.5));}
 if(l==13.){float g=0.,t=0.;for(int i=0;i<3;i++){float q=float(i);vec2 v=u*mat2(1.,q-1.,1.-q,1.);float a=vn(vec2(v.x*70.,v.y*14.),70.);g=max(g,a);t+=a;}float n=fbm(u,5.);return vec3(g*1.8,.6+.2*(n-.5),.20+.42*g+.30*(n-.5));}
 if(l==14.){vec2 p=vec2(u.x*2.,u.y*2.);float r=floor(p.y);p.x+=mod(r,2.)*.5;vec2 i=floor(p),f=p-i;vec2 e=min(f,1.-f)*vec2(5.,3.);float d=min(e.x,e.y);float m=S(.035,.16,d);float n=fbm(u,9.),g=fbm(u+.3,40.);vec2 c=cell(u,30.);float pit=(1.-S(.08,.2,c.x))*step(.8,c.y);return vec3(m*1.7+n*.55+g*.35-pit*.6,mix(.75,.42+.35*(n-.5),m)+pit*.2,mix(.20,.50+.40*(n-.5)+.18*(g-.5)-pit*.12,m));}
 if(l==16.){float w=fbm(u,3.),v=1.-S(.0,.035,abs(fbm(u+vec2(w*.45,w*.3),4.)-.5)),v2=1.-S(.0,.02,abs(fbm(u+vec2(.3-w*.3,.6+w*.5),7.)-.5));return vec3(-v*.12-v2*.06,.42+.2*v+.1*(w-.5),.60-.24*v-.12*v2+.14*(w-.5));}
 if(l==17.){float w=fbm(u,4.),q=abs(fbm(u+vec2(w*.35,-w*.25),5.)-.5);float cr=1.-S(.006,.026,q),rim=1.-S(.02,.09,q);vec2 c=cell(u,18.);float n=fbm(u+.3,14.);return vec3(n*1.1+c.y*.35-rim*.5-cr*1.2,mix(.62+.3*(n-.5),.0,cr),.42+.42*(n-.5)+.16*c.y-rim*.20);}
 float c=u.x*10.;float f=abs(fract(c)-.5)*2.;float w=S(.25,.75,f);float n=fbm(u,6.),ru=S(.56,.78,fbm(u+.5,8.));return vec3(w*2.2+n*.15,.42+.45*ru+.1*(n-.5),.40+.18*w-.16*ru+.12*(n-.5));}
void main(){const float e=1./512.;vec3 m=mt(vU);float a=mt(vU+vec2(e,0)).x,b=mt(vU+vec2(0,e)).x;vec2 d=vec2(a-m.x,b-m.x)*3.2;vec3 n=normalize(vec3(-d,1.));gl_FragColor=vec4(n.xy*.5+.5,clamp(m.y,0.,1.),clamp(m.z,0.,1.));}`;
function makeTextures(){const m=pm(TEX_F,{L:{value:0}});for(let i=0;i<TN;i++){m.uniforms.L.value=i;qMesh.material=m;m.uniformsNeedUpdate=true;ren.setRenderTarget(texRT,i);ren.render(qScene,qCam);}ren.setRenderTarget(null);const gl=ren.getContext(),tx=ren.properties.get(texRT.texture).__webglTexture;ren.state.bindTexture(gl.TEXTURE_2D_ARRAY,tx);gl.generateMipmap(gl.TEXTURE_2D_ARRAY);ren.state.bindTexture(gl.TEXTURE_2D_ARRAY,null);U.uTex.value=texRT.texture;m.dispose();}
/* a small camera beside the hero that keeps photographing the city, one side per frame, for real reflections */
const envRT=new T.WebGLCubeRenderTarget(256,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter}),blankC=new T.WebGLCubeRenderTarget(1),eCam=new T.CubeCamera(.5,1500,envRT);eCam.coordinateSystem=ren.coordinateSystem;eCam.updateCoordinateSystem();let eFace=0,eAll=true;const eP=new V3();const eLast=new V3(1e9,0,0);
function envPass(focus){const f=new V3(...focus);if(eLast.distanceTo(f)>70)eAll=true;eLast.copy(f);if(eAll||eFace===0)eP.set(f.x,f.y+4.2,f.z);eCam.position.copy(eP);U.uEnvP.value.copy(eP);eCam.updateMatrixWorld(true);const hid=[];for(const o of scene.children)if(o.isMesh&&o.visible&&!o.userData.stat&&o!==sky&&o!==water){hid.push(o);o.visible=false;}
 const a=[U.uEnvOn.value,U.uRon.value,U.uSon.value,U.uDet.value],wo=U.uWon.value;U.uWon.value=0;U.uWR.value=blankT;U.uEnvOn.value=0;U.uRon.value=0;U.uDet.value=0;U.uEnv.value=blankC.texture;U.uRefl.value=blankT;const n=eAll?6:1;for(let i=0;i<n;i++){const k=eAll?i:eFace;envRT.texture.generateMipmaps=eAll?i===5:k===5||k===2;ren.setRenderTarget(envRT,k);ren.clear();ren.render(scene,eCam.children[k]);}eFace=(eFace+1)%6;eAll=false;[U.uEnvOn.value,U.uRon.value,U.uSon.value,U.uDet.value]=a;U.uRefl.value=rRT.texture;U.uWR.value=wRT.texture;U.uWon.value=wo;U.uEnv.value=envRT.texture;for(const o of hid)o.visible=true;}
const post={exp:{value:1},flash:{value:new V3()},vig:{value:.75},zoom:{value:0},desat:{value:0}};
const mOut=pm(`varying vec2 vU;uniform sampler2D t,b1,b2;uniform vec3 flash;uniform float vig,zoom,desat,exp;vec3 g(vec2 u){return texture2D(t,u).rgb;}
float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec2 d=vU-.5;vec3 c=g(vU);if(zoom>.001){for(int i=1;i<6;i++)c+=g(vU-d*zoom*float(i)*.03);c/=6.;}c+=texture2D(b1,vU).rgb*.55+texture2D(b2,vU).rgb*.75;float vv=1.-vig*dot(d,d)*1.3;c=c*1.15*exp*vv+flash;c*=.72;c=c*(2.51*c+.03)/(c*(2.43*c+.59)+.14);c=clamp(c,0.,1.);c=mix(c,vec3(dot(c,vec3(.3,.6,.1))),desat);c=mix(12.92*c,1.055*pow(c,vec3(1./2.4))-.055,step(.0031308,c));gl_FragColor=vec4(c+(h(vU*913.)-.5)/255.,1.);}`,{t:{value:null},b1:{value:null},b2:{value:null},...post});
const Q={lv:0,wall:false,level:2,shadow:true,refl:true,msaa:4,scale:1,env:true,rs:.5};let texOK=false;let frame=0;
function resize(w,h,ratio){dpr=ratio;W=Math.max(2,Math.round(w*dpr));H=Math.max(2,Math.round(h*dpr));ren.setPixelRatio(1);ren.setSize(W,H,false);cam.aspect=w/h;for(const r of[hdr,bA,bB,bC,bD,rRT,wRT])r&&r.dispose();const o={type:T.HalfFloatType,generateMipmaps:false,depthBuffer:false};
 hdr=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,generateMipmaps:false,depthBuffer:true,samples:Q.msaa});const a=[Math.ceil(W/4),Math.ceil(H/4)],b=[Math.ceil(W/12),Math.ceil(H/12)];bA=new T.WebGLRenderTarget(...a,o);bB=new T.WebGLRenderTarget(...a,o);bC=new T.WebGLRenderTarget(...b,o);bD=new T.WebGLRenderTarget(...b,o);
 rRT=new T.WebGLRenderTarget(Math.ceil(W*Q.rs),Math.ceil(H*Q.rs),{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:true});U.uRefl.value=rRT.texture;needR=true;const ws=Q.wall?Q.rs:.02;wRT=new T.WebGLRenderTarget(Math.ceil(W*ws),Math.ceil(H*ws),{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,depthBuffer:true});U.uWR.value=wRT.texture;needW=true;}
function pass(m,rt){qMesh.material=m;ren.setRenderTarget(rt);ren.render(qScene,qCam);}
const swap=[],blankT=new T.DataTexture(new Uint8Array([0,0,0,255]),1,1);blankT.needsUpdate=true;
function shadowPass(c){const L=U.uSun.value,k=124/SMN;const f=new V3(...c);sCam.position.copy(f).addScaledVector(L,260);sCam.up.set(0,1,0);sCam.lookAt(f);sCam.updateMatrixWorld();/* snap to texels */const e=sCam.matrixWorldInverse.elements;const p=f.clone().applyMatrix4(sCam.matrixWorldInverse);
 const wx=sCam.position.dot(new V3(sCam.matrixWorld.elements[0],sCam.matrixWorld.elements[1],sCam.matrixWorld.elements[2])),wy=sCam.position.dot(new V3(sCam.matrixWorld.elements[4],sCam.matrixWorld.elements[5],sCam.matrixWorld.elements[6]));const dx=wx-Math.round(wx/k)*k,dy=wy-Math.round(wy/k)*k;sCam.position.x-=sCam.matrixWorld.elements[0]*dx+sCam.matrixWorld.elements[4]*dy;sCam.position.y-=sCam.matrixWorld.elements[1]*dx+sCam.matrixWorld.elements[5]*dy;sCam.position.z-=sCam.matrixWorld.elements[2]*dx+sCam.matrixWorld.elements[6]*dy;sCam.updateMatrixWorld();
 swap.length=0;scene.traverse(o=>{if(o.isMesh&&o.visible){const d=o.userData.depth;if(d&&(o.userData.cast!==false)){swap.push([o,o.material,true]);o.material=d;}else{swap.push([o,o.material,true]);o.visible=false;}}});
 ren.setRenderTarget(sRT);ren.clear();ren.render(scene,sCam);for(const[o,m,v]of swap){o.material=m;o.visible=v;}U.uSM.value.multiplyMatrices(sCam.projectionMatrix,sCam.matrixWorldInverse);}
const _pl=new T.Plane(),_v4=new T.Vector4(),_q4=new T.Vector4();
function reflPass(n,d,rt,um){rCam.fov=cam.fov;rCam.aspect=cam.aspect;rCam.near=cam.near;rCam.far=1500;const p=cam.position,fw=new V3(0,0,-1).applyQuaternion(cam.quaternion),up=new V3(0,1,0).applyQuaternion(cam.quaternion);const mv=(v,k)=>v.clone().addScaledVector(n,-2*(v.dot(n)-k));rCam.position.copy(mv(p,d));rCam.up.copy(mv(up,0));const f=mv(fw,0);rCam.lookAt(rCam.position.x+f.x,rCam.position.y+f.y,rCam.position.z+f.z);rCam.updateProjectionMatrix();rCam.updateMatrixWorld();rCam.matrixWorldInverse.copy(rCam.matrixWorld).invert();
 const pr=rCam.projectionMatrix;um.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(pr).multiply(rCam.matrixWorldInverse);
 _pl.set(n.clone(),-d);_pl.applyMatrix4(rCam.matrixWorldInverse);_v4.set(_pl.normal.x,_pl.normal.y,_pl.normal.z,_pl.constant);const e=pr.elements;_q4.set((Math.sign(_v4.x)+e[8])/e[0],(Math.sign(_v4.y)+e[9])/e[5],-1,(1+e[10])/e[14]);_v4.multiplyScalar(2/_v4.dot(_q4));e[2]=_v4.x;e[6]=_v4.y;e[10]=_v4.z+1;e[14]=_v4.w;rCam.projectionMatrixInverse.copy(pr).invert();
 const ron=U.uRon.value,dt_=U.uDet.value,wo=U.uWon.value;U.uRon.value=0;U.uWon.value=0;U.uDet.value=0;U.uRefl.value=blankT;U.uWR.value=blankT;const wv=water.visible;water.visible=false;ren.setRenderTarget(rt);ren.clear();skyU.uFull.value=1;ren.render(scene,rCam);water.visible=wv;U.uRon.value=ron;U.uWon.value=wo;U.uDet.value=dt_;U.uRefl.value=rRT.texture;U.uWR.value=wRT.texture;}
const UPV=new V3(0,1,0);
let needS=true,needR=true,lastW=null;
function render(focus,time){frame++;U.uT.value=time;cam.updateProjectionMatrix();cam.updateMatrixWorld();cam.matrixWorldInverse.copy(cam.matrixWorld).invert();U.uEye.value.copy(cam.position);
 const e=cam.matrixWorld.elements;F.r=[e[0],e[1],e[2]];F.u=[e[4],e[5],e[6]];F.e=[e[12],e[13],e[14]];
 return{flush(){if(api.skip){fn=0;dn=0;return;}fxg.setDrawRange(0,fn);for(const k of['position','aC','aUV']){const a=fxg.attributes[k];a.clearUpdateRanges();a.addUpdateRange(0,fn*a.itemSize);a.needsUpdate=true;}fxm.visible=fn>0;
  dyn.geometry.instanceCount=dn;dyn.visible=dn>0;for(const k of['iP','iH','iQ','iC','iM','iT']){const a=dyn.geometry.attributes[k];a.clearUpdateRanges();a.addUpdateRange(0,dn*a.itemSize);a.needsUpdate=true;}
  if(!texOK){U.uEnv.value=blankC.texture;makeTextures();texOK=true;}U.uSon.value=Q.shadow?1:0;if(needS||Q.shadow&&(Q.level>1||frame%2===0)){shadowPass(focus);needS=false;}
  U.uEnvOn.value=Q.env?1:0;if(Q.env&&(eAll||Q.level>1||frame%2===0))envPass(api.focus||focus);cullSmall();const wantR=Q.refl&&cam.position.y<44,wl=Q.wall&&api.wall;U.uRon.value=wantR?1:0;U.uWon.value=wl?1:0;const alt=wantR&&wl&&Q.level<2;if(wantR&&(needR||Q.level>1||frame%2===1)){reflPass(UPV,.05,rRT,U.uRM.value);needR=false;}if(!wantR)needR=true;
  if(wl){if(needW||Q.level>1||wl!==lastW||!alt&&frame%2===1||alt&&frame%2===0){const n=new V3(...wl.n);U.uWP.value.set(wl.n[0],wl.n[1],wl.n[2],wl.d);reflPass(n,wl.d,wRT,U.uWM.value);needW=false;lastW=wl;}}else{needW=true;lastW=null;}
  ren.setRenderTarget(hdr);ren.clear();skyU.uFull.value=1;ren.render(scene,cam);
  mDown.uniforms.t.value=hdr.texture;mDown.uniforms.px.value.set(1/W,1/H);pass(mDown,bA);
  const bl=(a,b,x,y)=>{mBlur.uniforms.t.value=a.texture;mBlur.uniforms.px.value.set(x,y);pass(mBlur,b);};bl(bA,bB,1/bA.width,0);bl(bB,bA,0,1/bA.height);bl(bA,bD,1/bA.width*1.5,0);bl(bD,bC,0,1/bC.height);bl(bC,bD,1/bC.width,0);bl(bD,bC,0,1/bC.height);
  mOut.uniforms.t.value=hdr.texture;mOut.uniforms.b1.value=bA.texture;mOut.uniforms.b2.value=bC.texture;pass(mOut,null);fn=0;dn=0;}};}
ren.setClearColor(0x000000,1);
/* ------------------------------------------------ light and sky of every place on the map */
const mixD=(a,b,d)=>a.map((v,i)=>v+(b[i]-v)*d);
const PRE={
 night:{hz:[.105,.115,.27],md:[.030,.045,.135],zn:[.008,.012,.045],low:[.018,.016,.060],sun:[.95,1.12,1.85],ag:[.075,.085,.17],as:[.15,.19,.42],fi:[.36,.40,.62],rim:[.50,.54,1.05],gl:[.187,.231,.44],c1:[.07,.09,.21],c2:[.07,.09,.21],cs:[.46,.55,.95],disc:[.86,.90,1.18],stars:1,cl:1,sd:0,fog:560,bt:1.05,ex:1,sd3:[.16,.60,.78],md3:[.10,.30,.95]},
 neon:{hz:[.44,.20,.46],md:[.085,.105,.42],zn:[.012,.022,.115],low:[.055,.020,.105],sun:[1.05,1.053,1.85],ag:[.101,.085,.20],as:[.20,.19,.495],fi:[.36,.40,.62],rim:[.50,.54,1.05],gl:[.187,.231,.44],c1:[.07,.09,.21],c2:[.50,.17,.48],cs:[.46,.55,.95],disc:[.86,.90,1.18],stars:1,cl:1,sd:0,fog:600,bt:1.05,ex:1,sd3:[.16,.60,.78],md3:[.10,.30,.95]},
 hub:{hz:[.24,.13,.48],md:[.065,.045,.25],zn:[.012,.012,.075],low:[.040,.018,.12],sun:[1.05,1.0,2.0],ag:[.095,.075,.21],as:[.19,.17,.48],fi:[.40,.36,.68],rim:[.62,.46,1.2],gl:[.20,.20,.48],c1:[.12,.08,.30],c2:[.34,.14,.52],cs:[.50,.50,1.0],disc:[.90,.88,1.25],stars:1.2,cl:.9,sd:0,fog:1000,bt:1.05,ex:1.04,sd3:[-.30,.62,.72],md3:[-.18,.34,.92]},
 celestia:{hz:[.84,.46,.44],md:[.33,.25,.72],zn:[.07,.075,.38],low:[.40,.20,.46],sun:[3.15,2.02,1.02],ag:[.25,.17,.20],as:[.30,.27,.56],fi:[.26,.20,.28],rim:[.80,.56,.46],gl:[.95,.48,.16],c1:[.85,.52,.78],c2:[1.10,.60,.52],cs:[1.7,1.05,.58],disc:[1.5,1.0,.48],stars:.16,cl:1.1,sd:1,fog:1700,bt:2.3,ex:.86,sd3:[.52,.56,.64],md3:[.52,.42,.74]},
 elemental:{hz:[.46,.68,.92],md:[.13,.36,.86],zn:[.035,.13,.52],low:[.24,.42,.80],sun:[3.4,2.9,2.1],ag:[.16,.18,.12],as:[.26,.39,.66],fi:[.18,.20,.21],rim:[.50,.60,.68],gl:[.42,.36,.22],c1:[1.05,1.12,1.25],c2:[.95,1.02,1.16],cs:[1.6,1.5,1.3],disc:[1.5,1.35,1.0],stars:.03,cl:1.3,sd:1,fog:1900,bt:2.4,ex:.90,sd3:[-.46,.68,-.57],md3:[-.46,.68,-.57]},
 crimson:{hz:[.36,.030,.032],md:[.10,.010,.020],zn:[.020,.004,.012],low:[.13,.008,.014],sun:[1.62,.86,.86],ag:[.080,.044,.058],as:[.17,.088,.125],fi:[.46,.33,.38],rim:[1.15,.32,.32],gl:[.42,.045,.040],c1:[.13,.018,.028],c2:[.44,.042,.040],cs:[.90,.16,.12],disc:[1.3,.15,.10],stars:.6,cl:1.2,sd:0,fog:860,bt:1.05,ex:1.10,sd3:[-.62,.60,.50],md3:[.78,.40,.48]}};
const envK=[['hz','uHz'],['md','uMd'],['zn','uZn'],['low','uLow'],['sun','uSunC'],['ag','uAmbG'],['as','uAmbS'],['fi','uFill'],['rim','uRim'],['gl','uGlowC'],['c1','uCl1'],['c2','uCl2'],['cs','uClS'],['disc','uDiscC']];
function setEnv(w){/* w: {name:weight}, weights add to 1 */const f=k=>{const o=[0,0,0];for(const n in w){const v=PRE[n][k];for(let i=0;i<3;i++)o[i]+=v[i]*w[n];}return o;},g=k=>{let o=0;for(const n in w)o+=PRE[n][k]*w[n];return o;};for(const[k,u]of envK)U[u].value.set(...f(k));U.uSun.value.set(...f('sd3')).normalize();U.uMoon.value.set(...f('md3')).normalize();U.uStars.value=g('stars');U.uClA.value=g('cl');U.uSunD.value=g('sd')>.5?1:0;const e=Math.abs(g('sd')-.5)*2;U.uDiscC.value.multiplyScalar(.15+.85*e);U.uFog.value=g('fog');F.cov=.88*g('sd');F.gain=1+.3*g('sd');bloomT.value=g('bt');post.exp.value=g('ex');}
setEnv({night:1});
/* planets, the galaxy and the light rings around the islands */
const deco=(g,f,u={},o={})=>{const q=new T.Mesh(g,mat(`varying vec3 vN,vW;varying vec2 vU;void main(){vN=normalize(mat3(modelMatrix)*normal);vU=uv;vec4 p=modelMatrix*vec4(position,1.);vW=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,G_SKY+`varying vec3 vN,vW;varying vec2 vU;`+f,u,o));q.userData.stat=1;scene.add(q);return q;};
const PLANET=`uniform vec3 a,b,g;uniform float k;void main(){vec3 vd=normalize(vW-cameraPosition),n=normalize(vN);float l=clamp(dot(n,normalize(vec3(-.45,.55,.55)))*.9+.25,0.,1.);vec2 p=n.xy*3.+n.z*2.;float f=vn(p*1.3+k)*.5+vn(p*3.1+k*3.)*.3+vn(p*7.+k)*.2;vec3 c=mix(a,b,ss(.35,.65,f))*(.6+.8*f);float cr=0.;for(int i=0;i<5;i++){float q=float(i);vec3 o=normalize(vec3(hsh(vec2(q,k),1.)-.5,hsh(vec2(q,k),2.)-.5,hsh(vec2(q,k),3.)-.5));float e=acos(clamp(dot(n,o),-1.,1.))/(.10+.16*hsh(vec2(q,k),4.));cr+=ss(1.2,1.,e)*ss(.7,1.,e)*.5-.3*(1.-ss(.6,1.,e));}c*=1.+cr*.6;float r=pow(1.-clamp(-dot(n,vd),0.,1.),2.6);float an;vec3 s=skyb(vd,an);c=c*l+g*r*(.35+.9*l);c=mix(s+c*.30,c,clamp(uStars*.9+.12,0.,1.));gl_FragColor=vec4(c,1.);}`;
function planet(p,r,a,b,g,k){const q=deco(new T.IcosahedronGeometry(r,5),PLANET,{a:{value:new V3(...a)},b:{value:new V3(...b)},g:{value:new V3(...g)},k:{value:k}});q.position.set(...p);q.updateMatrixWorld();return q;}
function halo(p,R,w,c,tilt=[0,0],a=1){const g=new T.TorusGeometry(R,w,4,150);g.rotateX(Math.PI/2);const q=deco(g,`uniform vec3 a;void main(){float s=.55+.45*sin(vU.x*6.2832*3.-uT*.5);vec3 c=a*(.35+s*s*1.5);gl_FragColor=vec4(c*mix(.35,1.,clamp(uStars,0.,1.)),0.);}`,{a:{value:new V3(c[0]*a,c[1]*a,c[2]*a)}},{transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor});q.position.set(...p);q.rotation.set(tilt[0],0,tilt[1]);q.updateMatrixWorld();q.renderOrder=6;return q;}
function galaxy(p,R,look){const q=deco(new T.PlaneGeometry(R*2,R*2),`void main(){vec2 d=(vU-.5)*2.;d.y*=1.9;float r=length(d);if(r>1.||uStars<.12)discard;float a=atan(d.y,d.x);float sp=.5+.5*cos(a*2.+log(r+.04)*5.2-uT*.02);float n=vn(d*9.+sp)*.6+vn(d*26.)*.4;float e=ss(1.,.15,r);vec3 c=mix(vec3(.42,.16,.85),vec3(.95,.45,.75),ss(.75,.1,r))*pow(sp,2.2)*n*e*1.5+vec3(1.5,1.05,.75)*exp(-r*r*46.)*1.6+vec3(.6,.35,.7)*exp(-r*7.)*.8;float h=hsh(floor(d*150.),2.);c+=vec3(1.1,1.,1.2)*step(.988,h)*e*sp;gl_FragColor=vec4(c*min(uStars,1.),0.);}`,{},{transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor});q.position.set(...p);q.lookAt(...look);q.updateMatrixWorld();q.renderOrder=6;return q;}
/* ------------------------------------------------ long hair and the fox tail: chains of blocks */
const HAIRT=[11,.30,0,1.5];
const STR={
 sylthara:(()=>{const o=[];for(const[sg,c]of[[1,[[.40,.012,.020],[.62,.035,.040],[.30,.008,.016]]],[-1,[[.006,.170,.070],[.018,.310,.125],[.004,.120,.050]]]])for(let i=0;i<11;i++){const a=i/10,z=sg*(.08+.66*a),x=-.60+.44*a*a+(i%2)*.10,L=3.7-.5*a+[0,.5,.2,.7,.1,.4][i%6],N=6,r=[];for(let k=0;k<=N;k++){const u=k/N;r.push([x-.30*Math.sin(u*2.2)-.42*u*(1-a)+.10*Math.sin(u*7+i),.55-.10*a-u*L,z+sg*(u*(.18+1.35*a)+.26*Math.sin(u*7.5+i*2.1)*u)]);}o.push({b:2,r,w:[.22,.25,.24,.27,.21,.12].map(v=>v*(.85+.3*((i*7)%5)/4)),d:.17,c:c[i%3],st:[60,26,13,8,6,5],g:5});}return o;})(),
 light:[{b:0,r:[[-.42,.20,.12],[-.95,.02,.42],[-1.45,.10,.86],[-1.88,.48,1.30],[-2.12,1.06,1.62],[-2.18,1.74,1.76],[-2.02,2.38,1.74]],w:[.20,.38,.54,.64,.62,.44],d:0,tail:1,c:[.62,.61,.65],st:[90,40,26,20,17,15],g:0}]};
const _yq=n=>{const c=clamp(n[1],-1,1),l=Math.hypot(n[0],n[2]);if(l<1e-5)return[0,0,0,1];return qax(n[2]/l,0,-n[0]/l,Math.acos(c));};
class Strands{constructor(kind,s=1){this.d=STR[kind];this.s=s;this.ok=false;this.x=this.d.map(o=>o.r.map(()=>[0,0,0]));this.v=this.d.map(o=>o.r.map(()=>[0,0,0]));this.last=[0,0,0];this.dn=0;}
 rest(J,o,k){const b=o.b===2?J.nk:J.hip,q=J.W[o.b],p=o.r[k],h=o.b===2?.74:0,v=qrot(q,[p[0],p[1]+h,p[2]]),s=this.s;return[b[0]+v[0]*s,b[1]+v[1]*s,b[2]+v[2]*s];}
 step(J,wind,dt){dt=Math.min(dt,.04);const mv=[J.hip[0]-this.last[0],J.hip[1]-this.last[1],J.hip[2]-this.last[2]],far=Math.hypot(...mv)>12;this.last=J.hip.slice();const n=2,h=dt/n,s=this.s,ay=J.nk[1]-J.hip[1],ax=J.nk[0]-J.hip[0],az=J.nk[2]-J.hip[2],al=ax*ax+ay*ay+az*az;
  this.d.forEach((o,i)=>{const X=this.x[i],V=this.v[i],K=o.r.length,R=o.r.map((_,k)=>this.rest(J,o,k));if(!this.ok||far){for(let k=0;k<K;k++){X[k]=R[k].slice();V[k]=[0,0,0];}return;}
   const LL=o.L||(o.L=o.r.slice(1).map((p,k)=>Math.hypot(p[0]-o.r[k][0],p[1]-o.r[k][1],p[2]-o.r[k][2])));
   for(let q=0;q<n;q++){X[0]=R[0];for(let k=1;k<K;k++){const a=o.st[k-1],p0=X[k].slice(),w=1-Math.exp(-a*h);for(let j=0;j<3;j++){V[k][j]+=(wind[j]*(o.tail?.25:.55)-(j===1?o.g:0)-V[k][j]*1.6)*h;X[k][j]+=V[k][j]*h;X[k][j]+=(R[k][j]-X[k][j])*w;}
     const d=[X[k][0]-X[k-1][0],X[k][1]-X[k-1][1],X[k][2]-X[k-1][2]],l=Math.hypot(...d)+1e-6,t=LL[k-1]*s/l;for(let j=0;j<3;j++)X[k][j]=X[k-1][j]+d[j]*t;
     if(!o.tail){/* stay out of the body */let u=((X[k][0]-J.hip[0])*ax+(X[k][1]-J.hip[1])*ay+(X[k][2]-J.hip[2])*az)/(al+1e-6);u=clamp(u,-.3,.9);const c=[J.hip[0]+ax*u,J.hip[1]+ay*u,J.hip[2]+az*u],e=[X[k][0]-c[0],X[k][1]-c[1],X[k][2]-c[2]],m=Math.hypot(...e)+1e-6,rr=.80*s;if(m<rr)for(let j=0;j<3;j++)X[k][j]=c[j]+e[j]/m*rr;}
     for(let j=0;j<3;j++)V[k][j]=clamp((X[k][j]-p0[j])/h*.6,-60,60);}}});this.ok=true;}
 draw(e=0){const s=this.s;this.d.forEach((o,i)=>{const X=this.x[i];for(let k=0;k<X.length-1;k++){const a=X[k],b=X[k+1],d=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],l=Math.hypot(...d)+1e-6,n=[d[0]/l,d[1]/l,d[2]/l],q=_yq(n),w=o.w[k]*s,m=[(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2];
   if(o.tail){dbox(m[0],m[1],m[2],w*.86,l*.62,w*.86,q,k===5?[.72,.70,.73]:o.c,0,0,2,.09*s,HAIRT);for(let j=0;j<6;j++){const an=j*1.047+k*.6,t=qmul(q,qmul(qax(0,1,0,an),qax(0,0,1,-.36))),v=qrot(t,[w*.72,l*.10,0]);dbox(m[0]+v[0],m[1]+v[1],m[2]+v[2],w*.30,l*.78,w*.36,t,j%3?o.c:[.50,.49,.56],0,0,2,.05*s,HAIRT);}}
   else dbox(m[0],m[1],m[2],w*.72,l*.58,w,q,k===5?o.c.map(v=>v*1.25):o.c,0,0,2,.05*s,HAIRT);}});}}
const api={focus:null,wall:null,setEnv,PRE,planet,halo,galaxy,Strands,plain,envReset(){eAll=true;},T,ren,scene,cam,U,post,Q,resize,render,addStatic,dbox,F,Actor,Rig,Pose,Cape,Crescent,surfY,qmul,qrot,qax,qyaw,dur,MV,clamp,lerp,chunks,water,skip:false,get fxn(){return fn;}};return api;
};
