// A photon is first a passing note, then a filament carried away from the bright edge.
function photons(t){
 night(t);
 const redshift=ramp(t,4.18,5.39),go=ramp(t,7.19,9.97);
 if(t>6.92){
  at(920,410,ramp(t,6.91,8.38));starscape(t,null,0,0,1.07);c.restore()
 }
 if(redshift<1){
  for(let i=0;i<5;i++){
   const fn=v=>[1520*v+40,391+(i-2)*43+143*sin(6*v+t*.97+i*.16)*cos(t*.39+v*.2)];
   drawCurve(fn,130,i%2?teal:pale,1.94,(1-redshift)*.7);
   for(let j=0;j<140;j++){
    let [a,b,d,h]=dust[621+j],q=fract(a+t*.067);
    let [x,y]=fn(q);g(x,y+(d-.5)*73*sin(t+16*q),3+14*b,i%2?cyan:gold,(1-redshift)*h*.83,true)
   }
   flight(c,fn,fract(t*.211+i*.204),i%2?teal:gold,44,.23,1-redshift)
  }
  let inkdrop=ramp(t,2.4,3.69);
  for(let side of [-1,1]){
   let x=800+side*(1-inkdrop)*572,y=392+169*side*sin(t*2.36)*(1-inkdrop);
   ember(x,y,39,side===1?cyan:coral,1-ramp(t,3.66,3.89),t);
   satellites(x,y,81,gold,1-ramp(t,3.66,3.86),t,6)
  }
  wave(800,401,639,t-3.57,pale,1)
 }
 if(redshift>.001&&go<1){
  let alpha=redshift*(1-go),depth=250-438*go;
  add();haze(depth,512,793,'#d9300a',alpha);haze(depth-11,405,542,'#ef9420',alpha);
  // Animated plasma sheet and arching convective threads. No stellar disc.
  for(let j=0;j<126;j++){
   let [a,b,d,h,z]=dust[j+208],th=a*TAU+t*(.15+.44*d);
   let fn=v=>[depth-j*2.92+51*sin(17*v+t*2+a)+81*sin(5.22*v-t*1.53+a)+34*cos(v*4*pi+th)+17*sin(46*v+t+h*3),-30+v*871];
   drawCurve(fn,87,j%9?coral:ivory,1.32+2*z,alpha*(.18+.61*b));
   for(let i=0;i<8;i++){
    let q=fract(i/8+t*(.12+.023*i)+b);
    g(...fn(q),3+19*h,j%3?gold:ivory,alpha*b,true)
   }
  }
  for(let j=0;j<126;j++){
   let [a,b,d,h,z]=dust[520+j],group=j%4;
   const fn=v=>[depth-91+sin(pi*v)*(.72+group*.22)*432+70*sin(v*4+t*1.54)+71*d,-75+229*group+(201+161*b)*v-177*sin(v*pi+t*.94+group)-56*sin(8*v+t+group)*h];
   drawCurve(fn,58,j%5?gold:ivory,.67+1.41*h,alpha*.44);
   g(...fn(fract(b+t*.684)),33*h,sun,.87*alpha,true)
  }
  f(depth+246,367,212,pale,alpha)
 }
 if(t>4.85){
  const k=ramp(t,4.93,10.2);
  const fn=v=>[352+v*1182,370-117*sin(pi*v)+129*sin(v*8)*sin(pi*v)];
  const x=fn(k)[0];
  for(let j=0;j<32;j++){
   let b=j/31,fn2=v=>{let [x,y]=fn(v);return [x,y+79*(1-.47*b)*sin(v*35-t*5.1+3*b)*sin(pi*v)]};
   drawCurve(fn2,103,j%4?gold:ivory,1.29,.49,max(0,k-.53),k);
   for(let i=0;i<24;i++){
    let q=k-.4*fract(i/24+t*.26);
    if(q>=0)g(...fn2(q),12*dust[i+123][1],i%2?gold:pale,.56,true)
   }
  }
  flight(c,fn,k,pale,136,.41,.92);
  for(let i=0;i<540;i++){
   let [a,b,d,e]=dust[i],q=fract(a+T*.37);
   let [xx,yy]=fn(k);
   g(xx-583*q,yy+q*(b-.5)*447,(9+21*d)*(1-q),i%3?gold:pearl,e*(1-q),true)
  }
 }
}
function mingle(t){
 // Several paths coincide and then continue as light. No free-swimming stand-ins.
 night(t);add();
 for(let j=0;j<7;j++){
  let k=fract((t*.24+j*.139)),s=1-abs(2*k-1),bend=sin(pi*k);
  let fn=v=>[75+1450*v,381+(j-3)*99*cos(v*pi)+87*sin(v*10+j*.85+t*.53)*sin(pi*v)];
  const A=fn(k),B=fn(1-k);
  drawCurve(fn,100,col[j%6],1,.51);
  if(j%2===1){
   for(let sign of [-1,1]){
    let q=sign<0?1-k:k;
    if(k<.5)ember(...fn(q),19+7*bend,sign<0?cyan:coral,ramp(k,0,.09),t);
    else flight(c,fn,q,sign<0?teal:pale,62,.17*sign,1-ramp(k,.91,1))
   }
   wave(...fn(.5),213,(k-.5)*5,ivory,.82)
  }else{
   for(let h=0;h<57;h++){
    let q=fract(k-h*.004);
    let [x,y]=fn(q);g(x,y+(h*.35+5)*sin(t*3+h),6+13*dust[h][1],col[j%6],.83*(1-h/57),true)
   }
   ember(...A,21,col[j%6],.94,t)
  }
 }
}
function clinic(t){
 if(t<4.05){petScene(t);return}
 night(t);add();if(t<5.49){
  let hit=ramp(t,4.08,4.86),exit=ramp(t,4.88,5.48);
  for(let i=0;i<182;i++){
   let [a,b,d,h]=dust[813+i],u=409+a*998,v=105+548*b,dy=v-374;
   if(norm(u-1011,dy)<122)continue;
   let color=i%7?teal:cyan;
   arc(u,v,21+19*d,19+11*h,0,TAU,color,.31,1.8,t+a);
   g(u,v,34,color,.45,true)
  }
  for(let i=0;i<91;i++){
   let [a,b,d,h]=dust[399+i],l=twirl(i)+t*.7,r=112*sqrt(a)*(1+.18*sin(5*l));
   let x=1011+cos(l)*r,y=374+sin(l)*r;
   g(x,y,47*h+11,exit>.4?gold:coral,.73,true);
   arc(x,y,13,10,0,TAU,coral,.58,1.6,l)
  }
  for(let i=0;i<62;i++){
   let [a,b,d,h]=dust[276+i],fn=v=>[103+(832+129*h)*v,mix(134+512*a,361+37*(h-.5),v)+16*sin(v*21+t*9)*d];
   drawCurve(fn,68,i%3?gold:cyan,1.29,.64,0,hit);
   g(...fn(fract(a+t*1.16)*hit),31,ivory,.92,true)
  }
  f(103+909*hit,374,61+78*hit,ivory,.95);
  wave(1012,374,147,t-4.85,ivory,.86)
  if(t>=4.15){
   let a=ramp(t,4.15,4.27);
   over();haze(773,94,397,'#010a18',.92*a,.26);
   caption('质 子 治 疗',800,110,a,ivory,52);
   add();seg(609,111,539,111,teal,.67*a,1.68);seg(991,111,1061,111,teal,.67*a,1.68);
   g(610,111,15,pearl,.84*a,true);g(990,111,15,pearl,.84*a,true)
  }
 }else if(t<8.25){
  crags(t,false);add();let q=ramp(t,5.52,7.64);
  for(let j=0;j<91;j++){
   let x=169+j*15,v=fract(t*.67+j*.052);
   let fn=v=>[x-236*v,720*v];
   seg(x,0,...fn(1),cyan,.3,.94);
   g(...fn(v),19,teal,.97,true)
  }
  for(let j=0;j<37;j++)arc(810,486,169+j,77+j,0,q*TAU,ivory,.14,1,-.33)
 }
}

