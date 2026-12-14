// Live epilogue. Replace the animated matrix's screen position with the real pen cursor.
const lines=[],pen={x:792,y:501,active:false,tilt:.48,tick:0,count:0};
function studioInput(kind,x,y,time){
 if(kind==='clear'){lines.length=0;pen.count=0;pen.active=false;pen.x=792;pen.y=501;pen.tick=0;return}
 let rect=canvas.getBoundingClientRect();
 let a=clamp(((x-rect.left)*canvas.width/rect.width)/D-marginX,33,1567);
 let b=clamp(((y-rect.top)*canvas.height/rect.height)/D-marginY,150,814);
 pen.tilt=mix(pen.tilt,clamp((a-pen.x)*.024+.19,-.58,.65),.29);
 pen.x=a;pen.y=b;pen.tick=time;
 if(kind==='down'){
  pen.active=true;lines.push({path:[[a,b]],time,index:pen.count++,end:Infinity});
  if(lines.length>10)lines.shift()
 }else if(pen.active&&lines.length){
  let stroke=lines.at(-1),p=stroke.path.at(-1);
  if(norm(a-p[0],b-p[1])>3)stroke.path.push([a,b]);
  if(stroke.path.length>=400)stroke.path=stroke.path.filter((_,i)=>!(i%2));
  if(kind==='up'){pen.active=false;stroke.end=time}
 }
}
function inkSeed(x,y,h,k,t,n){
 if(k<.001)return;
 at(x,y,h*k);
 if(n===0){
  at(0,-58,1,t*.46);
  for(let j=0;j<3;j++){
   let a=j*pi/3;
   arc(0,0,83,33,0,TAU,ink,.98,3.25,a);
   let q=t*2+j;
   disk(83*cos(q)*cos(a)-33*sin(q)*sin(a),83*cos(q)*sin(a)+33*sin(q)*cos(a),7,7,'#138578')
  }
  disk(0,0,13,13,vermilion);c.restore()
 }else if(n===1)plant(t,1,0,2,.71);
 else if(n===2)pagoda(0,0,.84);
 else if(n===3)buildings(-91,0,.68,1,t,ink,19);
 else if(n===4)dish(0,0,.76,t);
 else satellite(0,-74,-.38+.11*sin(t),.77);
 c.restore()
}
function studioFrame(t){
 c.save();T=t;paper(t*.81);
 if(!lines.length){
  for(let j=0;j<2;j++){
   let fn=v=>eightPoint(j?1:-1,v,t*.44);
   drawCurve(fn,104,j?vellum:ink,2.14,.71);
   for(let i=0;i<287;i++){
    let [a,b,d]=dust[i+47],[x,y]=fn(fract(a+t*.083));
    disk(x+31*(d-.5),y+26*(b-.5),2.3*d,2.3*d,j?vellum:ink,.57)
   }
  }
 }
 for(let line of lines){
  const ps=line.path,m=ps.length,age=t-line.end;
  let total=0;
  for(let j=1;j<m;j++){
   let a=ps[j-1],b=ps[j],d=norm(b[0]-a[0],b[1]-a[1]);total+=d;
   const w=2+11*pow(max(.0001,sin(pi*j/m)),.63)+2.6*cos(j*.46);
   seg(...a,...b,ink,.9,w);
   for(let k of [-1,1])seg(a[0],a[1]+w*.71*k,b[0],b[1]+w*.74*k,ink,.52,1.42);
   if(j%2===0){
    let [r,z,h,l]=dust[(line.index*79+j)%3599];
    disk(a[0]+(h-.5)*24,a[1]+31*(r-.5),1+z*3,2+h,j%4?ink:'#987030',.81);
    if(age>=0){
     let q=fract(age*.39+r);disk(a[0]+12*sin(6*q+j),a[1]-q*(41+131*h),l*3+1,l*3+1,j%4?ochre:'#137b77',1-q)
    }
   }
  }
  if(m===1)disk(...ps[0],11,11,ink,.83);
  if(age>=0){
   const n=min(6,Math.floor(total/216)+1);
   for(let i=0;i<n;i++){
    let [x,y]=ps[min(m-1,Math.floor((i+.5)*m/n))],a=age-.18*i;
    let k=ramp(a,0,.83);inkSeed(x,y,.89+.13*sin(i),k,t,(line.index+i)%6);
    if(a>0&&a<1.38){
     const q=ramp(a,0,1.38);
     for(let j=0;j<62;j++){
      let [v,b,d]=dust[647+j],r=q*(33+111*d);
      disk(x+r*cos(v*TAU),y+r*sin(v*TAU)-q*76,1+2*b,1+2*d,j%4?vermilion:ink,.63*(1-q))
     }
    }
   }
  }
 }
 let rig=nibPose(6.99+.115*sin(t*2.76)),m=rig.m;
 const wait=t-pen.tick,rest=ramp(wait,.1,1.07),x=pen.x+35*rest,y=pen.y-54*rest+6*sin(t*1.97)*rest,theta=mix(pen.tilt,pen.x>1240?-.55:.53,rest);
 const co=cos(theta-rig.angle),si=sin(theta-rig.angle),s=clamp((y-43)/452,.36,.88)/rig.s;
 for(let j=0;j<3;j++){
  const a=m[j],b=m[8+j];m[j]=(a*co+b*si)*s;m[8+j]=(b*co-a*si)*s;m[4+j]*=s
 }
 rig.angle=theta;rig.s*=s;rig.px=x;rig.py=y;
 rig.project=(a,b,d)=>[x+a*m[0]+b*m[1]+d*m[2],y-a*m[8]-b*m[9]-d*m[10]];
 c.lineCap='round';ceramic(20+t,rig,1);c.restore()
}
