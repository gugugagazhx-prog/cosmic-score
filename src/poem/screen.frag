#version 300 es
precision highp float;
uniform highp sampler2D frame;
in vec2 uv;
out vec4 color;
void main(){color=texture(frame,uv);}
