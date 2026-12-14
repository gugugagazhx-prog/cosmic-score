// Same instant as light, thunder and the surface pressure wave. No second
// copy of the garden. Drag to move through the stages of the same event.
function oneMoment(d,m){
 let t=m===null?d:.24+2.61*m,near=ramp(t,.04,2.91);
 let z=1.02+.119*near,breath=ramp(t,-.22,1.13),strike=ramp(t,.94,1.154);
 let pulse=bell(t-1.155,.127)+.36*bell(t-1.55,.28),wavefront=ramp(t,1.18,2.45);
 if(!plate(22,t,[800,502,z,pulse])){
  bg('#0a1234','#392366','#147297','#020f22');add();field(t,pearl,780,.66);
  for(let j=0;j<4;j++){
   let path=v=>[v*1600,499-(33+318*abs(2*v-1))*(1-j*.17)*(.71+.21*sin(v*23+j)+.12*sin(v*71+j)+.08*cos(v*137+j))];
   over();poly(Array.from({length:200},(_,i)=>path(i/199)).concat([[1600,503],[0,503]]),['#274881','#142f5e','#0a1d3a','#041021'][j],1,ice,1.34)
  }
  over();rect(0,503,1600,397,linear(0,503,0,900,'#15496b','#01081c'))
 }
 at(800,502,z);
 add();haze(-6,-323,437,'#7069f8',.18+.31*pulse,.74);
 let crinkle=(v,k)=>{
  let n=v*123,j=Math.floor(n);
  return mix(rand(347*j+k),rand(347*(j+1)+k),n-j)-.5
 };
 let main=v=>[(1-v)*(39+93*sin(v*6.81)-51*cos(17*v)+18*sin(41*v)+15*crinkle(v,4))+v*(1-v)*47*crinkle(v,8),-557*(1-v)];
 const amt=min(1,.042+breath*.58+.38*strike);
 let opacity=.79*breath*(1-.68*wavefront)+.37*pulse;
 // Leader, lateral forks and the bright return along the same path.
 for(let i=0;i<57;i++){
  let [a,b,h,j]=dust[i+77],r=.024+.78*a;
  if(r>=amt)continue;
  let point=main(r),side=i%2?-1:1,length=90+536*b*b;
  let fork=v=>[point[0]+side*length*v+24*v*sin(16*v+i)+19*crinkle(v,i)*v,point[1]+(155*h-46)*v+31*sin(6*v+i)*v+24*v*crinkle(v,i+78)+v*length*.067];
  let life=ramp(amt,r,min(.999,r+.29));
  let alpha=opacity*(.37+.63*j)*life*ramp(r,.84,.52);
  drawCurve(fork,72,ice,3.8,.19*alpha,0,life);
  drawCurve(fork,72,pearl,1.09,alpha,0,life);
  if(i%3===0)g(...fork(life),9,pearl,.87*alpha,true);
  for(let l=0;l<4;l++){
   let [x,y]=fork(life*(.33+.14*l));
   drawCurve(v=>[x+side*v*97*h+v*13*sin(17*v+i),y+v*(36+17*l)+v*13*crinkle(v,l+i)],18,ice,.85,.54*alpha)
  }
 }
 for(let [w,col,k] of [[32,'#504aff',.21],[14,blue,.56],[5,cyan,.83],[2.37,snow,1]])drawCurve(main,181,col,w,k*opacity,0,amt);
 f(...main(amt),44+111*pulse,pearl,.81*breath);
 // Thunder follows the flash. The air and the water have distinct wave speeds.
 for(let i=0;i<21;i++){
  let age=t-1.14-i*.033;
  if(age<=0)continue;
  let r=age*387,co=i%6?teal:ivory;
  let strength=.64*gate(age,0,2.18,.28);
  arc(0,0,r,r*.944,-pi,0,co,strength*(i%6?.29:.89),i%6?1.07:1.86);
  for(let j=0;j<22;j++){
   let a=pi+pi*fract(.08*t+j/22+.19*i);
   g(r*cos(a),.944*r*sin(a),7+7*dust[i*24+j][1],co,.83*strength,true)
  }
  let R=r*1.76;
  arc(0,0,R,R*.284,0,pi,i%3?teal:ivory,strength*.81,1.45)
 }
 // Mirror of the discharge fragmented by the wave crests.
 for(let i=0;i<429;i++){
  let [a,b,h,r]=dust[i+945],y=a*298;
  let x=main(1-.98*a)[0]+(b-.5)*(47+209*a)+21*sin(26*t+y*.17);
  seg(x,y,x+9+41*r,y,pearl,h*strike*(1-.7*a)*(.53+.42*pulse),1.6)
 }
 for(let j=0;j<376;j++){
  let [a,b,h,m]=dust[643+j],x=1687*a-835,y=-515+450*fract(b+.571*t*h);
  seg(x,y,x-5*h,y+42*h,pearl,.22*m,.55+h*.61)
 }
 c.restore()
}
