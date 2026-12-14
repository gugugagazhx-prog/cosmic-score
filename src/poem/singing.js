// The acoustic metaphors are staged with explicit lower and upper positions and distinct media.
function leap(t){
 let up=ramp(t,2.12,2.95),drop=ramp(t,3.21,3.82),sing=ramp(t,3.74,4.92);
 let h=up-drop,x=533+140*up+162*drop,y=613-342*h-17*sin(pi*up)+17*bell(t-3.85,.09);
 plate(7,t+7,[800,390,1,0],0,0,0,.55);
 add();haze(884,343,633,'#1127a7',.53);
 for(let j=0;j<5;j++){
  let yy=613-85.5*j;
  let lit=bell(y-yy,41);
  let level=v=>[239+1108*v,yy+7*sin(pi*v)*sin(12*v+t*3)+16*lit*sin(3*pi*v+t*1.73)];
  for(let i=0;i<8;i++)drawCurve(v=>{let [x,y]=level(v);return [x,y+2.1*i]},124,j===4?gold:teal,i?1:2.5,(i?.16:.61)+.25*lit);
  for(let i=0;i<21;i++){
   let q=fract(t*.12+j*.14+i/21);
   g(...level(q),13+17*lit,j===4?ivory:cyan,.71,true)
  }
  caption('E',168,yy,lit*.5+.48,lit>.36?ivory:cyan,32);caption(String(j),186,yy+12,.84,ivory,19);add()
 }
 if(t<2.34){
  let fn=v=>[34+499*v,419+194*v+61*sin(v*17)*sin(v*pi)];
  flight(c,fn,ramp(t,.01,2.06),gold,98,.34,1)
 }
 if(up>0){
  for(let b=0;b<2;b++){
   let k=b?drop:up,fn=v=>b?[673+162*v,271+342*v*v]:[533+140*v,613-342*v*(2-v)];
   if(k>.001){
    drawCurve(fn,68,b?gold:cyan,3,1-.7*drop,0,k);
    for(let j=0;j<43;j++){let q=fract(j/43+t*.86)*k,[x0,y0]=fn(q);g(x0+11*cos(13*q+j),y0,12,b?gold:cyan,.91,true)}
   }
  }
 }
 for(let j=0;j<6;j++){
  let a=fract(t*.34+j/6);
  arc(x,y-43,91+a*70,37+a*33,0,TAU,cyan,.53*(1-a),1.42,-.28)
 }
 carrier(t,x,y-26,31+11*h);
 if(sing>0){
  wave(835,613,411,t-3.77,ivory,.87);
  for(let j=0;j<5;j++){
   let fn=v=>[833+692*v,613-358*v+73*sin(v*13)*sin(pi*v)+14*(j-2)*v];
   drawCurve(fn,104,j%2?ivory:gold,2,.92,0,sing);
   let q=sing-.12*j;
   if(q>0)music(t,...fn(q),1.32,ivory);
   g(...fn(sing),86,gold,.62,true)
  }
  f(835,613,91,ivory,1)
 }
}
function waterlight(t){
 let x=217+219*t,y=471-18*t+29*cos(1.86*t),power=ramp(t,.61,2.92);
 bg('#030b22','#244168','#031c2f');field(t);
 if(!plate(6,t)){
 const surface=v=>[v*1640-20,144+16*cos(v*12+2*t)+7*sin(v*43+t*2.33)+3.4*cos(v*137+t*4)];
 const pts=Array.from({length:281},(_,i)=>surface(i/280));
 over();poly(pts.concat([[1620,922],[-22,922]]),linear(0,112,0,780,'#118087','#074264','#001c42','#010c22'),1,teal,2.5);
 add();
 for(let j=0;j<139;j++){
  let [a,b,d,e]=dust[j+991],[xx,yy]=surface(a);
  let dx=-215+100*sin(t*.71+a*8);
  poly([[xx,yy],[xx+7+20*b,yy],[xx+dx+56+242*e,681],[xx+dx,657]],linear(0,yy,0,696,'#67fffe','#1167c300'),.119*d);
  g(xx,yy,41*b,ivory,.78,true,.24)
 }
 }
 add();
 for(let i=0;i<12;i++){
  drawCurve(v=>[v*1602,647+6*i+15*sin(v*32+t*2+i*.53)+5*sin(v*53+3*t)],134,teal,1.26,.23)
 }
 for(let i=0;i<341;i++){
  let [a,b,d,e]=dust[i+512],xx=1590*a+11*sin(t+b*14),yy=189+559*fract(b-t*(.08+.12*e));
  arc(xx,yy,2+6*d,2+5*d,0,TAU,cyan,e*.49,1.17);g(xx-3,yy-2,8*d,pearl,.79,true)
 }
 // Circular wavefronts overlap in the water. The cone of light widens along the wake.
 let length=power*min(836,x-106);
 for(let j=0;j<71;j++){
  let [a,b,d]=dust[1636+j],q=fract(a+t*.61);
  let xx=x-791*q,yy=y+q*(b-.5)*261+17*sin(.033*xx+t*6)*q;
  seg(xx,yy,xx-102*q,yy+12*q,j%2?cyan:ivory,.3*d*(1-q),1+1.82*d)
 }
 for(let i=1;i<=44;i++){
  let q=i/44,d=length*q;
  arc(x-d,y+.092*d,.47*d,.47*d,0,TAU,blue,.063*power*(1-.55*q),1.12);
 }
 if(power>.001)for(let i=0;i<88;i++){
  let q=fract(i/88+t*.37),d=length*q,r=d*.348,xx=x-d,yy=y+d*.088;
  const fn=v=>[xx+r*(.099*sin(v)+.271*cos(v)),yy+r*sin(v)];
  drawCurve(v=>fn(v*TAU),43,i%3?'#0c70ff':cyan,1.22,.71*power*(1-.51*q));
  for(let j=0;j<12;j++)g(...fn(j*.524+t*2+i*.14),13+11*rand(i+j),i%2?cyan:blue,power*(1-q*.44),true)
 }
 for(let s of [-1,1])for(let j=0;j<16;j++){
  seg(x,y,x-length,y+length*(.088+s*(.34+.002*j)),j%2?pearl:blue,power*.21,1.73)
 }
 // A moving negative charge folds the wave fronts up behind it.
 for(let i=0;i<67;i++){
  let [a,b,d,h]=dust[1220+i];
  let fn=v=>[x+159*v-127,y+12*sin(8*v+t*5)*sin(pi*v)+(2*b-1)*sin(pi*v)**1.2*46];
  drawCurve(fn,45,i%4?teal:ivory,1.18,.24);g(...fn(fract(t*1.2+a)),18,ivory,.77,true)
 }
 f(x-52,y,107,cyan,.94);
 ember(x,y,34,teal,.99,t);
 over();disk(x,y,20,20,'#021834',.85);add();seg(x-12,y,x+12,y,ivory,1,5);
 for(let i=0;i<9;i++){
  let q=fract(.92*t+i/9);
  arc(x-91*q,y,38+32*q,38+96*q,-1.48,1.48,teal,(1-q)*.83,1.84)
 }
}
function boundary(t){
 const x=70+265*t,y=376+47*sin(t*1.57),gates=[394,824,1209];
 night(t);plate(7,t,[800,390,1,0],0,0,0,.82);let excite=0;
 for(let j=0;j<3;j++){
  let px=gates[j],co=[teal,violet,gold][j],age=(x-px)/265,k=bell(age,.284);
  excite+=k;
  const path=(q,v)=>[px+q*12+34*sin(v*pi)*cos(v*11+t)+(k*47)*sin(v*31+q*.11),69+676*v];
  over();
  let col=[cyan,violet,gold][j];
  let pts=[];
  for(let i=0;i<=90;i++)pts.push(path(0,i/90));
  poly([...pts,[px+369,745],[px+369,69]],linear(px,0,px+375,0,col+'31',col+'00'),.96);
  add();
  for(let l=-4;l<5;l++)drawCurve(v=>path(l,v),93,co,1+l*.06,.33+.47*k);
  for(let i=0;i<56;i++){
   let h=i/56;
   seg(...path(4,h),...path(-4,h-.025),co,.41,1.25)
  }
  if(age>0&&age<1.62){
   let q=clamp(age/1.62);
   for(let i=0;i<93;i++){
    let [a,b,d,e]=dust[2283+i],alpha=(1-q)*(.6+.4*d);
    let fn=v=>[px+v*(174+377*a),y+v*452*(b-.5)*1.67+34*sin(v*7+t*2+i)*v];
    drawCurve(fn,17,i%2?co:ivory,1.34,alpha*.79,q*.16,q);
    g(...fn(q),24*e,co,alpha,true)
   }
   f(px,y,165,ivory,1-q);wave(px,y,236,age*1.75,co,.7)
  }
 }
 at(x,y,1,.14*cos(t*1.42));
 streamCloth(t*1.31,0,0,642,77+76*excite,violet,18,1.73);
 streamCloth(t*1.31+.07,0,2,552,53+117*excite,gold,-33,1.31);
 for(let i=0;i<66;i++){
  let [a,b,d]=dust[71+i],pulse=excite*42;
  let fn=v=>[-v*(405+255*d),(2*a-1)*(26+131*v)+v*sin(v*9-t*5+a*2.87)*73+pulse*sin(v*42-t*29+i*.15)];
  drawCurve(fn,94,i%4?violet:ivory,.85,.36);
  g(...fn(fract(t*.69+b)),13+11*excite,ivory,.87,true)
 }
 c.restore();
 carrier(t,x,y,36+18*excite);
 add();at(x-54,y+15,.86);
 for(let j=0;j<44;j++){
   let a=twirl(j)+t*2.3,r=46+131*excite,q=fract(j*.146+t*1.62);
   let dx=cos(a)*r,dy=sin(a)*r;
   seg(dx*q,dy*q,dx,dy, j%3?gold:cyan,excite*(1-q),1.38)
 }
 for(let i=0;i<11;i++){let q=i/10;drawCurve(v=>[-19-63*v,-34+q*72+18*sin(pi*v+t*6)],37,gold,1.32,.85)}
 g(13,-1,49,teal,.98,true);seg(2,-2,26,-2,teal,1,4);c.restore()
}
function voids(t){
 let k=ramp(t,.16,2.08),scan=147+1210*k;
 let center=800-25*cos(t),scale=1.099-.058*ramp(t,0,2.51);
 at(center,378,scale);c.translate(-800,-378);
 if(!plate(12,t)){
  bg('#010d24','#193854','#071228');field(t);
  const tip=[771,101],left=[203,627],right=[1228,627],back=[1437,516];
  over();poly([tip,back,right],'#19263b',1,'#607887',1.6);poly([tip,left,right],linear(0,116,0,669,'#c27b37','#634630','#181625'),1,ivory,1.36);
  for(let i=0;i<50;i++){
   let a=(i+1)/50,A=vec(tip,left,a),B=vec(tip,right,a),C=vec(tip,back,a);
   seg(...A,...B,ink,.68,1.64);seg(...B,...C,gold,.24,1.3);
   for(let j=0;j<=i;j++){
    let [x,y]=vec(A,B,(j+.48+.51*(i%2))/(1+i));
    rect(x-6,y-10,11+5*rand(j),8,ivory,rand(i*42+j)*.26)
   }
  }
  c.save();c.beginPath();c.moveTo(...tip);c.lineTo(...left);c.lineTo(...right);c.closePath();c.clip();
  rect(140,85,scan-140,568,ink,.88);seg(scan,85,scan,636,teal,.91,4);c.restore()
 }
 add();
 // The void first registers as a surplus of tracks in the array beneath the overburden.
 const gallery=[[315,554],[441,547],[529,487],[646,571],[783,571],[783,462],[857,462],[857,414],[777,414],[777,376],[852,376],[893,409],[893,495],[811,495],[811,598],[633,598],[528,511],[449,567],[318,574],[315,554]];
 const chamber=[[577,406],[706,312],[773,312],[792,328],[729,333],[603,427],[577,406]];
 for(let [points,co] of [[gallery,teal],[chamber,gold]]){
  c.save();c.beginPath();c.rect(124,121,scan-124,508);c.clip();
  over();poly(points,'#031120',.83);add();
  for(let i=1;i<points.length;i++){
   let a=points[i-1],b=points[i],n=Math.round(norm(a[0]-b[0],a[1]-b[1])*.71);
   for(let j=0;j<12;j++){
    let dx=j*3.1,dy=-j*1.7;
    seg(a[0]+dx,a[1]+dy,b[0]+dx,b[1]+dy,co,j?.15:.91,j===0?2.8:1.13)
   }
   for(let j=0;j<n;j++){
    let [q,u,m,h]=dust[11+i*103+j],xy=vec(a,b,q);
    g(xy[0]+u*39,xy[1]-u*21+(m-.5)*8,4+h*9,co,.13+.52*m,true)
   }
  }
  c.restore()
 }
 for(let j=0;j<147;j++){
  let [a,b,d,h]=dust[200+j],x0=174+a*1189,v=fract(t*(.66+.95*b)+d);
  const fn=v=>[x0+(d-.5)*387*v,718*v-16];
  let [x,y]=fn(v),acc=bell(x-763,189)*k;
  let co=j%7?teal:gold;
  drawCurve(fn,9,co,1.26,.27*gate(v,0,1,.17),max(.02,v-.37),v);
  if(x>262&&x<1300&&y>621&&y<694)f(x,679,35+45*acc,co,.81);
  g(x,y,15+19*h,co,.86,true)
 }
 for(let i=0;i<92;i++){
  let v=i/91,x=218+1063*v,pulse=bell(x-scan,72),q=bell(x-774,102)*k;
  let h=5+43*q+8*rand(i)+11*pulse;
  poly([[x,672],[x+9,672],[x+28,655],[x+18,655]],teal,.31+.39*pulse);
  rect(x,674,8,h,i%3?teal:blue,.47+.38*rand(i));
  g(x,676,10+26*q,ivory,.31+.43*pulse,true)
 }
 c.restore()
}
