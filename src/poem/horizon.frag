#version 300 es
precision highp float;
precision highp int;
in vec2 uv;
uniform vec4 uTime;
uniform vec4 subject;
out vec4 color;
const vec3 copper=vec3(1.0,.379,.087),ice=vec3(.082,.55,1.),blue=vec3(.043,.161,.34);
mat2 turn(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
float hash(vec2 p){
 vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);
 return fract((q.x+q.y)*q.z);
}
float no(vec2 p){
 vec2 id=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(id),hash(id+vec2(1,0)),f.x),mix(hash(id+vec2(0,1)),hash(id+1.),f.x),f.y);
}
float cloud(vec2 v){
 float a=.55,s=0.;
 for(int i=0;i<6;i++){
  s+=a*no(v);v=mat2(1.63,-1.29,1.29,1.63)*v+17.51;a*=.51;
 }
 return s;
}
float lum(float x,float k){return exp(-abs(x)*k);}
vec3 sparks(vec2 p,float sc,float t,float radius){
 vec2 g=p*sc,idx=floor(g);float n=hash(idx),k=hash(idx+202.);
 vec2 d=fract(g)-.17-.66*vec2(n,k);float r=dot(d,d);
 float power=pow(hash(idx+76.),7.)*(.66+.34*sin(27.*n+t*(.21+k)));
 vec3 co=mix(vec3(.4,.85,1.),vec3(1.,.66,.28),smoothstep(.52,.93,k));
 return power*co*(exp(-r*radius)+.055*exp(-r*64.));
}
vec3 beam(vec2 p,vec3 col){
 float r=max(.0001,length(p));
 return col*(.00051/(r*r+.00008)+1.38*lum(p.y,600.)*lum(p.x,4.2)+.44*lum(p.x,802.)*lum(p.y,30.)+.12*lum(p.y,56.)*lum(p.x,5.));
}
vec3 gate(vec2 p,float t){
 float launch=smoothstep(1.15,5.9,t),rip=smoothstep(5.72,8.2,t),dive=smoothstep(7.,11.34,t);
 vec2 center=vec2(.004,.015+.08*smoothstep(2.,4.,t));
 vec2 q=turn(-.012-.15*dive)*(p-center);
 float r=length(q),a=atan(q.y,q.x);
 float radius=.007+.39*rip+1.1*pow(dive,3.);
 float zoom=1.+3.4*dive;
 vec2 b=vec2(q.x,(q.y+sin(q.x*6.+t*.51)*.036*launch)*mix(3.6,1.18,rip));
 b=turn(.11*sin(t*.63)+.47*rip/(.36+length(b)))*b;
 float h=length(b);
 vec2 st=b*mix(2.3,1.71,dive)+vec2(.2*t,-.065*t);
 float n=cloud(st),m=cloud(st*2.4+n*2.14-t*.066),w=cloud(st*5.+vec2(n,m)*2.8);
 float lane=abs(h-radius+(n-.51)*.21+(m-.5)*.11);
 float filament=pow(clamp(1.-abs(m*.7+w*.3-.56)*2.,0.,1.),9.);
 vec3 col=mix(ice*.7,vec3(1.,.497,.164),smoothstep(.42,.61,n+.24*q.x));
 vec3 L=col*lum(lane,4.2)*(n*n*.89+filament*.46)*launch;
 L+=mix(ice,copper,.42+.39*sin(a+1.47))*lum(lane,25.)*(.2+2.*w*w)*rip;
 L+=vec3(.26,.57,.93)*lum(lane,112.)*rip;
 L*=.3+1.7*pow(w+.14,2.);
 L+=vec3(.18,.4,.77)*.08*lum(h,1.3)*launch;
 L+=beam(q,vec3(1.,.67,.34))*smoothstep(.51,2.85,t)*(1.-rip);
 float slit=abs(q.y+.004*sin(q.x*21.+t*1.55));
 L+=vec3(.79,.41,.16)*lum(slit,376.)*lum(q.x,2.5)*(1.-rip)*launch;
 
 float pulse=lum(t-2.6,8.)*.96+lum(t-6.6,6.5)*1.29+lum(t-7.94,5.)*.62;
 L+=beam(q,ice*1.35)*pulse+col*lum(lane,7.)*pulse;
 L+=sparks(p/zoom+vec2(.006*t,0.),37.,t,408.)*launch*.48;
 L+=sparks(p/zoom+vec2(.001*t,0.),110.,t,108.)*launch*.12;
 L*=smoothstep(.55,1.95,t);
 return L;
}
vec3 tide(vec2 p,float t){
 float k=0.294+.008*sin(p.x*5.+t)+.0029*sin(34.*p.x-t*2.)+.003*sin(115.*p.x+2.*t);
 float z=max(0.,k-p.y),b=p.x*3.;
 vec2 sheet=vec2(b*1.6,.17/(.017+z));
 float wave=no(sheet*3.+t*.76);
 float caustic=pow(max(0.,1.-abs(cloud(sheet*.94+t*.18)-.54)*4.),7.);
 float s=p.x+z*.36;
 float rays=.57*no(vec2(17.*s,t*.73))+.32*no(vec2(57.*s,t*1.22))+.11*no(vec2(151.*s,t*.68));
 vec3 L=mix(vec3(.008,.125,.167),vec3(.001,.006,.034),smoothstep(.0,.45,z));
 L+=vec3(.077,.81,1.)*(.25+.79*wave)*pow(rays,3.)*lum(z,3.);
 L+=vec3(.22,1.,1.)*(.14+2.7*caustic*wave)*lum(z,9.);
 L+=vec3(.1,.66,1.)*.065*caustic*smoothstep(.45,.69,z);
 if(p.y>k)L=blue*.052+.021*blue*no(sheet+t);
 return L+lum(p.y-k,320.)*vec3(.19,.78,1.)*(.4+2.*wave);
}
vec3 ether(vec2 p,float t,float mode){
 vec2 focus=vec2((subject.x-800.)/900.,(450.-subject.y)/900.);
 vec2 d=p-focus;
 bool bard=mode==2.;
 float shift=mode*8.;
 float m=sin(.36*t+.8),h=mix(.27,-.42,float(bard));
 vec2 a=turn(h)*p;
 vec2 f=a*vec2(1.7,2.45)+vec2(t*.074,shift);
 float n=cloud(f),j=cloud(2.34*f+n*1.54+.037*t),w=cloud(4.87*f+vec2(n,j)*2.47-.018*t);
 float ridges=pow(max(.0,1.-2.*abs(w*.46+j*.54-.53)),8.);
 float veil=lum(a.y+.21*(n-.42)+.17*sin(p.x*4.+m),5.);
 vec3 warm=vec3(.97,.304,.067),cold=vec3(.064,.37,.92);
 vec3 co=mix(cold,warm,smoothstep(.41,.71,n+.15*m-.22*p.x));
 if(mode==5.)co=mix(cold*.6,warm,.5+.5*clamp(-p.x*2.4,-1.,1.));
 if(mode==7.)co=mix(vec3(.25,.045,.62),ice,.4+.34*sin(2.*a.x+t));
 if(mode==4.)co=vec3(.12,.39,.71);
 if(mode==8.)co=mix(blue,vec3(.21,.73,.93),n);
 vec3 L=vec3(.001,.003,.008)+co*(.11+.63*ridges+.28*j)*veil*n*w;
 L+=co*.09*pow(w,2.)*j+blue*lum(p.y,3.)*.036;
 if(mode==2.||mode==3.){
  vec3 key=bard?copper:ice;
  vec2 b=d+vec2(.094,.098);
  float r=length(b);
  L+=key*(.12+.72*w)*lum(r,.1+4.6/max(.35,subject.z))*(.33+n);
  L+=key*(.27+.38*ridges)*lum(d.y-d.x*.18+.078*sin(3.*d.x),17.)*lum(d.x,2.3)*(.52+.81*j);
  L+=beam(d+vec2(.175,.033),key)*.52;
 }
 if(mode==4.){
  float mist=lum(p.y+.09-.18*sin(p.x+t*.32),3.);
  L+=vec3(.22,.44,.65)*(.07+1.13*pow(w,3.)+.32*j*j)*mist;
 }
 if(mode==8.){
  float r=length(p-vec2(.0,.24));
  L+=ice*(.013+.12*w)*lum(r,2.9);
 }
 L+=sparks(p+vec2(.003*t,0),99.,t,152.)*.16;
 L+=sparks(p+vec2(.005*t,-.005*t),38.,t,314.)*(.23+.34*veil);
 return L;
}
float rugged(float x,float seed){
 float q=0.,z=.46;
 for(int i=0;i<7;i++){
   q+=z*abs(no(vec2(x,seed))*2.-1.);
   z*=.57;x=2.19*x+.053;
 }
 return q;
}
vec3 landscape(vec2 p,float t,float m,vec3 L){
 float open=m==8.?smoothstep(4.47,6.5,t):1.;
 if(open<.002)return L;
 float strike=m==8.?smoothstep(9.42,9.61,t)*(1.-smoothstep(9.98,10.61,t))*smoothstep(-.024,.026,p.y-.114+.684*smoothstep(9.42,9.991,t)):0.;
 vec2 q=p;
 q.y+=.81*(1.-open);q.x*=.63+.37*open;
 for(int i=0;i<6;i++){
  float j=float(i),distance=(6.-j)/6.;
  float x=q.x*(4.+j*.17)+j*1.75+t*(.026+.009*j);
  float ridge=rugged(x,i==1?8.:9.37+j*7.);
  float h=.27-.094*j-ridge*.38+.087*cos(5.*q.x+4.*j)-.12*exp(-abs(q.x)*4.);
  float z=q.y-h;
  if(z<=0.){
    float cuts=cloud(vec2(x*7.+3.6*z,z*2.6+13.*j));
    float snow=smoothstep(.51,.72,cuts+z*.92);
    float light=distance*distance;
    vec3 base=mix(vec3(.0005,.002,.006),vec3(.048,.11,.15),light);
    base*=.22+.67*cuts+snow*.91;
    base+=vec3(.1,.31,.53)*lum(z,54.)*(.61*cuts+.45*snow)*distance;
    base+=ice*strike*lum(q.x,3.93)*(.14+.7*snow)*lum(z,9.);
    L=base;
  }
  float veil=lum(z+.051,18.)*distance*cloud(vec2(q.x*3.+.1*t,53.*j+q.y*7.));
  L+=vec3(.035,.124,.192)*veil*.62;
 }
 L+=vec3(.33,.78,1.0)*strike*lum(q.x,17.)*.65;
 return L;
}
vec3 sandstone(vec2 px,float t,vec3 sky){
 vec2 s=vec2(1600.*px.x,900.*(1.-px.y));
 float dist=s.y-101.,v=dist/526.;
 float edge=771.+457.*v;
 float cut=147.+1210.*smoothstep(.16,2.08,t);
 float v2=(s.x-771.)/666.;
 float left=771.-568.*v;
 float right=771.+666.*dist/415.;
 float l=771.+457.*v;
 float floorY=627.-111.*clamp((s.x-1228.)/209.,0.,1.);
 if(s.y>525.){
  vec2 st=vec2(s.x/142.,(s.y-636.)/26.);
  float q=cloud(st+t*.068);
  sky=mix(sky,vec3(.008,.015,.026)+vec3(.05,.041,.034)*q,smoothstep(525.,651.,s.y));
 }
 float d=min(min(s.x-left,right-s.x),floorY-s.y);
 if(v<.0||d<0.)return sky;
 float side=step(edge,s.x);
 float yy=dist+side*(s.x-edge)*.372;
 vec2 wall=vec2(s.x*(1.+side*.36),yy)+vec2(0.,1.96*no(s*.038));
 float row=floor(wall.y/10.3);
 vec2 block=wall/vec2(25.,10.3)+vec2(8.*hash(vec2(row,1.)),0.);
 vec2 gap=.5-abs(fract(block)-.5);
 float mortar=smoothstep(.0,1.,min(gap.x*16.,gap.y*8.));
 float stone=hash(floor(block)),relief=cloud(wall*.061);
 float grit=hash(floor(wall))*no(wall*.57);
 vec3 hue=mix(vec3(.54,.267,.089),vec3(.039,.054,.091),side);
 vec3 base=hue*(.17+.67*stone+.46*grit)*(.64+.42*mortar)*(.34+1.34*relief);
 base*=.43+.43*no(s*.009)+.52*(1.-v);
 base+=vec3(.69,.46,.21)*lum(fract(block.y)-.1,12.)*(.26+.26*grit)*(1.-side);
 base+=vec3(.81,.45,.091)*lum(d,.26);
 base+=vec3(.23,.16,.08)*lum(edge-s.x,.36);
 float reveal=(1.-smoothstep(cut-31.,cut+37.,s.x))*(1.-side);
 vec3 density=vec3(.002,.012,.029)+vec3(.014,.062,.123)*mortar*relief;
 density+=vec3(.006,.033,.063)*(.5+.5*sin(.872*wall.y+2.*relief));
 density*=.61+1.2*hash(floor(s));
 vec3 L=mix(base,density+.104*base,reveal);
 return L+vec3(.16,.83,1.)*(lum(s.x-cut,.057)*.35+lum(s.x-cut,.74))*(1.-side);
}
// Layered light through the canopy, then a continuous dive through a bed of moving cell walls.
vec3 canopy(vec2 p,float t){
 vec2 v=p+vec2(.02*t,-.014*t);
 float n=cloud(3.2*v+3.);
 float fog=smoothstep(.13,.85,n+.44*p.y+.17);
 vec3 light=vec3(.47,.93,.29);
 vec3 col=vec3(.001,.009,.01)+vec3(.03,.19,.106)*fog;
 float a=atan(p.x-.28,.98-p.y);
 float ray=pow(no(vec2(a*17.+t*.23,.07*t)),2.)+.49*no(vec2(a*109.-t*.33,8.));
 col+=light*(.177*ray+.39*pow(no(v*4.),3.))*fog;
 for(int i=0;i<4;i++){
  float h=float(i),z=1.+h*1.03;
  vec2 b=vec2(v.x*11./z+v.y*.41+.151*t/z+19.*h,0.);
  float seed=hash(floor(b));
  float d=abs(fract(b.x)-.19-.54*seed)-(.029+.067*seed+.039*h)*(.91-.49*p.y);
  col=mix(col,vec3(.005,.066,.034)*(1.23-h*.31),.71*(1.-smoothstep(-.04,.065,d)));
  vec2 u=p*(19.-h*4.)+vec2(8.5*h+.02*t*z,.051*t);
  float m=hash(floor(u));
  float k=length(fract(u)-.5+.19*cos(vec2(25.,92.)*m));
  col+=mix(light,vec3(.05,.69,.36),m)*pow(m,4.)*(.105+.21*sin(m*2.9+1.2*t+h))*(1.-smoothstep(.064,.35,k))*(.25+fog);
 }
 col+=light*ray*(.034+fog*.17)*exp(-length((p-vec2(.24,.37))*vec2(1.9,2.)));
 return col*(.92+.24*cloud(p*21.))*(1.-smoothstep(.13,.97,length(p))*.83);
}
vec3 cytoplasm(vec2 p,float t){
 float d=15.,e=25.,seed=0.;
 p+=.021*vec2(sin(8.*p.y+t),cos(6.*p.x+.72*t));
 vec2 u=turn(.49)*p*vec2(2.9,4.7)+vec2(.14*t,0.);
 vec2 id=floor(u),v=fract(u);
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){
  vec2 k=vec2(i,j);float m=hash(id+k);
  vec2 a=k+.5+.36*sin(32.*vec2(m,hash(id+k+47.))+.26*t)-v;
  float r=dot(a,a);
  if(r<d){e=d;d=r;seed=m;}else e=min(e,r);
 }
 float edge=sqrt(e)-sqrt(d);
 float h=cloud(p*7.4-.23*t+.21*no(p*23.+t));
 vec3 col=mix(vec3(.0008,.008,.029),vec3(.012,.065,.174),seed)*(.18+2.2*h*h);
 col+=vec3(.043,.185,.265)*(.29*lum(edge,.11*68.)+.79*lum(edge-.027,82.))*(.14+h);
 col+=vec3(.084,.171,.29)*lum(edge-.088,127.)*(.14+h);
 col+=vec3(.16,.13,.23)*pow(h,6.)+sparks(p+.01*t,137.,t,82.)*vec3(.041,.18,.032);
 return col;
}
vec3 breach(vec2 p,float t){
 vec2 q=p-vec2(.0,.065);
 float a=atan(q.y,q.x),r=length(q);
 float pass=smoothstep(1.06,3.25,t);
 float z=log(.05+r)-t*.72-2.4*pass;
 vec2 s=vec2(cos(a),sin(a));
 float m=cloud(4.11*s+vec2(.34*z,z*1.2));
 float n=cloud(7.*s+vec2(z*.61,-z*.51));
 float rim=r-.06-pass*1.18-.123*m;
 vec3 col=mix(vec3(.002,.02,.056),vec3(.013,.002,.03),s.x*.5+.5);
 vec3 tone=mix(vec3(.24,.032,.54),vec3(.027,.52,.69),smoothstep(-.65,.23,s.x+.26*m));
 col+=tone*pow(m*n,2.1)*1.6*(1.-pass*.75);
 col+=tone*(.2+m)*(.25*lum(rim,5.)+1.8*lum(rim,29.)+.34*lum(rim-.032,131.));
 col+=vec3(.67,.63,.51)*lum(rim,119.)+vec3(.33,.23,.1)*pow(n,7.)*lum(rim,.94)*6.;
 return col+sparks(p,82.,t,95.)*.2;
}
// Rotating spiral arms and the dark dust lanes between them.
vec3 stellarDisk(vec2 p,float t){
 vec2 screen=vec2(800.,450.)+vec2(900.,-900.)*p;
 float x=1600.-subject.x;
 vec2 g=turn(.39-.14*sin(.52*t))*((screen-vec2(x,subject.y))/(258.*subject.z));
 g.y*=1.36;
 float r=length(g);
 float angle=atan(g.y,g.x)+3.21*log(1.+3.*r)-.26*t;
 vec2 co=turn(-.26*t)*g;
 float dust=cloud(co*5.2);
 float stripe=sin(2.*angle+2.*dust+.33*cloud(co*17.));
 float arms=pow(.5+.5*stripe,2.43)+.28*pow(.5+.5*cos(angle*5.+3.*dust),2.);
 float speck=hash(floor(co*384.));
 float depth=exp(-r*1.56)*(1.-smoothstep(.63,1.49,r));
 vec3 hue=mix(vec3(1.,.31,.089),vec3(.31,.48,1.),smoothstep(.1,1.06,r));
 vec3 base=vec3(.0009,.004,.012)+vec3(.002,.014,.013)*cloud(6.*p+.15*t);
 vec3 stars=sparks(p,51.,t,193.)*.74+sparks(p,129.,t,136.)*.15;
 vec3 disc=hue*(.19+arms*2.6)*dust*(.6+.83*speck);
 disc+=vec3(1.,.61,.17)*(1.1*exp(-r*7.)+9.8*exp(-r*25.));
 disc+=vec3(1.,.83,.54)*step(.984,speck)*dust*7.*arms;
 disc*=.35+1.08*smoothstep(.27,.65,cloud(co*13.));
 return base+disc*depth+stars+vec3(.75,.49,.22)*exp(-25.*abs(g.y-.31*g.x))*exp(-6.*r);
}
vec3 windSeeds(vec2 p,float t){
 vec2 q=p+vec2(.051*t,.03*sin(t*.46));
 vec3 d=vec3(.001,.003,.009);
 float curtain=smoothstep(2.64,3.61,t);
 float mist=cloud(3.*q+1.4*cloud(1.3*q));
 float back=lum(length(p-vec2(.26,.29)),2.9);
 vec3 bronze=vec3(.93,.251,.048);
 float w=p.x+.46*p.y;
 d+=mix(vec3(.006,.112,.185),bronze*.37,smoothstep(-.63,.47,w))*mist*mist*(.45+back*3.);
 d+=bronze*pow(back,5.)*.37;
 d+=vec3(.032,.063,.12)*lum(w-.25,2.6)*pow(cloud(vec2(16.*w,.6*p.y)+t*.19),3.);
 for(int i=0;i<3;i++){
  float z=float(i);
  vec2 at=vec2(6.+8.*z)*p-vec2((1.+.33*z)*t,.35*t);
  vec2 id=floor(at),uv=fract(at)-.5;
  float dist=length(uv-.37*sin(id*53.8));
  float r=.08+.22*hash(id+3.);
  float power=pow(hash(id),7.)*.34*(1.+sin(hash(id)*52.+t));
  d+=mix(ice,bronze,hash(id+8.))*power*(.19*lum(dist-r,48.)+.33*(1.-smoothstep(.4*r,1.13*r,dist)));
 }
 d*=1.-.86*curtain;
 d+=vec3(.008,.08,.11)*curtain*mist*lum(p.x-(subject.z-800.)/900.,4.);
 return d;
}
// A moving waterline splits two different light transports at the same screen coordinate.
vec3 doubleHorizon(vec2 p,float t){
 float u=.5+p.x*.5625,progress=smoothstep(.27,3.30,t);
 float seam=(23.-254.*(u-.5)*(2.*progress-1.)-96.*sin(5.9*u-1.82*t)-19.*sin(13.*u+1.73*t))/900.;
 float rel=p.y-seam;
 float n=cloud(vec2(p.x*8.-.45*t,p.y*2.8+1.4));
 float sun=.6*sin(.43*t-1.6);
 vec2 sunPt=p-vec2(sun,.332+.046*sin(.83*t));
 float rim=length(sunPt),heat=lum(rim,4.);
 vec3 sky=mix(vec3(.01,.027,.085),vec3(.114,.176,.352),lum(p.y-.15,4.31));
 sky+=mix(vec3(.017,.013,.052),vec3(.58,.39,.83),heat)*n*.86;
 sky+=vec3(.48,.28,.64)*pow(n,4.)*(.31+3.3*heat);
 sky+=vec3(.95,.61,.47)*(.042/(rim+.012)+2.6*(1.-smoothstep(.039,.040,rim)));
 sky+=sparks(p,60.,t,143.)*.31*smoothstep(.16,.44,p.y);
 for(int i=0;i<5;i++){
  float z=float(i);
  float x=p.x*(4.7+z*.61)+.028*t*(z+1.);
  float rid=rugged(x,91.+z*5.);
  float hill=.194-.044*z+.30*(rid-.34)+.095*sin(1.8*x+z*.77);
  float d=p.y-hill;
  float light=.16+.84*pow(clamp((cloud(vec2(x*2.9-p.y*16.,z+p.y*10.))*.61+.39*n),0.,1.),3.);
  float snow=lum(d,22.)*smoothstep(.021,.225,hill)*light;
  vec3 stone=mix(vec3(.007,.024,.051),vec3(.027,.089,.145),pow(z*.23,3.))*light;
  stone+=vec3(.23,.203,.37)*heat*lum(d,3.0)+vec3(.98,.62,.36)*snow*.65;
  stone+=vec3(.098,.17,.26)*smoothstep(.5,.84,n)*lum(d+.07,11.);
  sky=mix(sky,stone,1.-smoothstep(-.0006,.0006,d));
 }
 float z=max(0.,-rel);
 float w=p.x-.42*p.y+.073*sin(t*.62);
 vec2 at=vec2(w*4.,.38/(.026+z)+t*.51);
 float caustic=pow(1.-min(1.,abs(cloud(at)-.45)*4.),6.);
 float rays=no(vec2(21.*w,.38*t))*.54+no(vec2(68.*w,.38*t))*.32+.14*no(vec2(141.*w,.65*t));
 vec3 water=vec3(.001,.019,.052)+vec3(.005,.196,.221)*lum(z,7.);
 water+=vec3(.042,.57,.62)*(.3+.9*heat)*pow(rays,2.6)*lum(z,2.3);
 water+=vec3(.28,.89,.81)*(.16+caustic)*lum(z,14.)*n;
 water+=vec3(.116,.53,.48)*pow(n,5.)*.4;
 vec3 L=mix(water,sky,smoothstep(-.004,.006,rel+.004*(n-.48)));
 return L+vec3(.48,.76,.77)*lum(rel,153.)*(.22+n);
}
// The ordinary horizon separates two orders of magnitude. Galaxy dust is
// projected into a tilted rotating plane; the water below feeds cell membranes.
vec3 deepScale(vec2 p,float t){
 float reveal=smoothstep(.1,2.42,t),join=smoothstep(2.56,4.94,t);
 float line=p.y-.002;
 if(line<0.){
  float depth=-line;
  vec2 a=vec2(p.x,1.)/(.074+depth);
  float wav=no(a*vec2(4.,23.)+t*.7);
  vec3 film=vec3(.018,.123,.18)*(.26+wav*wav)*lum(depth,12.);
  film+=vec3(.07,.15,.21)*pow(wav,4.)*lum(depth,9.);
  film+=vec3(.123,.223,.228)*lum(line,113.);
  vec2 q=p+vec2(.014*t,.21+.09*(1.-reveal));
  float fog=cloud(q*4.+.67*cloud(7.*q+t*.081));
  vec3 sea=vec3(.0009,.007,.018)+vec3(.005,.136,.186)*pow(fog,3.);
  sea+=.13*cytoplasm(q*.83,t);
  return film+sea*smoothstep(.018,.14,depth);
 }
 vec2 sky=p+vec2(.006*t,.0);
 vec3 stars=sparks(sky,131.,t,77.)*.32+sparks(sky,54.,t,188.)*.96+sparks(sky,28.,t,472.)*.82;
 float scale=.78+.29*reveal;
 vec2 q=turn(.127+.051*sin(.71*t))*(p-vec2(-.078+.067*join,.401-.067*reveal))/scale;
 q.y*=3.25;
 float r=length(q),phi=atan(q.y,q.x);
 float th=phi-3.49*log(1.+r*3.4)+.35*t;
 vec2 s=turn(th)*vec2(r,0.);
 float wisp=cloud(9.*s+cloud(7.1*q+.13*t));
 float fog=cloud(17.*s+.33*cloud(q*31.+wisp));
 float arms=pow(.5+.5*cos(3.*th+4.1*wisp),2.2);
 float f=clamp(wisp*.77+fog*.43,0.,1.);
 float lane=pow(clamp(1.-abs(f-.653)*6.,0.,1.),2.);
 float blueArm=arms*pow(f,3.)*(1.-.81*lane)*lum(r,3.6);
 vec3 l=vec3(.001,.003,.018)+vec3(.058,.137,.29)*lum(line-.063,11.);
 l+=vec3(.062,.052,.195)*pow(wisp,3.)*lum(r,1.7);
 l+=mix(vec3(.126,.44,1.),vec3(.74,.49,.96),fog)*(3.8*blueArm+.47*lum(r,5.)*wisp);
 l+=vec3(.946,.136,.259)*pow(fog,6.)*arms*lum(r,2.8)*1.4;
 l+=stars*(.6+17.*blueArm)+sparks(s,79.,t,35.)*(.1+5.7*arms)*lum(r,3.);
 l+=vec3(.92,.529,.426)*lum(r,12.)*(.36+f)+vec3(.97,.83,.74)*lum(r,33.)*2.;
 l+=vec3(.317,.477,.83)*lum(q.y,86.)*lum(q.x,6.);
 return l;
}
// Life as six independent oscillations. There is one real optical interface;
// the curtain, glacial ridges and the source of each pulse are reflected.
vec3 resonanceAtSea(vec2 p,float t){
 float rise=smoothstep(.12,2.16,t),arc=smoothstep(3.19,5.57,t);
 float y=p.y+.109,z=max(.001,-y);
 float water=1.-smoothstep(-.002,.001,y);
 vec2 uvw=vec2(p.x+.033*t,.24)/(.027+z);
 float roll=no(uvw*vec2(2.44,36.)-t*.65)-.5;
 float wave=roll+.48*(no(uvw*vec2(8.,113.)+t*.6)-.5)+.27*(no(uvw*vec2(21.,232.)+t*1.41)-.5);
 vec2 w=vec2(p.x+water*.081*wave,abs(y)+.116*wave*water);
 vec2 q=vec2(w.x+.019*t,w.y);
 float neb=cloud(vec2(q.x*2.88,q.y*5.6)+cloud(q*5.7+t*.022));
 vec3 L=vec3(.00065,.002,.013)+vec3(.041,.056,.211)*pow(neb,3.);
 L+=vec3(.005,.063,.11)*lum(q.y,4.26);
 L+=(sparks(q,105.,t,114.)*.48+sparks(q,43.,t,213.)*.79+sparks(q,203.,t,51.)*.22)*(.27+neb);
 // Light is integrated along grazing folds in three spectral curtains.
 for(int k=0;k<3;k++){
  float i=float(k);
  float u=w.x-.13*(w.y-.15)*sin(4.3*w.x+.42*t)-.036*t+.155*i;
  float crease=.084*sin(4.7*u+1.14*t+i)+.044*sin(9.*u-1.34*t+3.*i);
  float rail=.117+.091*i+crease+.154*rise*lum(u+.1,2.4);
  rail=mix(rail,.061+.311*cos(w.x*2.04)+.01*i,arc*.87);
  float h=w.y-rail;
  float flow=u+.073*sin(10.*u+.45*t)+.029*sin(u*21.+.73*t)+.013*sin(49.*u-.65*t);
  float curtain=no(vec2(flow*71.,t*.46+i))+.63*no(vec2(flow*338.,-.6*t))+.43*no(vec2(flow*703.,t*.09));
  float power=.18+.82*pow(.5+.5*sin(5.*u+1.14*t+2.*i),2.);
  float flame=smoothstep(-.022,.042,h)*lum(h,7.3)+.28*lum(h,39.)+.15*lum(h,112.);
  vec3 tint=mix(vec3(.022,.86,.66),vec3(.22,.137,.85),smoothstep(.014,.241,h+.031*i));
  tint=mix(tint,vec3(.69,.207,.55),.53*pow(.5+.5*cos(u*4.+t*.4+4.*i),3.));
  L+=tint*flame*power*pow(curtain,2.7)*(.032+.27*rise)*(.96-.57*arc);
 }
 L+=vec3(.022,.183,.22)*lum(w.y-.04,23.)*neb;
 for(int i=0;i<4;i++){
  float h=float(i);
  float x=(w.x+.009*h*t)*(4.3+.25*h);
  float ridge=rugged(x,15.+h*23.);
  float level=.009+(.12-.027*h)*(.41+ridge)*(.31+1.16*abs(w.x));
  float dy=w.y-level;
  float stone=cloud(vec2(19.*x-w.y*47.,w.y*69.+h));
  float snow=pow(max(0.,(stone-.26)*1.64),2.)*lum(dy,37.)*ridge;
  vec3 mountains=vec3(.00054,.002,.009)+vec3(.003,.033,.061)*lum(dy,50.)+vec3(.119,.298,.34)*snow;
  L=mix(L,mountains*(1.-.22*h),1.-smoothstep(-.0006,.0011,dy));
 }
 L+=vec3(.031,.221,.31)*lum(w.y,190.)*(.16+neb);
 vec3 reflected=L*vec3(.56,.62,.81)*(.78+.65*wave);
 reflected+=vec3(.008,.145,.233)*pow(max(.02,.51+wave),4.)*lum(z,.66);
 reflected+=vec3(.013,.088,.091)*lum(z,8.6);
 return mix(L,reflected,water);
}
// Moving reflections below a fixed mountain shore. One registration for four senses.
vec3 lotusWater(vec2 p,float t){
 float dy=p.y+.045;
 float sea=1.-smoothstep(-.005,.002,dy);
 float z=max(.004,-dy);
 vec2 w=vec2(1.7*p.x,1.1)/(.08+z);
 float ripple=no(w*vec2(2.,7.)+vec2(.45,-1.13)*t)-.5;
 ripple+=.48*(no(w*vec2(8.,21.)+t*.87)-.5);
 vec2 q=vec2(p.x+sea*.05*ripple,abs(dy)+sea*.089*ripple);
 float n=cloud(vec2(3.5*q.x+t*.085,5.*q.y)+.73*cloud(5.*q-t*.018));
 vec3 L=mix(vec3(.007,.014,.058),vec3(.068,.19,.302),lum(q.y-.065,6.1));
 L+=vec3(.11,.089,.23)*pow(n,3.)*2.2+vec3(.214,.122,.13)*lum(q.y-.114,10.)*n;
 L+=sparks(q,58.,t,104.)*.41+sparks(q,117.,t,89.)*.15;
 for(int i=0;i<4;i++){
  float h=float(i),x=q.x*(4.2+.74*h)+.035*h*t;
  float top=(.275-.048*h)*(.44+.56*smoothstep(.17,.77,abs(q.x)))*rugged(x,41.+h*7.);
  float rel=q.y-top;
  vec3 tone=mix(vec3(.043,.113,.176),vec3(.001,.017,.04),h*.31);
  tone+=vec3(.008,.052,.071)*n*lum(q.y,13.);
  L=mix(L,tone,1.-smoothstep(-.002,.001,rel));
  L+=vec3(.045,.127,.16)*lum(rel,38.)*n;
 }
 L+=vec3(.093,.195,.24)*lum(q.y-.004,39.)*(.43+n);
 float a=length(vec2(p.x,.4-2.65*z));
 float l=sin(61.*a-t*7.+ripple*2.);
 vec3 water=L*vec3(.47,.71,.78)*(.68+.52*ripple);
 water+=vec3(.36,.16,.19)*lum(p.x+ripple*.28,7.6)*lum(z-.199,9.)*(.81+.8*ripple);
 water+=vec3(.057,.25,.29)*pow(max(.0,l),9.)*lum(a,2.3)*(.6+.7*ripple);
 return mix(L,water,sea);
}
// One storm, one contact point. The reconstructed contour and water
// disturbance use the same projection as the illuminated rock.
vec3 stormFold(vec2 p,float t){
 float Z=subject.z;
 vec2 q=(p-vec2(.0,-.058))/Z;
 float flash=subject.w;
 float water=1.-smoothstep(-.002,.003,q.y);
 float dep=max(.001,-q.y);
 vec2 pl=vec2(q.x,.42)/(.11+dep);
 float wave=no(pl*vec2(3.1,38.)+t*.38)-.5+.35*(no(pl*vec2(18.,61.)+t*.21)-.5);
 vec2 v=vec2(q.x+water*.051*wave,abs(q.y)+water*.061*wave);
 vec2 sky=vec2(v.x*.72-.072*t,v.y*1.5);
 float a=cloud(sky*3.51+cloud(sky*6.4)+.01*t);
 float b=cloud(sky*9.23+1.4*a+.81*cloud(sky*11.15));
 float thunder=pow(clamp(a*.56+.69*b,0.,1.),3.42);
 float power=lum(v.x-.073*sin(v.y*11.),4.32)*lum(v.y-.36,5.2);
 vec3 cloudTint=vec3(.111,.217,.81)*(.19+.92*flash);
 vec3 L=vec3(.004,.008,.036)+vec3(.042,.061,.207)*thunder;
 L+=mix(vec3(.55,.152,.279),vec3(.18,.238,.397),smoothstep(-.8,.8,v.x))*lum(v.y-.09,7.3)*(.21+b);
 L+=vec3(.61,.322,.124)*lum(v.y-.076,14.)*lum(v.x+.43,7.1)*a;
 L+=cloudTint*(.067*thunder+power*(.31+flash)*(.26+3.7*thunder));
 L*=.42+.58*smoothstep(.24,.66,a+.36*b);
 L+=sparks(sky,87.,t,144.)*.24;
 float dist=length(v*vec2(1.,1.06));
 float front=dist-.43*max(0.,t-1.19);
 float sound=(1.-smoothstep(-.054,.009,front))*smoothstep(1.2,1.74,t);
 float rays=0.;
 for(int j=0;j<5;j++){
  float i=float(j);
  float x=v.x;
  float r=rugged(4.58*x,28.3+i*8.2);
  float ridge=.082-.0135*i+(.32-.036*i)*r*(.4+.7*abs(x));
  ridge+=max(0.,.238-abs(x+.43-.024*i)*.97)*(.96-.14*i);
  ridge+=max(0.,.239-abs(x-.464-.041*i)*.832)*(.81+.071*i);
  ridge*=.45+.53*smoothstep(.0,.37,abs(x));
  float h=v.y-ridge;
  if(h<=.0){
   float nearZ=1.-i*.177;
   float fine=cloud(vec2(x*36.-v.y*28.*sign(x),v.y*23.+i));
   float sh=clamp(.23+5.*(r-.39)+.91*fine-.81,0.,1.);
   float sunlit=lum(h,5.4)*pow(fine,1.71)*sh;
   float white=smoothstep(.45,.74,fine+.73*v.y+1.37*h);
   vec3 stone=mix(vec3(.0007,.0017,.005),vec3(.036,.069,.19),nearZ*nearZ)*(.31+.64*sh);
   stone+=vec3(.31,.61,.91)*(sunlit*(.23+flash*.79)+white*(.24+.52*flash)*nearZ);
   stone+=vec3(.07,.085,.25)*flash*lum(v.x,4.8)*lum(h,13.3);
   float contour=pow(.5+.5*cos(526.*h+5.*fine+2.5*t),8.);
   vec3 edge=vec3(.029,.67,.96)*(.149*contour+.83*lum(h,487.))*(.27+.73*nearZ);
   L=mix(stone,.39*stone+edge,sound);
   L+=vec3(.042,.17,.26)*lum(h,92.)*nearZ;
   rays+=lum(h,208.);
  }
 }
 float R=length(vec2(q.x,.038)+vec2(0.,2.71*q.y));
 float cycle=R-1.13*max(t-1.12,0.);
 float ring=pow(.5+.5*sin(112.*cycle+wave*3.),6.)*lum(cycle+.16,3.6);
 vec3 lake=L*vec3(.46,.58,.71)*(.89+wave*.87)+vec3(.001,.012,.034);
 lake+=vec3(.28,.42,.98)*flash*lum(q.x+.143*wave,14.)*lum(dep,2.37)*(.73+wave);
 lake+=vec3(.045,.38,.46)*ring*smoothstep(1.13,1.71,t)*(.47+.59*wave);
 L=mix(L,lake,water);
 L+=vec3(.034,.205,.42)*lum(q.y,169.)*(.51+flash);
 L+=vec3(.049,.44,.61)*lum(front,48.)*smoothstep(1.19,1.51,t)*(.3+rays);
 return L;
}
void main(){
 vec2 p=(uv-.5)*vec2(1.77777778,1.);
 float t=uTime.x,m=uTime.y;
 vec3 v;
 if(m==22.)v=stormFold(p,t);else if(m==21.)v=lotusWater(p,t);else if(m==20.)v=resonanceAtSea(p,t);else if(m==19.)v=deepScale(p,t);else if(m==18.)v=doubleHorizon(p,t);else if(m==17.)v=windSeeds(p,t);else if(m==16.)v=stellarDisk(p,t);else if(m==13.)v=canopy(p,t);else if(m==14.)v=(.15+.34*smoothstep(.12,.73,length(p)))*cytoplasm(p*subject.z,t);else if(m==15.)v=breach(p,t);else v=m==1.?gate(p,t):m==6.?tide(p,t):ether(p,t,m);
 if(m==8.||m==10.)v=landscape(p,t,m,v);
 if(m==5.){
  float flash=lum(t-5.47,3.6);
  float r=length(p-vec2(0,.077));
  v*=.66;
  v+=beam(p-vec2(.0,.077),vec3(1.,.72,.51))*flash*1.87;
  v+=vec3(.91,.35,.079)*lum(r-max(0.,t-5.43)*.66,56.)*flash;
 }
 if(m==12.)v=sandstone(uv,t,v);
 if(m==11.){
  v*=.34;float path=.147-.6*abs(p.x);
  v+=vec3(.19,.29,.44)*lum(p.y+.24,6.)*cloud(p*5.+vec2(.12*t,11.));
 }
 color=vec4(max(vec3(0),v),1.);
}
