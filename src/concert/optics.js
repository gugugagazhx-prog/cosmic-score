function orbital(t,x,y,r,weight,seed){
 if(weight<.007)return;
 ember(x,y,r*.158,red,weight,t);
 for(let j=0;j<3;j++){
  let phi=pi*j/3+t*.305+seed,ratio=.39+.128*sin(t*.43+j),cx=cos(phi),sy=sin(phi);
  let fn=q=>[x+r*(cx*cos(q)-ratio*sy*sin(q)),y+r*(sy*cos(q)+ratio*cx*sin(q))];
  let v=t*(1.87+j*.453)+j*1.48+seed;
  for(let z=0;z<5;z++)arc(x,y,r,r*(ratio+z*.017),0,TAU,j?cyan:vio,weight*(z?.117:.72),u*.0011,phi);
  flight(c,fn,v,cyan,r*.155,1.25,weight);
  for(let z=0;z<85;z++){
   let [a,b,d]=dust[j*120+z],[px,py]=fn(t*.421+a*TAU);
   samp(px+r*.046*(b-.5),py+r*.055*(d-.5),max(.71,r*.012),pearl,weight*.77*a)
  }
 }
}
function charge(t){
 let k=ramp(t,1.25,4.86),p=ramp(t,6.25,7.66),r=u*(.245-.09*k),sep=(.083+.174*k)*u;
 let x=ox+sep*.14,y=oy+.05*u*sin(t*1.67);
 let pts=[[x-sep,y],[x+sep,y+.068*u*cos(t*1.94)]];
 if(k>.02){lineCloud(...pts,teal,k,t,.049);orbital(t,...pts[1],r,k,.39)}
 orbital(t,...pts[0],r,1,.06);
 let fn=v=>[x-sep+u*v*.93,y-u*v*.198+.053*u*sin(v*14)];
 if(p>0){
  flight(c,fn,p,cyan,u*.117,.47,1);
  for(let j=0;j<23;j++){
   if(j>p*23)break;
   let [a,b]=fn(j/23);
   for(let d of [-1,1])g(a,b+u*d*(p-j/23)*.23,.036*u,d<0?blue:red,.89,true)
  }
 }
}
function confined(t){
 const split=ramp(t,6.56,7.03),tension=ramp(t,1.19,6.62),sep=u*(.12+.31*tension+.023*cos(t*3.06)),twist=.28*sin(t*1.03);
 let pair=[-1,1].map(s=>[ox+s*sep*cos(twist),oy+s*sep*sin(twist)]);
 if(split<.999)for(let j=0;j<3;j++)lineCloud(...pair,j?red:gold,.79*(1-split),t+j,.029+.062*tension,.046*(j-1));
 for(let i=0;i<2;i++){
  const [x,y]=pair[i],co=i?red:cyan;
  for(let j=0;j<9;j++){
   let q=j*.698+t*1.52;
   g(x+u*.098*cos(q),y+u*.09*sin(q),u*.033,i?coral:blue,.86,true)
  }
  bubble(x,y,u*.098,co,.87,t,9);ember(x,y,u*.047,co,.98,t);
  if(split>.005){
   let a=ox+(x-ox)*split*.6,b=oy+split*u*.085*cos(t*2+i*pi),other=i?teal:coral;
   lineCloud([a,b],[x,y],other,split,t,.062);
   ember(a,b,u*.041*split,other,split,t);bubble(a,b,u*.064,other,split,t,7)
  }
 }
 wave(ox,oy,u*.51,t-6.65,pale,1)
}
function loversDance(t){
 let fuse=ramp(t,.26,5.24),impact=t-5.23;
 for(let i=0;i<2;i++){
  let shade=i?cyan:coral,sign=i?1:-1;
  function fn(v){
   let a=pi*2.15*v+.17,d=(1-v)*u*.458;
   return [ox+sign*d*cos(a),oy+sign*d*.627*sin(a)]
  }
  for(let j=0;j<680;j++){
   const [a,b,d,e,w]=dust[j+813*i],q=fuse-a*.68;
   if(q<0)continue;
   let [x,y]=fn(q),phi=a*27+t*.68+b*1.91,rr=(.021+.122*e*a)*u;
   const k=(1-a)*ramp(impact,1.3,0);
   g(x+cos(phi)*rr,y+sin(phi)*rr,u*(.004+.028*d),j%3?shade:pale,k*w,true)
  }
  let [x,y]=fn(fuse);
  ember(x,y,u*.051*(1-.23*fuse),shade,1-ramp(impact,0,.25),t);bubble(x,y,u*.082,shade,1-ramp(impact,0,.19),t+i,7);
  if(impact>0)for(let j=0;j<5;j++){
   let v=clamp((impact-.09*j)/4.5);
   let ray=h=>[ox+sign*u*.87*h,oy+sign*u*(.31*h+.031*sin(h*31+j*.38))];
   flight(c,ray,v,shade,u*.112,.18,gate(impact,0,5.5,.44));drawCurve(ray,98,shade,1.13,.74*(1-v),0,v)
  }
 }
 wave(ox,oy,u*.78,impact,pale,1);wave(ox,oy,u*.56,impact-.276,blue,.8);
 if(impact>0)residue(ox,oy,u*.54*ramp(impact,0,2.6),gold,.85)
}
function language(t){
 const mode=t<5.34?0:t<10.08?1:t<15.63?2:3,part=t-[0,5.34,10.08,15.63][mode];
 const v=clamp(part/4.21);
 if(!mode){
  const fn=q=>[ox+(q-.5)*u*1.29,oy+.113*u*sin(q*6.1)];
  let span=clamp(v+.13);
  flight(c,fn,span,pale,u*.12,.47,1);
  for(let j=0;j<61;j++){
   let q=j/61;if(q>span)break;
   let [x,y]=fn(q);
   let gap=.205*u*ramp(span,q,q+.36)+.02*u*sin(t*3+j*.3);
   seg(x,y-gap,x,y+gap,cyan,.38,1);
   g(x,y-gap,u*.031,cyan,.94,true);g(x,y+gap,u*.035,red,.96,true)
  }
 }else if(mode===1){
  const lift=ramp(part,.3,1.96)-ramp(part,2.45,3.02);
  for(let j=0;j<6;j++){
   const r=(.085+j*.052)*u;
   for(let i=0;i<6;i++)arc(ox,oy,r+i*.003*u,r*.48,0,TAU,i%3?cyan:gold,.31,u*.00125,-.26);
  }
  ember(ox,oy,u*.052,red,1,T);let x=ox+(.087+lift*.258)*u*cos(T*1.8),y=oy+(.087+lift*.258)*u*sin(T*1.8)*.52;
  f(x,y,u*.135,cyan,1);
  if(part>3)flight(c,p=>[ox+p*.72*u,oy+u*(.058*sin(p*42)-p*.25)],ramp(part,3,5),gold,u*.127,.34,.92);
 }else if(mode===2){
  let x=ox+u*(.03+v*.42),y=oy-u*(v-.5)*.214,co='#308dff';
  for(let j=0;j<87;j++){
   let [a,b,e]=dust[j],d=fract(j/87+T*.66),r=u*d*.396*ramp(part,.1,2);
   let px=x-u*d,py=y+d*u*.184;
   arc(px,py,.261*r,r,0,TAU,j%3?co:cyan,(1-d)*.61,u*(.00087+.0012*b),-.17);
   for(let i=0;i<10;i++){
    let q=i*.628+t*2+a*5;
    g(px+(.256*cos(q)+.17*sin(q))*r,py+sin(q)*r,u*(.008+.015*e),cyan,.66*(1-d),true)
   }
  }
  f(x,y,u*.19,cyan,1)
 }else{
  const x=ox+(v-.5)*1.34*u;
  for(let i=-2;i<=2;i++){
   const a=ox+.229*i*u,d=(x-a)/u;
   for(let j=0;j<11;j++)arc(a+.016*j,u*.0+oy,u*(.024+j*.0022),u*.311,0,TAU,cyan,.24,u*.0011,.047);
   wave(a,oy,u*.245,d*4.81,cyan,.74)
  }
  f(x,oy,u*.124,gold,.98)
 }
}
function detector(t){
 
 const turn=ramp(t,1.12,4.6);
 for(let i=0;i<1240;i++){
  let [a,b,d,e,v]=dust[i],n=fract(t*.41+a),q=n*7+t*.78;
  let size=u*(.045+.41*turn*n),theta=twirl(i)+q;
  let x=ox+u*(n-.5)*1.25,y=oy+size*sin(theta)*sqrt(e)+.11*size*cos(n*23+b);
  g(x,y,(.005+.026*v)*u,i%5?cyan:gold,.17+.78*d,true)
 }
 for(let i=0;i<9;i++){
  let fn=v=>[ox+(v-.5)*1.45*u,oy+u*(.119*sin(v*31-3*t+i*.076)+.073*sin(v*57+t*.63+i*.17))];
  drawCurve(fn,154,i%3?teal:gold,.00125*u,.81*ramp(t,3,5));
  flight(c,fn,fract(t*.49+i*.254),teal,.063*u,.12,ramp(t,2,4))
 }
}
