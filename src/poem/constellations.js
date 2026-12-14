function aperture(t){
 add();let show=ramp(t,0,2.17);
 for(let i=0;i<7;i++){
  let a=TAU*i/7+.43*t,s=.25+.75*show;
  at(800,387,s,a);
  let fn=(v,r)=>[41+342*v,cos(v*2.42+t*.86)*79+sin(pi*v)*104*r];
  for(let j=0;j<37;j++){
   let path=v=>fn(v,(j-18)/18);
   drawCurve(path,81,j%5?col[i%6]:ivory,1.13,.45);g(...path(fract(j/37+t*.39)),16,ivory,.79,true)
  }
  let k=col[i%6];
  for(let j=0;j<4;j++)arc(303,0,59+j*33,42+j*13,-1.02,1.33,k,.74,1.33);
  c.restore()
 }
 let spin=t*.76;
 for(let i=0;i<23;i++){
  let a=TAU*i/23+spin;
  let fn=v=>[800+593*cos(a)*v,390+264*sin(a)*v+111*sin(v*pi+t*.63)];
  for(let j=0;j<15;j++)g(...fn(rand(j+i*13)),9+19*rand(i),i%3?cyan:ivory,.71,true)
 }
 f(800,388,150,ivory,.92)
}
function concertina(t){
 let k=ramp(t,0,1.51);
 add();haze(820,420,721,'#5a2186',.37);
 for(let i=-3;i<=3;i++){
  const phi=i*.384*k,co=col[(i+4)%6];
  at(800,691,1,phi);
  const pt=(v,h)=>[(v-.5)*(.27*h+37),-h-94];
  let ht=399+54*cos(t*1.77+i)-i*i*3.65;
  let outline=[pt(0,0),pt(1,0),pt(1,ht),pt(.46,ht+56),pt(0,ht)];
  over();poly(outline,linear(0,-ht-33,0,-41,co+'44','#010818'),.94,co,2);
  add();
  for(let j=0;j<210;j++){
   let [a,b,d,h]=dust[599+211*(i+3)+j],v=fract(b+.19*t);
   let x=.5+.39*sin(12*v+5*d+t+i);
   g(...pt(x,v*ht),3+19*h,co,d,true)
  }
  for(let j=0;j<6;j++){
   let path=v=>pt(.5+.41*sin(v*8+i*2+t*2+j*.44),v*ht);
   drawCurve(path,83,j%2?co:ivory,1.3,.81)
  }
  f(...pt(.46,ht+56),47,co,1);
  for(let j=0;j<6;j++)seg(...pt(.16+rand(j)*.64,0),0,0,co,.44,1);
  c.restore()
 }
 f(800,685,116,gold,.8)
}
function paperCrane(t,x,y,k,co){
 at(x,y,k,.086*sin(t*4.5));
 let h=126*sin(5.72*t);
 over();
 poly([[-70,12],[-17,-28],[-86,-26+h],[55,1]],'#124054',.97,teal,2);
 poly([[-163,-41],[-17,47],[87,4],[-41,-13]],linear(-132,-45,40,43,co,'#0b4259'),1,ivory,2);
 poly([[6,23],[83,-91],[110,-82],[142,-33],[94,-58],[68,4]],'#1e557e',1,co,2);
 poly([[-59,21],[9,21],[112,-54-h],[17,-32]],linear(-70,0,80,-h,'#0b395c',co),.94,ivory,2);
 add();f(79,-66,30,co,1);
 for(let j=0;j<13;j++)seg(-59+5*j,21,112,-54-h,pearl,.3,1);
 c.restore()
}
function scroll(t){
 add();let p=ramp(t,0,2.64),x=193+1194*p,y=349+116*cos(t*1.87);
 filaments(t,v=>[x-1091*v,y+132*sin(v*6-t*2)*v],33,204,gold,.92);
 for(let j=0;j<3;j++){
  let a=TAU*j/3+2*t,xx=x-424+151*cos(a),yy=y+43+118*sin(a);
  if(xx>0)moteLife(t,xx,yy,23,gold,j)
 }
 paperCrane(t,x,y,1.29,ivory);
 for(let i=0;i<9;i++)music(t+i,x-186-i*78,y-88*cos(i*.78-t),1.21)
}
function lightning(t){
 let p=ramp(t,0,2.6);
 add();haze(800,377,649,'#553797',.55);
 for(let j=0;j<21;j++){
  let v=fract(j/21-t*.4),x=1490*v+49,y=432+178*cos(j*5+.61*t);
  let r=27+53*rand(j);f(x,y,r,j%3?gold:teal,.81)
 }
 if(t<1.98)spirit(t,154+980*min(1,t*.61),382-124*sin(t*3.4),.61-.46*ramp(t,1,1.98));
 let h=gate(t,.9,2.56,.35);
 if(h){
  for(let j=0;j<41;j++){
   let x=102+1383*p,y=648-481*p;
   let fn=v=>[x-1058*v*h,y+353*v*h+v*29*sin(5*v+t+j*.15)];
   drawCurve(fn,52,j%3?cyan:ivory,j%4?.99:2.1,.71*h)
  }
  at(1355,189,.61*h,.36);silk('hat',t,.04);c.restore();
  f(1314,179,167,teal,h)
 }
}
function unfold(t){
 add();let growth=ramp(t,-.42,2.94);
 haze(800,435,596,'#104f7a',.45);
 for(let i=0;i<127;i++){
  let [a,b,d]=dust[i+835];
  let fn=v=>[801+v*1292*(a-.5),644+41*cos(4*v+t+b*7)+v*64*d];
  drawCurve(fn,71,i%3?teal:gold,.83,.53,0,growth);g(...fn(growth*fract(t*.46+d)),14,cyan,.83,true)
 }
 starTree(t,801,632,1.96,growth,true);
 let k=ramp(t,2.86,4.66);
 for(let i=0;i<10;i++){
  let a=pi*(i+.51)/10,r=(320+160*rand(i))*k;
  if(k>0){
   let x=800+cos(a)*1.6*r,y=546-r*sin(a)+21*sin(t*3+i);
   at(x,y,.31*k);iconTrace(i%4,t,0,0,1.84);c.restore();
   g(x,y,92,col[i%6],k*.71)
  }
 }
}
function prism(t){
 let q=ramp(t,0,1.29);
 add();haze(806,381,467,'#207b93',.49);
 for(let i=0;i<29;i++){
  let a=i/28,s=1-a*.66;
  at(800,397,s,t*.25+i*.031);
  let p=[[0,-343],[335,202],[-335,202]];
  poly(p,null,.82,i%3?cyan:ivory,2.06);c.restore()
 }
 for(let i=0;i<6;i++){
  let fn=v=>[810+744*v,386+(i-2.5)*108*v+17*sin(v*14+3*t)*v];
  drawCurve(fn,87,col[i],3.42,.94,0,q);g(...fn(q),44,col[i],1,true)
 }
 f(790,398,180,ivory,1);
 for(let j=0;j<22;j++)seg(13,382+j,802,388,ivory,.29,2.4)
}
