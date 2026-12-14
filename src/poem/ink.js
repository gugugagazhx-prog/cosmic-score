// The two halves share the exact same sample indices before and after conversion.
const darkInk='#10191b',vellum='#fff9df',ochre='#a36b31',vermilion='#b0311e';
function paper(t){
 bg('#839f9f','#d9cdb3','#decba9','#728f90');
 over();haze(785,395,944,'#fff9e6',.86,.57);
 vapor(t,642,'#fcf2d8',.53,66);
 for(let j=0;j<54;j++){
  let [a,b,d,h]=dust[j+46],fn=v=>[v*1840-120,232+170*d+235*sin(pi*v+.64+h)+104*sin(v*5+a+t*.1)+v*28*sin(13*v+b)];
  drawCurve(fn,100,j%5?ochre:skinGold,.46+a*.69,.075)
 }
 for(let i=0;i<4;i++)inkBird(107+64*i+t*12,234+i*19+21*sin(t*.48+i),.24+i*.073,t+i);
 for(let i=0;i<4;i++)inkBird(1378+61*i-t*11,209+i*22+17*cos(t*.39+i),.37-i*.045,t+i);
 grain(t,true,1473)
}
const skinGold='#f7da9e';
function eightPoint(s,v,t,delta=0){
 const a=pi*v,z=1+.105*cos(a+t*.58),r=sin(a);
 return [800+s*(506+delta)*r*z,393+(425+delta*.87)*r*cos(a)+13*r*sin(12*v+t*1.74)]
}
// Times are offsets from 240.49. The two heads arrive once at 共 (247.22).
const meetAt=6.73,landAt=7.84;
function inkSpan(t){
 const u=clamp(t/meetAt),done=t>=meetAt-1e-7;
 const lead=done?1:.12+.88*(u-.048*sin(TAU*u));
 const tail=done?0:.12*(1-.79*u-.21*u**6);
 return {tail,lead,done}
}
function twinInk(s,q,t){
 let a=pi*q,r=sin(a),b=cos(a),d=1+.31*b*b;
 return [800+s*538*r/d,383+458*r*b/d]
}
function calligraphy(t){
 let {tail,lead,done}=inkSpan(t),turn=ramp(t,meetAt+.105,7.61),fade=1-ramp(turn,.74,.999);
 let time=t<landAt?mix(6.55,7.94,ramp(t,7.23,landAt)):t+.10*(1-ramp(t,landAt,9.37));
 let rig=nibPose(time),al=1-ramp(t,12.53,13.55);
 if(al<=0)return;
 if(fade>.001)for(let s of [-1,1]){
  let pigment=s<0?linear(390,149,277,602,'#12202e','#01050b','#06090f','#193043'):linear(1112,143,1247,602,'#fffef6','#f9e8c2','#fffef9','#ffeabd'),accent=s<0?'#79e5fb':'#ffcf85';
  function point(v,h){
   const q=mix(tail,lead,v),a=pi*q,base=twinInk(s,q,t),taper=mix(.12+.88*ramp(q,tail,tail+.077),1,ramp(t,6.04,6.73)),w=(5.8+27*pow(max(0,sin(a)),.92))*(1-.148*sin(2*a))*taper;
   let b=cos(a),du=538*s*b*(1.62-.31*b*b),dv=458*(2.31*b*b-1),l=norm(du,dv);
   let xx=base[0]-dv*w*h/l,yy=base[1]+du*w*h/l;
   if(!done)xx=800+s*max(.32, s*(xx-800),min(12,122*(meetAt-t)));
   if(!turn)return [xx,yy];
   let spread=sin(pi*q),z=113+(s<0?-113:293)*spread;
   let end=rig.project(s<0?13*spread*(1-spread)+27*h*pow(1-spread,1.3):h*17,0,z);
   let k=ramp(turn,.037*spread,1-.14*spread);
   return [mix(xx,end[0],k),mix(yy,end[1],k)-sin(k*pi)*51*(1-q)]
  }
  let head=point(1,0),points=[];
  c.save();if(!done){let gap=min(.26,166*(meetAt-t));c.beginPath();c.rect(s<0?-42:800+gap,-5,842-gap,914);c.clip()}
  add();
  for(let i=0;i<19;i++){
   let fn=v=>point(v,(i/9-1)*(1.21+.062*sin(17*v+i+t)));
   drawCurve(fn,114,accent,1.04,.14*fade);
   for(let j=0;j<9;j++){
    let q=fract(.21*t+j*.11+i*.051);g(...fn(q),6+i%9,accent,.47*fade,true)
   }
  }
  for(let i=0;i<=124;i++)points.push(point(i/124,-1));
  for(let i=124;i>=0;i--)points.push(point(i/124,1));
  over();poly(points,pigment,fade,accent,1.34);
  for(let j=0;j<41;j++){
   let fn=v=>point(v,cos(j*2.4)*(.92+.08*cos(14*v+.88*t+j)));
   drawCurve(fn,96,j%9?pigment:accent,.56+j%3*.26,.32*fade);
  }
  for(let h of [-1,1]){
   drawCurve(v=>point(v,h*.92),141,s<0?teal:ivory,1.86,.66*fade);
   let start=fract(.17*t+.43*h);
   for(let j=0;j<21;j++){
    let v=fract(start-.007*j);g(...point(v,h*.96),13,accent,.64*fade*(1-j/21),true)
   }
  }
  if(!done){
   let [x,y]=head,r=min(15+16*sin(pi*lead),abs(x-800)*.81);
   add();haze(x,y,109,accent,.44);
   for(let j=0;j<97;j++){
    let [a,b,d,h]=dust[j+75],v=1-.21*a;
    g(...point(v,2.8*(b-.5)),6+18*h,accent,(1-a)*d,true)
   }
   over();disk(x,y,r+1,r+1,accent,.99);disk(x,y,r,r,pigment);add();g(x+.45*r,y-.5*r,13,ivory,.84,true)
  }
  c.restore()
 }
 if(done&&t<7.91){
  let age=t-meetAt;add();f(800,383,119,ivory,1-ramp(age,.02,.51));
  let collar=rig.project(0,0,113);
  g(mix(800,collar[0],turn),mix(383,collar[1],turn),52,ivory,1-ramp(turn,.77,1),true);
  wave(800,383,423,age*1.9,ivory,.91)
 }
 if(turn>.69)ceramic(time,rig,al*ramp(turn,.69,.972))
}
function buildings(x,base,scl,progress,t,color=ink,n=25){
 at(x,base,scl);
 for(let j=0;j<n;j++){
  let [a,b,d,e]=dust[j+385],p=ramp(progress,.29*a,.59+.4*a);
  let h=(27+160*b*b)*p,w=14+d*22,z=j*13;
  if(!p)continue;
  rect(z,-h,w,h,j%3?color:'#37636c',.5+.48*d);
  if(j%3===0)seg(z+w*.5,-h,z+w*.5,-h-22*p,color,.93,1.6);
  for(let k=0;k<4;k++)for(let v=1;v<h/8;v++)if(rand(k*23+v+j*111)>.53)rect(z+2+k*w/4,-v*8,2.7,3.25,ivory,.8+.19*sin(t*3+k*v));
 }
 let k=ramp(progress,.02,.86);
 if(k>0){
  at(138,0,k);
  shape('M-34 0Q-25 -129 4 -251Q18 -149 29 0Z',color);
  shape('M-26 0Q3 -124 4 -236Q2 -168 20 0Z','#51777a');
  for(let j=0;j<19;j++)seg(-24+j,-j*10.6,24-j,-j*10.6-6,ivory,.8,1.13);
  seg(3,-247,5,-278,color,.88,2);c.restore()
 }
 c.restore()
}
function plant(t,progress,x=513,y=578,sc=1){
 at(x,y,sc);
 function split(x0,y0,a,r,n,seed){
  let q=ramp(progress,(6-n)*.121,.28+(6-n)*.12);
  if(q<=0)return;
  let xx=x0+cos(a)*r,yy=y0+sin(a)*r;
  let fn=v=>[x0+cos(a)*r*v+sin(pi*v)*r*.053,y0+sin(a)*r*v];
  ribbon(v=>fn(v*q),v=>n*n*.28*(1-.45*v),ink,1,11);
  if(n>1)for(let j=0;j<3;j++){
   let m=rand(seed*5+j),a1=a+(.24+.46*m)*(j-1)+.13*cos(seed)+.039*sin(t+seed);
   split(xx,yy,a1,r*(.59+.23*m),n-1,seed*3+j)
  }
  else for(let j=0;j<6;j++){
   let [b,d,f1]=dust[(seed+j*37)%3300];
   disk(xx+(b-.5)*39,yy+(d-.5)*37,(2+9*f1)*q,(1+5*d)*q,j%4?'#087577':vermilion,.67+f1*.27,TAU*b)
  }
 }
 split(0,0,-1.5,86,6,2);c.restore()
}
function pagoda(x,y,p){
 at(x,y,p);
 rect(-42,-172,84,173,ink);seg(0,-147,0,-251,ink,1,4);
 for(let i=0;i<5;i++){
  let a=92-i*11;
  at(0,-29-i*35,a/90);
  shape('M-94 -20Q-71 3 -31 -17L0 -43 31 -17Q71 3 94 -20Q83 9 32 12L-32 12Q-83 9 -94 -20Z',ink);
  for(let j=-2;j<=2;j++)rect(j*14-3,14,6,13,skinGold);
  c.restore()
 }
 c.restore()
}
function dish(x,y,q,t){
 if(q<=.003)return;
 at(x,y,q);
 shape('M-41 0L-10 -91 10 -91 37 0 21 0 0 -61 -24 0Z',ink);
 at(0,-117,1,-.61+.08*sin(t*2));
 shape('M-102 -24Q-23 83 102 -24Q14 7 -102 -24Z',ink,1,ochre,1.4);
 for(let s of [-1,1])seg(64*s,-7,0,-85,ink,1,4);
 disk(0,-84,10,10,vermilion);
 for(let j=0;j<5;j++){
  let v=fract(t*.67+j/5);
  arc(0,-83,24+133*v,24+133*v,-2.31,-.88,'#036a70',1-v,2.25)
 }
 c.restore();c.restore()
}
function satellite(x,y,a,p){
 if(p<.001)return;
 at(x,y,p,a);for(let s of [-1,1]){
  c.save();c.scale(s,1);seg(15,0,42,0,ink,1,7);
  rect(36,-25,96,50,'#19404d');
  for(let j=0;j<7;j++)seg(36+j*16,-25,36+j*16,25,ivory,.76,1);
  seg(36,0,132,0,ivory,.84,1);c.restore()
 }
 rect(-27,-34,54,66,ink);rect(-21,-27,42,22,ochre);
 shape('M-24 33Q0 72 24 33Z',ink);seg(0,36,0,68,ink,1,3);c.restore()
}
function poemLife(t){
 const z=ramp(t,7.94,12.36);
 if(!z)return;
 // A pressure-variable ink stroke. Its newest point always follows the nib.
 let trace=v=>[154+1286*v,559-103*sin(v*5*pi)-19*sin(13*pi*v)];
 let a=ramp(t,7.9,8.08);
 for(let j=0;j<5;j++){
  let fn=v=>[40+1520*v,mix(680,509+j*27+(79-9*j)*sin(21*v+j*.79)*(.6+.34*sin(v*31))+13*sin(47*v+j)+4*cos(v*112+j),gate(v,0,1,.145))];
  const ps=[];for(let i=0;i<=242*z;i++)ps.push(fn(i/242));
  if(ps.length>1)poly([...ps,[ps.at(-1)[0],682],[40,682]],linear(0,400,0,680,'#28545e','#29585e','#d2d5bd00'),.15);
 }
 for(let i=0;i<473;i++){
  const [p,e,b,h]=dust[1147+i];if(p>z)continue;
  let x=89+1420*p,y=619+(e-.26)*138;
  seg(x,y,x+4+67*b,y+.32*sin(t+h),i%5?'#19505a':ivory,.28*h,.63+1.67*b);
 }
 for(let j=0;j<111;j++){
  let [p,e,b,h]=dust[j+1996];if(.28+.648*p>z)continue;
  let v=.28+.648*p,x=154+1286*v,y=613-34*h+12*sin(39*v);
  disk(x,y,23+40*h,7+12*b,j%4?ink:'#244e50',.63+.24*h)
 }
 for(let i=0;i<9;i++){
  let fn=v=>{let [x,y]=trace(v*z);return [x,y+i*1.65*sin(v*z*25+i)+i*.9]};
  ribbon(fn,v=>a*(i?1.3:6.7)*(1+.53*cos(v*z*37)),i%5?ink:ochre,i?.55:.97,148)
 }
 for(let j=0;j<710;j++){
  let [p,e,b,h]=dust[294+j];if(p>z)continue;
  let [x,y]=trace(p);
  disk(x,y+153*(e-.5)*h**3,1+2*b,.65+2.1*b,j%8?ink:vermilion,.86)
 }
 let k=ramp(t,7.96,8.86);
 at(166,441,1,-.25);
 for(let j=0;j<3;j++){
  let a=j*pi/3+t*.39;
  arc(0,0,104,41,0,k*TAU,ink,.94,3.7,a);
  let q=k*TAU+t*1.6;
  disk((104*cos(q)*cos(a)-41*sin(q)*sin(a))*k,(104*cos(q)*sin(a)+41*sin(q)*cos(a))*k,7*k,7*k,ink)
 }
 disk(0,0,17*k,17*k,vermilion);c.restore();
 k=ramp(t,8.74,9.84);
 if(k>0){
  at(303,594,.908,.26);
  for(let s of [-1,1]){
   let fn=v=>[57*s*sin(v*k*12.1+t*1.36),-k*294*v];
   drawCurve(fn,111,s<0?ink:vermilion,5.5,1);
   for(let j=0;j<33*k;j++){
    let [x,y]=fn(j/33/k);seg(0,y,x,y,ink,.89,2);
    disk(x,y,4.01,4.01,ink,.89)
   }
  }
  c.restore()
 }
 plant(t,ramp(t,9.09,10.51),523,616,.75);
 k=ramp(t,9.58,10.61);if(k>.01)pagoda(713,538,k*.92);
 k=ramp(t,9.89,11.02);
 if(k>0){
  for(let j=0;j<3;j++)arc(779,635,201+7*j,106+j*6,pi,pi+pi*k,ink,.95,5);
  for(let j=0;j<=30*k;j++){let a=pi+j/30*pi;seg(779+217*cos(a),635+124*sin(a),779+217*cos(a),615+125*sin(a),ink,1,2.1)}
 }
 buildings(971,579,.86,ramp(t,10.26,11.68),t,ink,22);
 dish(1332,589,ramp(t,10.9,12.09),t);
 satellite(1351-9*(t-11),171+7*cos(t),-.27,ramp(t,11.37,12.48)*.84);
 if(t>11.19)for(let i=0;i<120;i++){
  let [a,b,d,e]=dust[3000+i],k=ramp(t,11.16+b,12.34+b);
  let fn=v=>[118+1364*v,320-202*sin(v*pi)+sin(7*v+t*.66+i)*21];
  if(i%30===0)drawCurve(fn,115,ochre,1,k*.47);
  disk(...fn(fract(a+t*.032)),k*(1+3.7*d),k*(1+2*d),i%4?ink:vermilion,.54+e*.42)
 }
}
function write(t){
 cosmicPage(t);calligraphy(t);
 let k=ramp(t,12.69,13.65);
 if(k>0){
  over();c.textAlign='center';c.textBaseline='middle';c.fillStyle=ivory;c.globalAlpha=k;c.font='bold 83px KaiTi, STKaiti, serif';
  c.fillText('宇 宙 以 万 族 为 名',778,199,640);
  at(1149,192,k,.072);rect(-19,-18,38,56,vermilion);
  c.fillStyle=vellum;c.font='22px KaiTi, serif';c.fillText('无',0,-3);c.fillText('穷',0,20);c.restore()
 }
}

