// Leaf canopy, surface detail and continuous descent into the microcosm.
const jade='#89ffa9',lime='#d1ff76',spring='#28ec93';
function moteLife(t,x,y,r,col,seed=1,focus=1){
 at(x,y,1,.56*t+.93*seed);add();
 let n=3+seed%5,wide=.54+.29*cos(seed);
 haze(0,0,r*1.94,col,.24*focus);
 for(let j=0;j<n;j++){
  let a=j*TAU/n+.17*cos(1.61*t+j),h=r*(.65+.24*sin(j*43+t));
  let px=h*cos(a),py=h*sin(a);
  disk(px,py,h*.75,h*wide*.76,col,.17*focus,a);
  g(px,py,.36*r+4,col,focus*.83,true)
 }
 for(let i=0;i<2;i++)arc(0,0,r*(1+.12*i),r*.97,-2.1+i*2,.8+i*2,col,.57*focus,1.21);
 g(0,0,r*.97,ivory,.78*focus,true);c.restore()
}
// Folded leaflets with a central spine, side ribs and moving shadows.
function frond(t,x,y,turn,length,width,key,detail=0){
 at(x,y,1,turn);
 const spine=v=>[length*v,41*sin(pi*v)+v*v*26*sin(t*.48+key)];
 over();ribbon(spine,v=>length*.0083*(1-.75*v),linear(0,0,length,0,'#0d3726','#98e360','#e6ffab'),1,57,jade);
 let n=detail?21:15;
 for(let j=n;j>=1;j--)for(let side of [-1,1]){
  let v=(j-.52+.17*side)/n,[xx,yy]=spine(v),len=width*(.11+.88*sin(pi*(.06+.89*v))**.66)*(.83+.24*rand(j+key));
  let a=side*(1.44-.86*v+.049*cos(t+j))+.13*cos(pi*v);
  at(xx,yy,len,a);
  let w=(detail?.134:.151)*side*(.7+.26*sin(4*v+t*.44+key));
  let mid=u=>[u,w*(.6*u-.83*sin(pi*u))],loc=(u,d)=>[u,mid(u)[1]+w*d*max(0,sin(pi*u))**.67*(1.32-.54*u)*(.94+.047*sin(84*u))];
  for(let k of [-1,1]){
   let pts=[];
   for(let i=0;i<=32;i++)pts.push(loc(i/32,k));
   for(let i=18;i>=0;i--)pts.push(mid(i/18));
   over();let hot=k*side<0;
   let sun=detail&&(j+side)%4===0;
   poly(pts,linear(0,0,1,.1,hot?'#063b26':'#052418',hot?'#168452':'#0b5533',hot?(sun?'#9dd756':'#46ad49'):'#369044',hot?'#c1ff9c':'#8ad350'),1,'#88f488',.0021);
   if(detail)for(let h=1;h<18;h++){
    let l=.047*h;
    drawCurve(q=>loc(l+.12*q,q*k),6,k===1?'#bef184':'#033826',.0026,.48)
   }
  }
  add();drawCurve(mid,20,lime,.004,.59);
  if(detail)for(let h=0;h<12;h++){
   let [b,r,z]=dust[27*j+h];disk(...loc(b,2*r-1),.003*z,.003*z,lime,.41)
  }
  c.restore()
 }
 c.restore()
}
function greenFog(t){
 if(!plate(13,t)){
  bg('#053b25','#0c5939','#00362c','#041d20');add();
  haze(978,185,688,lime,.44);
  for(let i=0;i<129;i++){let [a,b,h,d]=dust[201+i];g(1600*a,664*b,11+91*h,spring,.4*d)}
 }
}
// The camera follows one illuminated vein. The same moving field is used on
// both sides of the cut, keeping the transition in register when scrubbing.
function closeForest(t){
 bg('#092440','#052939','#020f23');
 plate(13,t,undefined,0,0,0,.29);
 add();haze(1150,113,587,'#95dfff',.47);haze(420,504,518,'#036f83',.28);
 let go=ramp(t,.73,2.94),zoom=1+.13*t+9*go**3;
 let turn=-.72,focus=.575,fy=41*sin(pi*focus)+focus**2*26*sin(t*.48+12);
 let x=322+1099*focus*cos(turn)-fy*sin(turn),y=757+1099*focus*sin(turn)+fy*cos(turn);
 at(800,386,zoom);c.translate(-x,-y);
 frond(t,322,757,turn,1099,231,12,true);
 add();let lead=mix(.24,focus,ramp(t,-.24,1.47));
 for(let i=0;i<63;i++){
  let v=lead-.0017*i,w=41*sin(pi*v)+v*v*26*sin(t*.48+12);
  let q=322+1099*v*cos(turn)-w*sin(turn),h=757+1099*v*sin(turn)+w*cos(turn);
  g(q,h,20/zoom+8,ivory,.31*(1-i/63))
 }
 g(x,y,95/zoom,pearl,.42+.44*sin(t*3)**2,true);c.restore();
 add();
 for(let i=0;i<105;i++){
  let [a,b,d,h]=dust[103+i],z=fract(a+t*.064+.5*go),x=800+(b-.5)*1840*(z+.76),y=405+(d-.5)*940*(z+.66);
  g(x,y,6+59*h**5,z>.5?pearl:jade,.24+.17*sin(3*t+i),h<.72)
 }
 let through=ramp(t,1.4,2.89);
 if(through>.001){
  add();haze(800,386,661,ice,bell(t-2.04,.27)*.55);
  over();rect(0,0,1600,900,'#021426',through);
  if(t>1.71)insideVein(t-2.94);
  if(t>2.67)atomVerse(t-2.94,ramp(t,2.67,2.94))
 }
}
// Rush through successive optical depths. The colour of the fern is
// carried to the rim of the field, leaving room for one neutron.
function insideVein(t){
 let enter=ramp(t,-1.23,-.49),a=enter*(1-ramp(t,.02,.76));
 let cx=806-25*sin(2*t),cy=353+32*sin(3*t),clock=1.35*(t+1.23)**1.64;
 add();haze(cx,cy,641,'#1654bc',.48*a,.84);haze(cx,cy,202,ice,.42*a);
 const proj=(q,r,z)=>[cx+r*cos(q+.055*z),cy+r*.72*sin(q+.055*z)];
 for(let i=0;i<606;i++){
  let [b,r,d,h]=dust[2100+i],v=fract(b+clock*(.216+.198*d)),z=1-v;
  let angle=r*TAU+.32*t,dist=(54+125*h*h)/(.085+z);
  let p=proj(angle,dist,v),q=proj(angle,dist*(1-.28*v*v),v-.3*v*v);
  let strength=a*(.14+.77*d)*ramp(v,.01,.44)*ramp(v,1,.91);
  let col=i%4?i%6?ice:teal:ivory;
  seg(...q,...p,col,strength*.57,.65+2.2*v*v*h);
  g(...p,5+v*v*(11+32*d),col,strength,true)
 }
 for(let i=0;i<27;i++){
  let v=fract(rand(14*i)+clock*.44),r=(48+91*rand(i+18))/(1.04-v);
  let q=i*2.39996+t*.62;
  let f=s=>proj(q+s*(1.86+cos(q)),r*(.88+.25*s),v);
  drawCurve(f,36,i%3?ice:teal,1.18+2*v,.41*a*sin(pi*v));
  g(...f(.97),19,pearl,.55*a*sin(pi*v),true)
 }
}
function leafInside(t){
 bg('#021427','#061635','#010917');field(t,ice,754,.89);add();
 haze(800,371,636,'#17448b',.54,.62);haze(800,367,412,'#0f6588',.26);
 if(t<.76)insideVein(t);
 atomVerse(t)
}
function inLeaf(t){if(t<2.94)closeForest(t);else leafInside(t-2.94)}
