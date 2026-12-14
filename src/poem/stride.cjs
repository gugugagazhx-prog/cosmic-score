// Sample the same movement function as the web player. No duplication of the gait curve.
const {lib}=require('./lib.cjs'),fs=require('node:fs'),assert=require('node:assert/strict');
const {createCanvas,Path2D}=require('@napi-rs/canvas'),cv=createCanvas(160,90);
const doc={querySelector:()=>cv,createElement:()=>createCanvas(160,160)};
const fn=new Function('document','Path2D','matchMedia',lib().replace('return {playFrame,view,edit,','return {stridePose,playFrame,view,edit,')+';return concert.stridePose')(doc,Path2D,()=>({matches:false}));
const rows=[];
function rot(x,y,v){
 const c=Math.cos(v),s=Math.sin(v);
 return [c,s,x-x*c+y*s,y-x*s-y*c]
}
let strike=0,minDepth=1000,maxDepth=0;
for(let n=0;n<240;n++){
 const t=n/48;
 const p=fn(t,-.181+.04*Math.cos(9.448*t),.13+.26*Math.sin(t*1.17-.79));
 let group={6:rot(77,81,.23*p.swing+.04),7:rot(-60,77,.17+.58*p.swing),15:rot(-14,-50,-.13+.17*p.swing),10:rot(-46,73,.44*t)};
 for(let [j,b] of [4,5,11,12,13,14].entries()){
  const matrix=group[b]=p.rig.slice(4*j,4*j+4);
  assert(matrix.every(Number.isFinite)&&Math.abs(matrix[0]**2+matrix[1]**2-1)<1e-6);
 }
 for(let foot of p.soles){
  assert(foot.y<=p.drop+.00001);
  if(foot.q<1/48/1.33)strike++
 }
 minDepth=Math.min(minDepth,p.drop);maxDepth=Math.max(maxDepth,p.drop);
 rows.push({group,bounce:(p.drop-264)/100})
}
console.log('Planted feet',strike,'bobbing range',minDepth,maxDepth);
fs.writeFileSync('src/poem/stride.json',JSON.stringify(rows,(_,v)=>typeof v==='number'?+v.toFixed(7):v));
