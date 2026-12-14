function ionRun(t){
 let d=t-6.28;
 night(t);add();let shift=367*d;
 for(let j=0;j<7;j++){
  let [a,b,h,e]=dust[271+j],x=1770-((shift+297*j)%2100),y=401+148*cos(j*4),r=61+67*e;
  let q=ramp(857-x,-50,135);
  for(let h=0;h<71;h++){
   let [u,v,e]=dust[h+j*73],a=u*TAU+.79*t,p=v*r*(.89-.26*q);
   g(x+p*cos(a),y+p*.89*sin(a),8+11*e,cyan,.64*e,true)
  }
  moteLife(t,x,y,19+11*q,coral,j);
  let dx=x+q*(88+110*h),dy=y+(j%2?1:-1)*(59+q*242);
  seg(x,y,dx,dy,cyan,.31*q,1.16);g(dx,dy,33,cyan,1,true);
  if(q>0&&q<1)f(x,y,92,gold,.84)
 }
 for(let i=0;i<72;i++){
  let [a,b,d,h]=dust[i+142];
  let fn=v=>[910-1050*v,383+78*cos(t*2.3)+(b-.5)*383*v+46*sin(15*v+5*t+a*2)*v];
  drawCurve(fn,87,i%4?cyan:ivory,.66+d,.31);
  g(...fn(fract(t*.61+a)),14+19*h,teal,.69,true)
 }
 f(917,383+78*cos(t*2.3),144,pearl,.99)
}
function closeBond(t){
 const m=ramp(t,5,6.52);
 at(800,390,1.04+1.73*sin(m*pi*.83),-.37*sin(m*pi));c.translate(-800,-390);
 confined(t);c.restore();
 if(t>6.38)wave(800,390,702,t-6.38,ivory,.81)
}
function splitLife(d){
 let phase=gate(d,9.78,15.7,1.73);
 at(800,388,1+.47*phase,.15*sin(d*2.01)*phase);c.translate(-800,-392);life(d);c.restore()
}
