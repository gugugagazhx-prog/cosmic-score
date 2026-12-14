function batView(t,mode){
 bg('#03091a','#103450','#163b49','#061222');
 field(t);over();
 let x=365+t*53,y=185+51*sin(t*1.74);
 let onset=mode??ramp(t,1.96,2.62),s=fract((t-2.04)*.55);
 crags(t,false);
 if(onset>.01){
  add();
  for(let j=0;j<3;j++){
   let h=fract(s+j/3);
   for(let i=0;i<3;i++)arc(x,y,30+h*1190+i*11,20+h*729+i*7,-.28,pi+.22,i?cyan:pearl,(1-h)*onset*(i?.36:.85),1.7);
  }
  for(let j=0;j<4;j++){
   for(let i=0;i<25;i++){
    let fn=v=>[v*1600,peak(v*1600,j,t)+i*3.76+4*sin(v*37+i*.91)];
    for(let l=0;l<36;l++){
     let [xx,yy]=fn(l/36),d=norm(xx-x,(yy-y)*1.63),q=fract(s*3-d/396),a=(1-q)**3*onset;
     if(a>.021)drawCurve(fn,9,i%6?teal:pearl,i%6?.84:1.6,a*.94,l/36,(l+1)/36)
    }
    if(i%5===0)for(let v=0;v<1;v+=.009){
     let [xx,yy]=fn(v),a=fract(s*3-norm(xx-x,(yy-y)*1.63)/396);
     if(a<.35)g(xx,yy,19,cyan,(1-a*2)*onset,true)
    }
   }
  }
 }
 over();inkBird(x,y,2.78,t,true);
 for(let i=0;i<6;i++)inkBird(1083+i*69-102*t,197+72*cos(t+i),.23+.36*dust[i][1],t+i,true);
 caption('蝙蝠  ·  回声',1231,183,onset,pearl)
}
function starscape(t,split=null,x=800,y=385,sc=1){
 at(x,y,sc,-.277+.041*sin(t*.39));
 let seam=split===null?2000:1600*(split-.5);
 add();
 for(let j=0;j<3;j++)haze(0,0,727-j*192,['#2d4dce','#99529d','#ffa779'][j],.53,.49);
 let phase=t*.164;
 for(let i=0;i<14700;i++){
  let [a,b,d,h,e]=dust[i%3599],r=37+633*fract(a+i*.03125);
  let v=.0065*r+phase*(.69+82/(r+52))+2.09439*(i%3)+.27*h*sin(r*.032+t*.34)+.73*(b-.5)+.37*(d-.5);
  let xx=r*cos(v),yy=r*sin(v)*.44+53*(e-.5)*(1-r/766),s=xx>seam;
  let size=.58+h**4*2.33;
  let str=s?.07+.72*e**4:.18+.51*d;
  let co=s?b>.46?'#ff6136':pale:r<111?ivory:i%19?pearl:cyan;
  if(i%13===0)g(xx,yy,size*(s?9:6),s?coral:blue,.51*str,true);
  else samp(xx,yy,size*(s?1.25:1),co,str*(1-.65*r/709))
 }
 for(let i=0;i<380;i++){
  let [a,b,d,e]=dust[2554+i],r=611*sqrt(a),v=.0065*r+phase*(.69+82/(r+52))+2.09439*(i%3)+.32*(b-.5);
  let xx=r*cos(v),yy=r*sin(v)*.44+(d-.5)*15;
  g(xx,yy,(xx>seam?66:29)*e,xx>seam?coral:cyan,xx>seam?.47:.48,true)
 }
 g(0,0,177,pale,.49,false,.55);f(0,0,122,ivory,.92);
 if(seam<761&&seam>-754)seg(seam,-298,seam,298,pearl,.84,1);
 c.restore()
}



