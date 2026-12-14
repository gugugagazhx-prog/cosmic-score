const {lib,read}=require('./lib.cjs'),fs=require('fs'),vm=require('vm'),assert=require('assert/strict'),sha=b=>require('node:crypto').createHash('sha256').update(b).digest('hex');
const score=JSON.parse(read('data/score.json'));
score.energy=read('data/energy.b64').trim();score.gala=false;
const sound=fs.readFileSync('src/data/song.mp3');
const data={EDITION:'感官之门',TYPE:'main',PLAY:'播放全曲',PRESENT:'全屏放映',
 CREDIT:'原歌曲含 AI 生成内容标识。',HELP:'封面的“执笔”可以自由挥毫，松手时景物沿着笔画出现。\n按 P 全屏放映，按空格暂停或继续。演出前也可以在封面先按 B 全屏黑场候播，等报幕后再按 P 起歌。按 C 开关歌词，按 L 打开乐章导览。左右方向键快退或快进五秒。\n开场按住任一扇门，可以走进门后的世界。在“同一世界”段落左右拖动，依次切换四种感知。松手后恢复原来的播放状态。',
 ESSAY:read('data/essay.html'),SCORE:JSON.stringify(score).replace(/</g,'\\u003c'),AUDIO:sound.toString('base64')};
const page=read('poem/stage.html').replace(/@@([A-Z]+)@@/g,(_,k)=>data[k])
 .replace('/*RENDER*/',lib).replace('/*STYLE*/',()=>read('poem/ui.css')).replace('/*PLAY*/',()=>read('poem/player.js'));
new vm.Script(page.split('<script>')[1].split('</script>')[0]);
assert(!/@@[A-Z]+@@|<iframe|<video|<img\b|https?:\/\//i.test(page));
assert.deepEqual(Buffer.from(page.split('id="music">')[1].split('<')[0],'base64'),sound);
if(process.argv.includes('--check'))assert.equal(sha(Buffer.from(page)),sha(fs.readFileSync('index.html')),'Run node src/poem/build.cjs to update index.html');
else fs.writeFileSync('index.html',page);
console.log(sha(Buffer.from(page)),score.cues.length,'cues');
