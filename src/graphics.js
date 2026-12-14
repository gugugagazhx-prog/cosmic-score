const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const TAU=2*Math.PI,{sin,cos,pow,abs,sqrt}=Math,clamp=(n,a=0,b=1)=>Math.max(a,Math.min(b,n)),fract=x=>x-Math.floor(x);
const ease=x=>{x=clamp(x);return x*x*(3-2*x)},ramp=(t,a,b)=>ease((t-a)/(b-a)),gate=(t,a,b,d=.7)=>ramp(t,a,a+d)*ramp(t,b,b-d);
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const canvas=$('#cosmos'),ctx=canvas.getContext('2d'),sprites=new Map();
const colors=['#ffb348','#52cfff','#ff5876','#42ffca','#ac83ff','#ff9c60'],gold='#ffb752',ice='#56c7ff',mint='#4de2d7',pink='#ff607e',violet='#ac7bff';
let seed=92829;
const rnd=()=>((seed=Math.imul(1664525,seed)+1013904223>>>0)/4294967296);
const dust=Array.from({length:3600},()=>[rnd(),rnd(),rnd(),rnd(),rnd(),rnd()]);
function sprite(color,core=false){
 const key=color+Number(core);
 if(sprites.has(key))return sprites.get(key);
 const b=document.createElement('canvas');b.width=b.height=160;
 const c=b.getContext('2d'),g=c.createRadialGradient(80,80,0,80,80,80);
 const steps=core?[[0,'#ffffff'],[.074,'#fffdfa'],[.135,color+'f8'],[.2,color+'82'],[.38,color+'39'],[.68,color+'0e'],[1,color+'00']]:[[0,color],[.15,color+'bc'],[.42,color+'54'],[.72,color+'18'],[1,color+'00']];
 steps.forEach(([s,x])=>g.addColorStop(s,x));c.fillStyle=g;c.fillRect(0,0,160,160);
 sprites.set(key,b);return b;
}
function glow(c,x,y,r,col,a=1,core=false,stretch=1){
 if(a<=0||r<=0)return;
 c.globalAlpha=clamp(a);c.drawImage(sprite(col,core),x-r,y-r*stretch,2*r,2*r*stretch)
}
function flare(c,x,y,r,col,a=1){
 glow(c,x,y,r,col,a,true);glow(c,x,y,r*1.6,col,a*.8,false,.025);glow(c,x,y,r*.018,col,a*.68,false,35);
}
function dot(c,x,y,r,col,a){
 c.globalAlpha=clamp(a);c.fillStyle=col;c.fillRect(x-r/2,y-r/2,r,r)
}
function path(c,fn,n,col,lw,a,start=0,end=1){
 c.strokeStyle=col;c.lineWidth=lw;c.globalAlpha=clamp(a);c.beginPath();
 for(let i=0;i<=n;i++){const p=fn(start+(end-start)*i/n);if(i)c.lineTo(...p);else c.moveTo(...p)}
 c.stroke()
}
function flight(c,fn,t,col,size,tail=.35,power=1){
 for(let i=0;i<12;i++){
 const p=t-tail*i/12;
 path(c,fn,8,col,(1-i/14)*size*.051,power*(1-i/12),p-tail/12,p+.0002)
 }
 const [x,y]=fn(t);flare(c,x,y,size,col,power)
}
