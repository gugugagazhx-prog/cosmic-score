for(const dir of ['output/分镜','work/poem']) require('fs').mkdirSync(dir,{recursive:true});
// Each shot is sampled at two points in its action. Rebuild a visual index without a browser.
const fs=require('fs'),{createCanvas,Path2D}=require('@napi-rs/canvas'),assert=require('node:assert/strict');
const {lib}=require('./lib.cjs'),gala=false;
const name=gala?'晚会':'原曲',file='index.html';
const page=fs.readFileSync(file,'utf8'),score=JSON.parse(page.split('const score=')[1].split(';\n')[0]);
const w=416,h=234;let cv=createCanvas(w,h);cv.clientWidth=w;cv.clientHeight=h;
const doc={querySelector:()=>cv,createElement:()=>createCanvas(160,160)};
const code=lib();assert.ok(page.includes(code));
const player=new Function('document','Path2D','devicePixelRatio','matchMedia',"'use strict';"+code+';return concert')(doc,Path2D,1,()=>({matches:false}));
player.view();
const cuts=player.edit[+gala],size=16,results=[];
const sampleTimes=cuts.flatMap(([a,b])=>[a+(b-a)*.28,a+(b-a)*.64]);
let hw=null;
if(hw)cv=hw.cv;
const ctx=cv.getContext('2d');
let sheet,c;
function text(s,x,y,col,font,limit){
 c.font=font;c.fillStyle=col;c.fillText(s,x,y,limit)
}
const stamp=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(Math.floor(t%60)).padStart(2,'0');
const cover=createCanvas(4*346,Math.ceil(cuts.length/4)*195),ov=cover.getContext('2d');
const chapters=gala?player.abridged:player.entire;
assert.equal(new Set(chapters.map(q=>q[1])).size,chapters.length);
const seen=new Map(),hash=data=>require('crypto').createHash('sha256').update(data).digest('hex');
let minChange=1;
for(let i=0;i<cuts.length;i++){
 const [a,b,label,id]=cuts[i],t=a+(b-a)*.64;
 assert(b-a<=8 && b-a>0,label+' '+(b-a));
 let clock=performance.now();
 const grab=s=>{if(hw)hw.draw(s);else player.playFrame(s,gala);return ctx.getImageData(0,0,w,h).data};
 let e=grab(a+(b-a)*.28),f=grab(t),v=0;
 for(let img of [e,f]){
  let sig=hash(img);assert(!seen.has(sig),label+' duplicates '+seen.get(sig));seen.set(sig,label)
 }
 for(let j=0;j<e.length;j+=4)v+=(Math.abs(e[j]-f[j])+Math.abs(e[j+1]-f[j+1])+Math.abs(e[j+2]-f[j+2])>18)?1:0;
 let change=v/w/h;
 minChange=Math.min(minChange,change);
 const cue=score.cues.find(r=>r[0]<=t&&r[1]>t);
 results.push([stamp(a),a.toFixed(2),b.toFixed(2),(b-a).toFixed(2),label,cue?.[2]||'间奏',Math.round(change*1000)/10]);
 ov.drawImage(cv,(i%4)*346,Math.floor(i/4)*195,346,195);
 if(i%size===0){
  sheet=createCanvas(4*(w+12)+12,4*(h+48)+100);
  c=sheet.getContext('2d');c.fillStyle='#0a141f';c.fillRect(0,0,sheet.width,sheet.height);
  text('宇宙以万族为名   /   '+name+'分镜',24,51,'#fcdfab','bold 30px KaiTi, serif',800);
  text('第 '+(Math.floor(i/size)+1)+' 页   ·   共 '+Math.ceil(cuts.length/size)+' 页',1490,51,'#97aaa9','20px Microsoft YaHei, sans-serif',204)
 }
 let x=12+i%4*(w+12),y=83+Math.floor((i%size)/4)*(h+48);
 c.drawImage(cv,x,y);
 text(stamp(a)+'    '+label,x+3,y+h+27,'#a8d5e7','19px Microsoft YaHei, sans-serif',w-85);
 text((b-a).toFixed(2)+' 秒',x+w-67,y+h+27,'#f0d091','16px Microsoft YaHei, sans-serif',66);
 if((i+1)%size===0||i+1===cuts.length)fs.writeFileSync('output/分镜/'+name+'-'+(Math.floor(i/size)+1)+'.jpg',sheet.toBuffer('image/jpeg',94))
}
fs.writeFileSync('work/poem/'+name+'-index.jpg',cover.toBuffer('image/jpeg',85));
fs.writeFileSync('output/分镜/'+name+'分镜表.csv','\uFEFF'+['时间,起点秒,终点秒,时长秒,动作,抽帧对应歌词,两帧有变化的像素百分比',...results.map(r=>r.join(','))].join('\r\n'));
console.log(name,'unique samples',seen.size,'shots',cuts.length,'max duration',Math.max(...results.map(r=>+r[3])),'min changed',minChange,results.filter(r=>r.at(-1)<2));
if(hw)hw.close();assert(minChange>.001)
