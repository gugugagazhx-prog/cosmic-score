// One set of petal surfaces, one camera. Spectral bands move across those
// surfaces in world space. Reflection inherits the same wind and opening.
function lakeBloom(t,z,returning,manual){
 let group=[],manualMode=manual===null?null:Math.min(3,Math.floor(manual*4));
 let rise=returning?.99:.08+.92*ramp(t,-.51,3.62);
 let pupil=returning?ramp(t,7.97,10.19):0;
 let tones=[
  ['#692245','#df7598','#ffcad9','#fff8ed','#fff6db'],
  ['#290f66','#5538b4','#909af8','#e3eeff','#77f8ff'],
  ['#011629','#062d4d','#0f5271','#48bbc6','#96ffff'],
  ['#fff397','#ff865f','#c93682','#57218e','#fda0b2']
 ];
 for(let ring=0;ring<3;ring++){
  let n=[11,9,7][ring];
  for(let j=0;j<n;j++){
   let a=TAU*j/n-.91+ring*1.74+.085*sin(t*.83)+.13*rand(j+ring*72);
   let depth=sin(a),side=cos(a),idx=j+ring*17;
   let spread=(.68+.32*rise)*[448,336,196][ring]*(.93+.12*rand(idx+21));
   let lift=(1.23-.23*rise)*[164,258,304][ring]*(.88+.19*rand(idx+13));
   let bow=63+35*sin(idx+1.2*t);
   let pt=(u,s)=>{
    let belly=Math.pow(max(0,sin(pi*u)),.788)*(1-.15*u);
    let lat=s*belly*[146,121,92][ring];
    let r=spread*(u+.06*sin(pi*u))+.16*s*lat;
    let x=r*side-depth*lat+(16*sin(idx+.97*t)+12*s)*u*u;
    let y=-lift*(1.52*u*u-.52*u*u*u)+.37*(r*depth+lat*side)+(.55*bow-84*s*s)*belly;
    return [x,y+9*sin(idx+5*u)*u*u]
   };
   let p=new Path2D();p.moveTo(0,0);
   for(let h=1;h<=25;h++)p.lineTo(...pt(h/25,-1));
   for(let h=24;h>=0;h--)p.lineTo(...pt(h/25,1));p.closePath();
   group.push({pt,p,key:depth*(4-ring),idx,ring,depth})
  }
 }
 group.sort((a,b)=>a.key-b.key);
 let paint=(mode,ref=false)=>{
  let [base,mid,tip,rim,vein]=tones[mode];
  for(let {pt,p,idx,ring,depth} of group){
   let [x,y]=pt(1,0),hi=depth<.1;
   over();shape(p,linear(0,0,x,y,base,mid,tip,rim),ref?.31:.97,rim,ref?0.7:1.44);
   if(ref)continue;
   // Back light and long parallel fibres. Surface shading follows the fold.
   let a=pt(.49,-1),b=pt(.49,1);
   shape(p,linear(...a,...b,'#100622bc','#1b122000','#f9f8ff69','#4f092d42'),hi?.46:.79);
   add();
   for(let i=-10;i<=10;i++){
    let s=i*.094,h=.07+.12*rand(47*idx+i+16);
    let fn=v=>pt(v,s*(.83+.16*v));
    drawCurve(fn,21,vein,i%4?.78:1.4,mode===2?h*2.66:h,.045,.98);
    if(mode>0&&i%4===0){
     let u=.14+.8*fract(t*.55+idx*.2+i*.035);
     g(...fn(u),mode===1?13:8,vein,.85,true)
    }
   }
   if(mode===2)for(let i=1;i<9;i++)drawCurve(v=>pt(fract(.09*t+i/9),2*v-1),17,ice,1.1,.62);
   if(mode===1){
    for(let j=0;j<20;j++){
     let [u,h,d]=dust[13*idx+j];
     disk(...pt(.26+.55*u,.74*(2*h-1)),.62+2.31*d,1+3*d,teal,.53,u*5)
    }
   }
   drawCurve(v=>pt(v,-1),28,vein,2,.58,.21,.99);
   g(x,y,29,vein,.41)
  }
  if(ref)return;
  add();
  for(let i=0;i<89;i++){
   let [a,b,d,h]=dust[713+i],u=TAU*a,r=115*sqrt(b);
   let x=r*cos(u),y=-106+sin(u)*.45*r+45*h+7*sin(i+t*2);
   drawCurve(v=>[x*v+.13*x*sin(v*pi),y*v],9,mode===2?teal:ivory,1.37,.37);
   disk(x,y,1.7+1.7*d,4.6,mode===1?teal:ivory,.72,.6*cos(u));g(x,y,11,ivory,.39)
  }
  haze(0,-68,162,mode===1?cyan:ivory,.48)
 };
 at(800,577+6*sin(t*1.35),z,.016*sin(1.63*t));
 c.save();c.translate(0,28);c.scale(1,-.65);paint(manualMode??0,true);c.restore();
 if(manualMode!==null)paint(manualMode);
 else {
  // A pressure front and its echoes arrive at exactly the same petal edges.
  let r=returning?pupil*487:(t-.72)*303,spread=returning?126:286;
  let top=clamp(Math.floor((r-542)/spread)+1,0,3);
  paint(top);
  for(let i=top+1;i<=3;i++){
   let radius=r-(i-1)*spread;
   if(radius<=2)break;
   c.save();c.beginPath();c.arc(0,-81,radius,0,TAU);c.clip();paint(i);c.restore();
   add();
   for(let j=0;j<4;j++)arc(0,-81,radius+j*3,radius+j*3,0,TAU,tones[i][4],(j?.18:.62)*ramp(radius,570,387),j?.9:2)
  }
 }
 add();
 for(let i=0;i<167;i++){
  let [a,b,d,h]=dust[831+i],u=fract(.24*t+b);
  g((a-.5)*(210+600*u)+sin(t+i)*33,-67-398*u,4+14*d,i%2?ivory:pearl,h*(1-u),true)
 }
 c.restore()
}
function oneLake(t,manual){
 let last=t>=7.62;
 if(!plate(21,t)){
  bg('#111832','#206986','#062633','#020e1f');field(t);add();haze(800,460,720,ice,.34,.38)
 }
 let z=last?1.04-.123*ramp(t,7.63,10.52):.91+.18*sin(.59*t);
 add();
 for(let j=0;j<173;j++){
  let [a,b,h,d]=dust[320+j],x=1600*a+28*sin(6*b+t),y=495+291*b**1.67;
  seg(x,y,x+5+51*h,y-1,d>.45?ice:teal,.05+.16*sin(j+1.31*t)**2,1.9);
  if(h>.85)g(x,y,11*d+2,pearl,.52,true)
 }
 lakeBloom(t,z,last,manual);
 add();for(let i=0;i<7;i++){
  let v=fract(.33*t+i/7),r=69+710*v;
  arc(800,582,r,.184*r,0,pi,ice,.73*(1-v)**2,1.97);
  arc(800,582,r,.184*r,pi,TAU,teal,.27*(1-v)**2,.93)
 }
 over();rect(0,600,1600,300,linear(0,600,0,888,'#02091900','#020919c9','#020919'));
 if(!last||manual!==null){
  let mode=manual===null?Math.min(3,Math.floor(max(0,(t-.84)*303/286+.46))):Math.min(3,Math.floor(4*manual));
  let a=manual===null?ramp(t,.2,.6)*ramp(t,4.86,4.48):1;
  caption(['可 见 光','紫 外','回 声','热 感'][mode],800,108,a,pearl,27)
 }
}
