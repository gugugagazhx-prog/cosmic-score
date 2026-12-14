// The music clock is also the simulation clock. Sampling any time reconstructs the scene.
const concert=(()=>{
const c=ctx,pi=Math.PI,abs=Math.abs,min=Math.min,max=Math.max,exp=Math.exp,atan2=Math.atan2;
const cyan='#53cfff',teal='#5aefde',red='#ff304c',coral='#ff7147',sun='#ffb64e',pale='#ffe0a2',vio='#946eff',blue='#568eff',blush='#ff5694',pearl='#dff8ff';
const col=[red,cyan,sun,vio,teal,coral],mix=(a,b,k)=>a+(b-a)*k,twirl=i=>i*2.39996323;
const norm=(a,b)=>sqrt(a*a+b*b),sqr=x=>x*x,rand=n=>fract(sin(17.331*n+6.83)*24571.194),bell=(x,k)=>exp(-sqr(x/k));
let u=1,ox=0,oy=0,T=0,amp=0,portrait=false;
const add=()=>c.globalCompositeOperation='lighter',over=()=>c.globalCompositeOperation='source-over';
const f=(x,y,r,k,a=1)=>flare(c,x,y,r,k,a);
const sparks=new Map();
function g(x,y,r,k,a=1,core=false,sy=1){
 if(a<=.001||r<=0)return;
 if(r*D>22||sy!==1)return glow(c,x,y,r,k,a,core,sy);
 const key=k+Number(core);
 let s=sparks.get(key);
 if(!s){
  s=document.createElement('canvas');s.width=s.height=40;
  s.getContext('2d').drawImage(sprite(k,core),0,0,40,40);
  sparks.set(key,s)
 }
 c.globalAlpha=clamp(a);c.drawImage(s,x-r,y-r,2*r,2*r)
}
const samp=(x,y,r,k,a)=>dot(c,x,y,r,k,a);
function arc(x,y,rx,ry,a,b,co,opacity=.5,w=1,phi=0){
 if(opacity<.003)return;
 c.beginPath();c.ellipse(x,y,max(.01,rx),max(.01,ry),phi,a,b);
 c.strokeStyle=co;c.globalAlpha=clamp(opacity);c.lineWidth=max(.25,w);c.stroke()
}
function seg(x,y,a,b,co,opacity,w=1){
 c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.lineWidth=max(.2,w);c.strokeStyle=co;c.globalAlpha=clamp(opacity);c.stroke()
}
function drawCurve(fn,n,co,w,a,start=0,end=1){
 if(a>0)path(c,fn,n,co,w,clamp(a),start,end)
}
function haze(x,y,r,color,alpha,h=1){g(x,y,r,color,alpha,false,h)}
function residue(x,y,s,color,al,phase=T){
 for(let i=0;i<150;i++){
  let [a,b,d,e]=dust[i],z=twirl(i)+phase*(.14+a*.52),r=s*sqrt(d);
  g(x+r*cos(z),y+r*sin(z),s*(.009+.065*a),color,al*e*(1-d),true)
 }
}
function wave(x,y,r,d,co,a=1){
 if(d<0||d>2.2)return;
 const q=d/2.2,k=1-(1-q)**3;
 arc(x,y,r*k,r*k,0,TAU,co,a*(1-q)**3,1.23);
 for(let j=0;j<220;j++){
  let [z,b,h,i]=dust[j],p=twirl(j)+k*.34*z,v=r*(.34+z)*k;
  let bx=x+v*cos(p),by=y+v*sin(p);
  seg(bx,by,bx-r*.07*cos(p)*(1-q),by-r*.07*sin(p)*(1-q),co,.76*a*(1-k)*i,1.2);
  g(bx,by,r*(.014+b*.052),j%3?co:pearl,(1-q)**2*i*a,true)
 }
 f(x,y,r*.43,co,(1-k)**3*a)
}
function lineCloud(A,B,shade,a,t,w=.04,turn=0){
 const [ax,ay]=A,[bx,by]=B,dx=bx-ax,dy=by-ay,h=max(1,norm(dx,dy));
 for(let j=0;j<11;j++){
  let fn=v=>{let q=v*14-t*2+j*.6,s=sin(pi*v)*(turn+(cos(q)*.6+sin(q*1.89+j)*.22+.09*(j-5))*w)*u;
   return [ax+v*dx-s*dy/h,ay+v*dy+s*dx/h]};
  drawCurve(fn,46,j%3?shade:pale,u*(j%5?.00085:.0014),a*(j%2?.42:.28));
  for(let i=0;i<10;i++){let [z,b,d]=dust[j*20+i],v=fract(z+t*(.17+.3*d));
   g(...fn(v),(.003+.016*b)*u,j%5?shade:pale,a*(.36+.51*d),true)}
 }
}
