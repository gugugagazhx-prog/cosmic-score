// Twin dancers. Their shoulders and sleeves follow the wrists, then the two silhouettes disintegrate.
function dancer(t,x,y,s,scale,reach,turn,co){
 at(x,y,scale,.17*turn*s);c.scale(s,1);
 const warm=s>0,hi=warm?'#ffc994':'#c9fcff';
 let near=42+165*reach,armY=-32-49*reach+9*sin(4*t);
 streamCloth(t+1,-38,-71,466,72,co,162,.88);
 streamCloth(t,-21,-99,292,49,co,46,.51);
 over();
 const fn=(v,u)=>[-39+63*u+87*v*(u-.68)-187*v*v+68*v*sin(5*v-t*2+u*.7),-95+v*(278+66*u)+39*v*sin(u*6+t*2)+27*v*v*sin(u*14+t*.67)];
 let outline=[];
 for(let j=0;j<42;j++)outline.push(fn(j/41,0));for(let j=41;j>=0;j--)outline.push(fn(j/41,1));
 poly(outline,linear(0,-141,0,232,warm?'#bd5443':'#227d94','#102138','#081329'),1,hi,2.4);
 add();
 for(let j=0;j<86;j++){
  let path=v=>fn(v,j/85);
  drawCurve(path,48,j%5?co:hi,rand(j)*1.61+.41,.21+.22*cos(j*.86));
  for(let k=0;k<6;k++){let u=fract(.41*t+k/6+rand(j));g(...path(u),3+8*rand(k+j),co,.61,true)}
 }
 over();
 let bend=-54-68*reach;
 let arm=v=>[bez(-27,6,near*.66,near,v),bez(-75,-18,bend,armY,v)];
 ribbon(arm,v=>24-17*v+13*sin(pi*v),linear(-32,0,near,0,co,'#19324b',hi),1,46,hi);
 let fore=v=>[bez(-24,36,near*.8,near*1.035,v),bez(-57,41,-18,armY+31,v)];
 ribbon(fore,v=>21-15*v,co,.85,37,hi);
 add();
 for(let i=0;i<16;i++){
  let path=v=>vec(arm(v),fore(v),i/15);
  drawCurve(path,44,hi,.78,.29);
  g(...path(fract(t*.69+i*.048)),9,hi,.76,true)
 }
 for(let s of [0,1]){
  let [xw,yw]=s?arm(1):fore(1);
  over();at(xw,yw,1,s?.056:-.44);
  disk(3,0,10,5.2,hi,.93);
  for(let j=0;j<5;j++){
   let k=j-2,fn=v=>[6+v*(18-abs(k)*2),k*2+k*v*1.54+3*v*v*sin(t*2.81+j*.23)];
   drawCurve(fn,9,hi,1.69,.93)
  }
  c.restore()
 }
 add();g(...arm(1),29,hi,.91,true);
 at(-4,-135,1,.19+.28*reach);
 over();
 shape('M-41 -8 Q-41 -53 4 -51 Q38 -48 39 -15 L37 -5 46 8 37 11 35 21 32 29 Q29 35 13 31 L17 54 -26 52 -23 22Z',linear(-46,-23,43,4,'#040e1f','#13263e',co),.99,hi,2.2);
 for(let j=0;j<27;j++){
  let q=j/26;
  let fn=v=>[bez(32-49*q,-25-58*q,-64,-129-95*q,v),bez(-32-21*sin(q*pi),-83-26*q,32+99*q,17+71*q+47*cos(t*2+q*3),v)];
  drawCurve(fn,56,j%6?co:hi,1.91,.68)
 }
 if(warm){disk(-37,-42,23,24,'#752430');arc(-37,-44,23,23,0,TAU,hi,.94,2.31)}
 drawCurve(v=>[14+20*v,-4+4*sin(pi*v)],16,hi,2.42,.9);
 add();f(-17,-11,35,hi,1);arc(-1,-2,73,73,-3.37,-.09,co,.92,1.73);
 for(let j=0;j<31;j++){let a=j*pi/30;g(73*cos(a),-73*sin(a),5+14*rand(j),co,.67,true)}
 c.restore();c.restore()
}
function separation(t){
 // The same edge belongs to both triangular fragments until the first contact.
 let split=ramp(t,3.28,5.21),fade=1-ramp(t,4.33,5.48);
 if(fade<.002)return;
 const node=(i,j)=>[800+(i-2)*24+(rand(382+i+j*4)-.5)*18,59+34*j+12*sin(i*7+j*3.76)];
 add();
 for(let j=0;j<19;j++)for(let i=0;i<4;i++){
  let a=node(i,j),b=node(i+1,j),d=node(i,j+1),e=node(i+1,j+1);
  for(let h=0;h<2;h++){
   let tri=h?[b,d,e]:[a,b,d],id=17*j+2*i+h;
   let [u,w,v,z]=dust[id+648],dir=i<2?-1:1;
   let x=(tri[0][0]+tri[1][0]+tri[2][0])/3,y=(tri[0][1]+tri[1][1]+tri[2][1])/3;
   let q=ramp(split,.08*u+.28*abs(9-j)/10,.7+.28*v);
   let pos=[x+dir*q*(129+u*671),y+q*(w-.5)*604+q*q*110];
   let co=i<2?'#ffb175':'#6ce1ff';
   let a0=fade*(.12+.4*z+.3*sin(t*3+u*4)**4);
   at(...pos,1,q*10*w*dir);
   c.scale(.33+.67*abs(cos(4*q+t*.47+w*.49)),1);
   poly(tri.map(([xx,yy])=>[xx-x,yy-y]),co,.23*a0,pearl,.94);
   if(id%7===0)g(0,0,39,co,.88*a0,true);
   c.restore()
  }
 }
 for(let j=0;j<23;j++){
  let phi=t*1.47+j*.107;
  let fn=v=>[800+43*sin(8*v+phi)*sin(pi*v),47+666*v];
  drawCurve(fn,57,j%3?teal:ivory,1,.28*(1-split));g(...fn(fract(t*.39+j/23)),24,ivory,.82*(1-split),true)
 }
 for(let j=0;j<5;j++){
  let a=t*.44+.79*j;
  let path=v=>[800+216*cos(v*TAU)*(.46+.38*cos(a)),369+287*sin(v*TAU)+54*sin(a)*cos(v*TAU)];
  drawCurve(path,97,j%2?cyan:ivory,1.31,.43*fade);g(...path(fract(t*.4+a)),36,pearl,.92*fade,true)
 }
}
function passion(t){
 const approach=ramp(t,.56,4.32),close=ramp(t,3.98,5.64),burst=ramp(t,5.34,6.79),after=ramp(t,6.16,9.81);
 plate(5,t);
 let x=521-310*approach-161*close,y=419+74*sin(t*1.77)*(1-approach);
 add();haze(426,388,683,'#93254a',.33);haze(1184,369,667,'#064a9e',.26);
 for(let j=0;j<123;j++){
  let [a,b,d,h]=dust[440+j],q=fract(.12*t+d),dx=(a-.5)*1559;
  let xx=802+dx*(1-.53*close)+39*sin(q*14+t),yy=726*(1-q);
  at(xx,yy,.32+h*.8,t+b*6);
  disk(0,0,4.3,12,xx<800?coral:cyan,d*.49+.18);g(0,0,21,xx<800?gold:blue,d*.69,true);c.restore()
 }
 separation(t);
 for(let s of [-1,1]){
  let co=s===1?'#ff8455':'#5aeaff';
  if(burst<.99){
   let w=1.12-.16*approach;
   let fade=1-burst,xx=800-s*x;
   c.save();c.beginPath();
   for(let j=0;j<=170;j++){
    let a=j*TAU/170,r=(784+210*sin(14*a+4*t)+154*rand(j))*fade;
    c.lineTo(800+r*cos(a),330+r*sin(a))
   }
   c.closePath();c.clip();
   dancer(t,xx,y,s,w*(1-.44*burst),.46+.54*approach-.84*close,sin(t*2.31)*(1-approach)+.31*close,co);c.restore()
  }
  add();
  for(let i=0;i<723;i++){
   let [a,b,d,e]=dust[229+i+731*(s+1)],u=twirl(i)+2.11*t;
   let m=clamp((t-5.18-.91*b)*.47),r=87*d+407*m;
   let xx=800-s*(x+292*d*e)*(1-m)+cos(u)*r,yy=427-251*b+(a-.3)*331+sin(u)*r*.77;
   g(xx,yy,3+14*hueWeight(e),i%5?co:ivory,(.31+.55*burst)*d*(1-after),true)
  }
  if(burst>0){
   let path=v=>[800+s*(709*v),331-119*v*s+42*sin(v*16+t*1.83)*sin(pi*v)];
   let p=ramp(t,5.34,10.31);
   flight(c,path,p,co,116,.21,.99-.86*after);
   for(let j=0;j<15;j++){
    let fn=v=>{let [x,y]=path(v);return [x,y+v*(j-7)*24*sin(v*8+j*.15+t*.71)]};
    drawCurve(fn,81,co,.97,.56*(1-after),0,p);
   }
  }
 }
 if(close>.19){
  let r=317*ramp(t,5.31,8.63);
  let turn=ramp(t,7.91,10.64);
  if(turn>.001){
   for(let i=0;i<990;i++){
    let [a,w,v,h]=dust[i+120],q=turn*(.36+.93*w),theta=TAU*a+t*.32;
    let rad=218+q*624,xx=800+rad*cos(theta),yy=359+rad*sin(theta)*.63;
    let co=xx<800?gold:teal;
    seg(xx,yy,xx+36*v*q*cos(theta),yy+23*v*q*sin(theta),co,.62*turn*h*(1-.61*w),h**2*2+.5);
    if(i%11===0)g(xx,yy,24*v,co,turn,true)
   }
  }
  c.save();c.translate(800,367);c.scale(1+turn*.32,1+turn*.15);c.translate(-800,-367);
  for(let j=0;j<12;j++){
   let phi=j*pi/6+t*.29,spin=sin(t*.67+j);
   const fn=v=>{let a=v*TAU,l=r*(.72+.142*sin(7*a+phi+t*.64)+.15*cos(4*a-.13*j));return [800+1.12*l*cos(a+phi),369+l*.83*sin(a+phi)]};
   drawCurve(fn,247,j%2?ivory:cyan,1.2,burst*.68);
   for(let i=0;i<69;i++){
    let q=fract(i/69+phi*.2+t*.061);g(...fn(q),3+18*rand(j+i),j%3?gold:teal,burst*.79,true)
   }
  }
  let fn=q=>[800+r*.049*16*pow(sin(q),3),370-r*.047*(13*cos(q)-5*cos(2*q)-2*cos(3*q)-cos(4*q))];
  for(let i=0;i<495;i++){
   let [a,b,d,h]=dust[263+i],q=fract(a+t*.072)*TAU,[xx,yy]=fn(q);
   g(xx+(b-.5)*27,yy+23*(h-.5),6+15*d,xx<800?cyan:coral,after*.94,true)
  }
  f(800,351,183,ivory,.61*close);wave(800,359,772,t-5.39,pale,.95);
  wave(800,359,480,t-6.12,cyan,.76);c.restore()
 }
 function hueWeight(e){return e*e}
}
function balanceOfLight(t){
 // Twelve lights settle into two bowls. Both sides keep six, even as the pans separate.
 plate(7,t+8,[800,400,1,0],0,0,0,.52);
 let still=ramp(t,.03,1.64),split=ramp(t,1.46,2.68);
 let tilt=.49*cos(t*4.91)*(1-still),yy=316+29*cos(t*2.24);
 add();haze(800,381,693,'#184b77',.42);
 for(let j=0;j<38;j++){
  let fn=v=>[59+1478*v,483+117*sin(v*5+j*.061+t)-78*cos(v*7.6+t*.37)+24*cos(j*2+v*5)];
  drawCurve(fn,110,j%2?cyan:gold,1,.13)
 }
 let length=303+169*split;
 for(let i=0;i<9;i++){
  let fn=v=>[800+length*(2*v-1),yy+(2*v-1)*tilt*314+sin(pi*v)*(12-i*6)];
  drawCurve(fn,81,i%3?gold:teal,1.56,.69);
  g(...fn(fract(t*.61+i/9)),24,ivory,.96,true)
 }
 for(let h of [-1,1]){
  let x=800+h*length,y=yy+h*tilt*314,co=h<0?gold:cyan;
  for(let j=-2;j<=2;j++){let px=x+j*71;seg(x,y,px,y+169+26*cos(j*.78),ivory,.55,1.78)}
  for(let j=0;j<17;j++){
   let fn=v=>[x+294*(v-.5),y+166+(32+j*1.65)*sin(pi*v)];
   drawCurve(fn,51,j%4?co:ivory,1.72,.72);
   g(...fn(fract(j*.056+t*.58)),19,co,.99,true)
  }
  f(x,y,66,co,.89);haze(x,y+134,178,co,.23);
  for(let i=0;i<6;i++){
   let phase=TAU*i/6+t,xx=mix(800+632*cos(phase),x+(i%3-1)*(43+44*split),still);
   let v=101+Math.floor(i/3)*42-16*cos(t*4+i)*split;
   let y1=mix(397+h*261*sin(phase),y+v,still);
   ember(xx,y1,14+6*split,co,1,t+i);g(xx,y1,40,co,.83,true)
  }
 }
 for(let i=0;i<29;i++)arc(800,yy,42+4*i,42+4*i,-1.41+.36*t,2.69+.36*t,i%3?cyan:gold,.29,1.32);
 seg(800,yy,800,622,gold,.81,4);f(800,yy,87,ivory,.94);
 for(let i=-2;i<=2;i++){
  seg(800,482,800+i*56,622,gold,.75,1.71);arc(800,625,132+7*i,11+3*i,0,TAU,ivory,.69,1.94)
 }
}

