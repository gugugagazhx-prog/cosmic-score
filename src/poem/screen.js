// Packed meshes use little-endian int16 positions, normals, UV coordinates, material and motion groups.
const characters=[null,null,null];
function unpackModel(j){
 if(characters[j])return characters[j];
 const raw=decodeFrameData(resources.models[j-1]);
 let head=new Uint32Array(raw.buffer,raw.byteOffset,2),n=head[0];
 return characters[j]={n,vertices:new Int16Array(raw.buffer,raw.byteOffset+8,10*n),indices:new Uint16Array(raw.buffer,raw.byteOffset+8+n*20,head[1])}
}
function decodeFrameData(text){
 let raw;
 if(typeof Uint8Array.fromBase64==='function')raw=Uint8Array.fromBase64(text);
 else if(typeof atob==='function'){
  let str=atob(text);raw=new Uint8Array(str.length);for(let i=0;i<raw.length;i++)raw[i]=str.charCodeAt(i)
 }else{
  let alphabet='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',pos=0;
  raw=new Uint8Array(Math.floor(text.length*3/4));
  for(let i=0;i<text.length;i+=4){
   let v=alphabet.indexOf(text[i])<<18|alphabet.indexOf(text[i+1])<<12|max(0,alphabet.indexOf(text[i+2]))<<6|max(0,alphabet.indexOf(text[i+3]));
   raw[pos++]=v>>16;raw[pos++]=v>>8;raw[pos++]=v
  }
 }
 return raw
}
function makeCinema(){
 let layer=document.createElement('canvas');
 if(typeof WebGL2RenderingContext==='undefined')return null;
 let gl=layer.getContext('webgl2',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:false,powerPreference:'high-performance'});
 if(!gl)return null;
 let floating=!!gl.getExtension('EXT_color_buffer_float'),lost=false;
 layer.addEventListener('webglcontextlost',e=>{e.preventDefault();lost=true});
 layer.addEventListener('webglcontextrestored',()=>{theatre=undefined});
 const compile=(type,str)=>{
  let s=gl.createShader(type);gl.shaderSource(s,str);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
  return s
 };
 const link=(v,f)=>{
  let p=gl.createProgram();
  for(let a of [compile(gl.VERTEX_SHADER,resources[v]),compile(gl.FRAGMENT_SHADER,resources[f])]){
   gl.attachShader(p,a);gl.deleteShader(a)
  }
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  let loc={p};
  for(let n of ['uTime','clock4','subject'])loc[n]=gl.getUniformLocation(p,n);
  loc.stride=gl.getUniformLocation(p,'stride[0]');
  return loc
 };
 const back=link('quad','sky'),obj=link('vert','surface'),out=link('quad','post'),pass=link('quad','copy');
 let meshes=[null];
 for(let j=1;j<=3;j++){
  let {vertices,indices}=unpackModel(j);
  let vao=gl.createVertexArray();gl.bindVertexArray(vao);
  for(let [target,data] of [[gl.ARRAY_BUFFER,vertices],[gl.ELEMENT_ARRAY_BUFFER,indices]]){
   gl.bindBuffer(target,gl.createBuffer());gl.bufferData(target,data,gl.STATIC_DRAW)
  }
  for(let i=0;i<3;i++){
   gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i===2?4:3,gl.SHORT,false,20,i*6)
  }
  meshes.push({vao,count:indices.length})
 }
 gl.bindVertexArray(null);
 let a,b;
 const destroy=o=>{if(!o)return;gl.deleteTexture(o.tex);gl.deleteFramebuffer(o.fb);if(o.z)gl.deleteRenderbuffer(o.z)};
 function surface(w,h,depth){
  let fb=gl.createFramebuffer(),tex=gl.createTexture(),z=null;
  gl.bindFramebuffer(gl.FRAMEBUFFER,fb);gl.bindTexture(gl.TEXTURE_2D,tex);
  let levels=depth?1+Math.floor(Math.log2(max(w,h))):1;
  gl.texStorage2D(gl.TEXTURE_2D,levels,floating?gl.RGBA16F:gl.RGBA8,w,h);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,depth?gl.LINEAR_MIPMAP_LINEAR:gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
  for(let wrap of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,wrap,gl.CLAMP_TO_EDGE);
  gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,tex,0);
  if(depth){
   z=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,z);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,w,h);
   gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,z)
  }
  if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Missing stage render target');
  gl.bindTexture(gl.TEXTURE_2D,null);
  return {fb,tex,z,w,h}
 }
 let busy=0,quality=1,stamp=0;
 return function(mode,t,p,hero,yaw,step){
  if(lost||gl.isContextLost())return null;
  const now=performance.now(),ms=now-stamp;stamp=now;
  if(ms<150&&ms>41)busy++;else busy=max(0,busy-1);
  if(busy>18&&quality>.69){quality*=.82;busy=0}
  let w=Math.round(clamp(D*1600,944,1920)*quality/16)*16,h=w*9/16;
  if(!a||a.w!==w){
   destroy(a);destroy(b);layer.width=w;layer.height=h;
   a=surface(w,h,true);b=surface(Math.round(w*.72),Math.round(h*.72),false)
  }
  const target=o=>{gl.bindFramebuffer(gl.FRAMEBUFFER,o?.fb??null);gl.viewport(0,0,o?.w??w,o?.h??h)};
  const plane=(prog,input)=>{
   gl.useProgram(prog.p);
   gl.bindTexture(gl.TEXTURE_2D,input?.tex??null);
   if(prog.uTime)gl.uniform4f(prog.uTime,t,mode,0,0);
   if(prog.subject)gl.uniform4fv(prog.subject,p);
   gl.drawArrays(gl.TRIANGLES,0,3)
  };
  gl.disable(gl.DEPTH_TEST);gl.bindVertexArray(null);target(a);
  gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
  if(mode){target(b);plane(back);target(a);plane(pass,b)}
  if(hero){
   gl.enable(gl.DEPTH_TEST);gl.useProgram(obj.p);
   gl.uniform4fv(obj.subject,p);if(typeof step==='object'){
    gl.uniform4fv(obj.stride,step.rig);gl.uniform4f(obj.clock4,t,hero,yaw,4+step.swing)
   }else gl.uniform4f(obj.clock4,t,hero,yaw,step);
   gl.bindVertexArray(meshes[hero].vao);gl.drawElements(gl.TRIANGLES,meshes[hero].count,gl.UNSIGNED_SHORT,0);
   gl.bindVertexArray(null);gl.disable(gl.DEPTH_TEST)
  }
  target(null);gl.bindTexture(gl.TEXTURE_2D,a.tex);gl.generateMipmap(gl.TEXTURE_2D);plane(out,a);
  return layer
 }
}
let theatre;
function plate(mode,t,p=[800,390,1,0],hero=0,yaw=0,step=0,alpha=1){
 if(alpha<.001)return false;
 if(theatre===undefined){
  try{theatre=makeCinema()}catch(err){console.warn('Graphics fallback',err);theatre=null}
 }
 let stage;
 if(theatre)try{stage=theatre(mode,t,p,hero,yaw,step)}catch(err){console.warn('Renderer fallback',err);theatre=null}
 if(stage){c.save();over();c.globalAlpha=alpha;c.drawImage(stage,0,0,1600,900);c.restore();return true}
 if(hero)softwareActor(hero,t,p,yaw,step,alpha);
 return false
}
