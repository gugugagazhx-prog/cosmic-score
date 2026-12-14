// A suspended, empty mantle and a conical shock front. No face, hands or limbs.
function muPose(t){
 let k=clamp(t*60,0,644.9999),j=k|0;
 return poses[j].map((x,i)=>mix(x,poses[j+1][i],k-j))
}
// The blade is already upright in the very first shot. Air, robe and light
// all stream up relative to one rigid descending axis. No swing or diagonal cut.
function muSpirit(t,forge,fall){
 const length=92+395*forge;
 add();haze(0,-28,329,'#0c86ef',.32);
 for(let s of [-1,1]){
  for(let i=0;i<27;i++){
   let [a,b,h,d]=dust[51+i];
   let path=v=>[s*(46+91*a+149*v+84*v*sin(5.8*v-3*t+3*a)),39+93*b-(188+218*d+fall*321)*v];
   drawCurve(path,42,i%4?ice:teal,.96,.19+.32*d);
   g(...path(fract(.73*t+a)),18,cyan,.79*d,true)
  }
 }
 // Twin ribbons trail the mantle. Only the wind changes their curvature.
 for(let s of [-1,1])for(let j=0;j<2;j++){
  let fn=v=>[s*(51+(260-97*j)*sin(v*1.34)*(1-.47*fall)+46*v*sin(12*v-4.8*t+s*1.6+j*.53)),
   -76-v*(91+97*j+353*fall)+v*37*sin(7*v-t*3.9+j)];
  over();ribbon(fn,v=>(11+9*sin(pi*clamp(v)))*(1-.92*v),j?'#c52234':'#ff4b3b',.92,64,ivory)
 }
 silk('coat',t*.51,.088*sin(t));
 over();shape('M-105 -163 L0 -194 L105 -163 Q72 -116 0 -63 Q-61 -107 -105 -163Z','#010d21');
 silk('hat',t*.51,.03*sin(1.14*t));
 over();shape('M-95 -98Q-27 -75 85 -94L0 -63Z','#d83b42',1,ivory,1.28);
 for(let s of [-1,1]){
  let path=v=>[s*(119-113*v+31*sin(v*pi)),-34+84*v+36*sin(pi*v)];
  over();ribbon(path,v=>15+24*sin(pi*clamp(v))**.78,linear(0,-45,0,102,'#146785','#021226','#08628e'),.98,31,cyan);
  add();for(let j=-6;j<=6;j++){
   let fn=v=>{let [x,y]=path(v);return [x,y+j*3.75*sin(v*pi)]};
   drawCurve(fn,37,j%5?ice:gold,j%5?1:1.68,.76);
   g(...fn(fract(1.3*t+j/14)),14,teal,.63,true)
  }
  ribbon(v=>[s*128*v,64+v*29+11*sin(pi*v)],v=>9.1*(1-v)+.81,ivory,1,21);
  drawCurve(v=>[s*114*v,54+v*21+13*sin(v*pi)],18,teal,2.09,.91)
 }
 over();seg(0,-78,0,84,'#011224',1,18);
 for(let i=0;i<11;i++)seg(-8,-72+i*12,8,-64+i*12,ivory,.79,2.51);
 add();
 for(let j=0;j<39;j++){
  let [a,b,d,h]=dust[139+j];
  let path=v=>[(37+139*(1-forge))*(b-.5)*(1-v)*sin(t*5+v*12+6*d),69+(length-69)*v];
  drawCurve(path,44,j%6?ice:ivory,1.13,.29);
  g(...path(fract(a+1.36*t)),17,cyan,h*.87,true)
 }
 let w=12+4*forge;
 over();poly([[-w,75],[0,55],[w,75],[5,length-30],[0,length],[-5,length-30]],linear(-w,0,w,0,'#06346e',ice,pearl,'#fff7d5','#24658a'),1,pearl,1.46);
 add();for(let i=1;i<=6;i++)seg(0,77,0,length,cyan,.069,14*i);
 seg(0,72,0,length,pearl,.91,3);
 f(0,70,97,ivory,.93);f(0,length,69+48*fall,ice,1)
}
function muon(t){
 const forge=ramp(t,2.37,5.32),cut=ramp(t,9.42,9.77),gone=ramp(t,9.86,10.69);
 const [x,y,z]=muPose(t),point=y+z*(92+395*forge);
 bg('#020817','#113151','#143c50','#010816');field(t*2.1);
 const vault=plate(8,t);
 if(t>4.53){
  let lift=ramp(t,4.53,6.53);
  at(800,390+(1-lift)*889,1.01+(1-lift)*.66);c.translate(-800,-390);
  if(!vault)crags(t,false);c.restore();over();vapor(t,481,'#5099ba',.18*lift,134)
 }
 add();
 if(t<6.77){
  let fade=ramp(t,6.77,4.18),R=316+159*forge;
  haze(x,348,664,'#168ae4',.49*fade);
  // The ring of time unwinds into the growing point.
  for(let j=0;j<10;j++)arc(x,348,R+7*j,(R+7*j)*(.97-.44*forge),0,TAU,j%4?cyan:gold,fade*.41,1.4);
  for(let i=0;i<180;i++){
   let a=TAU*i/180+.42*t,lit=i%15===0,b=rand(i),q=ramp(forge,.52*b,.62+.38*b);
   let X=x+(R+48)*cos(a),Y=348+(R+48)*(.97-.44*forge)*sin(a),l=lit?47:i%3?11:24;
   let xx=mix(X,x+23*(b-.5),q),yy=mix(Y,y+z*mix(78,485,b),q);
   seg(xx,yy,xx-l*cos(a)*(1-q),yy-l*sin(a)*(1-q)-24*q,lit?gold:cyan,fade*(lit?1:.79),lit?4:1.2);
   if(i%3===0)g(xx,yy,lit?29:11,lit?gold:ice,fade,true)
  }
 }
 let gather=ramp(t,5.28,7.43)*(1-gone);
 for(let i=0;i<428;i++){
  let [a,b,d,h]=dust[i+175],v=fract(a+t*(.07+.19*d)+cut*.28);
  let X=x+(b-.5)*(534+1174*h)*(1-.64*cut),Y=854*v-10;
  seg(X,Y,X,Y-5-77*h*cut,ice,(.21+.37*d)*(1-gone),.53+1.24*d);
  if(i%6===0)g(X,Y,11*h,pearl,.63*gather,true)
 }
 if(gather>.001)for(let j=0;j<74;j++){
  let [a,b,h,d]=dust[j+1261],r=88+342*h;
  let fn=v=>[800+(1-v)*r*cos(v*4+a*TAU+1.7*t),point-(132+301*b)*(1-v)+28*sin(12*v+t)*v*(1-v)];
  drawCurve(fn,48,j%7?cyan:gold,1,gather*(.07+.13*b));
  g(...fn(fract(.66*t+d)),7+12*h,pearl,gather*d,true)
 }
 if(t>9.42){
  let bright=ramp(t,9.42,9.62)*(1-gone);
  for(let i=0;i<76;i++){
   let [a,b,h,d]=dust[i+1894],X=800+(a-.5)*(29+193*h),end=y-43;
   seg(X,-45,X,end,linear(X,-45,X,end,'#0463d300',cyan),bright*d*.41,.68+2*h);
   g(X,end*fract(d+t*2),12,ice,bright*h,true)
  }
  seg(800,-33,800,point,cyan,bright*.73,6)
 }
 if(t<10.23){at(x,y,z);muSpirit(t,forge,cut);c.restore()}
 if(t>=9.77){
  let p=ramp(t,9.77,9.99),L=646+364*p;
  add();for(let j=0;j<13;j++)seg(800,-28,800,L,blue,.148*(1-j/14)*(1-gone),7+9*j);
  seg(800,-18,800,L,pearl,1-gone,9);
  f(800,L,177,pearl,1-gone);wave(800,646,783,(t-9.77)*2.16,ice,.93);
  for(let i=0;i<461;i++){
   let [a,b,d,h]=dust[523+i],k=clamp((t-9.77)*(1.27+1.16*a)),dx=(b-.5)*1671*k;
   let yy=646-(220+387*a)*4*k*(1-k)*d;
   seg(800+dx,yy,800+dx*.946,yy+21*(1-k),i%13?cyan:coral,(1-k)*(1-gone),h**2*4+.9);
   g(800+dx,yy,23*d,i%9?ice:gold,(1-gone)*(1-k),true)
  }
  for(let j=0;j<13;j++)arc(800,646,26+624*(.37*p+.63*gone)+j*4,9+57*gone+j*2,0,TAU,teal,.26*(1-gone),1.26)
 }
}

