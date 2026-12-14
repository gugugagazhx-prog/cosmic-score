for(const dir of ['output/分镜','work/poem']) require('fs').mkdirSync(dir,{recursive:true});
// No browser or network. Execute our packaged script with a mock clock and a CPU canvas.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),{createCanvas,Path2D}=require('@napi-rs/canvas');

const gala=false,mobile=process.argv.includes('mobile'),anim=false;
const w=mobile?393:anim?560:1200,h=mobile?852:w*9/16;
const cv=createCanvas(w,h),elements=new Map(),noop=()=>{};
const elem=()=>{
 const cls=new Set(),ev={};
 return {children:[],textContent:'',dataset:{},style:{setProperty:noop},classList:{contains:k=>cls.has(k),add:(...a)=>a.forEach(k=>cls.add(k)),remove:(...a)=>a.forEach(k=>cls.delete(k)),toggle:(k,g=!cls.has(k))=>g?cls.add(k):cls.delete(k)},
 addEventListener(k,f){(ev[k]??=[]).push(f)},dispatch(k,data={}){for(let f of ev[k]||[])f({currentTarget:this,target:this,...data})},setAttribute:noop,blur:noop,remove:noop,setPointerCapture:noop,matches:()=>false,
 appendChild(b){this.children.push(b)},showModal(){this.open=true},close(){this.open=false},getBoundingClientRect(){return {width:w,height:h,left:0,top:0}},
 paused:true,readyState:1,currentTime:0,play(){this.paused=false;this.dispatch('play');return Promise.resolve()},pause(){this.paused=true;this.dispatch('pause')}}
};
function find(s){if(!elements.has(s))elements.set(s,elem());return elements.get(s)}
Object.assign(cv,elem(),{clientWidth:w,clientHeight:h});elements.set('#cosmos',cv);
const doc={...elem(),documentElement:{requestFullscreen:async()=>{doc.fullscreenElement=true}},body:elem(),querySelector:find,createElement:n=>n==='canvas'?createCanvas(160,160):elem()};
const env=vm.createContext({console,document:doc,window:elem(),Math,Path2D,devicePixelRatio:1,requestAnimationFrame:noop,setTimeout:noop,clearTimeout:noop,performance,URL,Blob,atob,matchMedia:()=>({matches:false})});
const file='index.html';
const full=fs.readFileSync(file,'utf8');
find('#music').textContent=full.split('id="music">')[1].split('<')[0];
const js=full.split('<script>')[1].split('</script>')[0];
const run=s=>vm.runInContext(s,env);
let stage='';
async function main(){
 stage='init';run(js);run('tick(0)');const song=find('#song'),btn=n=>find(n).dispatch('click');
 let fake=1000;
 function sample(t){stage=t;song.currentTime=t;run('tick('+(fake+=105)+')')}
 const capture=q=>fs.writeFileSync(q,cv.toBuffer('image/jpeg',94));
 assert.equal(run('home'),true);assert.equal(find('#quick').children.length,5);
 find('#quick').children[2].dispatch('click');assert.equal(song.paused,false);assert.equal(song.currentTime,gala?139.81:96.49);
 let cues=run('score.cues');
 let i=0;
 for(let [a,b,str] of cues){
  sample(.5*(a+b));assert.equal(find('#line').textContent,str);i++
 }
 for(const [a] of run('cueBook'))sample(a+.025);
 btn('#chap');assert(run('sheet.open&&song.paused'));btn('#close');assert(run('!sheet.open&&!song.paused'));
 sample(13);
 let p={isPrimary:true,pointerId:9,clientX:w*.36,clientY:480};
 cv.dispatch('pointerdown',p);assert(song.paused);cv.dispatch('pointermove',{...p,clientX:w*.75});
 sample(13);assert(run('switchAt!==null'));cv.dispatch('pointerup',p);assert.equal(song.paused,false);
 for(let sec of gala?[32.9,96.5]:[25.94,130.33]){
   sample(sec);
   for(let v of [.19,.5,.81]){
    const pt={...p,clientX:w*v};
    cv.dispatch('pointerdown',pt);assert(song.paused);sample(sec);
    assert(Math.abs(run('switchAt')-v)<.01);
    cv.dispatch('pointerup',pt);
    assert(run('switchAt===null&&!song.paused'));
   }
  }
  if(!gala){
   sample(225.1);cv.dispatch('pointerdown',{...p,clientX:w*.5,clientY:h*.5});sample(225.31);
   assert(!song.paused && run('switchAt===null'));
  }
  for(let [a,b,title] of run('concert.edit[+gala]')){assert(b>a&&b-a<=8,title);sample((a+b)*.5)}
  btn('#back');assert(run('home&&song.paused'));
 if(!gala){
  btn('#writeNow');run('tick(100000)');assert(run('studio'));
  cv.dispatch('pointerdown',{...p,clientX:w*.08,clientY:h*.64});
  for(let j=0;j<200;j++)cv.dispatch('pointermove',{...p,clientX:w*(.08+j*.004),clientY:h*(.64+.088*Math.cos(j*.07))});
  cv.dispatch('pointerup',{...p,clientX:w*.88,clientY:h*.69});run('tick(performance.now()+2290)');
  if(!mobile)capture('output/执笔试画.jpg');
  btn('#erase');run('tick(110000)');btn('#quitStudio');assert(run('!studio'));
  const tapKey=code=>doc.dispatch('keydown',{target:doc,code,preventDefault:noop});
  tapKey('KeyB');sample(0);assert(doc.fullscreenElement&&song.paused&&run("home&&standby&&el.contains('standby')"));
  tapKey('KeyL');run('tick(120000)');assert(run('standby&&!sheet.open&&song.paused'));
  tapKey('KeyB');assert(run('home&&!standby'));
  tapKey('KeyB');doc.fullscreenElement=null;doc.dispatch('fullscreenchange');assert(run('home&&!standby'));
  tapKey('KeyB');tapKey('KeyP');sample(0);assert(run("!standby&&!el.contains('standby')"));
  btn('#back');doc.fullscreenElement=null;
  tapKey('KeyP');sample(0);
  assert(doc.fullscreenElement&&run("el.contains('intro')")&&!song.paused);
  for(let t of [0,.31,.62]){
   sample(t);let pixels=cv.getContext('2d').getImageData(0,0,w,h).data;
   for(let k=0;k<pixels.length;k+=4)if(pixels[k]||pixels[k+1]||pixels[k+2]||pixels[k+3]!==255)throw Error('not black at '+t);
  }
  sample(4.49);assert(!run("el.contains('intro')"));
  btn('#play');assert(song.paused);btn('#play');assert(!song.paused);sample(254.52);
  if(!mobile)for(const [t,filename] of [[5.49,'开场预览'],[33.82,'光子吟游诗人'],[44.49,'电子游牧者'],[55.36,'夸克相守'],[73.64,'万物心跳'],[112.35,'正反相拥'],[122.63,'雾中择定'],[158.49,'蓝光入水'],[189.45,'穿石显影'],[152.93,'跃上能级'],[154.52,'能量唱成光'],[163.65,'电磁长衣'],[101.47,'缪子剑客'],[25.87,'三扇门'],[87.46,'中微子'],[141.78,'探测器'],[174.57,'四路转译'],[191.41,'点迹重建'],[196.81,'两界协作'],[205.61,'两界回信'],[247.54,'化笔'],[254.33,'尾声预览']]){
   sample(t);capture('work/poem/兼容-'+filename+'.jpg')
  }
 }
 if(run('home'))btn('#start');
 song.paused=true;song.ended=true;song.dispatch('ended');sample(gala?237:254.64);assert(run("el.contains('quiet')"));
 song.ended=false;btn('#back');assert(run('home'));
 console.log('OK',w,h,i,'cues, scene changes, gestures and playback controls',gala?'gala':'main')
}
main().catch(e=>{console.error('failed at',stage,String(e).slice(0,128),e.stack.slice(-620));process.exitCode=1})

