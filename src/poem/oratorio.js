// The six sources descend from the previous refrain. Each sets off a
// different standing wave in the same water. Their crests grow into the bridge.
function polarChoir(t){
 let open=ramp(t,.12,1.58),breathe=ramp(t,1.04,2.69),span=ramp(t,3.12,5.55);
 if(!plate(20,t)){
  bg('#020822','#154676','#072432','#05192b','#010917');field(t,ice,740,.59);add();
  for(let i=0;i<321;i++){
   let x=i*5,y=247+72*sin(.006*x+t)+53*cos(.012*x-t*1.24);
   seg(x,y,x+39*sin(.003*x),y-229,linear(x,y,x,y-229,teal,'#35128400'),.27*open*(.7+.27*sin(i)),6);
   seg(x,549,x+33,764,linear(x,549,x,764,ice,'#1f6b8a00'),.14,6)
  }
 }
 let folded=(u,layer,phase)=>{
  let a=pi*u,tilt=cos(layer*.17+t*2),lift=sin(layer*.17+t*2);
  let x=136+1328*u+26*sin(a*3+t+phase);
  let y=437+83*sin(3*a+t*2+.58*phase)+35*cos(7*a-1.59*t+phase);
  let r=47+31*sin(4*a+t);
  return [mix(x,136+1328*u,span),mix(y,494-278*sin(a),span)+(lift*sin(4*a+3*t)+tilt*cos(6*a-2*t))*r*(1-.55*span)*sin(a)]
 };
 add();
 // Independent ripples and six families of living light. Follow the paths
 // with the local clock so the formation survives a jump in the soundtrack.
 for(let j=0;j<6;j++){
  let i=[4,2,0,1,3,5][j],co=recallColors[i],from=recallPoint(10.47,i),q=j/5;
  let rootX=192+1216*q,rootY=586+40*cos(j*4);
  let drop=ramp(t,.023*j,.88+.089*j),age=t-.88-.089*j;
  let pos=vec(from,[rootX,rootY],drop);
  pos[1]-=144*sin(drop*pi);
  if(drop<1.0){
   at(...pos,.66*(1-drop));individual(i,t+10.47,t+1.11);c.restore();
   g(...pos,55,co,.93,true);
   for(let k=0;k<37;k++){
    let u=max(0,drop-k*.0036),[x,y]=vec(from,[rootX,rootY],u);
    g(x,y-144*sin(u*pi),14,co,(1-k/37)*.56,true)
   }
   continue
  }
  let local=ramp(age,0,1.53),damp=1-.86*span;
  haze(rootX,rootY,257,co,.29*damp,.19);f(rootX,rootY,118,pearl,.9*bell(age,.21));
  for(let h=0;h<6;h++){
   let v=fract(age*(.33+.017*i)+h/6),rx=v*323*local;
   if(rx>1)arc(rootX,rootY,rx,rx*.174,0,TAU,h%2?co:pearl,(1-v)**2*damp,1.5)
  }
  for(let h=0;h<77;h++){
   let [a,b,d,e]=dust[h+113*i],x=rootX+(a-.5)*131+23*cos(h+4*t),y=rootY+137*b;
   seg(x,y,x+33*d+4,y,co,.36*(1-b)*e*damp,1.7);
   if(e>.73)g(x,y,11,pearl,.39*(1-b)*damp,true)
  }
  // Each current has a characteristic topology: twin jets, piercing filament,
  // overtones, bound pair, a single shaft and a sequence of pulses.
  for(let k=0;k<33;k++){
   let m=k/32,l=TAU*m,loft=[255,188,293,346,234,196][i],baseX=rootX+18*sin(t*1.5+i);
   let path=v=>{
    let turn=l+v*(7+i)+t*2.4,loop=sin(v*pi);
    let a=17+57*loop;
    let dx=[
     a*sin(l+5*v-2*t)*cos(8*v-3*t),
     (k<16?1:-1)*(22+39*loop)*sin(v*5+.81*t)+16*sin(turn),
     67*loop*sin(v*4+1.4*t)+m*31+11*cos(turn),
     11*cos(turn)+5*sin(l)*v,
     (k<16?1:-1)*81*sin(v*3.9)*sin(2.1*t+v)+17*cos(turn),
     41*sin(v*9-t*4+l*.52)*loop+29*sin(l)
    ][i];
    let h=loft*(.87+.119*sin(3*t+i*5)+.066*cos(l));
    let x=baseX+dx,y=rootY-v*h+19*sin(l+v*5)*loop;
    return vec([x,y],folded(q*.83333+.08333+(v-.5)/6,k,.83*i),span)
   };
   let alpha=(1-.65*span)*.34*local*(.74+.26*cos(k));
   drawCurve(path,45,k%8?co:pearl,.88,alpha,0,local);
   for(let n=0;n<3;n++){
    let u=fract(.39*t+.24*dust[61*i+k][1]+n/3);
    g(...path(u*local),6+7*rand(k+n),k%5?co:pearl,(.48+.26*sin(5*t+u*9))*local*(1-.79*span),true)
   }
   if(k%3===0)g(...path(local),16,co,.67*local*(1-.78*span),true)
  }
 }
 // The moving waveform gathers into the exact profile of the next span.
 if(breathe>.01)for(let j=0;j<48;j++){
  let fn=v=>folded(v,j,.094*j);
  let co=[teal,cyan,ivory,'#b0a3ff','#ff989e',pearl][Math.floor(j/8)];
  let begin=.5-.5*breathe,end=1-begin;
  drawCurve(fn,112,co,j%7?.94:1.5,(.17-.064*span)*breathe,begin,end);
  for(let i=0;i<17;i++){
   let v=fract(.216*t+i/17+j*.0027);
   g(...fn(mix(begin,end,v)),5+8*rand(17*j+i),co,(.31+.31*span)*breathe,true)
  }
 }
 for(let i=0;i<241;i++){
  let [a,b,d,h]=dust[713+i],v=fract(.19*t*h+a),x=1600*b,y=637-572*v;
  g(x,y,3+17*d**4,i%3?teal:pearl,.7*h*open*sin(pi*v),true)
 }
 f(800,216,114,pearl,.79*span);wave(800,216,556,t-4.78,teal,.81)
}
