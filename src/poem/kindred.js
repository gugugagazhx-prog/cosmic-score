// Luminous silhouettes share an outline, but every family has its own gait, costume and gesture.
function thread(fn,color,size,n=40,a=1){
 over();drawCurve(fn,n,'#011328',size+3,a);drawCurve(fn,n,color,size,a);
 add();drawCurve(fn,n,color,size*2.3,.14*a)
}
function streamCloth(t,x,y,reach,h,col,drift=0,thick=1){
 const u=(v,p)=>[x-reach*v+9*p*v,y+drift*v+(p-.5)*thick*(49+105*v)+h*(.22+v)*sin(8*v-3.53*t+p*1.6)+.41*h*v*cos(v*17-t*2.05+p*.77)];
 const edge=[];for(let j=0;j<57;j++)edge.push(u(j/56,0));for(let j=56;j>=0;j--)edge.push(u(j/56,1));
 over();poly(edge,linear(x,y,x-reach,y,col+'cd',col+'48',col+'00'));
 add();
 for(let j=0;j<26;j++){
  let fn=v=>u(v,j/25),r=.53+.47*rand(j*11);
  drawCurve(fn,57,j%6?col:ivory,j%5?.91:1.54,.24+.33*rand(j),0,r);
  for(let i=0;i<6;i++){
   let q=fract(.58*t+i/6+rand(j));g(...fn(q),3+11*rand(i+j),j%4?col:pale,1-q,true)
  }
 }
}
function music(t,x,y,sc,col=ivory){
 at(x,y,sc,.16*sin(t));over();disk(0,0,10,6.8,col,1,-.41);
 seg(7,-2,7,-42,col,1,3.4);
 shape('M6 -42 Q31 -36 20 -18 Q19 -30 6 -30Z',col);add();g(2,0,39,col,.64);c.restore()
}
// The lute and staff are driven by separate bones. The score starts at the moving sound hole.
function songflight(t){
 const k=ramp(t,2.17,4.92),z=.965-.45*k+.036*cos(1.84*t),x=611+361*k+53*sin(t*1.12),y=453+20*cos(t*2.62),a=.064*cos(t*1.5);
 const phi=.074+.15*sin(1.23*t-.74);
 if(!plate(2,t,[x,y,z,a],1,phi,0)){
  add();haze(360,402,523,gold,.16)
 }
 add();
 let px=x+22*z,py=y+5*z;
 for(let j=0;j<5;j++){
  let fn=v=>[px+(1641-px)*v,py+(j-2)*38*sin(1.89*v)+85*sin(v*9.1-t*1.7)*sin(v*3.2)-178*v+26*sin(5*t+3*v+j*.28)*v];
  let begin=.112+.049*cos(t),finish=ramp(t,-.35,1.11);
  let co=j%2?ivory:gold;
  if(finish>begin){
   drawCurve(fn,128,co,1.46,.85,begin,finish);
   drawCurve(fn,128,gold,6.87,.09,begin,finish);
   for(let n=0;n<3;n++){
    let q=fract(.241*t+n/3+.143*j);
    if(q<begin||q>finish)continue;
    let level=gate(q,begin,1,.15);music(t,...fn(q),(.79+.29*sin(q*pi))*level,ivory)
   }
  }
  for(let i=0;i<96;i++){
   let [b,h,r,e]=dust[j*129+i],q=fract(b+.32*t);
   if(q<begin||q>finish)continue;
   let [xx,yy]=fn(q);
   g(xx,yy+71*(h-.5)*e*e,7+14*r,co,.84*e,true)
  }
 }
 for(let i=0;i<417;i++){
  let [b,h,d,e]=dust[129+i],q=fract(t*.27+b);
  let xx=x-z*(115+631*q),yy=y-56*z+(229*(h-.5)+85*sin(10*q-t*3.57))*q*z;
  g(xx,yy,3+18*d,gold,(1-q)*e,true)
 }
 f(px,py,46+27*sin(13.42*t),ivory,.85);
 if(t>2.08){
  let p=ramp(t,2.08,2.78);
  for(let side of [-1,1]){
   let fn=v=>[1201+side*(1-v)*788,297+side*(1-v)*260*cos(t*2.5)];
   if(p<1)flight(c,fn,p,side>0?coral:cyan,91,.29,1)
  }
  for(let j=0;j<259;j++){
   let [b,h,d,e]=dust[j+2285],theta=twirl(j)+t*.17;
   let q=ramp(t,2.78,4.47),r=q*(278+457*b);
   let xx=1201+r*cos(theta),yy=297+.61*r*sin(theta);
   g(xx,yy,6+25*h,j%3?gold:teal,h*(1-q)*p,true)
  }
  let fn=v=>[1201+487*v,297+117*v+61*sin(7*v)];
  if(t>2.78)flight(c,fn,ramp(t,2.78,4.79),gold,136,.64,.96);
  wave(1201,297,526,t-2.78,pale,.79)
 }
}
// Run cycle. The thighs, greaves and boots have independent pivots in the model.
// The clock follows the original recording so seeking restores the exact pose.
function stridePose(t,roll,yaw){
 let phase=fract(t/1.33+.035),rig=[],soles=[];
 function sample(q,a){
  let x=q*10,i=Math.floor(x),r=x-i;
  let L=a[(i+9)%10],A=a[i],B=a[(i+1)%10],R=a[(i+2)%10];
  return A+.5*r*((B-L)+r*((2*L-5*A+4*B-R)+r*(3*(A-B)+R-L)))
 }
 for(let side=0;side<2;side++){
  let q=fract(phase+.5*side);
  let hip=side?[-34,-71]:[33,-72],knee=side?[-89,-173]:[110,-129],ankle=side?[-188,-207]:[92,-228];
  // Rest angles are measured from the downward vertical. Delayed toe-off after heel strike.
  let a=sample(q,[.64,.23,-.26,-.62,-.7,-.35,.34,.98,1.13,.94])-roll;
  let b=sample(q,[0,-.33,-.85,-1.16,-1.85,-2.14,-1.85,-.98,-.26,.08])-roll;
  let d=sample(q,[0,0,-.27,-.79,-1.17,-1.32,-1,-.59,-.24,-.08])-roll;
  function rotate(j,o,to,phi){
   let C=cos(phi),S=sin(phi),x=to[0]-C*o[0]+S*o[1],y=to[1]-S*o[0]-C*o[1];
   let id=4*(side+2*j);rig[id]=C;rig[id+1]=S;rig[id+2]=x;rig[id+3]=y;
   return ([xx,yy])=>[x+C*xx-S*yy,y+C*yy+S*xx]
  }
  const angle=(A,B)=>Math.atan2(B[0]-A[0],A[1]-B[1]);
  let thigh=rotate(0,hip,[side?-11:11,side?-63:-71],a-angle(hip,knee));
  let calf=rotate(1,knee,thigh(knee),b-angle(knee,ankle));
  let boot=rotate(2,ankle,calf(ankle),d-(side?.46:.13));
  function point(v){
   let [xx,Y]=boot(v),zz=side?50:35,X=cos(yaw)*xx+sin(yaw)*zz,scale=1/(1-.00074*(cos(yaw)*zz-sin(yaw)*xx));
   return [(X*cos(roll)-Y*sin(roll))*scale,-(X*sin(roll)+Y*cos(roll))*scale]
  }
  let toe=point([ankle[0]+45,ankle[1]+(side?1:-16)]),heel=point([ankle[0]-14,ankle[1]-21]);
  soles.push({q,x:mix(heel[0],toe[0],ramp(q,0,.21)),y:max(heel[1],toe[1])})
 }
 let q=fract(phase*2);
 let depth=max(soles[0].y,soles[1].y);
 let drop=mix(274,depth,.68+.32*gate(q,0,.53,.16));
 return {rig,swing:.18+.82*cos(TAU*phase+.16),soles,drop:max(depth,drop+13*sin(pi*ramp(q,.33,1)))}
}
function drift(t){
 let push=ramp(t,1.27,4.53),p=ramp(t,-.6,4.8);
 let z=(.582-.19*push)*(1-.994*ramp(t,1.86,2.32)),x=535+886*p,y=454+27*cos(3.11*t)-41*sin(pi*p);
 let yaw=.32+.102*sin(t*1.17-.79),lean=-.21+.045*cos(9.448*t);
 let gait=stridePose(t,lean,yaw);
 let foot=y+z*264+38;
 y=foot-z*gait.drop;
 if(t>=2.36){wanderCloud(t-2.36);return}
 if(t<2.31)plate(3,t,[x,y,z,lean],2,yaw,gait);else plate(3,t);
 // The electrical wake grows behind the traveller and fades with the silhouette.
 add();
 for(let k=0;k<15;k++){
  let fn=u=>[x-z*(139+929*u),y-z*(109+82*sin(7*u+t*4+k*.13)+50*cos(17*u+t*3+k*.26)*u+(k-7)*9*u)];
  let alpha=ramp(t,2.3,1.86);
  drawCurve(fn,72,k%5?ice:'#bb8fff',1.17,.32*alpha,.09,1);
  for(let i=0;i<9;i++){
   let u=fract(t*.73+.077*k+i/9);g(...fn(u),6+7*u,k%3?cyan:pearl,(1-u)*alpha*.79,true)
  }
 }
 if(t>1.81)carrier(t,x,y,29,ramp(t,1.82,2.36));
 add();
 // Several layers of the electron cloud slide past in opposite directions.
 for(let i=0;i<2419;i++){
  let [a,b,d,e,h]=dust[i],v=TAU*a+t*(.17+.35*d),r=393+326*(b-.5);
  let xx=810+1.76*r*cos(v),yy=381+.68*r*sin(v)-.19*(xx-800)+188*(h-.5);
  if(norm(xx-x,yy-y)<295*z&&i%13!==0)continue;
  let co=i%6?blue:ivory;g(xx,yy,4+25*e**4,co,.19+.49*d,true)
 }
 for(let j=0;j<44;j++){
  let h=(j-22)/22;
  let fn=v=>{let dx=1739*v-x-44,s=ramp(abs(dx),69,393);return [x+dx,foot+s*(42*sin(dx*.005)+103*sin(dx*.004+t*.7)*sin(dx*.0036))+h*(14+61*sin(dx*.004))]};
  drawCurve(fn,148,j%8?teal:ivory,1.07,j%8?.23:.64);
  for(let i=0;i<11;i++)g(...fn(fract(i/11-.21*t+.054*j)),12,teal,.71,true)
 }
 let track=gait.soles[0].q<.5?gait.soles[0]:gait.soles[1];
 let hit=1-ramp(track.q,.077,.355),sx=x+track.x*z;
 for(let j=0;j<387;j++){
  let [a,b,d,h]=dust[74+j],q=fract(a+1.12*t);
  let px=sx-502*q,py=foot+q*(b-.48)*224-104*sin(2.7*q)*hit;
  seg(px,py,px-31*h,py+13*q, j%3?teal:ivory,d*(1-q)*(.24+.76*hit),1.03);
  g(px,py,17*h,ivory,(.26+.64*hit)*(1-q),true)
 }
 f(sx,foot,49+104*hit,teal,.17+.72*hit);
 for(let i=0;i<3;i++){
  let k=track.q*2-.087*i;
  if(k>0)arc(x+98*z-338*k,foot,230*k,41*k,0,TAU,i%2?ivory:teal,.87*(1-k)**3,2.3)
 }
 if(push>.01){
  let xx=1604-1101*push,yy=415-126*push;
  add();haze(xx,yy,244,red,push*.68);ember(xx,yy,48*push,red,push,t);
  for(let i=0;i<12;i++){
   let angle=t*.34+.31*i;
   arc(xx,yy,186+8*i,69+12*i,-1.92,3.79,i%2?pearl:teal,.33*push,1.29,angle)
  }
 }
}
