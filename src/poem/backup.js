// A small z-buffer rasterizer is used if WebGL is unavailable. It shares both Blender meshes.
let spare;
function softwareActor(id,t,[x,y,sz,roll],yaw,step,alpha){
 const {vertices:v,indices:idx,n}=unpackModel(id);
 let z=clamp(D*sz,.26,1.03),w=Math.ceil(1100*z),h=Math.ceil(986*z);
 if(!spare||spare.s.length<n*6||w>spare.w||h>spare.h){
  let sheet=document.createElement('canvas');
  sheet.width=w;sheet.height=h;
  const ctx=sheet.getContext('2d');
  spare={s:new Float32Array(40000*6),w,h,sheet,ctx,image:ctx.createImageData(w,h),Z:new Float32Array(w*h)}
 }
 let {s,sheet,ctx,image,Z}=spare;w=spare.w;h=spare.h;
 Z.fill(-1e3);let rgba=image.data;rgba.fill(0);
 let warm=id===1,cs=cos(roll),sn=sin(roll),cy=cos(yaw),sy=sin(yaw),beat=t*4.95;
 const gait=typeof step==='object'?step:null;
 if(gait)step=0;
 const rot=[[0,0,0],[0,0,0],[5,131,-.06+.045*cos(t*2.6)],[-89,15,.21*sin(t*13.42)],[31,-69,.26*sin(beat)+.32*step],[-31,-69,-.26*sin(beat)-.32*step],[77,81,.112*sin(beat-.8)+.22*step-.083],[-60,77,.23*sin(beat)+.12],[0,0,0],[0,0,0],[-46,73,.44*t]];
 if(gait){rot[6][2]=.23*gait.swing+.04;rot[7][2]=.17+.58*gait.swing;rot[15]=[-14,-50,-.13+.17*gait.swing]}
 for(let q of rot.filter(Boolean)){q[3]=cos(q[2]);q[4]=sin(q[2])}
 let pigments=[0x3b5e78,warm?0x7c3022:0x1b5071,0x148ba1,0xbe7d31,0xffcb67,warm?0xffefad:0x77fdff,0x9c2412,0xa4bdce,0x070c18,0xea9643,0x562316,0xdbffff,0xffdcac];
 for(let j=0,i=0;j<v.length;j+=10,i+=6){
  let a=v[j]/32,b=v[j+1]/32,d=v[j+2]/32;
  let X=v[j+3]/32760,Y=v[j+4]/32760,Q=v[j+5]/32760,mat=v[j+8],bone=v[j+9];
  if(gait&&(bone===4||bone===5||bone>=11&&bone<15)){
   let id=(bone<6?bone-4:bone-9)*4,m=gait.rig,C=m[id],S=m[id+1],ax=a;
   a=C*a-S*b+m[id+2];b=S*ax+C*b+m[id+3];
   let tx=X;X=C*X-S*Y;Y=S*tx+C*Y
  }else if(bone===1){
   let u=max(0,-(a+30)/495),q=10*u-4.2*t+b*.006;
   b+=u*(82*sin(q)+17*sin(q*1.93+t));d+=69*u*cos(q);
   X-=.54*u*cos(q)*Y
  }else if(bone>1){
   if(!gait&&bone>=11)bone=(bone===11||bone===13)?4:5;
   let r=rot[bone],ax=a-r[0],by=b-r[1];
   a=r[0]+ax*r[3]-by*r[4];b=r[1]+ax*r[4]+by*r[3]
  }
  let ax=cy*a+sy*d,dp=d*cy-a*sy,p=z/(1-dp*.00074);
  s[i]=700*z+(cs*ax-sn*b)*p;s[i+1]=490*z-(sn*ax+cs*b)*p;s[i+2]=dp;
  let xx=cy*X+sy*Q,zz=cy*Q-sy*X;
  if(zz<0){Y=-Y;xx=-xx;zz=-zz}
  let level=max(.01,.53*xx+.74*Y+.42*zz);
  let edge=(1-zz)**3,rim=38*edge+168*max(0,xx)**6;
  let lum=mat===5?1.5:(.26+level*.83+edge*.48);
  let spec=(mat===3||mat===7?137:42)*level**19;
  let col=pigments[mat];
  s[i+3]=(col>>16)*lum+spec+rim*(warm?1:.41);
  s[i+4]=(col>>8&255)*lum+spec+rim*.7;
  s[i+5]=(col&255)*lum+spec+rim*(warm?.29:1)
 }
 for(let j=0;j<idx.length;j+=3){
  let a=idx[j]*6,b=idx[j+1]*6,l=idx[j+2]*6;
  let ax=s[a],ay=s[a+1],bx=s[b],by=s[b+1],dx=s[l],dy=s[l+1];
  let ll=max(0,Math.ceil(min(ax,bx,dx))),rr=min(w-1,max(ax,bx,dx)|0);
  if(rr<ll)continue;
  let top=max(0,Math.ceil(min(ay,by,dy))),bot=min(h-1,max(ay,by,dy)|0);
  if(bot<top)continue;
  let area=(by-dy)*(ax-dx)+(dx-bx)*(ay-dy);if(abs(area)<1e-4)continue;
  let ux=(by-dy)/area,uy=(dx-bx)/area,vx=(dy-ay)/area,vy=(ax-dx)/area;
  for(let r=top;r<=bot;r++){
   let u=(ll-dx)*ux+(r-dy)*uy,e=(ll-dx)*vx+(r-dy)*vy;
   for(let col=ll;col<=rr;col++,u+=ux,e+=vx){
    let f=1-u-e;if(min(u,e,f)<0)continue;
    let o=r*w+col,zp=u*s[a+2]+e*s[b+2]+f*s[l+2];if(zp<Z[o])continue;
    Z[o]=zp;o*=4;
    for(let k=0;k<3;k++)rgba[o+k]=u*s[a+3+k]+e*s[b+3+k]+f*s[l+3+k];
    rgba[o+3]=255
   }
  }
 }
 ctx.putImageData(image,0,0);
 c.save();over();c.globalAlpha=alpha;c.drawImage(sheet,x-700*sz,y-490*sz,w/z*sz,h/z*sz);c.restore()
}
