// Follow a constituent of a deuterium nucleus through four scales. The
// enlargements are illustrative. A moving cloud samples the electronic state.
function quantumLabel(x,y,w,col,a){
 if(a<=.001)return;
 over();haze(x,y,194,'#000714',a,.32);
 let [name,sym]=w.split('   '),digits=sym.startsWith('D')&&sym.length>1;
 let edge=x+(name.length*39-74)*.5;
 caption(name,edge-name.length*19.5,y,a,col,39);
 caption(sym[0],edge+41,y,a,pearl,43);
 if(digits)caption('2',edge+65,y+14,a,pearl,25);
 if(sym.length===3||sym[0]==='n')caption(digits?'+':'0',edge+(digits?75:64),y-15,a,pearl,25)
}
function fermion(t,x,y,r,proton,reveal=0){
 const col=proton?'#ff826d':'#92caff';
 at(x,y,r,.12*sin(t));
 const arc=(x,y,a,b,st,end,col,alpha,w)=>{
  c.beginPath();c.ellipse(x,y,a,b,0,st,end);c.lineWidth=w;c.strokeStyle=col;c.globalAlpha=alpha;c.stroke()
 };
 const seg=(x,y,h,k,col,alpha,w)=>{
  c.beginPath();c.moveTo(x,y);c.lineTo(h,k);c.lineWidth=w;c.strokeStyle=col;c.globalAlpha=alpha;c.stroke()
 };
 const letter=(sym,x,y,opacity,size)=>{
  at(x,y,.01);caption(sym,0,0,opacity,snow,size);c.restore()
 };
 add();haze(0,0,2.53,col,.39);
 let k=c.createRadialGradient(-.28,-.42,.02,0,0,1);
 for(let [u,v] of [[0,proton?'#ffe8ca':'#baf3ff'],[.32,proton?'#ec634f':'#438bcd'],[.78,proton?'#701230':'#122757'],[.935,proton?'#fb4566':'#428ae0'],[1,'#cfefff']])k.addColorStop(u,v);
 over();disk(0,0,1,1,k,1);
 add();arc(0,0,.98,.98,-2.7,-.17,pearl,.75,.036);
 for(let i=0;i<148;i++){
  let [a,b,d,h]=dust[i],q=TAU*a+t*(.48+b),u=.71+.29*sqrt(d);
  disk(u*cos(q),u*sin(q),.014,.008,col,.2+h*.71,q)
 }
 if(reveal>.001){
  over();disk(0,0,.88,.88,'#040e28',.76*reveal);
  add();
  let pts=Array.from({length:3},(_,i)=>{
   let a=i*TAU/3-.29+t*1.22;
   let r=.54+.049*sin(t*6+i);
   return [r*cos(a),r*sin(a)]
  });
  for(let j=0;j<3;j++){
   let col=[teal,coral,'#b894ff'][j],p=pts[j],q=pts[(j+1)%3];
   for(let h=-6;h<=6;h++){
    let fn=u=>{let [x,y]=vec(p,q,u);return [x+.028*h*sin(u*pi)*cos(t*3+u*8),y+.021*h*sin(u*pi)*sin(6*u-t*4)]};
    drawCurve(fn,29,col,.009,.69*reveal);
    g(...fn(fract(t*.7+h/13)),.083,col,.77*reveal,true)
   }
   g(...p,.47,col,.91*reveal,true);
  }
  for(let j=0;j<3;j++){
   let [x,y]=pts[j];over();disk(x,y,.16,.16,'#061426',.9*reveal);
   arc(x,y,.164,.164,0,TAU,[teal,coral,'#be99ff'][j],reveal,.016);
   letter(j?'d':'u',x,y-.011,reveal,21);
  }
 }
 if(reveal<1){
  over();disk(0,0,.47,.47,'#07142d',.65*(1-reveal));
  if(proton){
   seg(-.266,0,.266,0,snow,1-reveal,.072);
   seg(0,-.266,0,.266,snow,1-reveal,.072)
  }else letter('n',0,-.036,1-reveal,64)
 }
 c.restore()
}
function electronMark(x,y,s=1,a=1){
 if(a<.002||s<.001)return;
 add();haze(x,y,83*s,cyan,a*.47);g(x,y,45*s,ice,.89*a,true);
 over();disk(x,y,15*s,15*s,'#00427c',a);
 arc(x,y,15*s,15*s,0,TAU,teal,a,1.86*s);
 seg(x-8*s,y,x+8*s,y,snow,a,3.2*s)
}
function orbitalMist(t,origin,mate,rad,amount,alpha,layer){
 const [x,y]=origin;
 const [xx,yy]=mate;
 add();haze(x,y,rad*1.74,ice,.16*alpha);
 for(let i=0;i<1720;i++){
  let [a,b,d,h,m]=dust[400+i];
  let q=TAU*a+t*(.21+.51*d),r=rad*(.17+.83*b**.57),plane=TAU*h+.49*t;
  if((cos(q)*cos(plane)<0?0:1)!==layer)continue;
  let bond=amount*pow(m,2)*.84,fall=1-.49*bond;
  let px=mix(x,xx,bond)+cos(q)*r*fall;
  let py=mix(y,yy,bond)+sin(q)*r*fall*(.44+.56*abs(sin(plane)));
  let col=i%8?i%5?ice:teal:ivory;
  let value=(.16+.75*(1-b)**.77)*alpha*(layer?.83:1);
  if(i%5===0)g(px,py,4+11*d*d,col,value,true);
  else disk(px,py,.57+1.57*d,.57+1.57*d,col,value)
 }
}
function atomVerse(t,vis=1){
 let atom=ramp(t,.46,1.52),second=ramp(t,1.88,2.73),mol=ramp(t,2.66,3.58);
 let ion=ramp(t,3.84,4.69),escape=ramp(t,3.92,5.16);
 let mid=[806-147*ion,369-19*cos(t*1.82)],half=311-151*mol+26*ion;
 let angle=-.15+.22*sin(t*2.14),sep=[half*cos(angle),half*sin(angle)];
 let A=[mid[0]-sep[0]*second,mid[1]-sep[1]*second],B=[mid[0]+sep[0]*(2.4-1.4*second),mid[1]+sep[1]*(2.4-1.4*second)];
 let cloud=atom*vis,rad=253-70*second+14*mol;
 for(let layer of [0,1]){
  if(mol>.001&&layer===0){
   add();
   for(let i=0;i<66;i++){
    let [a,b,d,h]=dust[2131+i];
    let fn=v=>{
     let [x,y]=vec(A,B,v);
     let w=sin(pi*v)*112;
     return [x-w*sin(angle)*sin(v*4+TAU*a+t),y+w*(2*b-1)*cos(4*v+t*2+a*2)]
    };
    drawCurve(fn,45,i%3?teal:ice,.8,d*mol*.32);
    g(...fn(fract(a+t*.47)),8,teal,.72*mol,true)
   }
  }
  for(let j=0;j<2;j++){
   if(j&&second<.002)continue;
   let pos=j?B:A;
   if(cloud>.001)orbitalMist(t+.8*j,pos,j?A:B,rad,mol,cloud*(j?second:1)*(1-.42*ion),layer);
   if(layer)continue;
   let R=(163-116*atom-12*second)*vis*(j?second:1);
   let a=.65+.96*t+j*3.7,dist=R*atom*.89;
   let dx=cos(a)*dist,dy=sin(a)*dist;
   if(R<.02)continue;
   if(atom>.001){
    let approach=(1-atom)*509;
    fermion(t,pos[0]+dx+approach,pos[1]+dy-.23*approach,R*atom,true)
   }
   fermion(t,pos[0]-dx,pos[1]-dy,R,false,1-ramp(t,.5,1.08))
  }
 }
 if(cloud>.001){
  for(let j=0;j<2;j++){
   let a=t*2.55+j*pi+.91,amp=(j?second:1)*cloud;
   let origin=vec(j?B:A,mid,.43*mol),x=origin[0]+rad*.81*cos(a),y=origin[1]+rad*.73*sin(a);
   if(j){
    let s=mix(x,1353,escape),w=mix(y,167,escape)-126*sin(pi*escape);
    let path=v=>[mix(x,s,v),mix(y,w,v)+91*sin(v*pi)];
    add();for(let i=0;i<4;i++)drawCurve(v=>{let [x,y]=path(v);return [x,y+6*i*sin(pi*v)]},46,ice,1.67,.51*ion*(1-.81*escape));
    electronMark(s,w,1+.21*ion,amp);
    if(escape>.2){caption('e',s+40,w-18,ramp(escape,.2,.75),pearl,37);seg(s+52,w-28,s+65,w-28,pearl,ramp(escape,.2,.75),2)};
   }else electronMark(x,y,1.05,amp)
  }
 }
 // A packet deposits energy, one electron leaves the shared cloud.
 if(t>=3.53){
  let p=ramp(t,3.53,3.96),fn=v=>[83+v*718,115+225*v+18*sin(64*v-t*21)];
  add();drawCurve(fn,164,ivory,2.22,1-escape,max(0,p-.47),p);
  f(...fn(p),63,pearl,1-escape);
  wave(...mid,321,t-3.96,pearl,.94)
 }
 let stages=[[.0,.74,'中子   n⁰'],[.74,2.74,'原子   D'],[2.74,4.12,'分子   D₂'],[4.12,5.66,'分子离子   D₂⁺']];
 for(let [a,b,label] of stages)quantumLabel(800,678,label,ivory,ramp(t,a-.115,a+.069)*ramp(t,b+.069,b-.115))
}
function chargeVerse(t){
 // Match the analytic tangent of the incoming light. As the head moves out
 // of frame a second wave of charge travels through the newly written score.
 let phase=.13+2.59/4.21+t/4.21,swirl=ramp(t,.02,2.44),last=ramp(t,1.38,2.68);
 let fn=q=>[800+(q-.5)*1161-174*last,392+101.7*sin(q*6.1)+swirl*49*sin(8*q-2.7*t)];
 add();haze(798,365,716,'#083c81',.41*swirl,.55);
 let lead=min(1.38,phase);
 flight(c,fn,lead,pale,108,.47,1);
 for(let j=0;j<88;j++){
  let q=j/61;if(q>lead)break;
  let [x,y]=fn(q);
  if(x>1650)continue;
  let gap=184.5*ramp(lead,q,q+.36)+18*sin((2.59+t)*3+j*.3);
  
  let life=ramp(lead-q,0,.23);
  let offset=swirl*life*(43*sin(q*9+t*2.26)+74*cos(q*5+2.77*t));
  let pulse=bell(1.22*t-2*q-.39,.22);
  let a=[x+offset,y-gap+11*swirl*cos(j*.51+6*t)],b=[x-.54*offset,y+gap];
  let path=v=>[mix(a[0],b[0],v)+swirl*life*65*sin(pi*v)*sin(v*5.8+t*2.91+q*11),mix(a[1],b[1],v)];
  drawCurve(path,22,cyan,1.09,.38*(1-.61*swirl));
  if(swirl>.001){
   let v=fract(.7*t+j*.043);
   g(...path(v),13,ivory,life*.74*swirl,true)
  }
  g(...a,28+11*pulse,cyan,.88,true);g(...b,31+9*pulse,red,.97,true);
  if(j%9===0&&life*swirl>.001){
   electronMark(...a,1.06,life*swirl);
   over();disk(...b,16.7,16.7,'#8c173b',life*swirl);arc(...b,17,17,0,TAU,coral,life*swirl,1.91);
   for(let s of [0,1])seg(b[0]-s*9,b[1]-(1-s)*9,b[0]+s*9,b[1]+(1-s)*9,ivory,life*swirl,3.22)
   add()
  }
 }
 for(let i=-2;i<=2;i++){
  let path=v=>{let [x,y]=fn(v);return [x,y+11*i*sin(pi*v)]};
  drawCurve(path,105,i===0?pearl:teal,1.18,.53*swirl,0,min(lead,1.4));
  for(let n=0;n<13;n++){
   let v=fract(.48*t+n/13+i*.009)*lead;
   g(...path(v),17,pearl,swirl*.8,true);
   if(!i&&n%3===0)music(t,...path(v),.63*swirl,ivory)
  }
 }
}
