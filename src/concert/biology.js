// A persistent ruby centre has its own orbit. The other sparks keep their IDs across
// capture, fission, dispersal, and the return to six separate centres.
const kernels=new Map();
function emberAtlas(k){
 if(kernels.has(k))return kernels.get(k);
 let b=document.createElement('canvas');b.width=b.height=300;
 const p=b.getContext('2d');p.translate(150,150);
 const grad=p.createRadialGradient(-32,-35,0,0,0,91);
 for(let [t,color] of [[0,'#fffefe'],[.11,'#ffebce'],[.24,k],[.51,k+'c5'],[.73,k+'4c'],[.88,k+'cf'],[.954,k],[1,k+'00']])grad.addColorStop(t,color);
 p.globalAlpha=.94;p.fillStyle=grad;p.fillRect(-95,-95,190,190);p.globalCompositeOperation='lighter';
 for(let i=0;i<91;i++){
  let [a,h,l,e,z]=dust[i+61],phase=a*TAU;
  let fn=v=>{
   let q=v*2.1+phase,r=86*(.89+.103*sin(q*7+h*25)*sin(q*2+i)+.06*cos(19*q+e*11)+l*.06);
   return [cos(q)*r,sin(q)*r]
  };
  path(p,fn,60,i%4?k:'#ffebd9',.68+l,.043+.12*z)
 }
 for(let j=0;j<830;j++){
  const [a,h,l,e,z]=dust[j],ang=h*TAU,r=12+80*sqrt(a);
  dot(p,cos(ang)*r,sin(ang)*r,.4+3*l**4,j%3?k:'#fff8e5',.22+.55*e)
 }
 glow(p,0,0,142,k,.21);
 kernels.set(k,b);return b
}
function ember(x,y,r,k,a=1,phase=0){
 if(a<.006||r<.22)return;
 const radius=r*(.974+.067*sin(phase*3.1)+.09*amp),b=emberAtlas(k);
 g(x,y,radius*3.3,k,a*.57);c.save();c.translate(x,y);c.rotate(.43*phase);
 c.globalAlpha=clamp(a);c.drawImage(b,-1.68*radius,-1.68*radius,3.36*radius,3.36*radius);c.restore();
 if(r>u*.014)for(let i=0;i<6;i++){
  let w=phase*.66+1.06*i;
  arc(x,y,r*(1.05+.02*i),r*(1.038+.034*sin(w)),w,w+.44+sin(i)**2,k,a*.69,u*.0011,w);
  const q=phase*1.49+i*2.1;
  g(x+cos(q)*r,y+sin(q)*r,.36*r,i%3?k:pearl,a*.96,true)
 }
}
function bubble(x,y,r,k,alpha,t,layers=10,split=0){
 if(alpha<.007||r<.18)return;
 c.save();c.translate(x,y);
 const shape=q=>1+.047*sin(q*3+t*1.3)+.039*sin(q*5-t*1.9+1.8)+.025*sin(q*7+t*1.2);
 for(let i=0;i<layers;i++){
  const a=i/layers,phase=twirl(i)+t*1.14;
  const fn=v=>{
   let q=v*TAU,d=shape(q)*r*(.93+.113*a+.025*cos(phase+q*9)+.009*sin(17*q-t));
   return [d*cos(q)*(1+split*.45),d*sin(q)*(1-split*pow(abs(sin(q)),8))]
  };
  drawCurve(fn,100,i%6?k:pearl,max(.5,u*(i%7?.00088:.00155)),alpha*(.118+.19*a));
  if(i%2===0)for(let j=0;j<11;j++){
   let q=fract(j/11+phase*.089),[x,y]=fn(q);
   g(x,y,r*.109,i%3?k:pale,alpha*(.33+.29*cos(phase+j)),true);
  }
 }
 const center=c.createRadialGradient(0,0,r*.2,0,0,r*1.07);
 center.addColorStop(0,k+'00');center.addColorStop(.63,k+'0a');center.addColorStop(.90,k+'2d');center.addColorStop(1,k+'00');
 c.globalAlpha=clamp(alpha);c.fillStyle=center;c.fill();
 c.restore()
}
function satellites(x,y,r,k,alpha,t,count,tilt=0){
 if(alpha<.01)return;
 for(let j=0;j<count;j++){
  const a=t*(1.39+.31*sin(j+1))+twirl(j),b=a*.22+j*2.62+tilt,dist=r*(.68+.18*sin(j*.72+t*.73)),depth=sin(a);
  const fn=v=>{
   const q=a-v*1.79;let x0=dist*cos(q),y0=dist*.43*sin(q);
   return [x+cos(b)*x0-y0*sin(b),y+y0*cos(b)+sin(b)*x0]
  };
  let col=j%4===1?pearl:j%3?sun:k;
  const [xx,yy]=fn(0);
  drawCurve(fn,31,col,max(.47,.008*r),.41*alpha);
  for(let n=0;n<13;n++)g(...fn(n/37),r*(.056+n*.001),col,alpha*.52*(1-n/13),true);
  g(xx,yy,r*(.158+.065*depth),col,alpha,true)
 }
}
function plankton(t,intensity=1){
 for(let i=0;i<45;i++){
  const [a,b,d,h,e]=dust[i+541],dir=i%2?1:-1;
  let x=W*(fract(a+.008*t*dir*(2.2-e))-.03)+.045*u*cos(t*.86+d*17),y=H*(b*.9+.06)+.08*u*sin(t*.83+a*9);
  let r=u*(.004+.032*h*h),k=col[i%6];
  haze(x,y,r*3,k,.29*intensity*e);
  if(i%4===0)bubble(x,y,r,k,.31*intensity,t*.61+i,4);
  if(i%3)for(let j=0;j<4;j++){
   let z=twirl(j)+d+t*(.64+e*.72),A=x+cos(z)*r*.63,B=y+sin(z)*r*.53;
   g(A,B,r*(.34+e*.5),k,intensity*(.33+h*.36),true)
  }
 }
}
function partners(t,z,dx,dy,r,k0,k1,power=1){
 const [x,y]=[ox+u*dx,oy+u*dy],size=r*u,ang=z*.83+t*.43;
 const a=[x-size*z*cos(ang),y-size*z*sin(ang)],b=[x+size*z*cos(ang),y+size*z*sin(ang)];
 lineCloud(a,b,k0,power*.65,t,.024);
 if(z<1.5){c.save();c.translate(x,y);c.rotate(ang);bubble(0,0,size*1.62,k1,power*ramp(z,1.5,.38),t,9,z*.45);c.restore()}
 for(let j=0;j<2;j++){
  let [px,py]=j?b:a,k=j?k1:k0;
  bubble(px,py,size*(1+.11*cos(t*.78+j)),k,power*.78,t+j,8);
  satellites(px,py,size*1.12,k,power,t*1.2+j,4);
  ember(px,py,size*.29,k,power,t+j);
 }
}
function life(t){
 // 0–10.65: molecular capture. 10.65–13.26: two systems meet.
 // 13.26–15.91: pinch and divide. 15.91–18.54: disperse. 18.54–21.71: accrete.
 const b=t-10.65,first=ramp(t,1.52,3.7),join=ramp(b,.02,1.68),div=ramp(b,2.58,4.67);
 const scatter=ramp(b,5.05,6.74),reborn=ramp(b,7.42,9.45),decay=1-ramp(b,5.16,5.79);
 plankton(T,.83);
 haze(ox-.19*u,oy,u*.59,red,.155+.074*amp);
 haze(ox+.23*u,oy,u*.64,blue,.19);
 const pos=[],kids=[],a0=sin(.88*t)*.38+.37*cos(t*.49);
 const dist=.238+.121*(1-first)+.053*sin(t*1.63);
 for(let j=0;j<2;j++){
  let side=j?1:-1,h=a0+div*.88+1.58*ramp(b,.92,3.67),sep=mix(dist,.06,join)+div*.184;
  const q=t*1.5+pi*j;
  const x=side*sep*cos(h)+.027*sin(t*.96)+.017*cos(q*1.6)*(1-join),y=side*sep*sin(h)*(.7+.3*join)+.034*sin(t*1.1+.5*j*(1-join))+.023*sin(q)*(1-join);
  pos.push([ox+x*u,oy+y*u]);
 }
 for(let j=0;j<7;j++){
  let q=twirl(j)+b*.47,r=.195+sin(j*3+b*.78)*.057;
  if(j===0)kids.push([ox+.051*u*cos(b*1.4),oy+.046*u*sin(b*1.66)]);
  else{
   q=j*pi/3+b*.59;
   kids.push([ox+u*1.57*r*cos(q),oy+u*1.04*r*sin(q)])
  }
 }
 let radius=u*(.149+.013*amp+.011*sin(t*2.63)),stress=gate(t,3.21,8.16,.74),unite=join*(1-div);
 const alpha=clamp(1-scatter);
 if(stress>0){
  for(let i=0;i<8;i++){
   let phase=t*(1.22+i*.078)+i*1.33;
   const [x,y]=pos[i%2];let a=x+u*(.201-.078*stress)*cos(phase),h=y+u*.18*sin(phase)*.83;
   const color=i%2?[vio,teal][(i>>1)%2]:[red,sun][(i>>1)%2];
   lineCloud([x,y],[a,h],color,stress*.32,t,.013);
   ember(a,h,u*(.015+.009*sin(t+i)),color,stress,t+i)
  }
 }
 let bond=(ramp(t,1.7,3.66)*(.42+.34*cos(t*1.5)**2)+.56*join)*decay*(1-.83*unite);
 if(bond>0){
  lineCloud(pos[0],pos[1],coral,.61*bond,T,.044);
  lineCloud(pos[1],pos[0],cyan,.61*bond,T+2,.039);
  const A=pos[0],B=pos[1],mx=(A[0]+B[0])/2,my=(A[1]+B[1])/2;
  if(join>.01){
   c.save();c.translate(mx,my);c.rotate(atan2(B[1]-A[1],B[0]-A[0]));
   bubble(0,0,u*(.216+.016*sin(t*3)),pale,join*ramp(div,1,.55),t,15,.88*div);c.restore();
   wave(mx,my,u*.345,b-1.53,pale,.53);
   wave(mx,my,u*.288,b-4.14,coral,.72)
  }
 }
 // Individual sparks actually travel from their old parent to a moving daughter.
 for(let i=0;i<2470;i++){
  const [a,d,e,h,l,v]=dust[i],side=i%2,idx=i%7,k=side?cyan:red;
  const old=pos[side],next=kids[idx],ang=twirl(i)+t*(.68+.81*l),radius1=(.027+.14*sqrt(d))*(1+.109*sin(7*ang+t*2));
  const escape=ramp(b,4.95+e*.43,6.52+h*.86),back=ramp(b,7.21+.95*h,9.12+.61*l),drift=escape*(1-back);
  const m=.029*sin(t*2.29+ang*4+2*e);
  let x=old[0]+u*(radius1*cos(ang)+m*.48),y=old[1]+u*(radius1*sin(ang)*(.48+.55*v));
  let theta=a*TAU+1.51*sin(b*.86+d*2)+.26*cos(b*1.62+v*6);
  let z=.19+.46*e,s=cos(theta),sn=sin(theta);
  let rx=ox+u*(1.24*z*s+.061*cos(ang*5)),ry=oy+u*(.68*z*sn+.04*sin(ang*3));
  x=mix(x,rx,escape);y=mix(y,ry,escape);
  let dst=.014+sqrt(h)*(idx===0?.115:.065);
  x=mix(x,next[0]+u*dst*cos(ang),back);y=mix(y,next[1]+u*dst*sin(ang)*.88,back);
  const co=back>.53?(idx===0?red:col[idx-1]):i%5?k:pale;
  let power=(.29+.53*h)*(.88+.12*sin(6*T+e*12))*(1-.29*unite);
  if(drift>.08)seg(x,y,x+.029*u*drift*sn,y-.015*u*drift*s,co,drift*power*.58,max(.45,.0011*u));
  if(i%4===0)g(x,y,(.003+.013*d)*u,co,power,true);
  else samp(x,y,max(.71,u*(.00078+.0025*d*d)),i%7?co:pearl,power)
 }
 for(let j=0;j<2;j++){
  const [x,y]=pos[j],color=j?cyan:red,rad=radius*(1-.36*unite);
  bubble(x,y,rad,color,(1-.6*unite)*alpha,t+pi*j,15);
  satellites(x,y,rad*1.31,color,alpha*(1-.5*unite),t*1.37+j*2,7);
  for(let q=0;q<6;q++){
   let phase=q*1.047+t*(1.54+j*.22),orad=rad*(.51+.23*cos(phase*.67+q+t*.88));
   let X=x+orad*cos(phase),Y=y+.86*orad*sin(phase);
   const pcolor=q%3?color:j?teal:coral;
   if(q%2)seg(X,Y,x,y,pcolor,.48*alpha,u*.00145);
   ember(X,Y,rad*(.068+.046*sin(phase)**2),pcolor,alpha,t+q);
  }
  const core=.036+.014*cos(1.29*t+.9*j)**2;
  const r=u*(core+.035*(1-decay));
  if(decay>.001){
   over();c.globalAlpha=(.32+.58*unite)*decay;c.fillStyle=j?'#032347':'#450623';
   c.beginPath();c.arc(x,y,r,0,TAU);c.fill()
  }
  ember(x,y,r,color,decay,t+j);add();
  wave(x,y,u*.447,b-5.2,color,1)
 }
 const k=reborn;
 if(k>0){
  for(let j=0;j<7;j++){
   let [x,y]=kids[j],co=j?col[j-1]:red,r=u*(j?.072:.125);
   if(j)lineCloud(kids[0],kids[j],co,.28*k,T+j*.49,.024);
   bubble(x,y,r,co,k,t*1.23+j,9);
   satellites(x,y,r,co,k,t*1.34+j,4);
   ember(x,y,(j?.021:.044)*u*(.52+.48*k),co,k,t+j)
  }
  wave(kids[0][0],kids[0][1],u*.5,b-9,red,1)
 }
}
