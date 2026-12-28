/* Sylthara's Grim Reaper form, and the scythe she carries in it. */
(function(){
'use strict';
const MV=window.MOVES,PI=Math.PI,sin=Math.sin,cos=Math.cos,D=PI/180;
const qm=(a,b)=>[a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2]],ax=(x,y,z,a)=>{const s=sin(a*D/2);return[x*s,y*s,z*s,cos(a*D/2)];};
const Q=(x=0,y=0,z=0)=>qm(ax(0,1,0,y),qm(ax(0,0,1,z),ax(1,0,0,x)));
const CL=[6,.62,0,1.6],ME=[5,.24,.9,.8],GT=[5,.28,.8,.8],BNT=[16,.46,0,.5],LE=[7,.40,0,1.3];
const BK=[.016,.014,.022],BK2=[.034,.030,.046],BONE=[.70,.64,.52],BN2=[.52,.46,.36],GD=[.44,.27,.065],SOUL=[.18,1.25,.50],RED=[1.25,.10,.10],IRON=[.075,.080,.105];
const mk=()=>{const R=[],B=(b,x,y,z,hx,hy,hz,c,o={})=>{const r=[b,x,y,z,...(o.q||[0,0,0,1]),hx,hy,hz,o.v===undefined?Math.min(.12,Math.min(hx,hy,hz)*.32):o.v,c[0],c[1],c[2],o.m||5,o.e||0,o.f===undefined?2:o.f];if(o.t)r.bm=[0,...o.t];R.push(r);return r;};return{R,B};};
{const{R,B}=mk(),S=MV.models.sylthara,near=(a,b)=>Math.abs(a-b)<.02;
 /* her own body: the white dress turns to grave cloth, the gold gets old */
 S.forEach((b,i)=>{const n=b[0];if(n===2&&(i>=180||i===168||i===169||i===177||i===178))return;/* no crown */if(n===2&&i>=170&&i<=176)return;/* the left eye goes behind the mask */if((n===4||n===6)&&(i===247||i===296))return;if(n===1&&(i===6||i===19||i===34))return;if(n===2&&b[1]<-.60)return;if(n===2&&i>=90&&i<=160&&!(b[1]>.12&&b[3]>-.05&&b[3]<.58&&b[2]>.4))return;/* only the red fringe: the rest is under the hood, and nothing falls over the skull */
  const c=b.slice();if(b.bm)c.bm=b.bm.slice();if(near(b[12],.80)&&near(b[13],.78)){[c[12],c[13],c[14]]=BK2;c.bm=[0,...CL];}else if(near(b[12],.66)&&near(b[13],.63)){[c[12],c[13],c[14]]=BK;c.bm=[0,...CL];}else if(near(b[12],.86)&&near(b[13],.55)&&b[15]===5&&(n===11||n===12)){[c[12],c[13],c[14]]=BK2;c.bm=[0,...LE];}else if(near(b[12],.86)&&near(b[13],.55)&&b[15]===5){[c[12],c[13],c[14]]=GD;c.bm=[0,...GT];}else if(near(b[12],.62)&&near(b[13],.36)){[c[12],c[13],c[14]]=[.40,.24,.06];}R.push(c);});
 /* the hood: a peaked roof of black cloth, open at the front */
 B(2,-.64,.74,0,.09,.66,.64,BK,{t:CL,v:.05});B(2,-.62,1.44,0,.10,.24,.40,BK,{t:CL,v:.05,q:Q(0,0,10)});B(2,-.80,1.30,0,.14,.30,.24,BK,{t:CL,v:.06,q:Q(0,0,24)});B(2,-.98,1.02,0,.09,.28,.13,BK2,{t:CL,v:.04,q:Q(0,0,14)});B(2,-1.08,.72,0,.06,.20,.08,BK,{t:CL,v:.03,q:Q(0,0,8)});
 for(const s of[-1,1]){/* roof, side, front fold */B(2,-.06,1.585,s*.335,.68,.075,.41,BK,{t:CL,v:.03,q:Q(s*27)});B(2,-.08,.86,s*.715,.64,.62,.065,BK,{t:CL,v:.04,q:Q(s*-4)});B(2,.55,.92,s*.70,.115,.60,.075,BK2,{t:CL,v:.035,q:Q(s*-5,0,-4)});B(2,.645,.94,s*.665,.028,.56,.026,GD,{t:GT,v:.008,q:Q(s*-5,0,-4)});B(2,.62,1.56,s*.33,.10,.095,.40,BK2,{t:CL,v:.035,q:Q(s*27)});B(2,.71,1.50,s*.32,.026,.030,.37,GD,{t:GT,v:.008,q:Q(s*27)});B(2,.38,.30,s*.63,.20,.16,.12,BK,{t:CL,v:.05,q:Q(0,0,20)});B(2,-.24,.18,s*.58,.46,.15,.20,BK,{t:CL,v:.05});}
 B(2,.63,1.735,0,.10,.075,.09,BK2,{t:CL,v:.02,q:Q(45)});B(2,.725,1.70,0,.028,.085,.085,SOUL,{m:3,e:1.8,v:0,q:Q(45)});
 /* a crown of bone thorns along the edge of it */
 for(let i=-2;i<=2;i++){const z=i*.27,y=1.80-.51*Math.abs(z)*1.0,h=.40-.06*Math.abs(i);B(2,.42,y+h*.42,z,.046,h*.58,.046,BONE,{t:BNT,v:.016,q:Q(i*13,0,8)});B(2,.35,y+h*1.14,z+i*.075,.028,h*.36,.028,BONE,{t:BNT,v:.010,q:Q(i*8,0,20)});}
 /* half a skull over her left side, a soul burning in the eye */
 B(2,.595,.66,-.300,.030,.36,.290,BONE,{t:BNT,v:.03});B(2,.590,1.06,-.29,.035,.13,.28,BONE,{t:BNT,v:.03});B(2,.560,1.06,-.02,.05,.12,.04,BN2,{t:BNT,v:.01});B(2,.614,.71,-.285,.024,.150,.165,[.008,.006,.010],{v:0,f:1});B(2,.634,.705,-.275,.014,.036,.040,SOUL,{m:3,e:2.0,v:0,q:Q(45)});B(2,.630,.520,-.045,.016,.070,.045,[.008,.006,.010],{v:0,f:1,q:Q(-18)});B(2,.625,.890,-.30,.040,.036,.21,BN2,{t:BNT,v:.012,q:Q(-10)});B(2,.612,.545,-.44,.040,.048,.12,BN2,{t:BNT,v:.012,q:Q(-14)});
 B(2,.628,.340,-.235,.010,.082,.235,[.008,.006,.010],{v:0,f:1});for(let i=0;i<4;i++){B(2,.636,.385,-.065-i*.108,.016,.044,.042,BONE,{t:BNT,v:.008});B(2,.632,.290,-.065-i*.108,.016,.036,.040,BN2,{t:BNT,v:.008});}B(2,.592,.205,-.23,.045,.048,.24,BN2,{t:BNT,v:.012});B(2,.622,1.03,-.42,.012,.11,.009,[.05,.04,.04],{v:0,f:1,q:Q(24)});B(2,.622,.98,-.17,.012,.07,.009,[.05,.04,.04],{v:0,f:1,q:Q(-30)});
 /* chest: ribs, and the soul inside them */
 B(1,.36,1.00,0,.17,.40,.60,BK,{t:CL,v:.06});B(1,.545,1.00,0,.030,.36,.055,BONE,{t:BNT,v:.015});for(let i=0;i<4;i++)for(const s of[-1,1]){B(1,.535,1.26-.17*i,s*(.24-.012*i),.030,.036,.20-.018*i,BONE,{t:BNT,v:.014,q:Q(s*-14,0,0)});B(1,.44,1.20-.17*i,s*(.47-.03*i),.11,.034,.045,BN2,{t:BNT,v:.012,q:Q(0,0,8)});}B(1,.562,1.06,0,.030,.095,.080,SOUL,{m:3,e:2.4,v:0,q:Q(45)});B(1,.560,1.06,0,.024,.15,.13,[.02,.30,.12],{m:3,e:.8,v:0,q:Q(45)});
 B(1,0,1.55,0,.42,.16,.52,BK,{t:CL,v:.06});for(const s of[-1,1]){B(1,.30,1.60,s*.30,.20,.12,.26,BK2,{t:CL,v:.05,q:Q(s*16,s*-20,-14)});}
 /* shoulders: bone thorns */
 for(const s of[-1,1])for(let i=0;i<3;i++){const z=s*(1.02+.19*i),h=.44-.09*i;B(1,-.05,1.66+h*.35-.08*i,z,.085,h*.62,.075,BONE,{t:BNT,v:.025,q:Q(s*(16+i*16),0,6)});B(1,-.10,1.70+h*1.05-.10*i,z+s*(.12+.10*i),.050,h*.44,.045,BONE,{t:BNT,v:.015,q:Q(s*(26+i*20),0,12)});}
 /* hands of bone */
 for(const[f,s]of[[4,-1],[6,1]]){B(f,0,-.90,0,.17,.10,.20,BONE,{t:BNT,v:.04});for(let i=0;i<4;i++){B(f,.12,-1.05,-.15+i*.10,.055,.10,.036,BONE,{t:BNT,v:.015,q:Q(0,0,18)});B(f,.075,-1.17,-.15+i*.10,.045,.065,.030,BN2,{t:BNT,v:.012,q:Q(0,0,-24)});}B(f,.03,-.80,0,.20,.035,.23,GD,{t:GT,v:.01});B(f,.215,-.62,0,.03,.10,.05,s>0?RED:SOUL,{m:3,e:1.7,v:0,q:Q(45)});}
 /* the robe: long torn strips from the waist */
 for(let i=0;i<13;i++){const a=(i/13*2-1)*PI*.80+PI,x=cos(a)*.52-.06,z=sin(a)*.74,L=.62+.24*((i*5)%4)/3;B(0,x+cos(a)*.10,-.30-L,z+sin(a)*.13,.045,L,.185,i%2?BK:BK2,{t:CL,v:.02,q:Q(sin(a)*-9,-a/D*0,cos(a)*9)});if(i%3===1)B(0,x+cos(a)*.16,-.34-L*1.9,z+sin(a)*.20,.050,.05,.10,SOUL.map(v=>v*.6),{m:3,e:.9,v:0});}
 B(0,.43,.18,0,.05,.11,.16,BONE,{t:BNT,v:.03});for(const s of[-1,1]){B(0,.475,.21,s*.075,.02,.038,.042,[.01,.008,.012],{v:0,f:1});B(0,.488,.21,s*.075,.012,.016,.016,s>0?RED:SOUL,{m:3,e:2.2,v:0});}B(0,.465,.105,0,.02,.02,.09,[.01,.008,.012],{v:0,f:1});
 MV.models.reaper=R;}
/* the scythe: +y runs up the handle from her right hand, the blade reaches out along +x */
{const{R,B}=mk();for(let i=0;i<9;i++){const y=-2.5+i*.66;B(0,.05*sin(i*1.7),y,.04*cos(i*2.1),.085,.36,.085,i%2?[.055,.032,.026]:[.075,.044,.034],{t:[4,.7,0,.6],v:.03,q:Q(0,i*21,0)});}
 for(const y of[-2.55,-.75,.55,2.55])B(0,0,y,0,.115,.055,.115,GD,{t:GT,v:.015});B(0,0,-2.85,0,.07,.24,.07,IRON,{t:ME,v:.02});B(0,0,-2.72,0,.10,.10,.10,SOUL,{m:3,e:1.6,v:0,q:Q(45,45)});for(let i=0;i<4;i++)B(0,0,-.34+i*.20,0,.105,.030,.110,[.20,.012,.020],{t:LE,v:0,q:Q(i%2?16:-16)});
 /* where the blade is held: a small skull */B(0,.02,3.02,0,.17,.20,.17,BONE,{t:BNT,v:.05});B(0,.16,2.90,0,.09,.12,.12,BN2,{t:BNT,v:.03});for(const s of[-1,1])B(0,.175,3.07,s*.085,.03,.05,.045,s>0?RED:SOUL,{m:3,e:2.4,v:0});for(let i=0;i<3;i++)B(0,-.18-.13*i,3.10+.16*i,0,.10,.05,.045,IRON,{t:ME,v:.015,q:Q(0,0,-52)});B(0,-.05,3.34,0,.05,.22,.05,GD,{t:GT,v:.015,q:Q(0,0,12)});
 /* the blade: a crescent, thick at the back, thin and burning along the cut */const N=11;for(let i=0;i<N;i++){const u=i/(N-1),a=lerpA(u),w=.40*Math.pow(1-u,.55)+.05,x=.16+a[0],y=3.16+a[1],q=Q(0,0,a[2]);B(0,x,y,0,.24,w*.50,.050-.022*u,[.095,.100,.130],{t:ME,q,v:.012});const n=[-sin(a[2]*D),cos(a[2]*D)];B(0,x+n[0]*w*.48,y+n[1]*w*.48,0,.24,.045,.062-.024*u,i%3===1?[.42,.035,.045]:GD,{t:GT,q,v:.012});B(0,x-n[0]*w*.62,y-n[1]*w*.62,0,.235,w*.20+.020,.022,[.34,.40,.44],{t:[5,.14,1,.8],q,v:.008});B(0,x-n[0]*(w*.84+.02),y-n[1]*(w*.84+.02),0,.235,.022,.016,SOUL,{m:3,e:2.3,q,v:0});if(i%2===1&&i<9)B(0,x,y,0,.07,.035,.060-.022*u,SOUL,{m:3,e:1.4,q:Q(0,0,a[2]+45),v:0});}
 MV.models.scythe=R;}
/* along the crescent: position, and the angle there in degrees */function lerpA(u){const g=68-126*u,th=g*D,r=2.05;return[r*(sin(68*D)-sin(th)),r*(cos(th)-cos(68*D))*.95,g*.98];}
MV.SCY={at:lerpA};
})();
