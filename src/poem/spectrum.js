// A detector sees hits, not continuous paths. Reverse a family of fitted
// helices through those same discrete hits; depth is retained until projection.
function traceBack(t){
 let face=ramp(t,.09,1.69),focus=ramp(t,1.62,2.5),send=ramp(t,2.05,2.66);
 let yaw=1.06-.98*face,roll=-.32+.49*face+.17*t,pitch=-.16+.33*face;
 let c1=cos(yaw),s1=sin(yaw),c2=cos(pitch),s2=sin(pitch);
 let zoom=.84+.252*face+.28*focus,ox=800+176*(1-face),oy=392;
 const proj=(r,a,z)=>{
  let x=r*cos(a+roll),y=r*sin(a+roll),u=x*c1+z*s1,w=z*c1-x*s1;
  let depth=w*c2-y*s2,d=1380*zoom/(1380+depth);
  return [ox+d*u,oy+d*(y*c2+w*s2)]
 };
 const event=(n,u)=>{
  let [b,e,h,k]=dust[n+2019],r=384*u;
  let theta=n*2.399963+.29*(e-.5),curv=(n%2?1:-1)*(.19+.78*b),a=Math.asin(curv*u);
  let z=a/curv*(k-.5)*279;
  return proj(r,theta+a,z)
 };
 night(t+34);add();
 haze(ox,oy,744,'#153187',.56);haze(ox-287,oy-121,691,'#0374a0',.33);
 // Depth-coded open barrel. Nine layers register the intersections below.
 const radii=[.178,.241,.307,.441,.534,.653,.78,.938,1];
 for(let side of [1,-1])for(let j=8;j>=0;j--){
  let rr=radii[j],r=rr*384,z=side*(157+106*rr);
  let count=32+j*4,light=bell(t-.44-.09*j,.169),q=side===1?.38:.87;
  let co=j===6?'#a7afff':j===8?pearl:teal;
  let solid=(1-.32*focus)*q;
  for(let l=0;l<3;l++){
   drawCurve(u=>proj(r-l*3,TAU*u,z+3*l),134,co,l?.82:1.81,(.36+.52*light)*solid)
  }
  for(let h=0;h<count;h++){
   let a=TAU*h/count,b=TAU*(h+.94)/count,xs=a-roll;
   let k=pow(.5+.5*cos(5*a+t*2-j),5),shine=k+light;
   let x1=proj(r,a,z),x2=proj(r,b,z),y1=proj(r,a,z-17*side),y2=proj(r,b,z-17*side);
   let muted=abs(sin(a+roll))>.92;
   if(j>3){
    over();poly([x1,x2,y2,y1],muted?'#164365':'#07324e',.79*solid,co,.68);
    poly([x1,x2,proj(r+8,b,z),proj(r+8,a,z)],'#235275',.78*solid,ice,.64)
   }
   add();seg(...x1,...x2,co,(.17+.69*shine)*solid,1.9+shine*2);
   if(h%2===0){
    seg(...x1,...proj(r-10,a,z),pearl,.61*solid,1);
    g(...x1,5+17*shine,co,(.18+.54*shine)*solid,true)
   }
   if(side<0&&j>=4&&h%2===0){
    seg(...x1,...proj(r,a,-z),co,(.11+.27*k)*solid,1.08);
    for(let h1=1;h1<9;h1++){
     let z1=z*(1-h1*.2);
     seg(...proj(r,a,z1),...proj(r,b,z1),ice,.32*solid,.97)
    }
   }
  }
 }
 for(let j=0;j<27;j++){
  let [a,b,h,k]=dust[442+j],co=['#ff9c91',teal,ice,ivory,'#bbaeff'][j%5];
  let start=.29+.31*a,reach=ramp(t,start,start+.69);
  if(!reach)continue;
  let line=v=>event(j,v),until=1-ramp(t,1.13+.31*k,1.92+.2*h);
  if(until<1){
   let opacity=(.48+.44*b)*(1-.46*send);
   drawCurve(line,79,co,7,opacity*.083,until,1);
   drawCurve(line,79,co,1.43+.76*h,opacity,until,1);
   if(until>.004)g(...line(until),27,pearl,.93,true)
  }
  for(let r of radii){
   if(reach<r)continue;
   let [x,y]=line(r),hit=bell(reach-r,.13)*(1-face);
   let lit=bell(until-r,.127)+hit;
   let v=(.69+.24*h)*(1-.38*focus);
   g(x,y,13+28*lit,co,v,true);
   disk(x,y,2.29+1.83*lit,2.29+1.83*lit,pearl,v)
  }
 }
 // At the common origin the reconstructed event gives way to the two inks.
 if(focus>0){
  add();f(ox,oy,90+58*bell(t-2.11,.15),pearl,focus);
  wave(ox,oy,508,t-1.94,ice,.82);
  for(let side of [-1,1]){
   let co=side<0?ice:ivory,to=twinInk(side,.12,0);
   for(let j=0;j<21;j++){
    let path=v=>[mix(ox,to[0],v)+side*63*sin(v*pi)+9*cos(j*.3)*sin(pi*v),mix(oy,to[1],v)+37*sin(v*pi*2)*sin(j*.21)];
    drawCurve(path,37,co,1.13,.46,0,send);
    g(...path(send),15,co,.29*send,true)
   }
  }
 }
}
