// Coordinates in a 1600 x 900 proscenium. All paths, including the grain, are drawn in the browser.
const ivory='#ffe7b9',snow='#fbfffb',cinnabar='#fb4932',sea='#36d0cd',ink='#091720',deep='#030e19',lapis='#29526b';
const bez=(a,b,d,e,v)=>a*(1-v)**3+3*b*v*(1-v)**2+3*d*v*v*(1-v)+e*v**3;
const vec=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];
const between=(a,b,n,t)=>a.map((v,i)=>mix(v,b[i],ramp(t,...n)));
const shapeCache=new Map();
function shape(d,k,al=1,stroke=null,w=1){
 if(al<=.001)return;
 let p=d;
 if(typeof d==='string'){p=shapeCache.get(d);if(!p){p=new Path2D(d);if(shapeCache.size<380)shapeCache.set(d,p)}}
 c.globalAlpha=clamp(al);
 if(k){c.fillStyle=k;c.fill(p)}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=w;c.stroke(p)}
}
function disk(x,y,rx,ry,k,a=1,r=0){
 if(rx<=0||ry<=0||a<=.001)return;
 c.beginPath();c.ellipse(x,y,rx,ry,r,0,TAU);c.fillStyle=k;c.globalAlpha=clamp(a);c.fill()
}
function linear(x,y,a,b,...cols){
 let grad=c.createLinearGradient(x,y,a,b);cols.forEach((k,i)=>grad.addColorStop(i/(cols.length-1),k));return grad
}
function rect(x,y,w,h,k,a=1){c.globalAlpha=clamp(a);c.fillStyle=k;c.fillRect(x,y,w,h)}
function bg(...cols){over();rect(-marginX,-marginY,1602+2*marginX,902+2*marginY,linear(0,-marginY,0,900+marginY,...cols))}
function poly(list,k,a=1,line=null,w=1){
 const p=new Path2D();p.moveTo(...list[0]);for(let j=1;j<list.length;j++)p.lineTo(...list[j]);p.closePath();shape(p,k,a,line,w)
}
const at=(x,y,sc=1,phi=0)=>{c.save();c.translate(x,y);c.rotate(phi);c.scale(sc,sc)};
function ribbon(fn,wid,k,a=1,n=50,rim=null){
 if(a<=.002)return;
 const p=[],back=[];
 let prev=fn(-.001),xy=fn(0);
 for(let j=0;j<=n;j++){
  let v=j/n,next=fn(v+1/n),x=next[0]-prev[0],y=next[1]-prev[1],l=wid(v)/max(.0001,norm(x,y));
  p.push([xy[0]-y*l,xy[1]+x*l]);back.push([xy[0]+y*l,xy[1]-x*l]);prev=xy;xy=next
 }
 poly(p.concat(back.reverse()),k,a);
 if(rim)drawCurve(v=>p[Math.round(v*n)],n,rim,1,a*.82)
}
let marginX=0,marginY=0;
function field(t,k=pearl,n=850,a=1){
 add();
 for(let i=0;i<n;i++){
  const [v,d,e,h,z]=dust[i],x=(1600+marginX*2)*fract(v+(.0015+.013*h)*t)-marginX,y=(900+marginY*2)*fract(d+z*.019*sin(t*.39+v*10)-.006*h*t)-marginY;
  let l=(.31+.25*e+.225*cos(t*(1+e)+d*41))*a;
  if(i%11)samp(x,y,.7+2*h**4,i%6?k:ivory,l);
  else g(x,y,3+13*e,k,l,true)
 }
}
function night(t,focus=0){
 bg('#030913','#061727','#031421','#020811');add();
 haze(541+210*sin(t*.089),364,796,'#075473',.39,.56);
 haze(1172,537,560,'#513575',.16,.62);field(t,pearl,740,.69)
}
function grain(t,light=false,amount=900){
 over();
 for(let i=0;i<amount;i++){
  let [a,b,d,e,h]=dust[i];samp(fract(a+.00056*t)*1600,fract(b+.00051*t)*900,.48+1.8*d,i%3&&light?ink:snow,.045+.12*e)
 }
}
function vapor(t,y,co,a,band=115){
 for(let j=0;j<40;j++){
  let [p,b,d,e,h]=dust[207+j];const x=fract(p+t*(.007+.012*d))*2350-380;
  haze(x,y+band*(b-.5)+12*sin(t*.46+e*8),170+280*d,co,a*(.3+.7*e),.044+.098*h)
 }
}
function peak(x,j,t){
 let v=x+(j+2)*t*4.2,phase=j*2.402;
 const size=1-.77*bell(x-816,316);
 let a=113*sin(v*.0064+phase)+77*cos(v*.009+phase)+32*sin(v*.028+phase)+11*cos(v*.081)+5*sin(v*.19+j);
 return 333+j*107+(a-54)*size-49*abs(x-800)/800+18*sin(v*.016+phase/3)
}
function crags(t,day,echo=0,depth=5){
 const sk=day?['#95b5ba','#71969d','#42707d','#204250','#092431']:['#194664','#10384e','#0e2b3f','#071c31','#04111f'];
 over();
 for(let j=0;j<depth;j++){
  let sel=sk[j],polyP=[],shadow=[];
  for(let x=-marginX-8;x<=1608+marginX;x+=5){
   let h=peak(x,j,t);polyP.push([x,h]);shadow.push([x,h+9+22*rand(x+19*j)]);
  }
  const close=[[1620+marginX,922+marginY],[-20-marginX,922+marginY]];
  poly(polyP.concat(close),linear(0,248+j*105,0,536+j*120,sel,day&&j<3?'#cadaD5':sk[min(4,j+1)]),.94);
  for(let i=0;i<polyP.length-4;i+=2){
   let [x,y]=polyP[i],h=polyP[i+4][1],a=rand(i+j*331);
   const l=34+149*a;
   poly([[x,y],[x+17,h],[x-l*.394+15,y+l*.88],[x-l*.56,y+l]],h<y?ink:snow,(.048+.115*a)*min(1,abs(y-h)*.06))
  }
  if(echo>0){
   add();
   for(let i=1;i<polyP.length;i++){
    let [x,y]=polyP[i],v=bell(norm(x-361,y-185)-echo,119);
    if(v>.02){seg(...polyP[i-1],x,y,sea,v*.95,2);if(i%3===0)g(x,y,16,cyan,v,true)}
   }
   over()
  }
  if(j<4)vapor(t+j*72,463+j*87,day?'#eff1dc':'#6cafca',day?.34:.103,106)
 }
}
function inkBird(x,y,size,t,bat=false){
 at(x,y,size,.13*sin(t*3));let swing=sin(t*7.4);
 for(let s of [-1,1]){
  c.save();c.scale(s,1);
  const w=new Path2D();w.moveTo(0,1);
  w.quadraticCurveTo(12,-7+7*swing,22,-12+8*swing);
  w.quadraticCurveTo(33,-17+11*swing,48,-7+25*swing);
  if(bat){w.quadraticCurveTo(35,-12+20*swing,29,3+12*swing);w.quadraticCurveTo(22,-3+9*swing,18,8+9*swing);w.quadraticCurveTo(11,3+6*swing,3,10)}
  else w.quadraticCurveTo(26,-19+11*swing,0,4);
  w.closePath();shape(w,bat?'#050c1c':ink,1,bat?'#72cdd4':null,.56);c.restore()
 }
 if(bat)shape('M-5 2L-6 -8 -1 -4 4 -8 5 3 1 14Z','#010817');
 c.restore()
}

