#version 300 es
precision highp float;
in vec2 uv;
out vec4 color;
uniform highp sampler2D frame;
uniform vec4 uTime;
float rand(vec2 q){vec3 p=fract(q.xyx*.1031);p+=dot(p,p.yzx+34.73);return fract((p.x+p.y)*p.z);}
vec3 halo(float level,vec2 scale){
 vec2 d=exp2(level-1.5)/vec2(textureSize(frame,0))*scale;
 return .25*(textureLod(frame,uv+d,level).rgb+textureLod(frame,uv-d,level).rgb+
             textureLod(frame,uv+vec2(-d.x,d.y),level).rgb+textureLod(frame,uv+vec2(d.x,-d.y),level).rgb);
}
void main(){
 vec4 a=textureLod(frame,uv,0.);
 vec2 dp=.62/vec2(textureSize(frame,0));
 vec3 soft=(textureLod(frame,uv+dp,0.).rgb+textureLod(frame,uv-dp,0.).rgb+textureLod(frame,uv+vec2(-dp.x,dp.y),0.).rgb+textureLod(frame,uv+vec2(dp.x,-dp.y),0.).rgb)*.25;
 vec3 raw=mix(a.rgb,soft,.45);
 vec3 bloom=halo(2.,vec2(1))*.135+halo(3.49,vec2(1.45,1.04))*.19+halo(5.23,vec2(1.3,1.0))*.23;
 vec3 flares=halo(3.2,vec2(8.,.19));
 vec3 v=raw+.57*bloom+.079*flares*flares;
 vec2 d=uv-.5;
 float taper=clamp(1.1-dot(d,d)*1.96,0.,1.);
 v*=mix(.36,1.,taper);
 v=(v*(2.51*v+.032))/(v*(2.43*v+.59)+.14);
 v=pow(max(vec3(0),v),vec3(.505));
 v+=.026*(rand(gl_FragCoord.xy+floor(24.*uTime.x))-.5)*smoothstep(.0,.03,v.g);
 float alpha=uTime.y==0.?max(a.a,min(.91,max(max(v.x,v.y),v.z))):1.;
 color=vec4(clamp(v,vec3(0),vec3(1)),alpha);
}
