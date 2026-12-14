// A single meeting becomes a field of possible departures. The focus sweeps
// across a clump of seeds. Only in the travelling light does each leave a score.
function pappus(x,y,z,ang,spread,t,id,al,co,wind){
 if(al<.014||z<.08)return;
 at(x,y,z,ang);
 const lift=8*sin(id+t*2.8)*wind;
 let side=37+6*cos(t+id),cy=-96+lift*.35;
 let stalk=u=>[lift*u*u+.5*sin(3*u),-90*u-5*u*u];
 add();drawCurve(stalk,11,co,1.22,al);
 let sx=stalk(1)[0];
 if(z>.73)drawCurve(stalk,9,co,3.4,al*.15);
 let n=z>1.12?31:z>.7?21:11;
 c.beginPath();
 for(let j=0;j<n;j++){
  let a=2.4*j+id,dx=side*cos(a)*(.73+.27*sin(a*4)),dy=9*sin(a)*spread-18+6*cos(a*2+id);
  c.moveTo(sx,cy);c.quadraticCurveTo(sx+dx*.51,cy-15+dy*.33,sx+dx+lift*.53,cy+dy);
 }
 c.lineWidth=z>.92?.83:1.28;c.strokeStyle=co;c.globalAlpha=al*(z>1?.57:.8);c.stroke();
 g(sx,cy-11,47,co,al*.34,false,.37);g(sx,cy,10,ivory,al,true);
 disk(0,-2,2.3,8,gold,al*.93,.06);g(0,0,15,co,.64*al,true);
 if(wind>.02)g(0,0,32,co,wind*al*.62,true);
 c.restore()
}
function broadcast(t){
 let split=ramp(t,1.16,2.82),focus=ramp(t,1,2.12),fade=ramp(t,2.41,3.68);
 let drift=ramp(t,2.9,5.92),scan=1620*drift;
 let X=790-334*focus-175*drift,Y=400+32*focus+33*drift;
 if(!plate(17,t,[X,Y,scan,0])){bg('#080f21','#233852','#121127','#030912');haze(1155,310,778,'#bd7649',.49)}
 add();field(t,ivory,660);
 for(let i=0;i<181;i++){
  let [a,b,d,h]=dust[1700+i],x=1660*fract(a+t*(.013+.046*h)),y=760*b+12*sin(t*1.37+i);
  g(x,y,9+10*d,coastColor(i),(.26+.43*sin(t*2+i)**2)*d,true)
 }
 // Back focus changes as a cloud of light is pulled out of the initial spark.
 let into=gate(t,.89,6.58,.65),size=(.13+1.04*focus)*(1-.16*drift);
 if(into>.001){
  at(X,Y,size);
  let stem=v=>[-17*sin(v*3)-43*v*v+58*v*cos(.7*t),v*657];
  over();ribbon(stem,v=>7+12*v,'#022131',into*.93,36,sea);add();
  for(let j=0;j<8;j++)drawCurve(v=>{let [x,y]=stem(v);return [x+(.71+j*.04)*(8+9*v),y]},30,j%3?gold:teal,.93,.26*into);
  for(let j=0;j<236;j++){
   let [a,b,d,h]=dust[j+256],u=1-2*(j+.5)/236;
   let ang=j*2.39996+t*.121,v=sqrt(1-u*u),z=.91+.19*u;
   let x=v*cos(ang),y=v*sin(ang),r=145*z+3*sin(j+t*.65);
   let release=(.81+.68*a+.92*(1-x)+.41*b);
   let delta=max(0,t-release),fly=1-exp(-1.55*delta),wind=delta*(114+d*209)+42*fly*sin(t+j);
   let xx=r*x+wind+67*x*fly,yy=r*y+fly*(128*y+75*sin(t*.97+j*3))+delta*(94*b-90);
   let front=bell(X+xx*size-scan,236);
   let al=into*(.41+.39*u+.19*h)*(1-fade*.87+fade*front*1.21);
   let co=j%5?u>0?ivory:cyan:gold;
   if(delta>.08&&fade>.01){
    let fn=q=>[xx-q*(91+149*d)*fly,yy+q*41*sin(q*4+t*2+j)+7*q*sin(j%3?12*q+t*6:31*q+t*8)];
    drawCurve(fn,23,j%2?cyan:gold,1.1,al*.76*fade);g(xx,yy,31,co,al*fade,true)
   }
   let s=Math.atan2(y,x)+pi*.5;
   pappus(xx,yy,z*(.5+.6*v+fly*.53),s+fly*(Math.atan2(sin(.8-s),cos(.8-s))+.82*sin(j*.64+t)),u,t,j,min(1,al),co,fly)
  }
  for(let j=0;j<127;j++){
   let a=2.4*j,r=156*sqrt(j/127),x=cos(a)*r,y=sin(a)*r;
   seg(x*.34,y*.34,x,y,j%5?ivory:teal,.39*into*(1-split*.59),1.19);g(x*.34,y*.34,9,gold,into*.49,true)
  }
  c.restore();
 }
 add();
 for(let i=0;i<100;i++){
  let [a,b,d,h]=dust[385+i],v=fract(a+.119*t),x=-68+1860*v,y=-42+852*b+41*sin(5*v+12*d+t);
  let eye=bell(x-scan,241),q=(1-.92*fade+fade*eye)*gate(t,.93+d*.62,6.33,.85);
  if(i%6===0)pappus(x,y,.55+h*1.37,.81+.42*sin(t*1.6+i),d,t,i,.8*q,i%4?ivory:teal,.91);
  if(fade>.02){
   let co=[teal,coral,ivory,violet][i%4],fn=k=>[x-k*(146+127*d),y+41*k*sin(i+t+k*4)+(19+18*h)*sin((9+i%5*4)*k+t*2)*sin(pi*k)];
   drawCurve(fn,44,co,1.27,q*.91*fade);g(x,y,29,co,q*fade,true)
  }
 }
 let sight=gate(t,2.49,5.81,.52);
 if(sight>.01){
  let edge=v=>[scan+138*(v-.5)**2+13*cos(t+v*4),v*838];
  for(let i=0;i<15;i++)drawCurve(v=>{let [x,y]=edge(v);return [x-21*i,y]},38,teal,1+i*4,.103*sight*(1-i/15));
  for(let i=0;i<164;i++){let [a,b,d]=dust[i+33];g(...edge(fract(a+.19*t)),8+12*b,teal,d*sight,true)}
 }
 if(t<1.97){
  for(let s of [-1,1]){
   let meet=ramp(t,.14,1.02),co=s<0?'#ff7451':teal;
   let path=v=>[790+s*851*(1-v),400+s*(165*(1-v)-169*sin(1.82*pi*v)*sin(pi*v))];
   let [x,y]=path(meet),al=1-ramp(t,1.04,1.47);
   for(let j=0;j<47;j++){
    let [a,b,d,h]=dust[j+71],tail=v=>{let [px,py]=path(meet*(1-.75*v));return [px,py+v*132*(a-.5)+41*v*sin(13*v+j*.13+t*4)]};
    drawCurve(tail,42,co,.52+d,.36*al);
    g(...tail(fract(h-t*1.36)),5+22*a,co,al*.55,true)
   }
   f(x,y,133,co,al)
  }
  let hit=bell(t-1.045,.192);f(X,Y,442,ivory,hit);wave(X,Y,837,(t-1.01)*1.7,pearl,.91);
 }
 if(t>2.49){
  for(let i=0;i<7;i++){
   let [a,b,d]=dust[819+i],x=-313+(t-2.31)*511+399*a,y=571-175*sin(.92*t+i*1.98)-209*b;
   let k=2.56+1.23*d;
   pappus(x,y,k,.65+.41*sin(t+i),.86,t,i,ramp(t,2.52,3.85)*.91, i%3?ivory:teal,1);
   let co=[gold,ice,teal][i%3];
   for(let j=0;j<7;j++){
    let fn=q=>[x-q*747,y+q*151*cos(q*4+t*.71+i)+sin(pi*q)*(23*sin(q*(16+i*6)+t*3+i)+j*4)];
    drawCurve(fn,88,co,1.28,.52*drift);g(...fn(fract(t*.53+j/7)),13,co,.8*drift,true)
   }
  }
 }
}
const coastColor=i=>i%4?ivory:teal;
function cantus(t,x,y,z,col,flipped=false){
 at(x,y,z,flipped?pi:0);add();
 disk(0,0,17,11,col,.99,-.4);seg(14,-4,14,-69,col,1,4.8);
 ribbon(v=>[14+22*sin(v*2.56),-68+36*v],v=>1+5*sin(pi*v),col,.98,22);g(0,0,49,col,.76,true);c.restore()
}
// A terminal double bar opens into a second, answering voice.
function antiphon(t){
 let ask=ramp(t,.05,1.17),open=ramp(t,1.04,1.91),answer=ramp(t,1.46,2.74);
 night(t);plate(7,8+t,[0,0,1,0],0,0,0,.58);
 add();haze(800,377,457,'#235aad',.34+.27*open);
 const lane=(s,v,j)=>{
  let x=797+s*(748-736*v),y=393+(j-2)*31*(1-.32*v)+s*(58*sin(v*5.7+t*1.25)+29*sin(v*10-t*2))*sin(v*pi);
  return [x,y]
 };
 for(let s of [-1,1]){
  let col=s<0?ivory:teal,k=s<0?ask:answer;if(!k)continue;
  let voice=v=>(s<0?v:1-v);
  for(let j=0;j<5;j++){
   let track=v=>lane(s,voice(v),j);
   drawCurve(track,72,col,2.13,.94,0,k);
   for(let i=0;i<16;i++)g(...track((.0625*i+.012*j)*k),12,col,.44*k,true)
  }
  for(let i=0;i<9;i++){
   let u=(i+.33)/9.33,amt=ramp(k,u,u+.067);
   if(amt>.012)cantus(t,...lane(s,voice(u),[2,1,3,0,1,3,4,2,0][i]),(.93+.16*sin(3*t+i))*amt,col)
  }
  f(...lane(s,voice(k),2),126,col,.88)
 }
 let burst=bell(t-1.39,.18);
 for(let i=0;i<2;i++){
  let x=784+i*34+(i?1:-1)*142*open;
  const co=i?gold:cyan;
  for(let j=0;j<36;j++){
   let [a,b,d,h]=dust[1513+i*36+j],sg=i?1:-1;
   let bar=v=>[x+sg*(7*(a-.5)+open*(82+87*d)*sin(v*pi)+open*34*sin(6*v+t+4*b)),393+(v-.5)*(301+357*open)];
   drawCurve(bar,52,co,.86+.79*d,.23+.22*d);
   g(...bar(fract(b+t*(.31+d)*sg)),9+23*h,co,.61,true)
  }
  haze(x,390,63,co,.27,3.5);
  for(let d of [-1,1]){
   let line=v=>[x+open*(i?1:-1)*123*sin(pi*v*.54),389+d*(151+174*open)*v];
   ribbon(line,v=>(i?14:4)*(1-.71*open*v),i?gold:ivory,.94,41,pearl);
   for(let j=0;j<13;j++)g(...line(j/13),26,ivory,.44,true)
  }
 }
 f(800,391,316,ivory,burst);
 if(open>.01){
  for(let j=0;j<145;j++){
   let [a,b,d,h]=dust[1314+j],q=a*TAU,r=54+342*b;
   let x=800+cos(q)*r*open,y=393+sin(q)*r*.91*open;
   g(x,y,6+18*d,j%3?gold:teal,open*h,true);
  }
  // Two staves continue through the opened bar and flow back towards the audience.
  for(let s of [-1,1])for(let j=0;j<5;j++){
   let co=s<0?teal:gold;
   let fn=v=>[800+s*(159*v+558*v*v),393+(342+(j-2)*69)*v*v+173*sin(5*v+t)*v];
   drawCurve(fn,65,co,2.47,.86*open,0,open);
   for(let n=0;n<9;n++)g(...fn(fract(n*.13+t*.39)*open),16,co,.94*open,true)
  }
  for(let j=0;j<11;j++){
   let [a,b,d,h]=dust[813+j],v=fract(.53*t+d),s=j%2?-1:1;
   cantus(t,800+s*v*(181+545*v),393+(252+(b-.5)*349)*v*v+118*sin(v*6+t)*v,open*(.28+1.31*v),j%2?ivory:teal);
  }
  wave(800,395,487,(t-1.23)*1.17,gold,.84)
 }
}
