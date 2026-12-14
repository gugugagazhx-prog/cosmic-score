// Three thresholds from the original work. The same portal can be crossed on cue or by dragging.
const doorNames=['紫外视觉','回声定位','水流感知'],doorColors=['#bc93ff','#65f8ed','#89ceff'];
function chamberMini(n,t,co){
 over();rect(-125,-237,250,474,linear(0,-228,0,236,'#030d24',['#45118c','#14657c','#005480'][n],deep));
 add();haze(0,4,207,co,.38);
 for(let j=0;j<111;j++){
  let [a,b,d,e]=dust[j+243];g((a-.5)*240,(fract(b-.036*t)-.5)*455,3+d*7,co,e*.86,true)
 }
 if(!n){
  for(let j=0;j<12;j++){
   let [a,b,d]=dust[j+754],xx=(a-.5)*284,yy=113+90*b;
   drawCurve(v=>[xx+26*sin(v*4+t+a*4),yy+87*v],26,teal,1.9,.7);
   for(let i=0;i<7;i++){
    let q=i*TAU/7+t*.34;
    disk(xx+cos(q)*16,yy+sin(q)*16,14,5.3,j%2?violet:blue,.64,q)
   }
   g(xx,yy,18,teal,.81,true)
  }
  blossom(t,0,12,.335,true);pollinator(t,33*cos(t*1.3)-6,-112+24*cos(t*3),.387)
 }else if(n===1){
  for(let i=0;i<4;i++){
   let fn=v=>[v*258-129,65+46*i+52*cos(v*7+i*4)+24*sin(14*v+4*i)+6*cos(51*v+t)];
   let pts=Array.from({length:121},(_,j)=>fn(j/120));
   over();poly(pts.concat([[121,240],[-121,240]]),['#176281','#12546e','#05304a','#02172b'][i],1,co,1.6);
   for(let j=0;j<15;j++)drawCurve(v=>{let [x,y]=fn(v);return [x,y+4.5*j]},81,teal,.77,.33);
  }
  add();for(let j=0;j<7;j++){
   let d=fract(t*.58+j/7);
   arc(-16,-124,284*d,267*d,.31,2.62,pearl,.97*(1-d),1.75)
  }
  for(let i=0;i<3;i++)inkBird(60*sin(t+i*2),-137+i*41,.73-i*.17,t+i,true)
 }else{
  flowGate(t)
 }
}
function densitySeed(x,y,k,t){
 at(x,y,k,.28*t);add();
 for(let i=0;i<421;i++){
  let [a,b,d,z]=dust[310+i],h=a*TAU+.61*t,r=128*sqrt(d)*(.53+.45*abs(cos(2*h)));
  let xx=r*cos(h),yy=r*sin(h);g(xx,yy,4+9*z,i%3?cyan:gold,.77*b,true)
 }
 for(let i=0;i<5;i++)g(14*cos(2.51*i),14*sin(2.51*i),39,i%2?teal:gold,.84,true);
 c.restore()
}
function doorPanel(j,t,opening,scale,x,y,selected){
 const co=doorColors[j],bright=.6+.4*selected;
 at(x,y,scale);
 add();haze(0,0,420,co,.13+.11*selected,1.22);haze(0,233,223,co,.54,.145);
 for(let k=0;k<7;k++)arc(0,235,122+k*21+9*cos(t+k),12+2.96*k,0,TAU,co,.4/(1+k*.35),1.3);
 over();c.save();c.beginPath();c.rect(-117,-228,234,456);c.clip();chamberMini(j,t,co);c.restore();
 let idx=119*opening,frames=spectralData.doors,prev=frames[idx|0],next=frames[(idx|0)+1];
 let ps=prev.map(([x,y,z],i)=>{
  let r=fract(idx),q=next[i],depth=679/(679+mix(z,q[2],r));
  return [mix(x,q[0],r)*depth,mix(y,q[1],r)*depth]
 });
 for(let side=0;side<2;side++){
  let [aa,bb,cc,dd]=ps.slice(side*4,side*4+4);
  let pt=(v,h)=>vec(vec(aa,bb,v),vec(dd,cc,v),h);
  let shade=linear(...aa,...bb,'#071323','#1b3144','#040f1e');
  over();poly([aa,bb,cc,dd],shade,.975,co,2.16);
  add();
  for(let i=0;i<8;i++){
   const q=1-i*.038;
   let p=[pt(q,.041),pt(q,.96),pt(1-q,.96),pt(1-q,.041)];
   poly(p,null,i===1?.8:.22,co,.9)
  }
  for(let z=0;z<24;z++){
   const fn=v=>pt(1-(.32+.43*v)*sin(v*pi)*(.88+.13*sin(t+z)),.51+(.12+.013*z)*cos(v*pi));
   drawCurve(fn,57,z%5?co:ivory,z%5?.82:1.62,.7)
  }
  f(...pt(.87,.5),25,ivory,.91);
 }
 add();
 for(let i=0;i<3;i++){
  let w=118+i*8,h=228+i*6;
  for(let s of [-1,1]){
   seg(s*w,h,s*w,-h,i?co:ivory,bright,i?1:2.4);
   seg(s*w,-h,0,-h,co,bright,1.38);
   f(s*w,-h,36,co,i?.19:.88)
  }
 }
 for(let i=0;i<60;i++){
  let q=i*pi/30;
  seg(89*cos(q),-228+89*sin(q),96*cos(q),-228+96*sin(q),co,sin(q)<0?.73:0,1.8)
 }
 for(let h of [72,86])arc(0,-228,h,h,pi,TAU,co,.6,1.6);
 for(let i=0;i<235;i++){
  let [a,b,d,h]=dust[120+j*340+i],q=fract(t*(.06+.15*d)+b);
  let xx=(a>.5?1:-1)*(121+88*h*q+14*sin(t+a*12)),yy=247-q*591;
  g(xx,yy,2+10*d,co,(1-q)*h,true)
 }
 f(0,-231,54,co,1);c.restore();
 caption(doorNames[j],x,y+scale*245+50,1-ramp(scale,1.21,1.63),co,29);
}
function threshold(t,m=null){
 const choice=m===null?2:min(2,Math.floor(3*m)),approach=m===null?ramp(t,4.14,6.13):1;
 const active=choice-1;let zoom=1+.03*t+1.81*approach**3;
 if(approach<1){
  bg('#010913','#090e28','#0b2235','#030917');field(t);
  for(let j=0;j<63;j++){
   let [a,b,d,e]=dust[j+700],y=649+229*b*b;
   seg(800-780*d,y,840+859*d,y,teal,.03+.14*e,.84)
  }
  for(let j=-7;j<8;j++)seg(800+138*j,589,800+489*j,900,teal,.14,1.1);
  for(let j=0;j<3;j++){
   let pos=(j-1)-active*approach;
   doorPanel(j,t,ramp(t,j*.81-.53,j*.81+2.66),zoom*(j===1?1:.92+.08*approach),800+pos*482*zoom,387+abs(pos)*3,j===choice?approach:.05);
  }
 }
 if(approach>.55){
  let dissolve=ramp(approach,.55,1);
  over();rect(-marginX,-marginY,1600+marginX*2,900+marginY*2,deep,dissolve*.41);
  if(approach<1){add();haze(800,367,766,doorColors[choice],.82*sin(dissolve*pi));return}
 }
 if(approach===1){
  let k=max(0,t-6.13);
  if(choice===0)flowerView(k+2.79,1);
  else if(choice===1)batView(2.51+k,1);
  else {
   riverSense(m!==null?1.58+.14*t:k);
   if(m!==null)caption(doorNames[choice],800,129)
  }
  if(m===null&&k<.58){add();haze(800,401,870,doorColors[choice],.56*(1-ramp(k,0,.58)))}
 }
}
