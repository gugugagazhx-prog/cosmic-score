// Life is a visual analogy, reflected in one recurring pulse, across three scales.
function breathe(t){
 let p=fract(t*.84);
 return bell(p-.23,.09)+.58*bell(p-.45,.08)
}
function deer(t,x,y,k){
 at(x,y,k);
 for(let i=0;i<4;i++){
  let a=sin(4*t+i*pi+.8*(i>1)),h=i>1?29:-32;
  thread(v=>[h+v*(16*a-8)+sin(pi*v)*(i>1?8:-5),-60+v*(60-9*max(0,a))],teal,4.3,i%2?11:13)
 }
 etch('M-55 -79L-74 -96 Q-69 -76 -53 -67Q-53 -44 3 -47L39 -45 Q58 -60 62 -114L79 -135 58 -145 41 -106 Q25 -76 -18 -82Z',teal,2.8);
 for(let i=0;i<9;i++)disk(33-i*9,-68+6*cos(i*9),2,2,ivory);
 at(59,-130,1,.12*sin(t*3));
 shape('M-12 4L-27 -31 -5 -17 Q13 -20 32 -4L34 4 10 7 0 18Z','#174363',1,teal,2);
 disk(8,-6,3,3,ivory);
 for(let i=0;i<2;i++){
  at(-8,-11,i?.86:1,.25-i*.45);
  let fn=v=>[-16*v-46*sin(v*2.41),-82*v];
  drawCurve(fn,45,gold,3.39,.99);
  for(let j=0;j<5;j++){
   let [x,y]=fn(.2+j*.15);drawCurve(v=>[x+(j%2?22:-20)*v,y-36*v**1.41],21,ivory,2,.97);
   g(x+(j%2?22:-20),y-36,12,gold,.88,true)
  }c.restore()
 }
 c.restore();c.restore()
}
function sunSong(t,x,y,r){
 at(x,y,r/101);let pulse=breathe(t);
 add();haze(0,0,377,'#ee4b12',.63+.13*pulse);
 for(let j=0;j<89;j++){
  let a=j*TAU/89+t*.17,w=1+rand(73+j)*1.32;
  let fn=v=>{let h=a+.32*v,rr=92+(18+47*rand(j)+39*pulse)*sin(v*pi)*(.78+.24*sin(8*v+3*t+j));return [cos(h)*rr,sin(h)*rr]};
  drawCurve(fn,27,j%4?coral:gold,w,.82);
  g(...fn(fract(t*.61+j*.073)),17,gold,.8,true)
 }
 over();disk(0,0,100,100,linear(0,-91,0,102,'#fff4a2','#f88c37','#ad2027'));
 add();for(let i=0;i<700;i++){
  let [a,b,d,e]=dust[i],r=99*sqrt(b),q=a*TAU+.48*sin(t+r*.11);
  g(r*cos(q),r*sin(q),3+11*e,gold,d*.66)
 }
 arc(0,0,101,101,0,TAU,pale,1,4);
 c.restore()
}
function heartbeat(t){
 let dy=16*cos(1.79*t);
 greenFog(t+5.23);field(t);
 add();let p=breathe(t);
 for(let i=0;i<62;i++){
  let fn=v=>[v*1690-31,321-84*sin(v*5+t*.35)+39*cos(15*v+t+i*.046)+119*sin(i*.04+3*v)*sin(v*pi)];
  drawCurve(fn,146,i%3?cyan:vio,1.24,.185);
  for(let j=0;j<9;j++)g(...fn(fract(t*.17+i*.21+j*.112)),9,i%3?cyan:pale,.81,true)
 }
 sunSong(t,1174+32*cos(1.02*t),228+dy,114);
 // The planet is one singing character in the sky, never a stand-in for the two worlds.
 at(833+sin(t*1.77)*68,193-21*cos(t),1,-.27);
 arc(0,0,129,26,pi,TAU,teal,1,9);over();disk(0,0,69,69,linear(-30,-66,33,50,'#ffd59d','#437a96','#10142a'));
 for(let i=-5;i<=5;i++){let y=i*11,x=sqrt(69**2-y*y);drawCurve(v=>[-x+2*x*v,y+6*sin(pi*v)+3*sin(6*v+t)],40,pearl,.98,.46)}
 add();arc(0,0,130,26,0,pi,ivory,.86,7);g(84,19,31,ivory,.88,true);
 c.restore();
 over();
 for(let i=0;i<3;i++){
  let fn=v=>[1604*v,535+65*i+46*cos(9*v+i*3)+31*sin(v*18+3*i)+7*sin(v*89)];
  poly(Array.from({length:221},(_,j)=>fn(j/220)).concat([[1604,903],[0,903]]),['#10213b','#081632','#030e1b'][i],.98,'#45708c',1)
 }
 let base=v=>[v*1600,642+19*cos(v*13)];
 poly(Array.from({length:171},(_,j)=>base(j/170)).concat([[1600,921],[0,921]]),deep,1,teal,1.63);
 frond(t,332,849,-.63,717,119,15);frond(t,1661,756,3.75,493,137,6);
 deer(t,1089+26*t,624,1.07);
 add();densitySeed(341,356,1.43,t);for(let j=0;j<5;j++){
  let q=t*.89+j*1.26;moteLife(t+j,326+218*cos(q),378+193*sin(q),20+5*p,j%2?lime:cyan,j)
 }
 for(let j=0;j<70;j++){
  let [a,b,d]=dust[1578+j];g(78+1496*a,587+176*(b-.5)+31*sin(t*3+j),4+26*d,ivory,.54,true)
 }
 let signal=v=>[v*1600,683+5*sin(v*56+t)-52*bell(fract(v*5-t*.84)-.32,.058)+24*bell(fract(v*5-t*.84)-.39,.037)];
 drawCurve(signal,582,gold,2.4,.94);haze(800,681,725,gold,.24*p,.06)
}
