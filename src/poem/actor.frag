#version 300 es
precision highp float;
precision highp int;
in vec3 normal;
in vec3 local;
in vec2 atlas;
flat in int matId;
flat in int groupId;
uniform vec4 clock4;
out vec4 color;
float sat(float x){return clamp(x,0.,1.);}
float hsh(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float shine(vec3 r,vec3 L,float power){return pow(max(.00001,dot(r,normalize(L))),power);}
void main(){
 bool bard=clock4.y<1.5;
 float t=clock4.x;
 vec3 hot=bard?vec3(1.,.47,.09):vec3(.11,.8,1.);
 vec3 cool=bard?vec3(.084,.27,.54):vec3(1.,.42,.12);
 vec3 key=normalize(vec3(.54,.79,.46)),back=normalize(vec3(-.46,.56,-.7)),rim=normalize(vec3(.9,.15,-.34));
 vec3 N=normalize(normal+vec3(.00003));
 if(N.z<0.)N=-N;
 vec3 p=local;
 vec3 R=reflect(vec3(0.,0.,-1.),N);
 float f=pow(1.-sat(N.z),2.15);
 float ao=.4+.6*smoothstep(-50.,60.,p.z);
 float d=sat(dot(N,key)),b=sat(dot(N,back)),k=sat(dot(N,rim));
 float grain=hsh(floor(local.xy*1.61+local.z*.37));
 int i=matId;
 bool precious=i==3||i==4||i==7;
 bool fabric=i==1||i==2||i==6||i==12;
 vec3 tint=vec3(.038,.079,.12);
 if(i==1)tint=bard?vec3(.097,.028,.022):vec3(.022,.065,.094);
 if(i==2)tint=vec3(.015,.172,.197);
 if(i==3)tint=vec3(.58,.268,.079);
 if(i==4)tint=vec3(1.,.692,.243);
 if(i==6)tint=vec3(.384,.028,.013);
 if(i==7)tint=vec3(.33,.42,.54);
 if(i==8)tint=vec3(.004,.007,.014);
 if(i==9)tint=vec3(.72,.308,.065)*(.8+.16*sin(p.y*3.8-p.x*2.4+2.*sin(.12*p.y)));
 if(i==10)tint=vec3(.083,.029,.008);
 if(i==12)tint=vec3(1.,.81,.61);
 vec3 L=vec3(.64,.79,1.)*(.036+.66*d*d)+hot*(.32*d+b*1.1+k*.84)+vec3(.06,.16,.28)*sat(-N.y);
 vec3 lit=tint*L*(.81+.30*grain)*ao;
 float w=fabric?12.:(precious?78.:118.);
 float env=shine(R,key,w)+.36*shine(R,vec3(-.31,.79,.47),w*.28);
 vec3 glint=hot*(shine(R,back,12.)*1.7+shine(R,rim,22.)*2.1)+cool*.73*shine(R,vec3(-.83,.015,-.22),9.);
 float strip=abs(R.y-.36-.24*R.x+.038*sin(t*1.9));
 glint+=vec3(.72,.91,1.)*(.63*env+(.56+.28*R.x)*exp(-strip*32.));
 if(i==8){
  glint*=.63;
  if(groupId==2)glint*=.17;
  lit+=hot*.012*pow(sat(sin(p.x*.057+sin(p.y*.1)+t)),5.);
 }
 if(fabric){
  float brocade=sin(p.y*1.39+12.*sin(atlas.x*14.)+7.*cos(atlas.y*25.));
  lit*=.88+.16*brocade;
  lit+=hot*.046*pow(sat(N.y*.52+.48),5.);
  glint*=.11;
 }else if(precious)glint*=tint*(i==4?3.1:1.85);
 else glint*=.59;
 lit+=glint*ao;
 lit+=(hot*(.1+1.05*b+k*.63)+cool*.21*sat(-N.x))*f;
 if(groupId==2&&p.y<195.)lit*=.66;
 if(i==5||i==11)lit=(hot+.52)*2.9;
 if(i==4)lit+=vec3(.211,.076,.012);
 if(groupId==1){
  float u=abs(p.x)*.002;
  float lanes=pow(sat(.5+.5*sin(atlas.y*75.+3.*sin(p.x*.043+t))),18.);
  lit+=hot*(.13*lanes+2.7*step(.981,grain)*lanes)*smoothstep(0.,.47,u);
  if(hsh(gl_FragCoord.xy)<smoothstep(.87,1.19,u)*.74)discard;
 }
 if(!bard)lit+=hot*.18*exp(-length(p-vec3(202,246,49))*.022);
 if(clock4.y>1.5&&clock4.y<2.5){
  if(i==5)lit=vec3(.48,1.93,3.73);
  if(i==3)lit=mix(lit,lit.bgr*vec3(.84,1.29,1.44),.57);
  if(i==7)lit+=vec3(.11,.28,.46)*(f+.17);
  if(i==6)lit=lit.bgr*vec3(1.17,.8,1.8)+vec3(.26,.042,.56)*f;
  if(groupId==2&&i==8)lit=vec3(.001,.004,.016)+vec3(.051,.26,.54)*(f+.16*shine(R,rim,9.));
  if(groupId==1)lit+=mix(vec3(.04,.78,1.1),vec3(.5,.147,.99),atlas.x)*pow(sat(cos(atlas.y*56.+atlas.x*5.-3.*t)),21.)*.32;
 }
 if(clock4.y>2.5){
  float r=length(p.xy);
  float wv=.52+.48*cos(.083*r-3.61*t+5.*atan(p.y,p.x));
  vec3 glass=mix(vec3(.012,.114,.138),vec3(.04,.87,.68),wv);
  lit=lit*.41+glass*(.31+.72*pow(1.-abs(N.z),2.)+.4*wv);
  if(i==3)lit+=vec3(.47,.21,.028);
  if(i==5)lit+=vec3(.53,1.,.75);
 }
 color=vec4(max(lit,vec3(0)),1.);
}
