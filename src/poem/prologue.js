// A motionless black first beat. Everything opens around the first spectral line.
function front(t){
 bg('#000','#000');
 const slow=4.31+.47*sin(.24*t);
 c.save();c.translate(423,38);c.scale(.88,.9);
 if(!plate(1,slow)){
  add();haze(800,386,522,blue,.27,.38);field(t,pearl,685,.65);f(800,381,114,gold,.83)
 }
 c.restore();over();
 rect(413,32,880,836,linear(413,0,1241,0,'#000000','#000000a0','#00000000'));
 rect(-marginX,-marginY,1600+2*marginX,900+2*marginY,linear(0,23,0,854,'#000000','#00000000','#00000000','#000000'))
}
function prologue(d,short){
 const t=short?d*1.115:d;
 bg('#000','#000');
 if(t<=.64)return;
 let first=ramp(t,.64,2.63),sweep=ramp(t,6.38,10.96);
 const px=804,py=435-72*ramp(t,2.,4.);
 if(!plate(1,t)){
  add();
  let pace=ramp(t,1.51,5.75);
  for(let i=0;i<325;i++){
   let [a,b,q,h,e]=dust[i+80],phi=TAU*a+.064*t,rr=1240*b**1.37+632*sweep;
   let x=px+rr*cos(phi),y=py+rr*(.21+sweep*.47)*sin(phi)-83*sin(2.57*b)*cos(phi)+15*cos(q*13+t*.56);
   let k=pace*(1-sweep*.3);
   haze(x,y,53+355*e,x<px?'#137cd0':'#cc6938',k*h*.14,.26+.54*q)
  }
  for(let j=0;j<44;j++){
   let spread=(j-21.5)*.88;
   let fn=v=>[v*1620-10,py+2*sin(v*21+t)+spread*(1+6*sweep)*sin(v*7+spread*.036+t*.27)];
   drawCurve(fn,105,j%4?gold:pearl,.97,.15*first*(1-sweep))
  }
  haze(px,py,365,ivory,.23*first,.29);
  f(px,py,(35+157*first)*(1-sweep),ivory,first)
 }
 add();
 for(let j=0;j<1721;j++){
  let [a,b,q,h,e]=dust[j+3],p=fract(b-.026*t-.41*sweep);
  let u=TAU*a+.044*t+.13*sweep,rr=(31+924*q)*(.23+.63*first)/(p+.38);
  let x=px+rr*cos(u),y=py+.64*rr*sin(u),v=first*gate(p,0,1,.18);
  if(x<-15||x>1610||y<-15||y>912)continue;
  let motion=.002+.078*sweep*sweep;
  seg(x,y,x+(x-px)*motion,y+(y-py)*motion,h>.23?pearl:gold,(.23+.59*h)*v,.4+1.41*e);
  if(j%15===0)g(x,y,6+17*h,pearl,.69*v,true)
 }
 let reveal=ramp(t,2.38,4.93),vanish=ramp(t,6.34,7.89);
 if(reveal>0&&vanish<1){
  over();haze(800,542,654,'#020612',.84*reveal*(1-vanish),.16);
  let title='宇宙以万族为名';
  c.font='500 87px "STKaiti","KaiTi","FangSong","SimSun",serif';
  c.textAlign='center';c.textBaseline='middle';
  for(let j=0;j<title.length;j++){
   let q=j-3,k=ramp(t,2.38+.25*abs(q),3.88+.34*abs(q))*(1-vanish);
   let x=800+q*(93+33*reveal+43*vanish),y=533-11*reveal;
   c.globalAlpha=k;c.fillStyle=linear(0,y-42,0,y+42,'#ffdf9a','#fffbef','#c49c6d');
   c.fillText(title[j],x,y);
   if(k>0&&k<.92){add();g(x,y,144,ivory,k*(1-k)*.88);over()}
  }
 }
}
// Local impulses use the measured onsets of the existing soundtrack. UI and lyrics stay stationary.
function hits(id,d,short){
 if(reduced)return [];
 let events={
  intro:[[6.6/(short?1.115:1),3.9,805,367],[7.94/(short?1.115:1),5,802,381]],
  photon:[[2.78,2.5,1201,297]],charge:[[2.8,2.65,857,451]],
  muon:[[9.77,8.4,800,646]],
  quick:[[3.49,8.7,801,627]],
  lovers:[[5.36,7.5,800,386]],two:[[2.43,6.2,800,391]],
  language:[[8.94,4.8,832,586],[12.73,2.8,806,422],[16.85,2.6,394,393],[18.48,4.6,824,364],[19.94,5,1209,444]],
  voice:[[8.8,4.8,832,586],[11.33,3.4,804,422],[13.82,3.5,824,364]],
  bridge:[[1.91,6.1,800,392]],pen:[[6.73,3.7,800,383]]
 }[id]||[];
 return events.filter(e=>d>=e[0]&&d-e[0]<.69)
}
function reactToPulse(id,d,short){
 for(let [at,p,x,y] of hits(id,d,short)){
  let a=d-at,imp=p*exp(-8.71*a),z=1+.0037*imp*(.74+.26*cos(a*26));
  c.translate(800+imp*(sin(119*a)+.23*cos(70*a)),450+imp*cos(88*a));
  if(id!=='muon')c.rotate(.00048*imp*sin(59*a));c.scale(z,z);c.translate(-800,-450)
 }
}
function lensEvent(id,d,short){
 for(let [at,p,x,y] of hits(id,d,short)){
  let a=d-at,k=(1-ramp(a,.02,.58)),r=119+1473*a;
  add();haze(x,y,402,ivory,.022*p*k**3,.25);
  if(p<4)continue;
  for(let i=0;i<8;i++){
   arc(x,y,r+3*i,(r+i*3)*.63,-2.8+.06*i,2.84-.084*i,i%3?cyan:gold,.019*p*k,1.34+i*.36)
  }
  for(let j=0;j<134;j++){
   let [b,h,q,z]=dust[239+j],phi=b*TAU,rr=(45+a*1742)*(.31+q);
   let xx=x+rr*cos(phi),yy=y+rr*.54*sin(phi);
   seg(xx,yy,xx+28*z*cos(phi),yy+14*z*sin(phi),j%5?pearl:gold,h*k,.84+1.8*q)
  }
 }
}
function nightSea(t,h=606,col=teal){
 add();haze(775,h,956,'#146699',.27,.21);
 for(let i=0;i<1394;i++){
  let [a,b,d,e,s]=dust[i+481],x=fract(a+t*.014*(.3+e))*1621-10,y=h+b*b*256+5*sin(x*.015+t*1.61+e)+2*cos(42*a+t*2);
  let glint=bell(x-886+127*sin(y*.13),171);
  seg(x,y,x+2+e*(11+19*b),y+.77*sin(i+t),glint>.5?ivory:col,(.13+.57*d)*(.4+glint*.58)*(1-b),.58+e*2)
 }
}
function filaments(t,path,n,w,col,energy=.72,mode=0){
 add();
 for(let j=0;j<n;j++){
  let [a,b,z,e]=dust[816+j],fn=v=>{let [x,y]=path(v);return [x,y+w*(a-.5)*sin(pi*v)*(1+.38*sin(v*14-2*t+b*4))+w*.095*sin(v*22+j*.61+t*3)]};
  drawCurve(fn,76,j%7?col:ivory,.5+z*1.07,energy*(.09+.24*e));
  for(let l=0;l<7;l++){
   let q=fract(a+t*.23*(.49+z)+l/7),pt=fn(mode?1-q:q);
   g(...pt,4+14*b,j%5?col:pale,energy*e,true)
  }
 }
}
function etch(path,co,w=1,p=1){
 over();shape(path,linear(-50,-112,39,135,'#174462','#042238','#020917'),p,co,w);
 add();shape(path,null,p*.16,co,w*4.9)
}
