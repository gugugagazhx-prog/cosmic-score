const timbres=[coral,gold,cyan,'#c795ff'];
// Four different physical events are heard on four independent time scales.
function quartet(t){
 let translate=ramp(t,1.92,3.88),cx=963-196*translate,mid=388;
 night(t);plate(7,11+.4*t,[800,390,1,0],0,0,0,.48);
 for(let j=0;j<4;j++){
  let co=timbres[j],y=135+j*166,x=244-39*translate;
  add();haze(408,y,452,co,.186,.157);
  caption(['电　离','激　发','契伦科夫辐射','穿越辐射'][j],126-8*translate,y,.92,co,j===2?26:32);
  at(x,y,1);c.scale(1-.29*translate,1);add();
  let p=fract(.541*t+.21*j+.23);
  if(!j){
   for(let i=0;i<38;i++){
    let k=i/38,xx=385*k,v=fract(p-k),a=1-ramp(v,0,.83);
    let yy=18*sin(k*6.28)+13*cos(28*k);
    for(let s of [-1,1]){
     let z=yy+s*(4+40*(1-a)),col=s<0?teal:coral;
     g(xx,z,21+21*a,col,.38+.62*a,true);
     if(i%5===0){seg(xx-5,z,xx+5,z,ivory,.87,1.71);if(s>0)seg(xx,z-5,xx,z+5,ivory,.91,1.73)}
    }
   }
   let fn=v=>[385*v,18*sin(v*6.28)+13*cos(28*v)];
   drawCurve(fn,92,co,2,.97);f(...fn(p),75,ivory,.91)
  }else if(j===1){
   for(let l=0;l<3;l++){
    let path=v=>[383*v,(l-1)*39+6*cos(21*v+t*3+l)];
    drawCurve(path,94,co,2.4,.51);
    for(let i=0;i<13;i++)g(...path(fract(i/13+.12*t)),14,co,.71,true)
   }
   let b=ramp(p,.04,.25)-ramp(p,.32,.48);
   let fn=v=>[55+230*v,39-78*(ramp(v,.04,.25)-ramp(v,.32,.48))];
   drawCurve(fn,75,ivory,2.12,.86,0,p);f(55+p*230,39-78*b,46,teal,1);
   let q=ramp(p,.4,.98);
   if(q>0){let a=v=>[155+240*v,37-84*v+11*sin(28*v)];drawCurve(a,83,co,2,.8,0,q);g(...a(q),58,ivory,1,true)}
  }else if(j===2){
   for(let i=0;i<41;i++){
    let k=fract(t*.69+i/41),xx=334-304*k+23*sin(t*4);
    arc(xx,0,23*k,65*k,0,TAU,co,(1-.6*k)*.67,1.22);
    for(let u=0;u<6;u++){
     let h=t*1.5+u*1.047+i*.11;
     g(xx+23*k*cos(h),65*k*sin(h),13,blue,.71,true)
    }
   }
   f(334+23*sin(t*4),0,76,pearl,.92)
  }else{
   for(let j=0;j<4;j++){
    let x=77+84*j,k=bell(388*p-x,27);
    for(let i=0;i<9;i++)drawCurve(v=>[x+i*2+6*sin(v*8+t)+19*k*sin(21*v),-59+118*v],39,co,.93,.6);
    f(x,0,69,ivory,k);
    for(let l=-5;l<=5;l++)seg(x,0,x+74,l*10,co,k*.91,.93)
   }
   for(let i=0;i<11;i++)drawCurve(v=>[388*v,15*sin(5*v+t+i*.13)+5*sin(61*v-11*t)*v],124,co,1,.55,0,p);
   g(388*p,0,33,ivory,1,true)
  }
  c.restore();add();
  for(let h=0;h<14;h++){
   let fn=v=>[mix(x+388*(1-.29*translate),cx-57,v),mix(y,mid+32*(j-1.5),ease(v))+(h-7)*2.72+12*sin(v*13+t*4+h*.29)*sin(pi*v)];
   drawCurve(fn,76,co,.94,.6);g(...fn(fract(.75*t-h*.13)),19,co,.71,true)
  }
 }
 let size=.55+.19*translate;
 detectorArray(t,.41+.28*translate,cx,mid,size);
 add();
 for(let j=0;j<4;j++){
  let co=timbres[j],x0=cx+146*size,frequency=[5,2,7,3][j];
  let y=mid+(j-1.5)*(91+53*translate);
  haze(1322,y,333,co,.146,.19);
  for(let h=0;h<9;h++){
   let fn=v=>{
    let k=fract(v*frequency-t*(.7+.22*j)),event=bell(k-.48,.07)-.41*bell(k-.6,.082);
    let a=translate*(j===2?.68+.32*sin(37*v):1);
    return [mix(x0,1521,v),mix(mid+32*(j-1.5),y,ramp(v,0,.34))+(h-4)*1.38+19*(1-translate)*sin(21*v-5*t+j+h*.39)-a*58*event*ramp(v,0,.3)]
   };
   drawCurve(fn,185,co,h===4?2.3:1.07,.68);g(...fn(fract(.47*t-h*.07)),22,ivory,.92,true)
  }
  if(translate>.001)for(let i=0;i<11;i++){
   let q=fract(i/11+.25*t),k=(i*3+j+Math.floor(5*t))%5;
   caption(k<2?'1':'0',1076+453*q,y+41,translate*gate(q,0,1,.2)*.83,co,19)
  }
 }
}
function horizonPass(t){
 let peel=ramp(t,.56,2.44),rush=ramp(t,1.38,3.01),arrive=ramp(t,2.42,4.95);
 if(!plate(15,t)){night(t);add();haze(800,394,715,blue,.48)}
 add();let center=[800,392];
 for(let j=0;j<1391;j++){
  let [a,b,d,h]=dust[128+j],l=a*TAU,z=fract(d+.027*t+.83*rush),r=74+953*z*z;
  let x=800+r*cos(l),y=392+r*sin(l)*.71,co=j%4?pearl:timbres[j%3];
  let k=gate(z,0,1,.25),streak=(1+211*bell(t-2.22,.436))*h*z;
  seg(x,y,x+cos(l)*streak,y+.71*sin(l)*streak,co,k*(.19+.78*b),.64+1.3*b);
  if(j%12===0)g(x,y,(6+18*h)*z,co,k,true)
 }
 if(rush<1){
  for(let j=-57;j<=57;j++){
   let a=j/57,k=abs(a),s=a<0?-1:1;
   let pt=v=>{
    let u=(.5-v)*2;
    let w=86+45*k+417*u*u+32*sin(7*u+1.57*t+2*a);
    return [800+w*a+s*peel*(11+1175*peel)*(1-.32*k)*(.45+.87*(1-u*u)),396+454*u+21*sin(13*a+t+u*4)*k]
   };
   drawCurve(pt,130,j%7?(j<0?violet:teal):ivory,1.41,.31*(1-rush));
   g(...pt(fract(.12*t+a)),27,pearl,(1-rush)*.84,true)
  }
  for(let j=0;j<4;j++){
   let phi=j*TAU/4+t*.31+.29,co=timbres[j];
   for(let i=0;i<19;i++){
    let fn=v=>{
     let q=(1-v)*(.59+.41*(1-peel)),r=947*q,theta=phi+.88*q+i*.009;
     return [800+cos(theta)*r,392+sin(theta)*r*.59]
    };
    drawCurve(fn,101,co,.87,.53*(1-rush));g(...fn(fract(.87*t+i*.048)),17,co,.86,true)
   }
  }
  let bloom=bell(t-1.91,.28);
  f(...center,85+496*bloom,ivory,.5+.46*bloom);wave(...center,986,(t-1.91)*1.42,pearl,.8)
 }
 if(arrive>0){
  let zoom=.48+.52*ramp(t,2.37,3.49);
  at(800,394,zoom);add();
  for(let s of [-1,1]){
   let co=s<0?teal:gold;
   for(let j=0;j<66;j++){
    let h=j/65,phi=h*TAU+t*.84;
    let fn=v=>{
     let r=(1-v)*347+31*v;
     let l=phi+2.4*v+1.2*sin(3*v+t);
     return [s*(706*(1-v)+r*.41*cos(l)),r*sin(l)+41*sin(8*v+phi)*v]
    };
    let k=min(1,arrive*1.49);drawCurve(fn,85,co,1.32,k*.58,0,k);
    let u=k*fract(h+t*.34);
    for(let i=0;i<6;i++)g(...fn(u*i*.2),15,i%2?co:ivory,.82*k,true)
   }
   f(s*706*(1-min(1,arrive*1.49)),0,161,co,.87)
  }
  if(arrive>.51){
   let a=ramp(arrive,.51,1);detectorArray(t,.83-.17*a,0,0,.51*a);
   wave(0,0,612,t-3.89,pearl,1)
  }
  c.restore()
 }
}
// A detector finds a band of possible origins. Coincident tracks build the focus together.
function petScene(t){
 night(t);plate(7,t+.1,[800,390,1,0],0,0,0,.51);add();
 let k=ramp(t,.31,3.19),cx=800-211*k,cy=378,fx=cx+54,fy=cy-39;
 haze(cx,cy,508,blue,.22);
 for(let i=0;i<131;i++){
  let a=i*TAU/131;
  for(let j=0;j<3;j++){
   let r=285+j*14;
   seg(cx+r*cos(a),cy+r*sin(a),cx+(r+11)*cos(a),cy+(r+11)*sin(a),j===1?ivory:cyan,.62,7)
  }
 }
 for(let j=0;j<1316;j++){
  let [a,b,d,e]=dust[1363+j],v=a*TAU,r=221*sqrt(b);
  let xx=r*cos(v),yy=r*.91*sin(v);
  let lung=norm(abs(xx)-85,(yy+11)*.84);
  if(lung<65||norm(xx,yy-59)<29)continue;
  g(cx+xx,cy+yy,9+12*e,cyan,.21+.28*d,true)
 }
 for(let j=0;j<16;j++){
  let a=.43+j*2.39996,age=t-.05-j*.176;
  if(age<0)continue;
  let dx=cos(a),dy=sin(a),b=54*dx-39*dy,S=sqrt(b*b+293**2-54**2-39**2);
  let u=ramp(age,0,.38);
  for(let s of [-1,1]){
   let h=(-b+s*S)*u,x=fx+h*dx,y=fy+h*dy;
   seg(fx,fy,x,y,gold,.23+.56*(1-u),u<1?2.3:1.09);
   g(x,y,u<1?58:21,ivory,.97,true);
   if(age<.68)f(x,y,79,ivory,.9*bell(age-.37,.14))
  }
 }
 f(fx,fy,24+71*k,coral,.84);
 for(let i=0;i<3;i++)arc(fx,fy,21+i*12,21+i*12,.34+t,5.87+t,coral,.93*k,2.3);
 let a=ramp(t,.8,1.74);
 if(a>.01){
  seg(fx+50,fy-7,981,231,gold,a*.71,1.59);seg(981,231,1350,231,gold,a*.71,1.59);
  caption('PET',1174,303,a,snow,76);caption('正电子发射断层成像',1174,383,a,ivory,36);
  caption('湮灭光子  ·  符合探测',1174,464,a,teal,27)
 }
}
// Listening becomes an exchange. Scattered, partial arcs acquire a common point of origin.
function afterSignal(t){
 plate(7,t+2);add();
 let form=ramp(t,0,1.65),reply=ramp(t,1.23,2.67);
 let center=[711+193*reply,391-58*reply];
 for(let i=0;i<8;i++){
  let r=102+i*34;
  arc(...center,r*1.68,r,.03,TAU,cyan,.31,.79,-.19)
 }
 for(let j=0;j<54;j++){
  let [a,b,d]=dust[725+j],ang=a*TAU+t*.11,span=(b-.5)*3.11,co=timbres[j%4];
  let fn=v=>[center[0]+726*v*cos(ang+span*v),center[1]+392*v*sin(ang+span*v)];
  let p=ramp(form,j*.006,.61+.007*j);
  if(p>0)drawCurve(fn,84,co,1.31,.71,0,p);
  for(let i=0;i<17;i++){
   let [a,b,d]=dust[417+j*17+i],v=fract(i/17+t*.11),q=vec([a*1600,b*762],fn(v),p);
   g(...q,5+13*d,co,.96,true)
  }
 }
 f(...center,113,ivory,form);
 if(reply>0)for(let j=0;j<37;j++){
  let fn=v=>[center[0]+702*v,center[1]+v*254*sin(j*5+t)+58*sin(v*14-t*3)*v];
  drawCurve(fn,93,gold,1.29,.67,0,reply);g(...fn(reply),42,ivory,reply,true)
 }
}
