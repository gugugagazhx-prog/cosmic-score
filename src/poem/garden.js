// Petal ribs are sampled from the same moving surface in both channels.
function blossom(t,x,y,scale=1,uv=false,open=1){
 at(x,y,scale,-.08+.048*sin(t*.72));
 over();c.scale(1,.901);
 let golds=uv?['#2a0d50','#6d3cb7','#3469fd','#7df8ff']:['#6b1535','#c12733','#ff683f','#ffd68e'];
 let petalN=[10,9,7,6],sizes=[328,267,205,124];
 for(let layer=0;layer<4;layer++){
  let count=petalN[layer];
  for(let j=0;j<count;j++){
   let k=12*layer+j,[a,b,d,h,z]=dust[437+k],phase=t*.96+j*1.201+layer;
   let r=sizes[layer]*(.85+.24*b)*(.38+.62*open)*(1+.043*sin(phase));
   let rot=j*TAU/count+.83*layer+.24*(a-.5)+.079*cos(phase*.87);
   at(0,0,r/300,rot);let sweep=(a-.5)*112+34*cos(phase);
   function uvp(q,s){
    let arc=s*(.56+.44*q);
    let w=(95+13*layer)*pow(max(.00001,sin(pi*q)),.53)*(.17+.98*q)*(1-.13*cos(6*q))*(.42+.58*open);
    return [q*300-38*q*arc*arc+q*q*(4.1*sin(s*8+phase)+7*cos(s*4+2*t)),w*s+(sweep+21*arc)*q*q+11*sin(q*4+phase)*q]
   }
   let outline=[];
   for(let i=0;i<=31;i++)outline.push(uvp(i/31,1));
   for(let i=31;i>=0;i--)outline.push(uvp(i/31,-1));
   const base=linear(0,0,307,sweep,...golds);
   poly(outline,base,.81,uv?'#77eaff':'#ffbd82',1.32);
   poly(outline,linear(215,-89,220,117,'#080815e3','#29022632','#00000000','#ffffec26','#23091286'),.92);
   add();
   const ribs=layer<2?23:14;
   for(let i=0;i<ribs;i++){
    let p=i/(ribs-1)*2-1,[q1,w,m]=dust[1541+29*k+i];
    let fn=v=>uvp(v,p);
    drawCurve(fn,16,i%4?golds[3]:snow,i%5?.91:1.76,(.072+.26*w)*(.6+.4*abs(p)),.085+.23*m,.98);
    if(i%4===0){
     let q=fract(q1+t*.099);
     g(...fn(q),3+6*w,uv?cyan:pale,q*w,true)
    }
   }
   if(uv){
    over();
    for(let z=0;z<14;z++){
     let s=z/6.5-1;drawCurve(v=>uvp(v,s),13,'#180323',9,.77,0,.4+.24*(1-abs(s)))
    }
    add();
    for(let act of [-1,1]){
     let fn=v=>uvp(v,.68*act*(1-v*.51));
     for(let b=0;b<21;b++){
      let q=.09+b*.028;g(...fn(q),10+10*sin(q*4),b%4?cyan:vio,.97,true)
     }
    }
   }
   over();c.restore()
  }
 }
 disk(0,0,72,70,uv?'#140740':'#5b1c10');
 for(let j=0;j<404;j++){
  let q=twirl(j)+.15*t,v=sqrt(j/404),r=84*v*(1+.13*cos(q*8+t)),dx=r*cos(q),dy=r*sin(q),h=sin(q*4+t*2);
  if(j>232)seg(dx*.32,dy*.32,dx,dy,uv?teal:pale,.68,1.48);
  disk(dx,dy,3.49+2.21*h,4.73,uv?j%3?sea:vio:j%4?sun:ivory,.99,q);
  if(j%5===0)g(dx,dy,17,uv?blue:gold,.75,true)
 }
 add();haze(0,0,178,uv?vio:gold,.54);c.restore()
}
function leaf(x,y,r,phi,t,night=false){
 at(x,y,r,phi);
 let fn=(v,s)=>[257*v,79*sin(v*pi)*s+85*v*v*sin(t*.92+phi)+18*v*sin(v*9+t)];
 let points=[];for(let j=0;j<=48;j++)points.push(fn(j/48,1));for(let j=48;j>=0;j--)points.push(fn(j/48,-1));
 poly(points,linear(0,0,223,0,'#001a1d',night?'#1c3660':'#08625a','#043447'),.94,'#2a797c',1.2);
 drawCurve(v=>fn(v,0),37,'#6bd6be',1.67,.73);
 for(let s of [-1,1])for(let i=0;i<28;i++){
  let a=i/28;drawCurve(v=>fn(a+.27*v*(1-a),s*v),17,'#68d1ac',.81,.34)
 }
 c.restore()
}
function pollinator(t,x,y,k){
 at(x,y,k,-.28+.19*sin(t*3));over();
 for(let s of [-1,1]){
  for(let j=0;j<3;j++){
   let bend=(j-1)*18;
   let fn=v=>[bend+v*(28+32*j),s*(10+35*v-21*v*v)+bend*v*.7];
   drawCurve(fn,19,'#201720',4.3,1);drawCurve(fn,19,ivory,.8,.8)
  }
  at(-10,0,1,s*(.48+sin(t*46)*.43+.66));
  shape('M0 0C30 -61 142 -54 167 -25C178 -9 161 20 133 19Q56 18 0 0Z',linear(0,0,148,0,'#a8dabe','#e8ffe9','#fffff8'),.65,'#fffde5',1.62);
  for(let j=0;j<6;j++)drawCurve(v=>[165*v,(-34+j*8)*sin(pi*v)-17*v*v],24,'#093240',1.14,.76);
  for(let j=1;j<7;j++)seg(22*j,-12-22*sin(.45*j),27*j,12-5*cos(j),ink,.46,1.14);
  c.restore()
 }
 disk(38,0,59,27,'#190f19');
 for(let i=0;i<6;i++){
  let a=6+i*14;let fn=v=>[a+11*sin(v*pi),52*(v-.5)*sqrt(max(.1,1-sqr((a-38)/59)))];
  drawCurve(fn,23,i%2?'#ffbd4c':'#55371c',i%2?9:3,.98)
 }
 disk(0,0,34,28,'#32201b');disk(-31,0,24,23,'#121b20');
 for(let i=0;i<250;i++){
  let [a,b,d]=dust[i+1455],phi=TAU*a,r=35*sqrt(b);
  seg(r*cos(phi),.89*r*sin(phi),r*cos(phi)+7,.89*r*sin(phi)+2,i%4?gold:pale,.34+.55*d,1.8)
 }
 for(let s of [-1,1]){
  disk(-38,12*s,10,6,'#295364');disk(-42,12*s,3,2,snow);
  drawCurve(v=>[-43-34*v,s*(10+16*sin(v*2))],19,ivory,1.55,.92)
 }
 c.restore()
}
function terrainFlower(t,uv=false,cover=false,op=1){
 let x=cover?1127:800,y=cover?405:380;
 let lean=21*sin(.77*t),scale=cover?1.102:1.026;
 over();
 for(let i=0;i<7;i++){
  let fn=v=>[x+lean-48*v+172*v*v+i*2-7,y+609*v];
  drawCurve(fn,54,i%3?'#0c5062':'#467e6b',3,.87);
 }
 for(let j=0;j<6;j++)leaf(x+lean+12,y+232+46*j,.9+j*.08,j%2?3.21+.29*sin(t*.61+j):-.64+.24*cos(t*.88+j),t+j,uv);
 blossom(t,x+lean,y,scale,uv,op);
 add();
 for(let j=0;j<1291;j++){
  let [a,b,d,h,e]=dust[1182+j],theta=twirl(j)+t*(.21+.25*d),r=(155+340*sqrt(b)+75*cos(theta*6+t*.56))*(.47+.53*op);
  let dx=x+lean+r*cos(theta),dy=y+.87*r*sin(theta);
  let aa=clamp(r/418)*h;
  if(j%4)samp(dx,dy,.86+2.1*e,uv?cyan:pale,aa);
  else g(dx,dy,5+14*e,uv?teal:sun,aa,true)
 }
 let v=cover?.83+.095*sin(t*.69):clamp((t-1.66)/3.53);
 let bx=x+lean+593*(1-v)+59*cos(5*v+t),by=y-335*(1-v)-63+84*sin(4.75*v+.34*t);
 if(!cover&&uv){
  const route=q=>[x+lean+593*(1-q)+59*cos(5*q+t),y-335*(1-q)-63+84*sin(4.75*q+.34*t)];
  for(let j=0;j<8;j++)drawCurve(q=>{let [a,b]=route(q);return [a,b+j*4*sin(9*q+j+t)]},90,cyan,1.12,.61,0,v);
 }
 if(v>0)pollinator(t,bx,by,cover?.75:.819)
}
function halo(t,x,y,alpha){
 add();
 for(let j=0;j<92;j++){
  let [a,b,d,e,z]=dust[923+j],phi=twirl(j)+t*.106;
  let fn=v=>{let r=230+341*v+54*sin(3*v+t*.46+phi*6);return [x+r*cos(phi+v*1.52),y+.78*r*sin(phi+v*1.52)]};
  drawCurve(fn,57,j%4?teal:gold,.61+d,.23*alpha*a);
  for(let i=0;i<9;i++){let v=fract(b+i/9+t*(.075+d*.04));g(...fn(v),6+16*z,j%4?teal:ivory,(1-v)*.73*alpha,true)}
 }
}
function caption(s,x,y,a=1,k=ivory,size=25){
 over();c.font='500 '+size+'px "KaiTi","STKaiti",serif';c.globalAlpha=clamp(a);c.fillStyle=k;c.textAlign='center';c.textBaseline='middle';c.fillText(s,x,y)
}
function flowerView(t,manual=null){
 night(t);let p=manual??ramp(t,2.29,4.23);
 halo(t,800,375,.48);
 if(p<.999)terrainFlower(t);
 if(p>.001){
  c.save();c.beginPath();c.rect(1600-1600*p,0,1600*p+marginX,900);c.clip();
  rect(0,0,1600,900,linear(0,0,0,900,'#060620','#130a38','#060f26'));terrainFlower(t,true);c.restore()
 }
 if(p>.005&&p<.995){let x=1600-1600*p;seg(x,88,x,741,snow,.7,1.4);add();g(x,400,19,cyan,.36,false,24)}
 caption('人眼  ·  可见光',240,365,1-ramp(p,.68,.96));
 caption('蜜蜂  ·  紫外花纹',1363,366,ramp(p,.05,.23),pearl)
}

