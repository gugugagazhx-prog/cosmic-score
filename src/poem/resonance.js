// The traveler's lit visor becomes the charge, the only recurring mark of this role.
function carrier(t,x,y,r,k=1){
 if(k<=.001)return;
 at(x,y,r/29);add();haze(0,0,142,blue,.72*k);
 for(let n=0;n<18;n++){
  let a=n*2.4+t*3,q=29+6*sin(1.7*t+n);
  arc(0,0,q,28,a,a+.86,n%2?teal:ivory,k*.6,1.48);
  g(q*cos(a),28*sin(a),16,teal,.86*k,true)
 }
 over();disk(0,0,25,25,linear(-11,-18,18,25,'#297f9f','#05142c','#010410'),k);
 add();seg(-13,0,13,0,snow,k,5.2);g(0,0,61,cyan,.54*k);c.restore()
}
function wanderCloud(t){
 plate(3,t+2.36);add();
 let zoom=.82+.44*ramp(t,0,1.96),spin=2.15+1.31*t;
 function cloudPoint(v,b,h){
  let r=569+.61*h,theta=v+.09*sin(t+v*3);
  return [800+zoom*r*cos(theta)+b*.39,373+zoom*(.27*r*sin(theta*2)+b*.77+h*.31)]
 }
 for(let j=0;j<6410;j++){
  let [a,b,d,h,e]=dust[j%3243],q=a*TAU+t*(.27+.11*e),r=472*e**2*cos(j*1.62);
  let [x,y]=cloudPoint(q,r,293*(d-.5));
  if(j%17===0)g(x,y,14+43*h,d>.54?cyan:violet,.57*b,true);
  else disk(x,y,.53+1.37*h,.53+1.37*h,d>.5?teal:pearl,.17+.68*b)
 }
 for(let i=0;i<8;i++)moteLife(t,800+59*sin(t+i*.87),376+59*cos(t+i*.87),31,i%2?coral:gold,i);
 for(let j=0;j<53;j++){
  let a=(j-26)*2.1,fn=v=>cloudPoint(spin-2.34*v,a*v*1.31,74*sin(13*v+t+j*.12)*v);
  drawCurve(fn,101,cyan,.82,.38);g(...fn(fract(.81*t+j*.047)),17,pearl,.71,true)
 }
 let migrate=ramp(t,0,.7);
 let now=vec([905,422],cloudPoint(spin,0,0),migrate);now[1]-=152*sin(pi*migrate);
 carrier(t,...now,36)
}
// An electron shuttles. Small bonds lock in one by one and their filaments form a leaf.
function weaver(t){
 let pass=ramp(t,-.16,1.38),unroll=ramp(t,.31,1.53);
 plate(7,11+t);add();
 let spine=v=>[248+1112*v,506-226*v+58*sin(v*TAU+t*.81)];
 function selvedge(q,w){
  let [x,y]=spine(q),b=sin(pi*clamp(q))**.83;
  return [x+92*w*b,y+224*w*b+33*b*sin(3*pi*q+1.64*t+w*1.3)]
 }
 haze(895,361,651,'#148c7f',.37,.43);
 for(let j=0;j<=90;j++){
  let w=j/45-1,co=j%4?jade:ivory;
  let fn=v=>{let q=v*pass,[a,b]=selvedge(q,w);return [a,b+68*sin(14*q-4*t+j*.063)*(1-ramp(pass-q,0,.32))*(1-unroll)]};
  drawCurve(fn,90,co,j%8?1.09:2.17,.14+.48*unroll);
  for(let l=0;l<6;l++)g(...fn(fract(.69*t+j*.54+l/6)),6+5*sin(j),co,.76,true)
 }
 for(let j=1;j<22;j++)for(let s of [-1,1]){
  let q=j/23,l=ramp(pass,q-.04,q+.16);
  let a=selvedge(q,0),fn=v=>selvedge(q+.163*(1-q)*v,s*v);
  drawCurve(fn,28,j%3?jade:ivory,1.73,l,0,l);
  if(j%2===0){
   let b=fn(.84),m=1-l;
   b=[b[0]+m*104,b[1]+s*83*m];
   if(l>.02)seg(...a,...b,gold,l,1.87);
   let e=.31+.61*l;
   for(let k=0;k<3;k++){
    let w=k*TAU/3+t,r=(1.08-l)*22+13,x=b[0]+r*cos(w),y=b[1]+r*sin(w);
    seg(...b,x,y,pearl,.59*e,2.1);g(x,y,23,k?teal:coral,e,true)
   }
   g(...b,46,gold,e,true)
  }
 }
 let pos=selvedge(pass,.73*sin(TAU*3*pass));
 for(let j=0;j<37;j++){
  let fn=v=>[24+v*(pos[0]-24),mix(184+11*j,pos[1],v)+63*sin(11*v+t*2+j*.094)*(1-v)];
  drawCurve(fn,81,j%3?gold:teal,.87,.39);
  g(...fn(fract(.94*t+.21*j)),13,pearl,.72,true)
 }
 for(let n=0;n<13;n++){let q=n/13;
  g(...selvedge(q,0),37,ivory,ramp(pass,q-.05,q+.1),true)
 }
 drawCurve(q=>selvedge(q,0),97,gold,3.6,.89,0,pass);
 carrier(t,...pos,31)
}
// One unlikely branch of a continuous probability density remains luminous.
function crossroads(t){
 plate(4,t,[800,400,1,0],0,0,0,.86);add();
 let choose=ramp(t,3.99,5.17),intend=ramp(t,3.86,4.33),dest=-4.32;
 let approach=ramp(t,2.49,3.91),travel=.306*approach+.694*choose;
 const path=(u,j)=>[92+1294*u,403+51*sin(7*u)*sin(pi*u)+j*ramp(u,.235,.98)*55+29*sin(19*u+j*1.6+t)*sin(pi*u)*ramp(u,.25,.68)];
 for(let i=0;i<86;i++){
  let [a,b,d,e]=dust[882+i],y=291+239*d;
  haze(370+871*b+93*cos(t+i),y+104*sin(t*1.22+i),350+152*a,'#547a98',.084*e,.44)
 }
 for(let i=0;i<79;i++){
  let j=(i-39)/6.95,p=exp(-j*j/8.2);
  let fn=v=>path(v,j);
  drawCurve(fn,103,i%4?blue:ivory,.69,(.054+.14*p)*(1-.78*choose));
  for(let k=0;k<27;k++){
   let [a,b,d,h]=dust[81+27*i+k],v=fract(t*.287+a),[x,y]=fn(v);
   g(x,y+(b-.5)*(9+35*v),3+h*13,i%4?cyan:ivory,(1-.61*intend)*d*(.11+.43*p)*v**.35,true)
  }
 }
 for(let j=0;j<119;j++){
  let [a,b,d,h]=dust[813+j],v=j/118,bias=exp(-((v-.5)**2)*31);
  let y=68+626*v;
  seg(1392,y,1392+149*bias,y,teal,.23+.36*bias,1);
  g(1392+149*bias,y,12,pearl,.61,true)
 }
 let [x,y]=path(travel,dest);
 for(let i=0;i<43;i++){
  let fn=v=>{let u=travel*v,[a,b]=path(u,dest);return [a,b+(1-v)*(12+.84*i)*sin(24*u+3*t+i*.127)]};
  drawCurve(fn,113,i%6?gold:ivory,i%5?.82:1.56,.121+.172*choose)
 }
 for(let n=0;n<13;n++){
  let a=TAU*n/13+t*2.15,k=1+.24*sin(2.04*t+n*.1),r=44*k*(1-.5*choose);
  let fn=v=>[x-r*1.51*sin(v*pi)*sin(a+v*2)-55*v,y+cos(a+v*2)*r*sin(v*pi)];
  drawCurve(fn,34,jade,1.36,.86);g(...fn(.5),19,gold,.41,true)
 }
 f(x,y,91+36*sin(11*t),ivory,1);wave(...path(.31,dest),212,t-4.04,gold,.96);
 if(choose>.75)wave(1375,162,176,t-4.93,ivory,1)
}
