// Lateral line. The same pressure field bends the plants, passes the prey
// school and then lights the pores along the flanks of the nearer fish.
function shoalFish(t,x,y,scale,angle,light,seed){
 at(x,y,scale,angle);let beat=t*(3.76+seed*.09)+seed;
 function axis(u){return [153-326*u,3*sin(beat+u*4)+u*u*31*sin(beat-u*5.23)]}
 function skin(u,k){
  let [a,b]=axis(u),h=(10+47*(1-u)*1.57)*Math.pow(max(0,sin(pi*u)),.68);
  return [a,b+k*h*(k<0?1:.81)]
 }
 over();
 let [a,b]=axis(.95);
 let v=17*sin(beat-4.2);
 for(let sign of [-1,1]){
  let tail=u=>[a-79*u,b+sign*(9+55*u**1.6)+u*v];
  let fin=[axis(.84),...Array.from({length:28},(_,i)=>tail(i/27)),[a-29,b+v*.62]];
  poly(fin,linear(a,b,a-71,b, '#1d637c','#38bdbf','#7ee6ec55'),.97,ice,1.1);
  for(let i=0;i<9;i++)seg(...axis(.89),...tail(i/9),pearl,.54,1.17)
 }
 let top=Array.from({length:42},(_,i)=>skin(i/41,-1)),bot=Array.from({length:42},(_,i)=>skin(1-i/41,1));
 for(let s of [-1,1]){
  let comb=u=>{let [a,b]=skin(.31+.43*u,s);return [a-26-18*u,b+s*(s<0?44:19)*(1-u)**2]};
  poly([skin(.26,s),...Array.from({length:20},(_,j)=>comb(j/19)),skin(.82,s)],'#2e8ba9',.71,teal,1.26);
  for(let i=0;i<14;i++)seg(...skin(.31+.42*i/14,s),...comb(i/14),ice,.87,1.14)
 }
 poly(top.concat(bot),linear(0,-55,0,51,'#70dfed','#063955','#07729a','#6dd5d8','#d0f8df'),1,'#88e8ed',1.21);
 let lateral=u=>skin(.15+.77*u,-.09-.075*sin(4.71*u));
 if(scale>.28){
  for(let j=-5;j<=5;j++){
   let k=j/6;
   drawCurve(u=>skin(.219+.752*u,k),35,j<0?cyan:ice,.88,.4);
   for(let i=0;i<22;i++){
    let pos=skin(.23+(i+(j%2)*.5)*.031,k);
    arc(...pos,5.2,5.7,-1.1,1.12,pearl,.31,1)
   }
  }
  for(let j=0;j<3;j++)drawCurve(u=>skin(.203+.006*j+.06*sin(pi*u),1.7*u-.86),21,pearl,1.72,.6);
  let [e,f]=axis(.28);
  poly([[e,f],[e-65,f+34+9*sin(beat)],[e-41,f+3]],'#136682',.84,ice,1.18);
  for(let j=0;j<5;j++)seg(e,f,e-46-j*3,f+5+j*6,cyan,.52,1.06)
 }
 let [X,Y]=axis(.102);
 disk(X,Y-8,9.2,9.2,'#001523',1);arc(X,Y-8,9.2,9.2,0,TAU,ivory,.88,2);
 g(X+3,Y-10,7,pearl,.93,true);
 add();drawCurve(lateral,43,ivory,1.15,.85);
 for(let i=0;i<28;i++){
  let u=i/27,h=bell(u-light,.135);
  g(...lateral(u),6+20*h,ivory,.48+h*.43,true)
 }
 c.restore()
}
function flowGate(t){
 for(let j=0;j<31;j++){
  let fn=v=>[244*v-122,179-(j*11.3)+16*sin(6*v+1.84*t+j*.31)+9*cos(13*v+t)];
  drawCurve(fn,50,j%4?teal:pearl,1,.58);g(...fn(fract(.44*t+.19*j)),9,cyan,.85,true)
 }
 shoalFish(t,4+11*cos(t),-12+23*sin(2*t),.61,-.23,fract(t*1.36),4)
}
function riverSense(t){
 let pulse=fract(.59*t-.037),into=ramp(t,-.28,3.91);
 bg('#04122f','#035575','#053652','#020c22');add();
 haze(1183,36,681,'#6dcbd6',.32);
 for(let i=0;i<64;i++){
  let [a,b,h,d]=dust[300+i],x=600+1132*a;
  poly([[x,-5],[x+43*d,-5],[x-393-183*b,748],[x-617+117*sin(t+h),748]],linear(x,0,x-298,690,teal,'#29bacc00'),.015+.073*h*h)
 }
 for(let i=0;i<11;i++){
  let fn=v=>[1600*v,29+13*sin(37*v+.73*t+i*.42)+7*cos(49*v+t*2+i*.26)+15*sin(11*v+t*.73)];
  drawCurve(fn,153,teal,3.3,.32)
 }
 for(let k=0;k<3;k++){
  let base=v=>[1630*v-15,507+82*k+52*cos(8*v+iTime(.7)+1.43*k)+19*cos(19*v+3*k)];
  function iTime(s){return s*t*.36}
  over();poly([...Array.from({length:107},(_,i)=>base(i/106)),[1620,920],[-20,920]],linear(0,512,0,795,['#135771','#083753','#031730'][k],'#02091a'),.99,ice,.93);
  for(let j=0;j<56;j++){
   let [a,b,d,h]=dust[841+57*k+j],v=fract(a-.035*t*(1+.64*k)),[x,y]=base(v),z=ramp(t+.7-1.7*v,-1.25,1.28);
   let height=(33+163*b*b+190*abs(v-.5)**2)*z;
   let spine=q=>[x-q*(20+29*cos(j+t*1.7))+q*q*28*sin(q*7+t*2+j),y-q*height];
   ribbon(spine,q=>1+7*h*sin(pi*clamp(q))**.8,linear(x,y,x,y-height,'#04253b',['#218893','#0f6c7c','#075463'][k]),.96,22,teal);
   if(d>.29){add();g(...spine(1),7+19*d,teal,d*.52,true);over()}
  }
 }
 for(let j=0;j<74;j++){
  let [a,b,d,h]=dust[j+187],v=fract(a-.11*t),x=v*1845-123,y=182+143*b+61*sin(5*v+t*2.6+1.3*d);
  at(x,y,.36+d,-.35*cos(5*v+t*2.6));
  over();shape('M-14 0Q-1 -10 21 0Q5 6 -14 0L-22 7L-22 -6Z','#01314e',.91);
  add();seg(-10,0,19,-1,ice,.81,1.8);c.restore()
 }
 let x=462+774*into,y=362+53*sin(1.6*t);
 add();
 for(let i=-28;i<=28;i++){
  let path=v=>{
   let dx=v*1738-78-x,d=bell(dx,259);
   return [x+dx,y+i*6.14+(i<0?-1:1)*94*d*exp(-abs(i)*.033)+36*sin(8*v+2*t+.041*i)+52*bell(dx-41,611)*sin(11*v+2*t)]
  };
  let co=i%6?teal:ivory;
  drawCurve(path,132,co,i%6?.81:1.57,.19+.29*abs(sin(t*.6+i)));
  for(let k=0;k<7;k++)g(...path(fract(k/7-.31*t+.091*i)),10,co,.61,true)
 }
 for(let j=0;j<367;j++){
  let [a,b,d,h]=dust[910+j];g(1710*fract(a-.05*t)-55,722*b-39*sin(3*t+h),3+31*d**6,ice,.58*h,true)
 }
 for(let j=0;j<4;j++)shoalFish(t+1.28*j,x-419-129*j,y+154*cos(j*4.91+t),.24+.074*j,.21*sin(t+j),pulse,j);
 shoalFish(t,x,y,1.49-.49*into,.17*cos(1.6*t),pulse,4);
}
