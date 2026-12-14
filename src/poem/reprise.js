// Drift, radial symmetry, motion in pairs, branching and broken tracks share the left half.
function tribes(t){
 add();haze(323,387,486,'#0c486e',.47);
 for(let i=0;i<237;i++){
  let [a,b,d,h]=dust[327+i],x=35+656*fract(a+.029*t),y=161+b*533;
  let co=[teal,gold,violet,cyan,coral,jade][i%6];
  g(x,y,6+15*d,co,.55*h,true);
  if(i%5===0){
   let q=4.6*d+t;
   seg(x,y,x+11*cos(q),y+11*sin(q),co,.48,1.52);
   g(x+11*cos(q),y+11*sin(q),19,co,.61,true)
  }
 }
 for(let i=0;i<52;i++){
  let [a,b,d,h]=dust[1174+i],q=i*2.39996+.17*t,r=86+258*sqrt(i/52),z=.28+.92*h*h;
  let x=349+r*cos(q),y=428+.71*r*sin(q)+17*cos(3*t+i),co=[jade,teal,violet,gold,coral,blue][i%6];
  at(x,y,z,t*.67+i);add();
  if(i%6===0){
   for(let j=0;j<6;j++){
    let a=TAU*j/6+t,r=23+7*cos(5*t+j);
    seg(0,0,r*cos(a),r*sin(a),jade,.68,2.2);
    g(r*cos(a),r*sin(a),19,pearl,.93,true)
   }
   g(0,0,39,co,.88,true)
  }else if(i%6===1){
   for(let s of [-1,1]){
    let fn=v=>[v*96-48,s*14*cos(v*12+t*3)];
    drawCurve(fn,46,s<0?co:gold,1.67,.93);
    for(let j=0;j<13;j++){g(...fn(j/13),8,co,.96,true);seg(...fn(j/13),j/13*96-48,0,co,.44,1.06)}
   }
  }else if(i%6===2){
   let f=v=>[55*v*cos(v*7+t),55*v*sin(v*7+t)];
   drawCurve(f,48,co,2,.9);g(...f(fract(.71*t+i*.41)),37,co,.96,true)
  }else if(i%6===3){
   for(let j=0;j<8;j++){
    let fn=v=>[73*v-38,12*cos(7*v-6*t+j*.15)+j-4];
    drawCurve(fn,28,co,1,.57);g(...fn(fract(t*.95+.032*j)),16,co,.92,true)
   }
  }else if(i%6===4){
   let k=18+6*sin(t*2+i);
   seg(-k,0,k,0,ivory,.93,2.4);g(-k,0,41,red,.91,true);g(k,0,46,blue,.81,true)
  }else moteLife(t,0,0,23,co,i);
  c.restore()
 }
 for(let j=0;j<4;j++){
  let a=t*.56+j*1.57,co=timbres[j];moteLife(t,350+46*cos(a),416+46*sin(a),32,co,j)
 }
}
function flotilla(t){fromWithin(t)}
function pupilSong(t){
 // Small glances and a delayed blink follow the event pulses around the iris.
 let z=(.79+.23*ramp(t,.3,1.13))*(.91+.043*cos(t*4));
 at(1,4+4*sin(t*3.4),z,.096*sin(t*2.14));
 let smile=.36+.64*ramp(t,1.06,2.48),gaze=3.4*sin(2.1*t)*gate(t,0,3.4,.42);
 let blink=1-.98*max(bell(t-1.67,.076),bell(t-4.27,.09));
 add();haze(0,-3,71,'#1366a1',.45);
 for(let s of [-1,1]){
  let x=s*28+gaze;
  let eye=blink*(1-.89*bell(t-3.25,.25));
  g(x,-10,28,teal,.77*eye,true);
  disk(x,-10,6.6,13*eye,pearl,1,.04*s);
  disk(x-2,-15,2.4,3,ivory,eye);
  drawCurve(v=>[x-10+20*v,-7-9*sin(v*pi)],22,ivory,4.8,1-eye);
  g(s*43,8,21,'#ff8371',.79*smile,false,.57);
  for(let j=-1;j<=1;j++)seg(43*s+j*4,6,42*s+j*4,10,'#ff987e',.82*smile,1.42)
 }
 let grin=u=>[(u-.5)*39,13+smile*13.4*(1-(2*u-1)**2)];
 drawCurve(grin,32,teal,11,.28);drawCurve(grin,32,ivory,4.3,1);
 for(let j=0;j<3;j++){
  let v=fract(t*.53+j*.33),q=sin(pi*v)**2;
  if(q>.02)cantus(t,46+v*27,-21-51*v,q*.216,j%2?teal:ivory)
 }
 c.restore()
}
// No part of an unseen family may be drawn, even on a tap or after a seek.
const recallNames=['光子','夸克','中微子','缪子','正反物质','电子'];
const recallColors=[gold,coral,teal,'#beabff','#ff89af',cyan];
const recallTimes=[.07,1.21,2.53,3.86,5.17,6.86];
let recallTaps=[-99,-99,-99,-99,-99,-99,-99];
function recallPoint(t,i){
 let p=ramp(t,0,3.19),m=ramp(t,3.61,6.29);
 let x=[465,1135,266,1334,458,1142][i],y=[151,151,379,379,596,596][i];
 return [x+13*cos(.88*t+i),y+106*(1-p)+52*(1-m)+9*sin(1.2*t+i)]
}
function touchChoir(x,y,now){
 let b=canvas.getBoundingClientRect(),scale=min(b.width/1600,b.height/900),t=now-219.05;
 x=(x-b.left-b.width/2)/scale+800;y=(y-b.top-b.height/2)/scale+450;
 if(norm(x-800,y-389)<148){recallTimes.forEach((at,i)=>{if(t>=at)recallTaps[i]=t});return}
 for(let i=0;i<6;i++){
  let [xx,yy]=recallPoint(t,i);
  if(t>=recallTimes[i]&&norm(x-xx,y-yy)<130)recallTaps[i]=t
 }
}
function individual(i,t,age){
 let co=recallColors[i];add();
 if(!i){
  for(let j=0;j<5;j++){
   let fn=v=>[-185+349*v,31*sin(8*v-3*t)+28-39*v+13*(j-2)];
   drawCurve(fn,76,co,1.36,.94);
   for(let n=0;n<5;n++)g(...fn(fract(.59*t+n*.2+j*.034)),11,ivory,.86,true)
  }
  for(let j=0;j<4;j++){
   let v=fract(.28*t+.25*j);
   music(t,-185+349*v,31*sin(8*v-3*t)+23-39*v,1.17,ivory)
  }
  let v=fract(.56*t);
  f(-180+349*v,19-39*v,65,gold,.89)
 }else if(i===1){
  let r=81+22*sin(t*3);
  for(let n=0;n<21;n++){
   let fn=v=>[(2*v-1)*r,26*cos(v*pi)+21*sin(pi*v)*cos(t*4+6*v+.23*n)];
   drawCurve(fn,47,n%3?coral:teal,1,.63);g(...fn(fract(t*.73+n*.11)),11,pearl,.87,true)
  }
  ember(-r,26,29,cyan,1,t);ember(r,-26,29,red,1,t)
 }else if(i===2){
  let pass=ramp(age,-.08,1.24);
  sunSong(t,0,0,53);spirit(t,-81+175*pass,24-41*pass,.324)
 }else if(i===3){
  let fall=ramp(age,.37,.68),fade=ramp(age,.8,1.28),k=bell(age-.654,.147);
  let y=-82+68*fall-2*fade;
  at(0,y,.189-.097*fade);muSpirit(t,.56+.44*fall,fall);c.restore();
  add();seg(0,-148,0,min(76,y+91),ice,k,4);f(0,76,65,cyan,k)
 }else if(i===4){
  let union=ramp(age,.06,1.13);
  for(let s of [-1,1]){
   let x=s*(106-103*union),y=s*23*sin(pi*union);
   for(let j=0;j<23;j++){
    let fn=v=>[x+120*s*v,y+v*48*sin(3.56*v+t*4+j*.09)+18*cos(v*9+j*.12)];
    drawCurve(fn,38,s<0?coral:teal,1,.48*(1-union))
   }
   if(union<1)ember(x,y,29*(1-union),s<0?coral:teal,1,t);
   let p=fract(max(0,age-1.04)*.64);
   if(p>0){
    let fn=v=>[s*143*v,s*51*v+9*sin(36*v)*v];
    drawCurve(fn,71,gold,1.31,.91,0,p);g(...fn(p),49,pearl,1,true)
   }
  }
  f(0,0,88,ivory,union)
 }else{
  for(let j=0;j<13;j++){
   let fn=v=>[318*v-159,46*sin(v*10-5*t+j*.146)*sin(pi*v)+j-6];
   drawCurve(fn,81,j%2?cyan:gold,1,.73);
   g(...fn(fract(.63*t+j*.056)),13,teal,.83,true)
  }
  let q=fract(max(0,age)*.64);carrier(t,318*q-159,46*sin(q*10-5*t+.83)*sin(pi*q),24)
 }
}
function reunion(t){
 night(t);plate(7,t+16,[800,390,1,0],0,0,0,.57);add();
 let finish=ramp(t,7.39,9.61),nodes=[],hot=[];
 for(let i=0;i<6;i++){

  nodes.push(recallPoint(t,i));hot.push(t<recallTimes[i]?0:ramp(t,recallTimes[i],recallTimes[i]+.195))
 }
 for(let j=0;j<6;j++)for(let i=0;i<j;i++){
  let active=hot[i]*hot[j];
  if(active===0)continue;
  for(let k=0;k<6;k++){
   let fn=v=>{
    let [x,y]=vec(nodes[i],nodes[j],v),q=(.38+.039*k)*sin(pi*v);
    return [mix(x,800,q),mix(y,384,q)+32*sin(13*v+t+k*.13)*sin(pi*v)]
   };
   drawCurve(fn,82,recallColors[i],1,.17*active,.08,.92);
   for(let l=0;l<3;l++){
    let p=fract(.31*t+.33*l+.04*k);
    g(...fn(p),13,recallColors[j],.69*active,true)
   }
  }
 }
 for(let i=0;i<6;i++){
  let [x,y]=nodes[i],co=recallColors[i],age=t-recallTimes[i],live=hot[i],touch=t-recallTaps[i];
  if(!live)continue;
  let power=max(bell(age-.43,.53),bell(touch-.3,.34));
  let z=.76+.34*power+.13*(1-finish)+.22*(1-ramp(t,1.84,2.96));
  add();haze(x,y,193,co,live*(.3+.28*power));
  for(let n=0;n<3;n++){
   let m=.57*t+.62*n;
   arc(x,y,(108+8*n)*z,(91+5*n)*z,m,m+3.93,co,.54*live,1.43,.17*cos(t+i))
  }
  if(live>.005){
   at(x,y,z*live);individual(i,t,touch>=0&&touch<1.48?touch:age);c.restore();
   caption(recallNames[i],x,y+(i===3?124:99),.97*live,co,31);add();wave(x,y,182,age,co,.64);wave(x,y,177,touch,co,.93)
  }
 }
 let cx=800,cy=391;
 add();
 for(let j=0;j<489;j++){
  let [a,b,d,h]=dust[171+j],q=TAU*a+t*(.33+.12*h),r=(28+87*sqrt(b))*(.63+.51*finish);
  let x=cx+r*cos(q),y=cy+r*sin(q)*cos(t*.7+3*b);
  g(x,y,4+13*d,recallColors[j%6],.61*hot[j%6],true)
 }
 f(cx,cy,42+106*finish,ivory,.49+.49*finish);wave(cx,cy,792,t-9.51,ivory,.91)
}
