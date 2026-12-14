// The interface between two habitats moves through the view. Above and below
// remain continuous in perspective while the direction of gravity changes.
function rayWing(t,x,y,k,bank,phase){
 at(x,y,k,bank);
 const flap=sin(t*3.22+phase),twist=cos(t*3.22+phase);
 over();
 // Whip tail, head lobes and independently bending pectoral fins.
 for(let n=0;n<4;n++){
  let tail=v=>[-49-310*v,50*v*v*sin(4*v+t*2+n*.03)+n-.7];
  ribbon(tail,v=>1.48*(1-v)+.32,n===0?ice:'#042231',.99,48)
 }
 for(let s of [-1,1]){
  const skin=(v,h)=>{
   let p=sin(pi*v),lead=121-175*v+42*p-61*v**5;
   let cut=193*(1-v)**1.8+24*p;
   let x=lead-cut*h+58*v*v*cos(2*t-.88*v+phase);
   let height=23*(1-v)+v*218+37*p-42*p*h;
   return [x-35*v*flap, s*height*(.64+s*.35*flap*v)+v*v*86*sin(3*t-1.6*v+phase)+9*p*sin(4*h+twist)]
  };
  let top=[],bottom=[];
  for(let j=0;j<=53;j++){top.push(skin(j/53,0));bottom.push(skin(j/53,1))}
  over();
  poly(top.concat(bottom.reverse()),linear(21,0,57,s*240,'#042334','#053f53','#09758a','#54c8c6'),.99,ice,1.24);
  add();
  for(let j=0;j<23;j++){
   let v=(j+.25)/24,ms=sin(v*pi);
   drawCurve(u=>skin(v,u),19,teal,j%4?1.23:2.49,.24*ms);
   drawCurve(u=>skin(u,v),27,j%8?teal:ivory,1,.08*ms+.19*(1-v)**4)
  }
  for(let j=0;j<197;j++){
   let [a,b,h,r]=dust[930+j],pt=skin(a,.09+.87*b);
   disk(...pt,1.9*h*(1-a)+.52,.63+1.7*r,a>.7?ivory:pearl,.47+h*.41)
  }
  drawCurve(u=>skin(u,0),48,ivory,3,.66);
  drawCurve(u=>skin(u,.04),48,teal,7,.23);
 }
 over();
 let core='M-110 1Q-61 -5 -23 -25Q36 -62 109 -34Q129 -30 138 -22L168 -35Q158 -11 118 -11Q108 -2 118 11Q158 11 168 35L138 22Q129 30 109 34Q36 62 -23 25Q-61 5 -110 1';
 shape(core,linear(0,-38,0,38,'#137488','#02334a','#041623','#1b7683'),1,teal,1);
 add();
 for(let s of [-1,1]){
  for(let j=0;j<5;j++)arc(37+11*j,17*s,14,8,-1.2,1.2,ice,.65,1.45,.17*s);
  g(111,28*s,16,ivory,.88,true)
 }
 drawCurve(v=>[-84+176*v,2*sin(pi*v)],31,teal,1.2,.64);
 c.restore()
}
function bothSkies(t){
 let push=ramp(t,.27,3.3),wind=.2*cos(.89*t),shift=1-push;
 if(!plate(18,t)){
  bg('#132440','#727cc6','#bdefff','#046988','#001329');
  add();haze(370,213,408,pearl,.79)
 }
 const water=v=>[1600*v,427+254*(v-.5)*(2*push-1)+96*sin(5.9*v-1.82*t)+19*sin(13*v+1.73*t)];
 c.save();let slice=new Path2D();slice.moveTo(-5,910);
 for(let i=0;i<=160;i++)slice.lineTo(...water(i/160));slice.lineTo(1605,910);slice.closePath();c.clip(slice);
 add();
 for(let i=0;i<409;i++){
  let [a,b,d,h]=dust[1800+i],x=1600*fract(a+t*.036),y=900*fract(b-t*.031);
  g(x,y,3+14*d*d,teal,.17+.58*h,true)
 }
 for(let j=0;j<3;j++){
  for(let i=0;i<73;i++){
   let [a,b,h,d]=dust[351*j+i],q=a*TAU,r=sqrt(b),z=1.7+5*d;
   let xi= [-70,706,1081][j]+cos(q)*r*338+118*t,yi=[515,717,588][j]+r*67*sin(q)+74*cos(xi*.008-t*2+j);
   at(xi,yi,z,-.36*sin(xi*.008-t*2+j));
   over();shape('M-1 0Q0 -0.8 1.5 0Q0 0.65 -1 0L-1.7 0.62L-1.7 -0.62Z',j==1?'#46c2ce':'#072133',.91);
   add();seg(-1,-.2,.82,-.14,ivory,.84,.15);c.restore()
  }
 }
 for(let i=0;i<4;i++)rayWing(t+.73*i,673+i*209+52*t,589+72*sin(1.8*i-t),.205+.061*i,-.22+.17*cos(i+t),i*1.1);
 c.restore();
 add();
 for(let j=0;j<28;j++){
  let fn=v=>{let [x,y]=water(v);return [x,y-4+14*sin(j*.46+24*v+t*1.7)+5*sin(61*v+t*2+j*.3)]};
  drawCurve(fn,169,j%4?teal:ivory,.82,.23);
  for(let n=0;n<9;n++)g(...fn(fract(.078*t+n*.11+rand(j*9+n))),7+10*sin(n+j)**2,pearl,.31,true)
 }
 let x=169+176*t,y=594-46*sin(t*1.5)+40*cos(.76*t);
 // Let the leading fin break the surface only when the wave is directly above.
 let crest=gate(t,3.72,5.52,.57);
 y=mix(y,water(x/1600)[1]+11,crest);
 for(let i=0;i<239&&crest>.001;i++){
  let [a,b,d,h]=dust[1128+i],q=fract(t*1.28+h),p=x-290*q+213*(a-.5);
  g(p,water(p/1600)[1]-185*b*q*(1-q)*4+12*d,5+12*d,pearl,crest*(1-q)*d,true)
 }
 rayWing(t,x,y,.71+.49*ramp(t,.35,3.93),-.17+.14*sin(1.58*t),.53);
}
// A living helix turns; every rung has a different depth and illumination.
function reefHelix(t,z){
 let nodes=[],x=225+57*z;
 at(x,396,.94-.29*z,-.835+.18*z);
 const pt=(v,s)=>{
  let a=17.4*v-1.93*t,R=115+14*cos(6*v+t),b=R*sin(a)*s;
  return [b+32*sin(5*v+t*.78),1016*(v-.5)+32*cos(a)*s,R*cos(a)*s]
 };
 for(let i=0;i<76;i++){
  let u=i/75,p=pt(u,-1),q=pt(u,1);
  let co=[teal,pink,ice,gold][i%4],co2=[gold,ice,pink,teal][i%4];
  let [x1,y1]=vec(p,q,.5);
  over();seg(...p.slice(0,2),x1,y1,co,.78,4.73);seg(x1,y1,...q.slice(0,2),co2,.78,4.73);
  add();
  for(let j=0;j<11;j++){
   let [a,b]=vec(p,q,j/10);disk(a,b,2,2,pearl,.71);g(a,b,9,j<5?co:co2,.45)
  }
 }
 for(let s of [-1,1])for(let i=0;i<230;i++){
  let [x,y,h]=pt(i/229,s);nodes.push([x,y,h,i,s])
 }
 nodes.sort((a,b)=>a[2]-b[2]);
 for(let [x,y,h,i,s] of nodes){
  let col=s<0?'#42f4e5':'#ff8494',r=8.8+.029*h;
  over();disk(x,y,r,r,s<0?'#0a5367':'#7e2a52',1);
  add();g(x,y,r*2.2,col,.43+.0017*h);disk(x-.31*r,y-.32*r,r*.45,r*.38,pearl,.42+.0029*h);
  if(i%7===0)g(x,y,r*3.31,col,.41+.31*cos(i*.17-5*t),true)
 }
 c.restore()
}
function livingCell(t,x,y,k,color,j){
 at(x,y,k,.43*j+t*.36);
 let path=v=>{
  let a=v*TAU,r=68+7*sin(3*a+t*1.78+j)+3.8*cos(a*2+4*t)+2*sin(8*a+2*t);
  return [r*cos(a),r*sin(a)*.86]
 };
 let list=[];for(let i=0;i<69;i++)list.push(path(i/69));
 over();poly(list,linear(-24,-48,45,72,'#22465e','#041f33','#15434e'),.87,color,1.8);
 add();
 for(let i=0;i<69;i++){
  let [a,b,d,h]=dust[j*33+i],v=i/69,p=path(v);
  let r=.31+.59*b;g(p[0]*r,p[1]*r,3+12*d,color,.25+.55*a,true);
  let fn=q=>[p[0]*(1+.24*q)+3*q*cos(t*7+i*.3),p[1]*(1+.23*q)+3*q*sin(t*5+i*.39)];
  drawCurve(fn,5,color,1,.74*h);
  g(...p,11,color,.36)
 }
 for(let i=0;i<3;i++){
  let u=i*2.094+t*.72,d=17+11*cos(t*2+.39*j),xx=cos(u)*d,yy=sin(u)*d;
  let co=[coral,ivory,teal][i];
  g(xx,yy,34,co,.88,true);arc(xx,yy,10.6,9,0,TAU,co,.88,1.3,u)
 }
 for(let l=0;l<5;l++){
  drawCurve(v=>path(v).map(n=>n*(.91+l*.031)),60,color,1.67,l===3?.99:.37)
 }
 c.restore()
}
// Window light, lit train, bridge cables and their reflection belong to the
// everyday scale. The two other layers approach it from opposite directions.
function onTheQuay(t,z){
 at(800,448,z);c.translate(-800,0);
 add();haze(788,-27,915,'#3280c4',.37,.107);
 for(let layer=0;layer<2;layer++){
  for(let i=0;i<66;i++){
   let [a,b,d,h]=dust[310+layer*137+i],x=i*25-21+(1-layer)*9,w=16+22*d;
   let skyline=.27+.94*bell(x-304,126)+.84*bell(x-1211,139);
   let H=(41+125*b*b)*skyline*(layer?.91:1.09),roof=-H;
   over();rect(x,roof,w,H,linear(x,roof,x+w,0,layer?'#092841':'#244461',layer?'#031522':'#0d2842'));
   rect(x,roof,4,H,'#5b9dcd',.27);
   if(b>.81){
    rect(x+w*.19,roof-11,w*.53,12,'#14364a');
    seg(x+.47*w,roof-9,x+.47*w,roof-31,ice,.66,1);
    add();g(x+.47*w,roof-31,7,coral,.76,true);
    seg(x+w,roof,x+w,-5,pearl,.39,1)
   }
   add();let k=layer?1:.56;
   for(let row=0;row<Math.floor(H/8);row++){
    let e=rand(801*layer+i*37+row);
    if(e<.29)continue;
    let u=x+3+(e<.56?8:0),y=roof+row*8+4;
    seg(u,y,u+w*(e<.78?.31:.78),y,e>.48?ivory:ice,(.34+.56*h)*k,2.2);
    if(row%3===1)seg(x+w-5,y,x+w-3,y,pearl,.48,2)
   }
   for(let n=0;n<6;n++){
    let u=x+4*cos(n+t*2),y=3+41*rand(n*221+i);
    seg(u,y,u+6+7*cos(t*2+n),y,h<.47?ice:ivory,.44*(1-y/48),1.63)
   }
  }
 }
 over();rect(0,-10,1600,10,'#061723');add();
 seg(0,-7,1600,-7,teal,.71,2);
 // Through truss and two pylons with tensioned cables.
 for(let j of [-1,1]){
  let x=800+j*249;
  over();poly([[x-19,-9],[x-3,-155],[x+2,-155],[x+18,-9],[x+9,-9],[x,-112],[x-11,-9]],'#0a1633',1,pearl,1.93);
  add();
  for(let s of [-1,1])for(let l=1;l<15;l++){
   let v=l/14;
   seg(x+s*2,-86-65*v,x+s*(23+201*v),-50,ice,.64,1.36)
  }
  g(x,-155,18,coral,.97,true)
 }
 over();rect(295,-52,1010,9,'#0a1628');add();
 for(let j=0;j<2;j++)seg(285,-51+j*7,1316,-51+j*7,j?ice:ivory,.86,2.36);
 for(let j=0;j<79;j++)g(295+j*13,-51,7,ivory,.82,true);
 for(let i=0;i<34;i++){
  let v=fract(i/34+.18*t*(i%2?1:-1)+.14*sin(i*4));
  g(287+1022*v,i%2?-55:-44,9,i%2?pearl:coral,.89,true)
 }
 for(let i=0;i<7;i++){
  let x=161+t*227-i*39;
  if(x<294||x>1270)continue;
  over();rect(x,-63,38,10,'#6593b9');add();
  for(let j=0;j<6;j++)rect(x+4+5*j,-61,3.67,4,ivory,.88);
  if(i===0)g(x+38,-56,22,ivory,1,true)
 }
 c.restore()
}
function fromWithin(t){
 let reveal=ramp(t,.1,2.42),join=ramp(t,2.56,4.94),z=1.62-.64*reveal;
 let x=343-73*reveal+21*cos(t),y=690-78*reveal+11*sin(t*1.69);
 if(!plate(19,t,[x,y,.338-.041*join,.15+.34*t],3,-.78+.44*sin(t*1.32))){
  add();haze(800,349,716,ice,.26,.45);
  spiralSeal(t,775,152,1.27,.91)
 }
 add();field(t*.46,pearl,415,.42);
 let off=120*(1-reveal);
 at(1158,614+off,.71+.065*sin(t*.7),-.655+.18*sin(.54*t));c.translate(-225,-396);reefHelix(t,0);c.restore();
 for(let i=0;i<81;i++){
  let [a,b,d,h]=dust[1815+i];
  let v=fract(a+.059*t),co=[teal,ice,coral,jade][i%4],px=v*1770-50,py=off+510+244*b+38*sin(v*10+t);
  if(i%11===0&&px>40&&px<617&&norm(px-x,py-y)>124)livingCell(t,px,py,.27+.47*d,co,i/11);
  else if(i%4===0&&(px<635||py>714))moteLife(t,px,py,8+22*h,co,i,.71);
  else g(px,py,13+15*d,co,h,true)
 }
 // Two-way pulses tie a real window and its reflection to the nested scales.
 let cx=800,cy=393,lower=616+off;
 let core=722+61*join,top=89+61*reveal;
 for(let j of [-1,1]){
  let co=j>0?teal:'#e4cfff';
  let end=j<0?[core,top]:[664+113*join,lower];
  let active=ramp(t,.6,2.51);
  for(let k=-12;k<=12;k++){
   let path=v=>{
    let [x,y]=vec([cx,cy],end,v);
    return [x+sin(v*pi)*(k*10.3+44*sin(v*6+j*t*2+k*.12)),y+15*sin(k*.22)*sin(v*pi)]
   };
   let phase=fract(.66*t+.046*k);
   add();drawCurve(path,33,co,.92,.24*active,0,active);
   g(...path(active*(k%2?phase:1-phase)),11,co,.77*active,true)
  }
  if(j>0){moteLife(t,...end,65,teal,7,.9);haze(...end,124,teal,.26)}
  else f(...end,87,pearl,.81);
  wave(...end,182,t-2.48,co,.92)
 }
 onTheQuay(t,z);
 if(join>.001){
  add();haze(cx,cy,175,'#011022',.92*join);
  detectorArray(t,.61+.19*join,cx,cy,.31*join);
  f(cx,cy,113,pearl,.45*join);wave(cx,cy,477,t-4.3,ivory,.86)
 }
}


