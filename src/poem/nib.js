// Blender's sampled world matrices map model coordinates to the fixed orthographic stage.
// A flex shape key in the .blend moves the hairs without shifting the writing point.
function nibPose(t){
 const n=clamp((t-meshData.offset)*meshData.fps,0,meshData.keys.length-1.001);
 const i=n|0,a=meshData.keys[i],b=meshData.keys[i+1];
 const m=a.map((x,j)=>mix(x,b[j],n-i));
 const px=800+100*m[3],py=450-100*m[11],angle=atan2(m[2],m[10]),s=norm(m[2],m[10]);
 const project=(x,y,z)=>[px+x*m[0]+y*m[1]+z*m[2],py-x*m[8]-y*m[9]-z*m[10]];
 return {project,px,py,s,angle,m}
}
const shimmerPalettes=[
 [[3,6,11],[11,18,24],[52,62,68]],
 [[152,171,171],[249,251,244],[255,255,255]],
 [[70,37,12],[193,129,43],[255,248,196]],
 [[85,9,7],[193,37,19],[255,96,43]],
 [[1,49,57],[10,119,114],[124,235,206]]
];
function nibGlow(t,rig,k,foreground){
 let {px,py,s,angle,project,m}=rig;
 at(px,py,s,angle);
 if(!foreground){
  over();haze(0,-210,300,'#236472',.48*k,1.25);
  add();haze(0,-123,154,'#ffb649',.17*k)
 }
 for(let j=0;j<3;j++){
  let color=['#a76a1c','#006674','#463c30'][j];
  const point=v=>{
   let w=t*2.57+j*2.0944+v*11.45,rad=(47+45*sin(pi*v))*(.94+.18*cos(6*v+t*3));
   return [rad*cos(w)+6*sin(13*v+t),-9-405*v+rad*sin(w)*.22,sin(w)]
  };
  over();
  for(let i=0;i<129;i++){
   let q=fract(i/129+t*.134),[x,y,z]=point(q),[a,b,d,h]=dust[j*371+i];
   if((z>=0)!==foreground)continue;
   let power=k*gate(q,0,1,.16);
   const [xx,yy]=point(q-.008);
   seg(x,y,xx,yy,color,power*.47,1.12);
   let rr=.8+2.4*h*h,dx=x+(a-.5)*37,dy=y+(b-.5)*31;
   if(i%21===0){
    add();g(dx,dy,21,j?teal:gold,power*.54,true);
    f(x,y,17+21*d,j?pearl:ivory,power*.5);over()
   }
   disk(dx,dy,rr,rr*.73,j===1?'#057980':i%6===0?vermilion:'#bb7e2a',(.49+.49*d)*power,t+q*8);
   if(i%5===0)disk(x,y,rr*1.24,rr*1.24,vellum,power)
  }
 }
 if(foreground){
  add();f(2,-123,52,ivory,k*(.6+.32*cos(6*t)));
  const inkFlow=k*gate(t,7.86,12.77,.36);
  for(let j=0;j<94;j++){
   let [a,b,d,h]=dust[j+1724],q=fract(t*1.7+a),r=(61+95*b)*q;
   let x=r*cos(d*TAU),y=r*sin(d*TAU)*.66-q*23;
   if(j%3===0){add();g(x,y,27,ivory,inkFlow*(1-q),true)}
   else{over();disk(x,y,3.4*h,1.8*h,j%5?darkInk:vermilion,inkFlow*(1-q),TAU*d)}
  }
 }
 c.restore()
}
function ceramic(t,rig,k){
 if(k<=.002)return;
 nibGlow(t,rig,k,false);
 const {m,project,angle,px,py,s}=rig;
 const mesh=meshData.mesh,N=meshData.sides,rows=mesh.length/N;
 const vertices=mesh.map(([x,y,z],i)=>{
  let [ax,ay]=meshData.delta[Math.floor(i/N)];
  return project(x+ax*m[12],y+ay*m[12],z)
 });
 over();
 const vsh=[];
 for(let j=0;j<N;j++){
  let q=(j+.5)*TAU/N;
  let X=m[0]*cos(q)+m[1]*sin(q),Y=m[4]*cos(q)+m[5]*sin(q),Z=m[8]*cos(q)+m[9]*sin(q);
  let nx=X/s,ny=Y/s,nz=Z/s;
  if(ny>.051)continue;
  let fill=clamp(.28+.54*(-.43*nx-.77*ny+.46*nz));
  let gloss=.79*bell(nx+.39,.103)+.46*bell(nx-.77,.138);
  vsh.push([j,ny,shimmerPalettes.map(([a,b,d],kind)=>{
   let color=a.map((low,index)=>{
    let high=b[index],glint=d[index],val=mix(low,high,clamp(fill*1.3));
    return Math.round(mix(val,glint,clamp(gloss*(kind===1?.8:1.32))))
   });
   return 'rgb('+color.join(',')+')'
  })])
 }
 vsh.sort((a,b)=>b[1]-a[1]);
 for(let i=0;i<rows-1;i++){
  let id=meshData.materials[i];
  for(let [j,ny,palette] of vsh){
   let a=i*N+j,b=i*N+(j+1)%N,clr=palette[id];
   poly([vertices[a],vertices[b],vertices[b+N],vertices[a+N]],clr,k,clr,.84)
  }
 }
 // Silk, fine bristles, and a gold-line infinity inlay.
 at(px,py,s,angle);
 for(let j=0;j<39;j++){
  let [a,b,d]=dust[913+j],off=2*a-1;
  drawCurve(v=>[off*26*pow(sin(v*1.72),1.37)+(13+4*sin(t*7))*sin(pi*v)**2,-113*v],28,j%3?'#46555e':'#010609',.54+b*.5,k*(.29+.32*d))
 }
 for(let j=0;j<4;j++)drawCurve(v=>[10*cos(j*1.57+v*4.84+t*.83),-146-18*v],26,'#ad6c18',1,k*.8);
 for(let j=0;j<2;j++)drawCurve(v=>[9*sin(2*v*TAU)+j*1.02,-256+22*cos(v*TAU)],99,'#b68537',1.3,k);
 for(let j=0;j<13;j++){
  let fn=v=>[(20+j*1.53)*sin(v*5.11+t*4-.18*j)*v,-403-70*v+9*sin(v*4+j*.35)];
  drawCurve(fn,27,j%4?vermilion:'#ee602f',1.71,k)
 }
 c.restore();nibGlow(t,rig,k,true);
 // Curved wake lags behind the tip even when seeking directly into the flourish.
 const power=gate(t,7.26,13.26,.5);
 if(power>0){
  for(let j=0;j<149;j++){
   let [a,b,d,h]=dust[j+1134],q=fract(a+2.06*t),idx=clamp(Math.round((t-.44*q-5.7)*30),0,252);
   let M=meshData.keys[idx],x=800+M[3]*100+(d-.5)*76*q,y=450-M[11]*100-(21+b*102)*q;
   if(j%4===0){add();g(x,y,11+17*h,gold,.69*power*(1-q),true)}
   else{over();disk(x,y,1.4+h*3,1+h*2,j%3===0?ink:'#af631c',power*(1-q),b*2)}
  }
 }
 over()
}

