// The brush never leaves the colour and luminosity of the night sky.
function spiralSeal(t,x,y,z,a){
 if(z<.001||a<.01)return;
 at(x,y,z,-.36);add();
 haze(0,0,316,blue,a*.5,.47);
 for(let i=0;i<1778;i++){
  let [b,d,h,e,r]=dust[1010+i],u=b**.83,th=TAU*(i%4)/4+5.52*u+t*.47+(e-.5)*.71,l=u*187;
  let x=l*cos(th)+19*(d-.5),y=l*.48*sin(th)+(r-.5)*22;
  if(i%7)disk(x,y,1.3+.9*h,1.1,i%4?pearl:gold,a*(.22+.58*d));
  else g(x,y,7+14*d,i%4?blue:gold,a*.65,true)
 }
 f(0,0,82,ivory,a);c.restore()
}
function starTree(t,x,y,z,progress,wild=false){
 if(progress<.002)return;
 at(x,y,z);
 function split(x,y,r,h,n,seed){
  let p=ramp(progress,.124*(6-n),.35+.125*(6-n));if(!p)return;
  let tip=[x+r*cos(h),y+r*sin(h)],co=wild?col[seed%6]:n>2?ivory:teal;
  const fn=v=>[x+r*v*cos(h)+.085*r*sin(v*pi),y+r*v*sin(h)];
  add();
  drawCurve(fn,8,co,n*1.8,.26,0,p);drawCurve(fn,8,co,.77*n,.91,0,p);
  g(...fn(p),8+7*rand(seed),co,.78,true);
  if(n>1)for(let j=0;j<3;j++)split(...tip,r*(.66+.14*rand(seed+j+3)),h+(j-1)*(.36+.4*rand(7*seed))+sin(t*1.34+seed)*.074,n-1,seed*3+j);
  else{
   let b=rand(seed+345),a=twirl(seed)+t*.5;
   for(let j=0;j<4;j++){
    let v=a+j*pi/2;
    disk(tip[0]+7*cos(v),tip[1]+7*sin(v),8*p,3*p,seed%9===0?coral:co,b*.6,v)
   }
   g(...tip,22*p*b,co,.89,true)
  }
 }
 split(0,0,89,-1.59,6,37);c.restore()
}
function nightCity(t,x,y,size,p){
 if(p<.001)return;
 at(x,y,size);
 for(let i=0;i<17;i++){
  let [a,b,d,h]=dust[529+i],w=11+19*d,l=(41+119*b+121*(i===8))*ramp(p,.38*a,.58+.42*a),x1=18*i;
  let pts=[[x1,0],[x1,-l],[x1+w,-l-11],[x1+w,0]];
  over();poly(pts,linear(0,-l-11,0,0,'#115379','#0b1829'),.91,cyan,1.53);
  add();
  if(i%4===0)seg(x1+w*.55,-l,x1+w*.55,-l-39*p,teal,.96,2.7);
  for(let j=0;j<3;j++)for(let k=1;k<l/10;k++){
   let v=rand(71*i+23*j+k);rect(x1+3+w*j/3,-k*10,2.8,4.1,v>.41?ivory:cyan,.64+.32*cos(t*2+j*2+v))
  }
 }
 c.restore()
}
function nightPagoda(x,y,p){
 if(!p)return;
 at(x,y,p);add();seg(0,-191,0,-261,gold,.89,3.7);f(0,-264,31,ivory,.89);
 for(let j=0;j<6;j++){
  let s=1-.097*j;
  at(0,-26-j*34,s);
  over();poly([[-55,0],[55,0],[55,39],[-55,39]],'#14273e',1,gold,1.67);
  shape('M-98 -24Q-57 4 0 -48Q58 4 98 -24Q72 8 0 4Q-72 8 -98 -24Z','#164161',1,ivory,2.38);
  for(let i=-2;i<=2;i++)rect(19*i-3,11,8,19,gold);
  add();for(let a of [-1,1])g(97*a,-23,33,ivory,.93,true);
  c.restore()
 }
 c.restore()
}
function cosmicPage(t){
 night(t+22);plate(11,t,[800,390,1,0],0,0,0,.58);nightSea(t,642,cyan);
 let show=gate(t,1.33,6.73,.97);
 if(show>.001){
  add();haze(482,385,341,'#137899',.47*show);haze(1107,385,326,'#945229',.43*show);
  densitySeed(473,381,.91*show,t);spiralSeal(t,1121,386,show*.78,show)
 }
 if(t<8.15){add();haze(810,380,495,teal,.43*gate(t,6.54,8.11,.41))}
 let z=ramp(t+.1*(1-ramp(t,landAt,9.37)),7.94,12.36);
 if(!z)return;
 let trace=v=>[154+1286*v,559-103*sin(5*pi*v)-19*sin(13*pi*v)];
 for(let i=0;i<19;i++){
  let fn=v=>{let [x,y]=trace(v);return [x,y+(i-9)*2.94*sin(v*41+t*.81+i*.065)]};
  drawCurve(fn,232,i%4?teal:ivory,i%5?1.17:2.91,.53,0,z)
 }
 for(let i=0;i<761;i++){
  let [a,b,d,h]=dust[1650+i];if(a>z)continue;
  let [x,y]=trace(a);g(x,y+193*(d-.5)*h**3,5+18*b,i%3?gold:cyan,.87*d,true)
 }
 let k=ramp(t,7.95,9.22);
 if(k>.01){
  at(166,371,k*.67,.27);add();
  const dots=[];
  for(let i=0;i<17;i++){
   let q=twirl(i)+t*.59,r=154*sqrt(i/17),point=[cos(q)*r,sin(q)*r];
   for(let v of dots)if(norm(v[0]-point[0],v[1]-point[1])<136)seg(...point,...v,teal,.7,1.9);
   dots.push(point);ember(...point,i?13:29,i%3?cyan:red,1,t)
  }c.restore()
 }
 k=ramp(t,8.67,9.72);
 if(k>.009){
  at(320,462,k,-1.28);dnaWorld(t,0,0,.304,.02);c.restore()
 }
 starTree(t,517,598,.86,ramp(t,9.1,10.55));
 nightPagoda(713,549,.91*ramp(t,9.57,10.77));
 for(let j=0;j<4;j++){
  let a=ramp(t,9.8,11.32);arc(724,637,188+8*j,97+7*j,pi,pi+pi*a,j%2?teal:gold,.81,3.2)
 }
 const melody=ramp(t,9.96,11.14);
 nightCity(t,979,573,.94,ramp(t,10.29,11.87));
 k=ramp(t,10.87,12.18);
 if(k>.001){
  at(1377,563,k);
  seg(-35,0,0,-91,cyan,.93,5);seg(35,0,0,-91,cyan,.93,5);
  at(0,-117,1,-.57+.14*cos(t));
  shape('M-106 -25 Q-8 78 106 -25 Q6 7 -106 -25Z','#336376',1,ivory,3);
  for(let a of [-1,1])seg(a*64,-10,0,-85,ivory,.93,3);
  f(0,-84,28,gold,1);
  for(let j=0;j<6;j++){
   let r=fract(t*.69+j/6);
   arc(0,-86,21+124*r,21+124*r,-2.37,-.81,teal,1-r,2.53)
  }
  c.restore();c.restore()
 }
 k=ramp(t,11.21,12.69);
 if(k>0){
  add();haze(1379,172,191,teal,k*.31);satellite(1366-26*(t-12),175-11*sin(t),-.27,.82*k);
  for(let j=0;j<12;j++){
   let path=v=>[78+1426*v,342-(254-3*j)*sin(v*pi)+14*cos(t*1.27+j*2+v*21)];
   drawCurve(path,132,cyan,1.1,.38*k);g(...path(fract(t*.21+j/12)),17,ivory,k,true)
  }

 }
 spiralSeal(t,243,161,.98,ramp(t,9.13,11.23));
 if(melody>.005)continueMusic(t,melody)
}
// The last stroke of the brush becomes the opening clef of the next bar.
function continueMusic(t,p){
 let cx=866,cy=347;
 let path=[
  [-9,59,-25,73,-41,52,-28,44],[-28,44,-16,36,-4,48,-15,56],
  [-15,56,-19,60,-5,62,1,49],[1,49,8,36,-17,-36,-15,-63],
  [-15,-63,-13,-82,3,-96,8,-80],[8,-80,31,-40,-46,-28,-47,5],
  [-47,5,-48,52,24,47,22,8],[22,8,20,-19,-25,-17,-25,6],
  [-25,6,-25,15,-22,22,-15,24]
 ];
 let fn=u=>{
  let n=clamp(u)*path.length,i=min(path.length-1,Math.floor(n)),r=n-i;
  let [a,b,d,e,h,k,l,m]=path[i];
  return [bez(a,d,h,l,r),bez(b,e,k,m,r)]
 };
 let progress=ramp(t,9.96,11.37);
 at(cx,cy,.94+.03*sin(t*4),-.134);add();haze(-10,0,118,ice,.27*p);
 if(progress>.001){
  ribbon(v=>fn(progress*v),v=>(1.4+4.1*sin(pi*v*progress*4.3)**2),linear(0,-68,0,66,pearl,ivory,gold),p,125,pearl);
  for(let i=0;i<64;i++)g(...fn(i/64*progress),12,ivory,.24*p);
  f(...fn(progress),28,pearl,p*.7)
 }
 c.restore();
 for(let j=0;j<5;j++){
  let k=ramp(t,11.21+j*.07,13.03+j*.09);
  if(k<=0)continue;
  let staff=v=>[cx+37+553*v,cy-19-72*sin(3.25*v)+j*6.4+23*v*sin(v*8+t*2)];
  add();drawCurve(staff,104,j%2?gold:cyan,1.37,.73,0,k);
  for(let i=0;i<19;i++){
   let q=i/19;if(q>=k)continue;
   let [x,y]=staff(q);g(x,y,8+12*rand(i),ivory,.44,true);
   if(j===2&&i%4===1)music(t,x,y,.72,ivory)
  }
 }
}
// Each live call-and-response makes a separate score: music, landscape, and a stellar nursery.
function callVerse(t,kind){
 let k=ramp(t,-.18,6.56),h=1-ramp(t,6.5,7.29);
 const paths=[
  v=>[152+1288*v,467+96*sin(3*pi*v+.68)+48*sin(8*pi*v)],
  v=>[146+1326*v,495-204*sin(pi*v)+106*cos(19*v)+34*sin(62*v)+12*cos(113*v)],
  v=>[802+675*v*cos(9.4*v+.63),394+294*v*sin(9.4*v+.63)]
 ];
 let fn=paths[kind],pt=fn(k),co=[gold,teal,violet][kind];
 add();haze(...pt,329,co,.37*h);
 if(kind===0){
  for(let j=-2;j<=2;j++){
   let path=v=>{let [x,y]=fn(v);return [x,y+j*30+16*sin(9*v+t*2)*sin((v-k)*pi)]};
   drawCurve(path,221,ivory,2,.86,0,k)
  }
  for(let j=0;j<26;j++){
   let q=j/26;if(q>=k)continue;
   let [x,y]=fn(q),u=ramp(k-q,0,.1);
   music(t+j,x,y-82*u*sin(j*3.1+t),u*1.42);
   for(let i=0;i<11;i++){
    let v=fract(.39*t+i*.32),a=twirl(i+j*53);
    g(x+61*cos(a)*v,y-276*v,18+9*cos(i),j%3?teal:gold,u*(1-v),true)
   }
  }
 }else if(kind===1){
  for(let i=0;i<38;i++){
   let path=v=>{let [x,y]=fn(v);return [x,mix(y,628+51*cos(15*v+t),i/38)+22*sin(31*v+i*.11+t)]};
   drawCurve(path,379,i%4?teal:gold,1.7,.51,0,k);
   g(...path(k*fract(t*.15+i/38)),18,ivory,1,true)
  }
  for(let i=0;i<39*k;i++){
   let [x,y]=fn(i/39);
   for(let j=0;j<7;j++)g(x+j*5,y-27*fract(t*.59+i*.64+j*.36),12,ivory,.64,true)
  }
  nightSea(t,632,teal);
  for(let i=0;i<5;i++)paperCrane(t+i,177+197*t-i*96,205+54*cos(i*.6+t),.41-i*.038,ivory)
 }else{
  haze(797,386,464,violet,.41);
  for(let i=0;i<67;i++){
   let path=v=>{let [x,y]=fn(v),q=i*.0938;return [x+151*v*cos(i+t),y+113*v*sin(i+t)+49*sin(9*v+t+q)]};
   drawCurve(path,211,i%4?blue:gold,1.08,.29,0,k);
   for(let j=0;j<31;j++){
    let [a,b,d]=dust[211+i*31+j],v=fract(a+t*.018);
    if(v>k)continue;
    let [x,y]=path(v);
    g(x+(b-.5)*107,y+(d-.5)*95,4+16*d,i%4?cyan:ivory,.84*b,true);
    if(j===0)f(x,y,29+21*d,ivory,.78)
   }
  }
  f(800,400,142,ivory,.86)
 }
 drawCurve(fn,356,co,3,.96,0,k);f(...pt,74,ivory,h);
 if(h>.004){
  let s=7.94+4.42*k,rig=nibPose(s);
  at(...pt,kind===2?.63:.82,.17*sin(3*t)+.22*(1-kind));c.translate(-rig.px,-rig.py);
  ceramic(s,rig,h);c.restore()
 }
}
