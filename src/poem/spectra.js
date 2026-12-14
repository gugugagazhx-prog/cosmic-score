// Interpolate the animated keys of each Blender drape, rotating about the vertical axis.
// Front-facing folds are stroked separately, leaving the underside translucent.
function silk(id,t,a,power=1){
 const [N,M,keys]=spectralData[id],v=fract(t*.31)*4,b=v|0,k=ease(v-b);
 const cloak=id==='ghost',cap=id==='hat',palette=cloak?['#c7fffd','#66e8ff','#9d8aff']:cap?['#fff2ad','#ffcc64','#f48738']:['#cbffff','#24d8ff','#397de4'];
 const p=keys[b].map(([x,y,z],i)=>{
  let q=keys[(b+1)%4][i];x=mix(x,q[0],k);y=mix(y,q[1],k);z=mix(z,q[2],k);
  const d=z*cos(a)-x*sin(a),zoom=1/(1+d/1110);
  return [(x*cos(a)+z*sin(a))*zoom,(y+d*(cap?.14:.037))*zoom,d]
 });
 const xy=(i,j)=>p[(i+N)%N+j*N].slice(0,2);
 let columns=[];
 for(let i=0;i<N;i++){
  let side=[[],[]],lit=0;
  for(let j=0;j<=M;j++){
   side[0].push(xy(i,j));side[1].unshift(xy(i+1,j));lit+=p[i+j*N][2]/(M+1)
  }
  columns.push([side[0].concat(side[1]),lit,i])
 }
 columns.sort((a,b)=>b[1]-a[1]);
 over();
 for(let [outline,z,i] of columns){
  let lit=.5+.5*cos(2.3*i+.88*t),front=clamp(.48-z/160);
  let color=cloak?['#145578','#2992a5','#51bfd2','#70c8dd']:['#020e21','#033552','#0b4559','#155472'];
  poly(outline,cap?'#061729':color[clamp(Math.floor(lit*3.79),0,3)],(cap?.94:cloak?.33+front*.21:.83)*power)
 }
 add();
 for(let i=0;i<N;i++){
  let [u1,v1,z]=p[i+Math.floor(M*.46)*N],lit=clamp(.65-z/157),bright=(.3+.64*cos(2.81*i+t)**4)*power;
  let e=(cap?1:2+(i%2)),l=i%5===0;
  for(let h=0;h<e;h++){
   let f0=h/e,path0=new Path2D(),last;
   for(let j=0;j<=M;j++){
    let q=i+j*N,next=(i+1)%N+j*N;
    let X=mix(p[q][0],p[next][0],f0),Y=mix(p[q][1],p[next][1],f0);
    if(j===0)path0.moveTo(X,Y);else path0.lineTo(X,Y);
    if(j>0&&(i+j+h)%7===0)g(X,Y,j===M?16:5+4*lit,palette[j===M?0:1],power*(.15+.54*lit),true);
    last=[X,Y]
   }
   shape(path0,null,bright*(.19+.8*lit),palette[l?0:i%3?1:2],h?.67:l?2.1:1.11);
   if(!cap&&i%2===0){
    let [x,y]=last,r=rand(i),fn=q=>[x-(45+162*r)*q,y+q*(19+43*cos(i))+q*sin(q*8+t*3+i)*22];
    drawCurve(fn,22,palette[i%3?1:2],.84,power*.43);
    g(...fn(fract(r+t*.62)),11,palette[0],power*.65,true)
   }
  }
 }
 for(let j=0;j<=M;j++){
  if(j%3&&j!==M&&!cap)continue;
  let pts=new Path2D();
  for(let i=0;i<=N;i++)i?pts.lineTo(...xy(i,j)):pts.moveTo(...xy(i,j));
  shape(pts,null,power*(j===M?.76:cap?.3:.125),palette[j===M?0:1],j===M?2:1)
 }
}
function vaporTrain(t,col0,col1,span,depth,count=63){
 add();
 for(let i=0;i<count;i++){
  let [a,b,d,e]=dust[i+1107];
  const trace=v=>[-span*v-17,depth*(b-.5)*(v+.2)+sin(v*8+t*1.97+d)*v*62+35*sin(v*12+e*1.6-t*2.71)+42*v];
  drawCurve(trace,71,i%7?col0:col1,.65+1.61*d,(.14+.26*e)*(1-a*.58),0,.39+.61*b);
  for(let l=0;l<9;l++){
   let q=fract(t*(.39+.29*e)+l/9+a);
   g(...trace(q),2+12*d,i%3?col0:col1,(1-q)*.87,true)
  }
 }
}
function spirit(t,x,y,r){
 at(x,y,r,.16+.042*cos(t*1.87));
 vaporTrain(t,cyan,'#af92ff',700,270);
 add();haze(0,0,313,'#147492',.48);
 silk('ghost',t,.1+.19*cos(t*1.35));
 // A hood of negative space with one itinerant point of light.
 over();at(37,-79,1,-.08);
 const loop='M-14 -68 C-59 -40 -47 22 -33 46 Q-15 69 -23 96 Q-8 76 16 60 C62 33 51 -38 -14 -68Z';
 shape(loop,linear(0,-51,0,90,'#031c39','#113f67','#104c6b00'),.95,'#a9ffff',1.9);
 for(let i=0;i<21;i++){
  let q=i/20;
  drawCurve(v=>[bez(-15-q*26,-114+182*q,-51+158*q,-73+52*q,v),-75+199*v],36,i%2?cyan:pearl,.96,.22)
 }
 add();f(9,-3+7*cos(3*t),99,pearl,.93);c.restore();
 for(let k of [-1,1]){
  for(let i=0;i<9;i++){
   let fn=v=>[31+k*(33+35*sin(v*3.13)+i*2)-202*v**3,-98+299*v+27*sin(5*v+t+i*.14)*v];
   drawCurve(fn,53,i%3?teal:pearl,1.2,.49);
   g(...fn(fract(t*.54+i/9)),10,ivory,.68,true)
  }
 }
 for(let i=0;i<323;i++){
  let [a,b,d,e]=dust[136+i],k=fract(a+t*.36),xx=13-318*k*k+(b-.5)*(101+213*k),yy=-179+418*k;
  g(xx,yy,5+d*14,i%5?cyan:pale,e*(1-k)*.97,true)
 }
 c.restore()
}
function ghostPass(t){
 const exit=ramp(t,4.07,5.7),out=ramp(t,8.25,10.55);
 let x=345+t*99+21*sin(2*t),y=369+99*sin(t*1.33),s=1.16-.46*ramp(t,1.26,4.56);
 if(exit<1){
  bg('#020b1f','#0b4059','#092e42','#050c1b');field(t);
  crags(t*4.32,false);over();
  for(let j=0;j<83;j++){
   let fn=v=>[1650*v-20,447+4.64*j+17*sin(17*v+T+j*.14)+3*sin(72*v+1.6*T)+37*cos(6*v-T)];
   drawCurve(fn,158,j%4?'#051931':'#489fac',j%4?7:1.18,.71)
  }
  vapor(t,413,'#82bade',.25,161);
  add();g(x,y,558,'#369fca',.29);f(140-t*97,214,170,gold,.81);
 }
 if(exit>0){
  if(exit<1){over();rect(-marginX,-marginY,1600+marginX*2,900+marginY*2,deep,exit)}
  at(800,391,exit,-.27);
  for(let i=0;i<2452;i++){
    let [a,b,d,e,h]=dust[i],px=fract(a-.063*t)*2250-1125,py=(b-.5)*(315+491*h)+89*cos(px*.007+t+e);
    if(i%39===0)f(px,py,23+48*d,ivory,e*.8);
    else g(px,py,2+16*d,i%7?blue:pale,e*.87,true)
  }
  for(let j=0;j<53;j++){
   let [a,b,d]=dust[2812+j];drawCurve(v=>[-1140+2290*v,177*sin(7*v+1.14*b+t*.33)+134*cos(19*v+1.28*a)],129,j%4?blue:gold,.71,.29*d)
  }
  c.restore();
  let k=ramp(t,4.24,10.54);
  x=mix(x,848+290*k+632*out,exit);y=mix(y,377+111*sin(1.32*t)-109*out,exit);s=mix(s,1.08-.74*out,exit);
  add();
  for(let i=0;i<700;i++){
   let [a,b,d,e]=dust[130+i],z=fract(a+t*.31),xx=1040-1633*z+(d-.5)*740,yy=387+(b-.5)*981;
   seg(xx,yy,xx+154*z**4,yy-26*z**4,i%4?blue:pearl,.11+.41*e,1.23)
  }
 }
 spirit(t,x,y,s*.56);
 if(exit<1){over();vapor(t*3,519,'#8fe3ef',.17*(1-exit),87)}
}
