// Two scales travel inside the loops and meet at the brush point.
function inkGalaxy(t,x,y,z,alpha,phi=-.32){
 if(alpha<.01)return;
 at(x,y,z,phi);over();
 for(let k=0;k<5;k++){
  let orbit=v=>{let q=k*TAU/5+6.8*v+t*.45;return [v*231*cos(q),v*109*sin(q)]};
  for(let j=0;j<9;j++){
   let path=v=>{let [x1,y1]=orbit(v);return [x1+12*sin(v*19+j),y1+13*cos(v*14+j*3)]};
   drawCurve(path,97,k%2?ochre:'#154957',.77,alpha*.36)
  }
 }
 for(let i=0;i<1833;i++){
  let [a,b,d,e,h]=dust[1601+i],v=pow(a,.67),q=i%5*TAU/5+6.8*v+t*.45+(d-.5)*.59;
  let xx=v*231*cos(q)+(b-.5)*62,yy=v*109*sin(q)+(e-.5)*33;
  samp(xx,yy,.65+h*2.93,i%7?ink:vermilion,alpha*(.36+.61*d))
 }
 for(let j=0;j<76;j++){
  let [a,b,d]=dust[341+j],x=(a-.5)*514,y=(b-.5)*215;
  seg(x-4*d,y,x+4*d,y,ink,alpha*.82,1.3);seg(x,y-6*d,x,y+6*d,ochre,alpha*.95,1.3)
 }
 disk(0,0,13,7,vermilion,alpha);c.restore()
}
function inkNetwork(t,x,y,size,power){
 at(x,y,size,.26*sin(.59*t));over();
 let p=[[0,0]];
 for(let k=1;k<49;k++){
  let q=k*2.39996+.16*t,r=140*sqrt(k/48)+21*sin(t+k);
  let x=r*cos(q)*1.38,y=r*sin(q)*.91;
  for(let j=0;j<k;j++){
   if(norm(p[j][0]-x,p[j][1]-y)<79)seg(...p[j],x,y,j%3?ink:ochre,.4*power,1.54)
  }
  p.push([x,y]);let d=2+6*rand(k*23);disk(x,y,d,d,k%5?'#095663':vermilion,power)
 }
 for(let j=0;j<3;j++)arc(0,0,98,42,0,TAU,ink,power,3,t*.81+j*pi/3);
 disk(0,0,16,16,vermilion,power);c.restore()
}
function folded(t){
 let a=1-ramp(t,4.92,5.94);
 if(a<.01)return;
 let k=ramp(t,-.2,1.47);
 let x=ramp(t,4.17,5.93);
 const p=1-.92*x;
 inkNetwork(t,800-311*(1-x),394, (.56+.15*k)*p,k*a);
 inkGalaxy(t,800+311*(1-x),399,(.48+.21*k)*p,k*a);
 for(let i=0;i<121;i++){
  let [r,b,d,h]=dust[578+i],s=i%2?1:-1,q=fract(t*.39+b);
  let [x0,y0]=eightPoint(s,q,t,17+57*d);
  disk(x0,y0,1+3*h,1+d,s<0?vermilion:ink,a*h*.83,q*TAU)
 }
}
function woven(t){
 let q=ramp(t,0,2.61);
 night(t);plate(20,t+5.56,undefined,0,0,0,1-ramp(t,0,1.86));add();
 for(let j=0;j<64;j++){
  let [a,b,d,e]=dust[310+j];
  let path=v=>[136+1328*v,494-278*sin(pi*v)+(b-.5)*139*sin(2*pi*v)+72*cos(9*v+2*a+t)*sin(v*pi)*(1-q)];
  let col=j%2?gold:teal;
  drawCurve(path,106,col,1.15,.47,j%2?1:0,j%2?1-q*.58:q*.58);
   if(t<1.44)drawCurve(v=>[136+1328*v,494-278*sin(pi*v)+(b-.5)*66*sin(pi*v)],92,col,1.14,.135*ramp(t,1.44,.01));
  let u=fract(t*.36+a);g(...path((j%2?u:1-u)),18,col,.81,true)
 }
 densitySeed(149,492,1.01,t);at(1451,493,.92);detectorArray(t,.44,0,0,.47);c.restore();
 if(q>.5){
  for(let j=0;j<38;j++){
   let v=(1+j)/39,x=136+1328*v;
   seg(x,494-278*sin(pi*v),x,511,teal,ramp(q,.5,1)*.63,1.38)
  }
  seg(136,514,1464,514,ivory,ramp(q,.5,1)*.87,2);
  wave(799,220,419,t-1.87,ivory,.83)
 }
}
function galaSeal(t){
 night(t);let p=ramp(t,0,3.8);
 add();haze(794,326,690,'#223761',.72);
 for(let j=0;j<3;j++){
  let cx=248+543*j;
  for(let i=0;i<185;i++){
   let [a,b,h,d]=dust[1534+i],r=fract(t*.32-.22*j+.09*b),q=TAU*a;
   let x=cx+r*(86+183*h)*cos(q),y=175+95*cos(j*3)+r*(95+136*h)*sin(q)+219*r*r;
   seg(x,y,x-13*r*cos(q),y-13*r*sin(q)-14*r,j===1?teal:gold,.84*(1-r),1.89);
   g(x,y,11+20*d,j===1?cyan:gold,.83*(1-r),true)
  }
 }
 nightSea(t,605,teal);over();haze(803,429,635,'#041020',.96,.31);
 caption('宇 宙 以 万 族 为 名',800,371,.99,ivory,88);
 caption('相 逢 共 落 笔       宇 宙 诗 无 穷',800,478,p,teal,35)
}
