const gala=score.gala,song=$('#song'),body=document.body,el=body.classList,rail=$('#rail'),vol=$('#vol'),line=$('#line'),sheet=$('#sheet');
const cueBook=gala?concert.abridged:concert.entire;
const clock=n=>String(Math.floor(n/60)).padStart(2,'0')+':'+String(Math.floor(n%60)).padStart(2,'0');
const knownLength=()=>Number.isFinite(song.duration)&&song.duration>0?song.duration:gala?237:254.64;
const chapterAt=t=>Math.max(0,cueBook.findLastIndex(q=>q[0]<=t));
const on=(id,ev,fn)=>$(id).addEventListener(ev,fn),press=(id,fn)=>on(id,'click',e=>{e.currentTarget.blur();fn()});
const changeIcon=(id,name)=>$(id+' use').setAttribute('href','#p-'+name);
let studio=false,writing=null;
function setStudio(on){
 studio=on;el.toggle('studio',on);$('#studioUI').hidden=!on;
 $('#firstStroke').hidden=false;writing=null;concert.studioInput('clear');needs=true
}
function strokePoint(kind,e){concert.studioInput(kind,e.clientX,e.clientY,performance.now()/1000);needs=true}
let idle,summaryTimer,home=true,live=false,last=-1,dragging=false,restorePlay=false,needs=true,activeCue=-2,when=-1,pulse=-30,switchAt=null,gesture=null,readySeek=null,autoBurst=false,prevChapter=-1;
function convert(chars){
 if(typeof Uint8Array.fromBase64==='function')return Uint8Array.fromBase64(chars);
 const b=atob(chars),data=new Uint8Array(b.length);for(let i=0;i<b.length;i++)data[i]=b.charCodeAt(i);return data
}
const ampBook=gala?null:convert(score.energy);
function bootAudio(){
 const tag=$('#music'),txt=tag.textContent.trim(),chunks=[];
 for(let i=0;i<txt.length;i+=1048576)chunks.push(convert(txt.slice(i,i+1048576)));
 song.src=URL.createObjectURL(new Blob(chunks,{type:gala?'audio/wav':'audio/mpeg'}));tag.remove()
}
function feedback(msg){
 clearTimeout(summaryTimer);$('#toast').textContent=msg;
 summaryTimer=setTimeout(()=>$('#toast').textContent='',2200)
}
function reveal(){
 el.remove('quiet');clearTimeout(idle);
 if(!home&&!song.paused&&!sheet.open)idle=setTimeout(()=>{if(!dragging&&!sheet.open&&!song.paused&&gesture===null)el.add('quiet')},2130)
}
function updateIcon(){
 changeIcon('#play',song.paused?'play':'pause');$('#play').setAttribute('aria-label',song.paused?'播放':'暂停');
 if(!home&&song.ended){clearTimeout(idle);el.add('quiet')}else reveal();
 needs=true
}
function playSong(){
 song.play().catch(err=>{if(err.name==='AbortError')return;setLive(false);feedback('请再按一次播放键启动音频')})
}
function setLive(flag){
 live=gala&&flag;el.toggle('live',live);$('#mode').textContent=live?'试唱模式':'上台模式';needs=true;reveal()
}
function seek(n){
 const t=clamp(n,0,knownLength()-.025);if(!song.readyState)readySeek=t;
 song.currentTime=t;autoBurst=t>=180;pulse=-30;needs=true;switchAt=null;
}
// The presenter can enter fullscreen before the house cue to let the browser's hint clear.
let standby=false;
function blackHold(on){
 standby=on;el.toggle('standby',on);needs=true;
 if(on){
  concert.playFrame(0);showFullScreen(true)
 }
}
function start(n=0,stage=false){
 if(standby)blackHold(false);
 if(n===0)concert.playFrame(0);
 if(sheet.open)closeSheet(false);
 home=false;el.remove('home');el.toggle('intro',n<3.08);setLive(stage);seek(n);playSong();reveal()
}
function goHome(){
 if(sheet.open)closeSheet(false);
 home=true;song.pause();seek(0);el.add('home');el.remove('intro','quiet','paper','nocap');$('#cc').setAttribute('aria-pressed','true');
 setLive(false);activeCue=-2;prevChapter=-1;last=-1;gesture=null;needs=true
}
function toggle(){if(home||song.ended)start(0,live);else if(song.paused)playSong();else song.pause()}
function toggleCC(){el.toggle('nocap');$('#cc').setAttribute('aria-pressed',String(!el.contains('nocap')));reveal()}
async function showFullScreen(enter=false){
 try{
  if(document.fullscreenElement||document.webkitFullscreenElement){
   if(!enter)await (document.exitFullscreen||document.webkitExitFullscreen).call(document)
  }else{
   let root=document.documentElement;await (root.requestFullscreen||root.webkitRequestFullscreen).call(root)
  }
 }catch{feedback('请按 F11 进入全屏')}
}
function present(){
 showFullScreen(true);if(home||song.ended)start(0,true);else{if(gala)setLive(true);playSong()}
}
function setAudio(n){
 if(n!==undefined){song.volume=clamp(n);song.muted=n<=0}
 const off=song.muted||song.volume===0;
 vol.value=off?0:song.volume;vol.style.setProperty('--fill',Number(vol.value)*100+'%');
 changeIcon('#mute',off?'mute':'sound');$('#mute').setAttribute('aria-label',off?'恢复声音':'静音')
}
function mute(){if(song.volume===0)setAudio(.8);else{song.muted=!song.muted;setAudio()}reveal()}
function updateTicks(){
 let total=knownLength();rail.max=total;$('#ticks').innerHTML=cueBook.slice(1).map(([t])=>'<i style="left:'+100*t/total+'%"></i>').join('');
 if(readySeek!==null&&song.readyState){song.currentTime=readySeek;readySeek=null}needs=true
}
function populate(){
 const quick=gala?[[29.86,'感官之门'],[35,'试唱副歌'],[139.81,'缪子剑客'],[165,'现场回应'],[214.84,'相逢落笔']]:[[22.03,'感官之门'],[85.92,'中微子'],[96.49,'缪子剑客'],[189.92,'两界协作'],[240.49,'相逢落笔']];
 function link(t,name){
  const b=document.createElement('button');b.innerHTML='<time>'+clock(t)+'</time>'+name;
  b.addEventListener('click',()=>{b.blur();start(t,live)});return b
 }
 for(const [t,k] of quick)$('#quick').appendChild(link(t,k));
 for(const [t,,k] of cueBook)$('#list').appendChild(link(t,k))
}
function showSheet(notes=false){
 if(live)setLive(false);
 restorePlay=!home&&!song.paused;song.pause();
 $('#notes').hidden=!notes;$('#list').hidden=notes;$('#heading').textContent=notes?'创作阐释':'乐章导览';
 const index=chapterAt(song.currentTime);
 [...$('#list').children].forEach((b,i)=>b.classList.toggle('here',i===index&&!home));
 sheet.showModal();$('#notes').scrollTop=0;
 if(!notes)$('#list').scrollTop=Math.max(0,$('#list').children[index].offsetTop-$('#list').clientHeight*.43)
}
function closeSheet(restart=true){
 sheet.close();if(restart&&restorePlay)playSong();restorePlay=false;reveal();needs=true
}
function skip(amount){if(home)return;let i=clamp(chapterAt(song.currentTime)+amount,0,cueBook.length-1);seek(cueBook[i][0]);reveal()}
function lyric(t){
 const i=score.cues.findLastIndex(r=>r[0]<=t+.064),row=score.cues[i],words=row&&t<row[1]?row[2]:'';
 if(i!==activeCue||line.textContent!==words){
  line.textContent=words;activeCue=i;
  if(gala)$('#later').textContent=score.cues[i+1]?.[2]?'下一句　'+score.cues[i+1][3]+'　'+score.cues[i+1][2]:''
 }
 if(gala){
  let role=words?row[3]:'';
  if(t>=174.82&&t<177.34)role='请准备回应';
  if(live&&role!=='全场一起'&&role!=='请准备回应')role=role==='微观回信'?'微观世界':role?'人间':'';
  if(t>=233.95)role='信号收到　新年快乐';
  $('#cueName').textContent=role;
  return
 }
 if(!words)return;
 const spec=score.timing[i+1];
 let p=clamp((t-row[0])/(row[1]-row[0]));
 if(spec){
  const k=spec.starts.findLastIndex(x=>x<=t),idx=Array.from(words).flatMap((x,j)=>/[\u3400-\u9fffA-Za-z0-9]/.test(x)?[j]:[]);
  if(k<0)p=0;
  else{
   let a=spec.starts[k],b=spec.starts[k+1]??spec.end,left=idx[k]??words.length,right=idx[k+1]??words.length;
   p=(left+(right-left)*clamp((t-a)/(b-a)))/words.length
  }
 }
 line.style.setProperty('--sung',(100*p).toFixed(1)+'%')
}
function tick(ms){
 requestAnimationFrame(tick);
 if(document.hidden||sheet.open)return;
 if(standby){if(needs)concert.playFrame(0);needs=false;return}
 let t=song.currentTime,seconds=ms/1000;
 if(!needs&&ms-last<(reduced?47:home&&!studio?32:15.4))return;
 if(!home&&!needs&&t===when&&seconds-pulse>2.55)return;
 last=ms;needs=false;
 if(studio){concert.studioFrame(seconds);return}
 if(home){concert.playFrame(-.1-(reduced?1.23:seconds*.75));return}
 if(gala&&t>179.43&&t<180.21&&!autoBurst){pulse=seconds;autoBurst=true}
 let j=chapterAt(t),id=cueBook[j][1],d=t-cueBook[j][0];
 if(prevChapter!==j){
  prevChapter=j;$('#chapter').textContent=cueBook[j][2];el.remove('paper')
 }
 el.toggle('intro',t<3.08&&!song.paused);
 const energy=gala?.43+.21*Math.cos(t*TAU*1.6):(ampBook[Math.floor(25*t)]||0)/255;
 concert.playFrame(t,gala,switchAt,energy,seconds-pulse);
 lyric(t);if(!dragging)rail.value=t;
 rail.style.setProperty('--fill',100*t/knownLength()+'%');
 $('#clock').textContent=clock(t)+' / '+clock(Math.round(knownLength()));
 when=t
}
function resize(){concert.view();needs=true}
function pointerValue(e){
 const bounds=canvas.getBoundingClientRect();
 const w=Math.min(bounds.width,bounds.height*16/9);
 let v=clamp((e.clientX-bounds.left-(bounds.width-w)*.5)/w),index=chapterAt(song.currentTime);
 const [mark,id]=cueBook[index],d=song.currentTime-mark;
 const absolute=(id==='senses'&&d>=5.35)||id==='many'||id==='more';
 switchAt=absolute?v:1-v;needs=true
}
function release(e){
 if(studio&&writing===e.pointerId){strokePoint('up',e);writing=null;return}
 if(!gesture||e.pointerId!==gesture.id)return;
 let cont=gesture.play;gesture=null;switchAt=null;
 if(cont)playSong();needs=true;reveal()
}
on('#cosmos','pointerdown',e=>{
 if(standby&&e.isPrimary){present();return}
 if(studio&&e.isPrimary){writing=e.pointerId;canvas.setPointerCapture(writing);$('#firstStroke').hidden=true;strokePoint('down',e);return}
 if(home||!e.isPrimary)return;
 if(live){setLive(false);return}
 reveal();let id=cueBook[chapterAt(song.currentTime)][1];
 if(id==='refrain'){concert.touchChoir(e.clientX,e.clientY,song.currentTime);needs=true;return}
 if(!['flower','senses','bloom','valley','more','many'].includes(id))return;
 gesture={id:e.pointerId,play:!song.paused};song.pause();canvas.setPointerCapture(e.pointerId);pointerValue(e)
});
on('#cosmos','pointermove',e=>{if(studio&&e.isPrimary)strokePoint('move',e);else if(gesture&&e.pointerId===gesture.id)pointerValue(e)});
for(let name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,release);
press('#writeNow',()=>setStudio(true));press('#quitStudio',()=>setStudio(false));press('#erase',()=>setStudio(true));
press('#start',()=>start());press('#present',present);press('#back',goHome);press('#chap',()=>showSheet());press('#more',()=>showSheet(true));
press('#close',()=>closeSheet());press('#play',toggle);press('#cc',toggleCC);press('#mode',()=>setLive(!live));
press('#prev',()=>skip(-1));press('#next',()=>skip(1));press('#fs',()=>showFullScreen());press('#mute',mute);
on('#vol','input',()=>setAudio(+vol.value));on('#rail','input',()=>{seek(+rail.value);reveal()});
on('#rail','pointerdown',()=>dragging=true);
window.addEventListener('pointerup',()=>{dragging=false;reveal()});
window.addEventListener('pointercancel',()=>{dragging=false;needs=true});
on('#rail','pointermove',e=>{
 let b=rail.getBoundingClientRect(),q=clamp((e.clientX-b.left)/b.width),v=knownLength()*q;
 $('#peek').textContent=clock(v)+' · '+cueBook[chapterAt(v)][2];$('#peek').style.left=clamp(q*100,19,81)+'%'
});
on('#sheet','cancel',e=>{e.preventDefault();closeSheet()});
on('#sheet','click',e=>{if(e.target!==sheet)return;let r=sheet.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeSheet()});
function key(e){
 if(sheet.open||e.metaKey||e.ctrlKey||e.altKey)return;
 if(studio){if(e.code==='Escape')setStudio(false);if(e.code==='KeyF')showFullScreen();if(e.code==='KeyR')setStudio(true);return}
 if(home&&!gala&&(e.code==='KeyB'||standby)){
  e.preventDefault();
  if(e.repeat)return;
  if(e.code==='KeyB')blackHold(!standby);
  else if(e.code==='Escape')blackHold(false);
  else if(['KeyP','Space','Enter'].includes(e.code))present();
  return
 }
 if(e.code==='Tab'){if(live)setLive(false);reveal();return}
 if(e.target.matches('button,summary,a')&&['Space','Enter'].includes(e.code))return;
 if(e.target.matches('input')&&e.code.startsWith('Arrow'))return;
 let fn={Space:gala?()=>{pulse=performance.now()/1000;needs=true}:toggle,Enter:()=>{if(home)start();else if(song.paused)toggle()},KeyP:gala?toggle:present,KeyF:()=>showFullScreen(),KeyM:mute,KeyH:()=>{if(!home){if(gala)setLive(!live);else if(el.contains('quiet'))reveal();else el.add('quiet')}},KeyC:toggleCC,KeyL:()=>showSheet(),ArrowRight:()=>!home&&seek(song.currentTime+5),ArrowLeft:()=>!home&&seek(song.currentTime-5),ArrowUp:()=>setAudio(song.volume+.05),ArrowDown:()=>setAudio(song.volume-.05),Escape:()=>live?setLive(false):goHome()}[e.code];
 if(fn){e.preventDefault();if(!e.repeat||e.code.startsWith('Arrow'))fn()}
}
document.addEventListener('keydown',key);
document.addEventListener('pointermove',()=>{if(!home&&!live)reveal()});
document.addEventListener('visibilitychange',()=>{needs=true});
window.addEventListener('resize',resize);
for(const ev of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(ev,()=>{
 if(standby&&!document.fullscreenElement&&!document.webkitFullscreenElement)blackHold(false);
 changeIcon('#fs',document.fullscreenElement||document.webkitFullscreenElement?'exit':'full');resize()
});
for(const ev of ['play','pause','seeked','ended'])song.addEventListener(ev,updateIcon);
song.addEventListener('play',()=>{switchAt=null});
song.addEventListener('error',()=>feedback('音频加载失败，请检查网页文件是否完整'));
song.addEventListener('loadedmetadata',updateTicks);
function init(){populate();setAudio(.93);bootAudio();updateTicks();resize();requestAnimationFrame(tick)}
init();

