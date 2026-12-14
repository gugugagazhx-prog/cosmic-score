// A single landscape is re-read four times. The ridge function, time and camera stay registered.
function earths(t,manual=null,returning=false){
 bg('#010819','#0e223c','#163f54','#050b17');field(t);
 const q=manual??(.48+.43*sin(t*1.57-.81));
 const title=['紫外航线','回声山河','热流轮廓','丝上远方'];
 const pal=[violet,teal,gold,'#91ffc1'];
 const h=returning?398:268;
 const move=manual!==null?0:ramp(t,1.95,3.79);
 let a=manual!==null?Math.round(manual*3):-1;
 const bounds=a<0?[0,mix(286+299*q,400,move),mix(689+269*q,800,move),mix(1102+213*q,1200,move),1600]:[0,1600];
 for(let j=0;j<bounds.length-1;j++){
  let l=bounds[j],r=bounds[j+1],i=a>=0?a:j,co=pal[i],mid=(l+r)/2;
  c.save();c.beginPath();c.rect(l,-marginY,r-l,900+2*marginY);c.clip();
  add();haze(mid,430,506,[vio,'#078e97','#be334a','#207164'][i],.38);
  for(let z=0;z<5;z++){
   let land=v=>[v*1600,peak(v*1600,z,t*.71)];
   const outline=Array.from({length:269},(_,n)=>land(n/268));
   over();
   poly(outline.concat([[1603,922],[-3,922]]),linear(0,235+87*z,0,610+84*z,co+'66','#020919'),.93,co,1.2);
   add();
   for(let b=0;b<13;b++){
    let path=v=>{let [x,y]=land(v);return [x,y+6*b+5*sin(v*36+t+b*.32)]};
    drawCurve(path,131,co,i===1?1.61:.87,i===1?.46:.21,l/1600,r/1600)
   }
  }
  if(i===0){
   for(let h=0;h<24;h++){
    let [u,v,d]=dust[511+h],x=8+u*max(470,r),y=405+245*v;
    for(let k=0;k<7;k++){
     let o=k*TAU/7+t*.23;
     disk(x+18*cos(o),y+18*sin(o),17,6,d>.38?violet:teal,.76,o)
    }
    g(x,y,17,pearl,1,true)
   }
   let fn=v=>[l+(r-l)*v,341+112*sin(v*5+t*.9)];
   for(let j=0;j<8;j++)drawCurve(v=>{let [x,y]=fn(v);return [x,y+(j-4)*3.5]},72,pearl,1,.64);
   pollinator(t,...fn(.49+.19*cos(t*1.8)),.44)
  }else if(i===1){
   for(let k=0;k<9;k++){
    let v=fract(t*.47+k/9);
    arc(mid,236,v*472,v*454,.07,pi-.07,pearl,.91*(1-v),1.93)
   }
   for(let k=0;k<4;k++)inkBird(mid-93+k*64,225+34*sin(t+k),k===2?1.13:.61,t+k,true)
  }else if(i===2){
   for(let k=0;k<5;k++){
    let x=mid+130*sin(t*.65+3*k),y=494+84*cos(t+k*5.33)+28*sin(6*t+k);
    haze(x,y,96,'#e21122',.35);g(x,y,48,gold,.89,true);
    for(let j=0;j<9;j++)arc(x,y,26+j*9,13+j*6,0,TAU,j>5?coral:pale,.67-.037*j,1.6,.26*sin(3*t+k))
   }
  }else{
   const node=(i,j)=>{let a=j*TAU/19,d=i*(28+3*cos(2*a+4*t+i*.62));return [mid+d*cos(a),422+d*sin(a)]};
   for(let k=0;k<19;k++){
    seg(mid,422,...node(15,k),teal,.66,1.2);
    for(let j=1;j<13;j++){
     seg(...node(j,k),...node(j,k+1),pearl,.56,1.3);
     g(...node(j,k),4+17*bell(j-6+4*cos(t*4),1.9),teal,.76,true)
    }
   }
   f(mid,422,45,ivory,1)
  }
  if(j>0)seg(l,98,l,668,co,.79,2);
  if(r-l>162)caption(title[i],mid,118,1,co,31);
  c.restore()
 }
}
function dnaWorld(t,x,y,size,spin=-.41){
 at(x,y,size,spin);add();
 let fn=(q,s)=>[q*1120-560,129*cos(q*16.3+t*1.24)*s+62*sin(q*5+t*.71)];
 for(let s of [-1,1]){
  for(let i=0;i<18;i++){
   drawCurve(q=>{let [x,y]=fn(q,s);return [x,y+(i-8)*2.5*sin(q*31+t)]},163,s===1?teal:coral,1.37,.42)
  }
 }
 for(let j=0;j<121;j++){
  let u=j/120,left=fn(u,-1),right=fn(u,1),l=vec(left,right,.5);
  seg(...left,...l,j%2?violet:coral,.68,2.91);seg(...l,...right,j%2?teal:cyan,.81,2.91);
  g(...left,17,coral,.84,true);g(...right,19,teal,.87,true);
  if(j%4===0)g(...vec(left,right,fract(t*.94+j*.27)),23,ivory,.87,true)
 }
 c.restore()
}
function worldsWithin(d,manual=null){
 night(d);
 if(d<1.41){
  const k=ramp(d,0,1.41);
  at(800,394,1.47-1.08*k);starscape(d,manual??.72,0,0,1);c.restore();
  for(let j=0;j<48;j++){
   let [a,b,z,h]=dust[381+j],x=800+(a-.5)*1680,y=390+(b-.5)*825;
   arc(x,y,104*h*k,33*h*k,0,TAU,j%2?ivory:cyan,k*.39,1.14,j);
   g(x,y,135*k*h,j%2?gold:violet,k*.91,true)
  }
 }else if(d<2.74){
  let k=ramp(d,1.41,2.74);dnaWorld(d,800,394,.59+1.16*k);densitySeed(797,400,k*1.37,d)
 }else{
  let u=manual??(.51+.12*sin(d*1.175)),split=1600*u;
  starscape(d,null,1162,399,.84);
  c.save();c.beginPath();c.rect(0,0,split,900);c.clip();night(d);
  dnaWorld(d,331,417,.79,-.68);densitySeed(244,291,.65,d);c.restore();
  add();seg(split,89,split,696,pearl,.85,2);g(split,375,27,teal,.73,false,14);
  if(split>290)caption('向内  ·  分子长街',split*.5,118,.93,teal,29);
  if(split<1310)caption('向外  ·  星系之间',800+split*.5,119,.93,ivory,29)
 }
}
function signalSky(t,k){
 // Lantern windows and traffic respond to the crossing signal.
 over();rect(695,-marginY,940+marginX,910+marginY*2,linear(0,0,0,864,'#08142e','#614467','#d58158','#132441','#021227'));
 add();haze(1292,389,511,'#fa963d',.55,.67);field(t,ivory,484);
 over();
 for(let j=0;j<4;j++){
  const fn=v=>[680+970*v,373+j*53+46*cos(8*v+2*j)+30*sin(19*v+j*5)+13*sin(43*v+j)+4*sin(115*v+t)];
  const pts=Array.from({length:193},(_,i)=>fn(i/192));
  poly([...pts,[1650,729],[680,729]],['#805273','#564263','#283658','#152540'][j],.93,'#ffb477',1.07);
 }
 for(let i=0;i<49;i++){
  let [a,b,d,e]=dust[2011+i],x=717+i*19.4,h=31+235*b*b,w=13+d*36;
  let v=clamp((k*1.51-(x-757)/1013)*4);
  if(i===20||i===29)h*=.51;
  rect(x,557-h,w,h,'#0e2036',.95);
  if(i%3===0)seg(x+w*.5,561-h,x+w*.5,539-h,pale,.89,1.8);
  for(let l=0;l<w-4;l+=7)for(let j=0;j<h-8;j+=10){
   if(rand(j*98+l+i*71)<.53)rect(x+l+3,551-j,3,5,i%3?ivory:gold,.18+.8*v)
  }
 }
 pagoda(1341,547,1.1);dish(1480,531,.69,t);
 for(let i=0;i<12;i++)inkBird(1113+37*i+44*sin(t*.37),247+51*cos(i*2+.68*t),.23+.22*dust[i][3],t+.18*i);
 over();rect(658,555,1010,371+marginY,linear(0,555,0,871,'#1c3450','#010819'));
 add();for(let i=0;i<1200;i++){
  let [a,b,d,e]=dust[130+i],y=559+260*b*b,x=659+985*a+8*cos(t*2+132*d);
  seg(x,y,x+31*d,y,i%5?gold:blue,(1-b)*e*(.31+k*.44),1+e*1.6)
 }
 // A commuter train gliding over a continuous arch.
 over();
 let deck=v=>[756+909*v,572-63*sin(v*pi)];
 for(let i=0;i<51;i++){let [x,y]=deck(i/50);seg(x,y,x,589,ink,.88,i%5?2:7)}
 drawCurve(deck,121,ink,9,1);drawCurve(deck,121,ivory,2,.92);
 for(let i=0;i<11;i++){
  let v=fract(.28*t-i*.066),[x,y]=deck(v);
  at(x,y-10,1,-.216*cos(v*pi));rect(-25,-9,53,17,'#031528',1);
  for(let j=-3;j<=3;j++)rect(7*j-2,-6,5,7,ivory,.64+.33*k);
  if(i===0){add();f(29,0,41,ivory,1)}
  c.restore()
 }
}
function dual(t,how=0){
 night(t);add();haze(301,422,670,'#581a96',.45);
 let meet=ramp(t,.27,2.58),ignite=ramp(t,1.36,3.96),drift=32*cos(t*.85);
 let center=779+drift;
 const seam=h=>[center+47*sin(h*6.2+t*.71)+32*cos(h*8.42-t),h*960-45];
 c.save();c.beginPath();c.moveTo(1604+marginX,-300-marginY);c.lineTo(1604+marginX,1010+marginY);
 for(let i=70;i>=0;i--)c.lineTo(...seam(i/70));c.lineTo(775,-330-marginY);c.closePath();c.clip();
 signalSky(t,ignite);c.restore();
 add();
 for(let j=0;j<19;j++)drawCurve(v=>{let [x,y]=seam(v);return [x+(j-9)*3.3*sin(12*v+t*.96),y]},84,j%4?blue:ivory,.88,.42);
 tribes(t);add();
 let x0=420+drift*.3,x1=1216;
 for(let j=0;j<27;j++){
  let a=j/26,co=j%3?cyan:gold;
  const path=v=>[mix(x0,x1,v),mix(384,424,v)-125*sin(pi*v)+37*(a-.5)+18*cos(t*2+v*15+j*.31)*sin(pi*v)];
  let q=how===1?.53+.47*meet:meet;
  for(let dir of [-1,1]){
   let h=dir===1?0:1,range=q*.5;
   drawCurve(path,73,dir<0?gold:teal,.98,.39,h,h+dir*range);
   g(...path(h+dir*fract(t*.58+a)*range),11,co,.84,true)
  }
 }
 if(meet>.72){
  for(let i=0;i<11;i++){
   let [a,b,d,e]=dust[i+23],fn=v=>[mix(828,1124+451*b,v),290+v*(133+85*e)-109*sin(v*pi)*a];
   drawCurve(fn,65,gold,1.3,.61,0,ignite);flight(c,fn,ignite*fract(t*.39+a),ivory,26,.16,.78)
  }
 }
 at(822,296,.244+.056*meet,.24);detectorArray(t,.51,0,0,1);c.restore();
 if(meet>.58)wave(821,288,312,t-2.14,ivory,.93);
 caption('微 观 万 族',349,124,1,'#b3eeff',36);caption('人 间 灯 火',1254,124,1,'#ffebbf',36);
}
function iris(t){
 const lift=ramp(t,0,.86),zoom=1+.91*ramp(t,3.19,5.67);
 night(t);at(800,390,zoom);
 add();haze(0,0,780,'#142b88',.57,.6);
 let bound=(q,s)=>[1306*q-653,lift*s*(271*sin(pi*q)**.82+22*sin(q*TAU))];
 for(let s of [-1,1])for(let j=0;j<42;j++){
  let [a,b,d,h]=dust[j+207];
  let fn=v=>{let [x,y]=bound(v,s);return [x,y+s*26*(a-.5)+sin(pi*v)*cos(17*v+t+d)*13]};
  drawCurve(fn,120,j%3?cyan:gold,.67+d,.28);g(...fn(fract(a+.27*t)),21,pearl,.88,true)
 }
 if(lift>.02){
  c.save();c.beginPath();
  for(let i=0;i<=120;i++)c.lineTo(...bound(i/120,1));
  for(let i=120;i>=0;i--)c.lineTo(...bound(i/120,-1));
  c.closePath();c.clip();
  for(let i=0;i<874;i++){
   let [a,b,d,e]=dust[i],q=i*TAU/874+.17*t,r=99+27*sin(t*1.23)+13*cos(q*19+2*t),r1=223+39*d+12*cos(43*q+t);
   let path=v=>{let l=q+.076*cos(v*6+a*2+t)*v,r2=mix(r,r1,v);return [cos(l)*r2,sin(l)*r2]};
   drawCurve(path,20,i%6?cyan:gold,.57+2*e,.32+.51*b);
   g(...path(fract(d+t*.52)),8+11*a,i%3?teal:gold,e,true)
  }
  for(let j=0;j<4;j++)iconTrace(j,t,-459+918*(j%2),j<2?-66:66,.75);
  pupilSong(t);c.restore()
 }
 c.restore()
}
