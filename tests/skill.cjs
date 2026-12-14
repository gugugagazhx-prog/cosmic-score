const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict'),vm=require('node:vm');
const {spawnSync}=require('node:child_process'),{createCanvas}=require('@napi-rs/canvas');
fs.mkdirSync('work',{recursive:true});
const dir=fs.mkdtempSync('work/score-'),project=path.join(dir,'demo');
function run(mode,want=0){
 const child=spawnSync(process.env.PYTHON||'python',['skills/compose-web-mv/scripts/score.py',mode,project],{encoding:'utf8'});
 if(child.error)throw child.error;
 assert.equal(child.status,want,child.stderr);
}
run('init');run('check');run('build');run('build',2);
const html=fs.readFileSync(path.join(project,'index.html'),'utf8');
assert.deepEqual(Buffer.from(html.split('data:audio/wav;base64,')[1].split('"')[0],'base64'),fs.readFileSync(path.join(project,'chime.wav')));
const cv=createCanvas(1600,900),track={currentTime:0,paused:true},doc={canvas:cv,audio:track,input:{},nav:{},'#play':{},'#full':{}};
doc.querySelector=q=>doc[q];
const ctx=vm.createContext({document:doc,cancelAnimationFrame(){},requestAnimationFrame(){throw Error('paused clock advanced')}});
vm.runInContext(html.split('<script>')[1].split('</script>')[0],ctx);
const frame=t=>{track.currentTime=t;track.onseeked();return Buffer.from(cv.getContext('2d').getImageData(0,0,1600,900).data)};
const before=frame(5.8),impact=frame(6),echo=frame(9.8);
assert(Buffer.compare(before,impact)!==0&&Buffer.compare(echo,impact)!==0);
assert.equal(Buffer.compare(frame(5.8),before),0);
const sheet=path.join(project,'score.json'),source=JSON.parse(fs.readFileSync(sheet,'utf8'));
for(let mutate of [s=>s.shots[1].start-=.1,s=>s.shots[2].start+=.1,s=>s.shots[0].marks.pull=4,s=>s.shots[2].id=s.shots[0].id,s=>s.duration+=1]){
 let altered=structuredClone(source);mutate(altered);fs.writeFileSync(sheet,JSON.stringify(altered));run('check',2)
}
fs.writeFileSync(sheet,JSON.stringify(source));run('check');
console.log('PASS: audio bytes, build, overwrite refusal, seek determinism, changes and five invalid scores.');
