// Rotating six-ring instrument. Each cell uses the vertices and camera-relative orientation exported from Blender.
function detectorArray(t,k,position=800,yCenter=388,scale=1){
 const [rings,angles]=spectralData.detector;
 const i=clamp(k*119,0,118.99),n=i|0;
 const [roll,pitch,yaw]=angles[n].map((a,j)=>mix(a,angles[n+1][j],i-n));
 let a=cos(roll),b=sin(roll),r=cos(yaw),s=sin(yaw),l=sin(pitch),m=cos(pitch);
 const proj=(x,y,z)=>{
  let v=y*a-z*b,w=z*a+y*b,X=x*r-w*s,Z=w*r+x*s,Y=v*m-X*l;
  let sc=scale*1200/(1200+Z);
  return [position+(X*m+l*v)*sc,yCenter+Y*sc,Z]
 };
 let queue=[];
 for(let j=0;j<6;j++)for(let h=0;h<36;h++){
  let pts=rings[j][h].map(o=>proj(...o)),z=pts[0][2],q=fract(t*.36-.135*j-.019*h);
  queue.push([z,pts,h,j,q])
 }
 queue.sort((p,q)=>q[0]-p[0]);
 function glint(){
  add();
  for(let i=0;i<36;i++){
   let [a,b,d,e]=dust[820+i],fn=v=>{
    let [x,y]=proj((v-.5)*1370,39*sin(5*v+t*3+b)+182*(d-.5)*v,133*(a-.5));return [x,y]
   };
   drawCurve(fn,58,i%3?cyan:gold,.86,.28);
   flight(c,fn,fract(t*.43+a),i%3?teal:ivory,17*scale,.17,.64)
  }
  let [x,y]=proj(312*sin(t*2),0,0);
  f(x,y,121*scale,pearl,.89)
 }
 let done=false;
 for(let [z,p,h,j,q] of queue){
  if(z<0&&!done){glint();done=true}
  let signal=bell(q-.22,.089),lit=(j===0||j===5||h%6===0),co=lit?gold:cyan;
  let side=yaw<0?1:0,top=(p[3][2]+p[2][2])<(p[1][2]+p[0][2]);
  over();
  const panel=ids=>ids.map(i=>[p[i][0],p[i][1]]);
  poly(panel(top?[3,2,6,7]:[0,1,5,4]),lit?'#57381e':'#043355',.51,co,.83);
  if(yaw<-.17||yaw>.17)poly(panel(side?[4,5,7,6]:[0,1,3,2]),lit?'#975339':'#0e3848',.63,co,.97);
  add();let pt=v=>vec(p[6].slice(0,2),p[2].slice(0,2),v);
  seg(...pt(.08),...pt(.94),co,.43+.52*signal,1.27+signal*2);
  g(...pt(.42),scale*(9+signal*27),co,.37+.52*signal,true)
 }
}
function advanceChamber(t){
 night(t);add();
 let x=800+142*sin(t*1.31)*ramp(t,0,1.27);
 haze(x,390,639,'#2146ba',.43);
 let explode=ramp(t,3.85,5.64);
 detectorArray(t,ramp(t,0,5.17),x,390,.94+.14*sin(t*1.62)+explode*.69);
 if(explode>0){
  for(let j=0;j<79;j++){
   let [a,b,d,e]=dust[j+200],q=twirl(j)+t*.5,r=125+726*explode*a;
   seg(x+87*cos(q),390+87*sin(q),x+r*cos(q),390+r*sin(q),cyan,explode*e,.6+b*1.21)
  }
  f(x,390,267,teal,explode*.92)
 }
}
function cascade(t){
 const spread=ramp(t,1.13,3.79),out=ramp(t,3.74,5.21);
 add();haze(836,412,644,'#043b9b',.42);
 for(let i=0;i<=6;i++){
  let x=268+171*i;
  for(let j=-9;j<=9;j++){
   let y=398+j*33,light=bell(t-.42*i-1.02,.29);
   seg(x-13,y,x+13,y,teal,.33+.51*light,2.6);
   g(x,y,21+19*light,cyan,.24+.6*light,true)
  }
 }
 let first=v=>[-103+371*v,398-109*sin(v*pi)];
 if(t<1.07)flight(c,first,clamp(t/.87),pearl,83,.31,1);
 for(let j=0;j<6;j++){
  const m=2**j;
  for(let i=0;i<m*2;i++){
   let [a,b,d]=dust[121+i*3+j],k=clamp((t-.84-j*.444-.14*a)/.54);
   const y0=398+(Math.floor(i/2)+.5-m/2)*78/sqrt(m);
   let y1=398+(i+.5-m)*78/sqrt(2*m);
   if(!k)continue;
   let path=v=>[268+171*(j+v),mix(y0,y1,v)+23*sin(pi*v)*cos(11*v+b*8)];
   drawCurve(path,30,j%2?cyan:teal,1.73,.84-.24*out,0,k);
   g(...path(k),36,ivory,1-out,true);
   g(...path(fract(a+t*1.7)*k),20,cyan,d*spread,true)
  }
 }
 if(out>0){
  over();rect(-marginX,-marginY,1600+2*marginX,900+2*marginY,deep,.89*out);add();
  for(let i=0;i<18;i++){
   let q=i/17;
   const fn=v=>[102+1404*v,473+39*q-324*bell(v-.49,.039)+88*bell(v-.56,.044)+21*cos(76*v+t*3+i*.137)*bell(v-.55,.18)];
   drawCurve(fn,236,i%3?cyan:gold,1.25,.7*out);g(...fn(fract(t*.5+q*.086)),29,teal,out,true)
  }
 }
}
function iconTrace(j,t,x,y,sc=1){
 at(x,y,sc);add();
 let k=[coral,gold,cyan,violet][j];
 if(j===0){
  seg(-75,14,78,-14,ivory,.9,2);
  for(let i=-3;i<=3;i++){
   let v=fract(i*.133+t);
   for(let s of [-1,1])g(i*19,-4*i+v*37*s,19,s<0?cyan:red,1-v*.6,true)
  }
 }else if(j===1){
  for(let i=0;i<3;i++)seg(-65,-41+i*41,65,-41+i*41,k,.8,2.5);
  let v=fract(t*.85);f(cos(v*TAU)*42,41*cos(v*TAU),41,ivory,.93)
 }else if(j===2){
  for(let i=0;i<17;i++){
   let q=fract(i/17+t*.87);arc(66-q*142,0,2+17*q,2+54*q,0,TAU,cyan,.86,1.6)
  }
  f(66,0,33,pearl,.95)
 }else{
  for(let i=-2;i<=2;i++)arc(i*24,0,8,46,0,TAU,k,.91,2);
  f(136*fract(t*.67)-68,0,38,ivory,.88)
 }
 c.restore()
}

