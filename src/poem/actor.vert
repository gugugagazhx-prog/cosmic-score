#version 300 es
precision highp float;
layout(location=0) in vec3 position;
layout(location=1) in vec3 normal0;
layout(location=2) in vec4 tags;
uniform vec4 subject;
uniform vec4 clock4;
uniform vec4 stride[6];
out vec3 normal;
out vec3 local;
out vec2 atlas;
flat out int matId;
flat out int groupId;
mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 vec3 p=position/32.,N=normal0/32760.;
 vec2 uv=tags.xy/32760.;
 matId=int(tags.z+.5);groupId=int(tags.w+.5);
 float t=clock4.x,stepT=4.95*t,lean=subject.w;
 bool bard=clock4.y<1.5;
 bool run=clock4.w>2.;
 float pace=clock4.w-4.;
 int segment=groupId;
 if(groupId>=11)groupId=(groupId==11||groupId==13)?4:5;
 vec2 piv=vec2(0);float bend=0.;
 if(groupId==1){
  float k=clamp(-(p.x+30.)/495.,0.,1.5),a=k*10.-4.2*t+p.y*.006;
  p.y+=k*(82.*sin(a)+17.*sin(a*1.93+t));p.z+=k*(69.*cos(a)+12.*sin(a*3.));
  N.xy=spin(-.7*k*cos(a))*N.xy;N.xz=spin(.7*k*sin(a))*N.xz;
 }else if(groupId==2){
  piv=vec2(5,131);bend=.045*cos(t*2.6)-.061;
  float head=.11*sin(t*2.2)+.17;
  p.xz=spin(-head)*(p.xz-vec2(9,2))+vec2(9,2);
  N.xz=spin(-head)*N.xz;
 }else if(groupId==3){
  piv=vec2(-89,15);bend=.185*sin(t*13.42)+.082*cos(t*6.);
 }else if(run&&segment==15){
  piv=vec2(-14,-50);bend=-.13+.17*pace;
  p.z+=26.*uv.y;
 }else if(run&&(groupId==4||groupId==5)){
  int j=segment<6?segment-4:segment-9;
  vec4 xform=stride[j];
  mat2 turn=mat2(xform.x,xform.y,-xform.y,xform.x);
  p.xy=turn*p.xy+xform.zw;N.xy=turn*N.xy;
 }else if(groupId==4||groupId==5){
  float s=groupId==4?1.:-1.;
  piv=vec2(31.*s,-69);
  bend=s*(.235*sin(stepT)+.046*sin(2.*stepT)+.32*clock4.w);
  float knee=groupId==4?-129.:-173.;
  float f=clamp((knee-p.y)/54.,0.,1.);
  float a=f*(.21*cos(stepT+s*1.56)-.41*clock4.w);
  vec2 k=vec2(groupId==4?110.:-89.,knee);p.xy=k+spin(a)*(p.xy-k);N.xy=spin(a)*N.xy;
 }else if(groupId==6){
  piv=vec2(77,81);bend=run?.23*pace+.04:.112*sin(stepT-.8)+.22*clock4.w-.083;
 }else if(groupId==7){
  piv=vec2(-60,77);bend=run?.17+.58*pace:.23*sin(stepT)+.12;
 }else if(groupId==10){
  piv=vec2(-46,73);bend=.44*t;
 }
 if(groupId>1){p.xy=spin(bend)*(p.xy-piv)+piv;N.xy=spin(bend)*N.xy;}
 if(bard&&p.y< -63.&&groupId==0){
  float f=max(0.,(-p.y-63.)*.005);
  p.x+=28.*f*sin(3.*t+p.y*.048);
  p.z+=22.*f*cos(3.*t+p.y*.03);
 }
 local=p;atlas=uv;
 float yaw=clock4.z;
 p.xz=spin(-yaw)*p.xz;N.xz=spin(-yaw)*N.xz;
 p.xy=spin(lean)*p.xy;N.xy=spin(lean)*N.xy;
 normal=N;
 float w=1.-p.z*.00074;
 gl_Position=vec4((vec2(subject.x-800.,450.-subject.y)*w+p.xy*subject.z)/vec2(800.,450.),-p.z/534.,w);
}
