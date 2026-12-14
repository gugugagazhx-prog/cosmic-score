const {lib}=require('../src/poem/lib.cjs'),{createCanvas,Path2D}=require('@napi-rs/canvas');
const assert=require('node:assert/strict'),poses=require('../src/poem/choreo.json');
const {timing}=require('../src/data/score.json');
const cv=createCanvas(320,180);
const source=lib().replace('return {playFrame,view,edit,','return {inkSpan,twinInk,meetAt,landAt,recallTimes,playFrame,view,edit,');
const show=new Function('document','Path2D','devicePixelRatio','matchMedia',source+';return concert')({querySelector:()=>cv,createElement:()=>createCanvas(160,160)},Path2D,1,()=>({matches:false}));
const origin=name=>show.entire.find(row=>row[1]===name)[0];
const close=(a,b)=>assert(Math.abs(a-b)<1e-6);
close(origin('pen')+show.meetAt,timing[95].starts[2]);
close(origin('pen')+show.landAt,timing[95].starts[4]);
let prior=false,events=0;
for(let i=0;i<9000;i++){
 const t=i/1000,{lead,done}=show.inkSpan(t),x=show.twinInk(-1,lead,t),y=show.twinInk(1,lead,t);
 if(done){close(x[0],y[0]);close(x[1],y[1]);if(!prior)events++}
 else assert(x[0]<800&&y[0]>800);
 prior=done
}
assert.equal(events,1);
[[86,0],[86,5],[87,0],[87,5],[88,0],[88,7]].forEach(([line,n],i)=>close(origin('refrain')+show.recallTimes[i],timing[line].starts[n]));
const [a,b]=timing[34].starts.slice(-2).map(t=>Math.round((t-origin('muon'))*60));
assert.equal(poses.length,646);
for(const [i,[x,y,scale,roll,theta]] of poses.entries()){
 close(x,800);close(roll,0);close(theta,Math.PI/2);
 if(i>a)assert(y>=poses[i-1][1]);
 if(i===b)assert(Math.abs(y+scale*487-646)<1);
}
console.log('PASS: six entrances, 646 poses and one ink meeting');
