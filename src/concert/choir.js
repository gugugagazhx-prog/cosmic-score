// Shaped point clouds. Rows follow a cranial profile, eyelid and cheekbone in depth.
// Each sample begins as part of a swarm and keeps drifting after the figures look at each other.
const contour=[
 [.481,-.338],[.395,-.35],[.312,-.338],[.25,-.311],[.198,-.27],[.173,-.204],
 [.166,-.142],[.158,-.107],[.167,-.069],[.15,-.029],[.116,.013],[.11,.026],
 [.127,.037],[.15,.039],[.145,.067],[.135,.079],[.146,.087],[.154,.089],
 [.137,.098],[.142,.111],[.156,.128],[.148,.161],[.157,.19],[.196,.201],
 [.256,.187],[.267,.215],[.265,.258],[.224,.306],[.134,.363],[.05,.403]
];
function through(p,v){
 let m=(p.length-1)*clamp(v),i=m|0,s=m-i,a=p[max(0,i-1)],b=p[i],h=p[min(p.length-1,i+1)],d=p[min(p.length-1,i+2)];
 let calc=j=>b[j]+.5*s*(h[j]-a[j]+s*(2*a[j]-5*b[j]+4*h[j]-d[j]+s*(3*(b[j]-h[j])+d[j]-a[j])));
 return [calc(0),calc(1)]
}
const prof=Array.from({length:1251},(_,i)=>through(contour,i/1250));
const eyelid=[[.195,-.036],[.211,-.04],[.224,-.052],[.25,-.06],[.281,-.059],[.311,-.066],[.344,-.079]];
const eyebrow=[[.192,-.086],[.211,-.101],[.246,-.12],[.289,-.125],[.346,-.115]];
const bottomLid=[[.205,-.031],[.239,-.02],[.303,-.038]];
const cheek=[[.158,.041],[.184,.031],[.204,.033],[.219,.018],[.216,.002]];
const upperLip=[[.143,.082],[.159,.086],[.198,.082],[.227,.084],[.249,.078]];
const jaw=[[.17,.196],[.225,.193],[.292,.172],[.335,.157],[.395,.11],[.43,.053]];
function face(sign,t,co,form,together,close,beat){
 const sh=sign===1?.948:1,scale=u*sh;
 const shift=.115*(1-together)+.05-.024*together+.009*sin(t*.8+sign);
 function projected(x,y,thickness=0){
  let ext=(sign===1?(-.009*bell(y-.016,.026)+.024*bell(y-.18,.05)):0);
  return [ox+sign*scale*(shift+x+ext+.045*y*sign+.035*thickness),oy+scale*(y+.022*sign+.014*cos(t*.84+sign)+.036*thickness)]
 }
 let [xc,yc]=projected(.368,-.033);
 haze(xc,yc,scale*.45,co,.27*form);
 for(let j=0;j<32;j++){
  let [b,a,d,e]=dust[j],yv=(j/32-.5)*.58;
  const fn=v=>projected(.296+.77*v, yv+(.044+.078*d)*sin(7*v+T*.79+a*.52)*v-.06*v*sign+.033*cos(v*9+j*.3+t));
  drawCurve(fn,70,co,scale*.00094,form*.115);
  for(let i=0;i<10;i++){
   let [a,b,d]=dust[i*70+j],v=fract(b+t*.125);
   g(...fn(v),scale*(.004+.018*a),i%2?co:pearl,(1-v)*form*.68*d,true)
  }
 }
 for(let i=0;i<5300;i++){
  let [a,b,d,e,l,z]=dust[(i*17+(sign+1)*203)%3599],v=fract(a+(i>=3600?.341:0)+t*(.011+.015*b)),[x,y]=prof[Math.floor(v*1250)];
  const depth=i>=3600?fract(l+.61):d;
  let expand=pow(depth,2.42)*(.51+sin(.4*t+a*4)*.049);
  let yy=y+.018*sin(t*(1.68+b)+e*7)*depth+.063*sin(8*x+expand*12+t*.6)*(expand+.02);
  let xx=x+expand+.003*sin(l*17+t*2.1);
  let [px,py]=projected(xx,yy,expand*sign*hump(a,t));
  const life=clamp((form-.24*z)/.76),theta=twirl(i)+t*(.48+.55*z);
  const rx=ox+u*(.345*sign+.36*cos(theta)*b),ry=oy+u*.31*sin(theta)*b;
  px=mix(rx,px,life);py=mix(ry,py,life);
  const power=(.12+.78*l*l)*(.56+.43*pow(sin(e*32+T*1.1),2))*(1-.43*depth)*(1-.7*expand);
  if(i%16===0)g(px,py,u*(.004+.018*b),i%3?co:pearl,power,true);
  else samp(px,py,u*(.00084+.0023*b*b),i%4?co:pearl,power)
 }
 if(form>.01){
  for(let j=0;j<5;j++){
   drawCurve(v=>{let [x,y]=prof[Math.floor(v*1250)];return projected(x+.0012*j+.003*sin(v*38+t+.4*j),y)},255,j?co:pearl,u*.0011,(j?.32:.81)*form,.02,.97)
  }
  for(let [idx,pl] of [eyelid,eyebrow,bottomLid,cheek,upperLip,jaw].entries()){
   const func=v=>{
    let [x,y]=through(pl,v);
    if(!idx)y+=.033*close*sin(pi*v);
    return projected(x,y)
   };
   drawCurve(func,53,idx?co:pearl,u*(idx===1?.0023:.00135),form*(idx!==5?.79:.39));
   for(let j=0;j<32;j++){
    let [a,b,e]=dust[j+48],[x,y]=func(j/32);
    g(x+(a-.5)*u*.009,y+(b-.5)*u*.009,u*(.004+.013*e),co,(.27+.25*a)*form,true)
   }
  }
  const eye=projected(.233,-.037);
  g(...eye,u*.066,co,form*(.78-.54*close),false,.4);
  f(...eye,u*.037,pearl,form*(1-close));
  let h=projected(.177,-.171);g(...h,u*.046,co,form*.8,true);
  if(together>.03)lineCloud(h,[ox,oy+.03*u],co,together*beat,t,.016,.087*sign)
 }
}
function hump(a,t){return sin(a*TAU+t*.44)}
function communion(t,len=21.8){
 let a=clamp(t/len),form=ramp(a,.015,.214)*(1-ramp(a,.904,1)),unity=ramp(a,.17,.7);
 let eye=bell(a-.4,.023)+bell(a-.767,.022);
 let k=gate(a,.34,1,.205);
 face(-1,t,coral,form,unity,eye,k);face(1,t,cyan,form,unity,eye,k);
 let r=.041+.027*(1-form)+.009*sin(t*2.77);
 bubble(ox,oy+u*.026,u*(r+.023),pale,.87,T,8);
 ember(ox+.018*u*sin(T*1.31),oy+u*(.025+.01*sin(T*1.86)),u*r*.53,red,1,T);
 satellites(ox,oy+.026*u,u*.094,pale,.83,T,6);
 wave(ox,oy+.025*u,u*.6,t-len*.71,gold,.76)
}
