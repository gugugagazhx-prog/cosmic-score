const entire=[
 [0,'intro','序 · 初光'],[11.34,'flower','人眼与蜂眼'],[16.68,'senses','回声与三扇门'],[32.48,'photon','光子 · 吟游诗人'],[43.12,'charge','电子 · 游牧者'],[53.84,'quark','夸克 · 相守'],[64.23,'life','它们活着'],[85.92,'pass','中微子 · 幽灵'],[96.49,'muon','缪子 · 一剑纵贯天地'],[107.24,'lovers','正反物质 · 镜像'],[117.91,'odds','守恒与概率'],[123.2,'encounter','相逢化光'],[128.92,'many','同一世界，各成世界'],[139.5,'chamber','探测器 · 感官之外'],[144.87,'language','粒子的四种语言'],[165.9,'avalanche','从一枚电子到雪崩'],[171.09,'translate','信号转译'],[176.55,'bridge','两个世界抵达彼此'],[181.74,'cities','成像与两界协作'],[197.46,'faces','万物之眼 · 两界相望'],[219.05,'refrain','六族重逢'],[229.52,'multitude','它们活着 · 各有语言'],[235.08,'arch','一座桥'],[240.49,'pen','相逢共落笔']
];
const abridged=[
 [0,'intro','序 · 初光'],[10.17,'bloom','人眼与蜂眼'],[20.1,'valley','回声与山川'],[29.86,'more','感官之门'],[39.87,'birth','它们活着'],[54.82,'we','而我们也在其中'],[59.85,'call','万族语不同'],[72.24,'interlude','间奏'],[75.11,'photon','光子捎来百亿年前的信'],[85.15,'compact','相守与穿行'],[94.81,'many','感知的边界'],[104.83,'bloomTree','它们活着'],[114.83,'new','生生不息'],[124.83,'callB','万族语不同'],[137.21,'sparkB','间奏'],[140.12,'quick','缪子 · 一剑纵贯天地'],[145.12,'two','正反相拥'],[149.82,'voice','粒子的语言'],[164.83,'chamber','探测器 · 一座桥'],[169.81,'respond','全场一起'],[179.84,'breatheAll','它们活着'],[194.8,'weB','而我们也在其中'],[199.83,'callC','万族语不同'],[212.24,'sparkC','间奏'],[214.84,'galaRings','同在一宇中'],[219.8,'last','相逢共落笔']
];
// Every entry is an executable change of view or action. Offsets use the audio clock, including rehearsal.
const design={
 intro:[[0,'黑场 · 第一线光',(d,m,s)=>prologue(d,s)],[2.6,'题字入光',(d,m,s)=>prologue(d,s)],[6.59,'星尘向两侧涌开',(d,m,s)=>prologue(d,s)]],
 flower:[[0,'人眼 · 花色',(d,m)=>flowerView(d,m)],[2.65,'蜂眼 · 紫外',(d,m)=>flowerView(d,m)]],
 senses:[[0,'蝙蝠重构山河',(d,m)=>batView(d,m)],[5.35,'三扇感官之门',(d,m)=>threshold(d-5.35,m)],[10.12,'穿门 · 水流唤醒海底',(d,m)=>threshold(d-5.35,m)]],
 photon:[[0,'吟游诗人拨弦',d=>songflight(d)],[2.37,'撞出一封信',d=>songflight(d)],[4.96,'恒星寄来温度',d=>photons(d)],[7.66,'百亿年的旅程',d=>photons(d)]],
 charge:[[0,'风中的游牧者',d=>drift(d)],[2.36,'游入电子云',d=>wanderCloud(d-2.36)],[4.92,'牵起分子',d=>weaver(d-4.92)],[6.64,'奔出原子云',d=>ionRun(d-.36)]],
 quark:[[0,'牵引',d=>confined(d)],[5,'拉远 · 色场绷紧',d=>closeBond(d)],[6.77,'新的一对',d=>confined(d)]],
 life:[[0,'林下 · 蕨叶',d=>inLeaf(d)],[1.29,'沿叶脉深入',d=>inLeaf(d)],[2.94,'从中子到原子',d=>inLeaf(d)],[5.59,'成键与电离',d=>inLeaf(d)],[8.33,'微观、山林、星辰共鸣',d=>heartbeat(d-8.33)],[10.65,'相合',d=>splitLife(d)],[13.25,'分离',d=>splitLife(d)],[15.92,'散作星流',d=>splitLife(d)],[18.56,'七族重聚',d=>splitLife(d)]],
 pass:[[0,'雾衣穿山海',d=>ghostPass(d)],[4.87,'穿星而去',d=>ghostPass(d)]],
 muon:[[0,'空蓑 · 时间盘',d=>muon(d)],[2.42,'刻度淬成长锋',d=>muon(d)],[5.44,'云端悬锋',d=>muon(d)],[7.02,'纵轴蓄势',d=>muon(d)],[9.42,'天地 · 一剑直贯',d=>muon(d)]],
 lovers:[[0,'隔镜相认',d=>passion(d)],[2.61,'双舞奔赴',d=>passion(d)],[5.27,'相拥 · 消隐',d=>passion(d)],[7.91,'成光 · 留下星纹',d=>passion(d)]],
 odds:[[0,'锚定能量',d=>balanceOfLight(d)],[1.56,'十二点光分列两端',d=>balanceOfLight(d)],[2.61,'岔路 · 概率成雾',d=>crossroads(d)],[4.04,'意志择路',d=>crossroads(d)]],encounter:[[0,'相逢化光',d=>broadcast(d)],[1.56,'聚散成种',d=>broadcast(d)],[2.88,'可见与隐迹',d=>broadcast(d)],[4.25,'风中各有其声',d=>broadcast(d)]],
 many:[[0,'一池清荷 · 四种感知',(d,m)=>oneLake(d,m)],[4.89,'向外 · 星系',(d,m)=>worldsWithin(d-4.89,m)],[6.30,'向内 · 分子',(d,m)=>worldsWithin(d-4.89,m)],[7.63,'山谷惊雷 · 一瞬多感',(d,m)=>oneMoment(d-7.63,m)]],
 chamber:[[0,'沿轴飞入阵列',d=>advanceChamber(d)]],
 language:[[0,'电离 · 诗行',d=>language(d)],[2.59,'电荷分离 · 沿途成章',d=>chargeVerse(d-2.59)],[5.07,'蓄力与能级',d=>leap(d-5.07)],[7.44,'跃起 · 落下 · 唱成光',d=>leap(d-5.07)],[10.08,'水中追光',d=>waterlight(d-10.08)],[12.73,'波前叠成蓝锥',d=>waterlight(d-10.08)],[15.63,'电磁长衣跨界',d=>boundary(d-15.63)],[17.86,'振颤 · 锋芒',d=>boundary(d-15.63)]],
 avalanche:[[0,'电子倍增',d=>cascade(d)],[3.96,'晶体与波形',d=>cascade(d)]],
 translate:[[0,'四种韵律',d=>quartet(d)],[2.32,'译入读出电路',d=>quartet(d)]],
 bridge:[[0,'穿越感官的边界',d=>horizonPass(d)],[2.49,'两个世界彼此抵达',d=>horizonPass(d)]],
 cities:[[0,'PET · 正电子发射断层成像',d=>clinic(d)],[4.05,'质子治疗',d=>clinic(d)],[5.49,'穿透石壁 · 暗室显影',d=>voids(d-5.49)],[8.18,'终止线 · 下一声回答',d=>antiphon(d-8.18)],[10.92,'粒子回应 · 万家灯火',d=>dual(d-10.92,1)]],
 faces:[[0,'我们也在其中',d=>communion(d,5.59)],[5.47,'新生感官 · 光之眼',d=>iris(d-5.47)],[11.14,'同一片天光 · 云海两面',d=>bothSkies(d-11.14)],[16.34,'现实、微观与宏观 · 相望',d=>fromWithin(d-16.34)]],
 refrain:[[0,'光子载诗',d=>reunion(d)],[1.21,'夸克相守',d=>reunion(d)],[2.53,'中微子穿星',d=>reunion(d)],[3.86,'缪子收锋',d=>reunion(d)],[5.17,'正反相拥',d=>reunion(d)],[6.86,'电子传语 · 六族连通',d=>reunion(d)]],
 multitude:[[0,'六种律动 · 同一片海',d=>polarChoir(d)],[3.08,'潮汐拱起一座桥',d=>polarChoir(d)]],
 arch:[[0,'一座桥',d=>woven(d)],[2.74,'探测点 · 重建径迹',d=>traceBack(d-2.74)]],
 pen:[[0,'黑白双环',d=>write(d)],[3.42,'两端渐近',d=>write(d)],[6.73,'相逢 · 化笔',d=>write(d)],[7.84,'笔下万物',d=>write(d)],[11.61,'星河 · 续曲 · 落款',d=>write(d)]],
 bloom:[[0,'从花蕊到全花',(d,m)=>flowerView(d*.52,m)],[4.73,'展开紫外航线',(d,m)=>flowerView(d*.52,m)]],
 valley:[[0,'空山',(d,m)=>batView(d*.43,m)],[4.72,'回声成形',(d,m)=>batView(d*.52,m)]],
 more:[[0,'三重门',(d,m)=>threshold(d,m)],[4.89,'循水流而行',(d,m)=>threshold(d,m)]],
 birth:[[0,'靠近与结合',d=>splitLife(10.63+d*.731)],[4.86,'分开',d=>splitLife(10.63+d*.731)],[7.4,'散作星流',d=>splitLife(10.63+d*.731)],[10.19,'七族重聚',d=>splitLife(10.63+d*.731)]],
 we:[[0,'我们也在其中',d=>communion(d,5.45)]],
 call:[[0,'光丝初遇',d=>horizonPass(d)],[5.04,'落笔成乐',d=>callVerse(d-5.04,0)]],
 interlude:[[0,'诗笺化鹤',d=>scroll(d*.89)]],
 compact:[[0,'相守',d=>confined(d*4)],[2.48,'幽灵远行',d=>ghostPass(1.21+(d-2.48)*3.96)],[4.73,'电子穿行',d=>wanderCloud(d-4.73)]],
 bloomTree:[[0,'群星萌芽',d=>unfold(d)],[5.39,'万象开扇',d=>concertina(d-5.39)]],
 new:[[0,'走进蕨叶',d=>inLeaf(d*1.51)],[2.24,'微观的相逢',d=>inLeaf(d*1.51)],[5.08,'从聆听到回应',d=>afterSignal((d-5.08)*.548)]],
 callB:[[0,'隔着尺度相望',d=>flotilla(d)],[5.04,'落笔成山',d=>callVerse(d-5.04,1)]],
 sparkB:[[0,'七色光旋',d=>aperture(d)]],
 breatheAll:[[0,'万物共鸣',d=>heartbeat(d*.76)],[5.01,'新生之眼',d=>iris(d-5.01)],[10.02,'相逢化光',d=>mingle(d-10.02)]],
 weB:[[0,'概率与择路',d=>crossroads(2.61+.534*d)]],
 callC:[[0,'两界成桥',d=>woven(d)],[2.55,'新感官显形',d=>prism(d-2.55)],[5.04,'落笔成星云',d=>callVerse(d-5.04,2)]],
 sparkC:[[0,'星海一隙',d=>lightning(d)]],
 galaRings:[[0,'一宇之间',d=>write(d*(5.27/4.96))]],
 quick:[[0,'须臾成锋',d=>muon(d*2.13)],[3.06,'纵贯天地',d=>muon(d*2.13)]],
 two:[[0,'相拥化光',d=>passion(d*2.25)]],
 voice:[[0,'电离',d=>language(d*1.068)],[5,'能级跳跃',d=>leap(d-5)],[10,'水中的蓝光',d=>waterlight((d-10)*2.03)],[12.63,'穿界',d=>boundary((d-12.63)*2.38)]],
 respond:[[0,'两界靠近',d=>dual(d)],[5.01,'全场回应',d=>{plankton(T);let r=115+21*amp+16*cos(5*d);bubble(ox,oy,r,red,1,T,14);satellites(ox,oy,r*1.25,ivory,.87,T,11);ember(ox,oy,r*.37,red,1,T);wave(ox,oy,762,T-177.39,gold,.83);wave(ox,oy,620,T-179.35,coral,.97)}]],
 last:[[0,'合笔',d=>write(5.27+d*.67)],[4.02,'相遇与科技',d=>write(5.27+d*.67)],[9.33,'题字',d=>write(5.27+d*.67)],[12.61,'星河与落款',d=>galaSeal(d-12.61)]]
};
function makeCutList(chapters,end){
 let out=chapters.flatMap(([start,id],i)=>design[id].filter(([dt])=>dt+start<(chapters[i+1]?.[0]??end)-.001).map(([dt,subject])=>[start+dt,subject,id]));
 return out.map(([a,b,id],i)=>[a,out[i+1]?.[0]??end,b,id])
}
const edit=[makeCutList(entire,254.64),makeCutList(abridged,237)];
function showScene(t,short,manual,idx){
 let list=short?abridged:entire;
 const [start,id]=list[idx],d=max(0,t-start),story=design[id];
 T=t;u=900;ox=800;oy=392;
 c.save();c.lineJoin='round';c.lineCap='round';night(T);
 reactToPulse(id,d,short);
 const take=story.findLast(row=>row[0]<=d);
 take[2](d,manual,short);
 lensEvent(id,d,short);
 // The returning light and the near detector rim can cross the baseline.
 // Shade the reflected portion only, below the contact point.
 let shade=id==='muon'?.77*ramp(d,9.51,9.77)*ramp(d,10.71,10.32):id==='arch'?.64*ramp(d,2.74,3.54):0;
 if(shade>.001){
  over();rect(-65,668,1730,296,linear(0,668,0,849,'#02091700','#020917a8','#020917'),shade)
 }
 c.restore();return idx
}
let prevLayer,prevId='';
function view(){
 let w=canvas.clientWidth||1600,h=canvas.clientHeight||900,pixel=min(2,devicePixelRatio||1,sqrt(2960000/(w*h)));
 canvas.width=Math.round(w*pixel);canvas.height=Math.round(h*pixel);
 D=min(canvas.width/1600,canvas.height/900);
 marginX=(canvas.width/D-1600)/2;marginY=(canvas.height/D-900)/2;
 c.setTransform(D,0,0,D,D*marginX,D*marginY);prevId=''
}
function playFrame(t,short=false,manual=null,a=.52,burst=-10){
 amp=a;let list=short?abridged:entire;
 let i=max(0,list.findLastIndex(e=>e[0]<=t)),d=t-list[i][0],key=(short?'s':'l')+i;
 if(t<0){
  T=-t;ox=800;oy=392;u=900;c.save();front(-t);c.restore();prevId='';return
 }
 const id=list[i][1],shot=design[id].findLastIndex(r=>d>=r[0]);
 // Continuous transformation shots use their own motion. Independent views dissolve on the musical cue.
 const splice=shot>0&&!(id==='life'&&shot!==2&&shot!==4&&shot!==5)&&(id==='odds'&&shot===2||['senses','life','cities','faces','many','translate','respond','last','new','avalanche','arch','charge','call','callB','callC','bloomTree','breatheAll','compact','voice'].includes(id));
 const edge=list[i][0]+(splice?design[id][shot][0]:0),elapsed=t-edge,span=splice?.255:.41;
 key+=':'+edge;
 if(!reduced&&edge>0&&elapsed<span&&manual===null){
  if(prevId!==key){
   showScene(edge-.006,short,null,splice?i:i-1);
   prevLayer??=document.createElement('canvas');prevLayer.width=canvas.width;prevLayer.height=canvas.height;
   prevLayer.getContext('2d').drawImage(canvas,0,0);prevId=key
  }
 }
 showScene(t,short,manual,i);
 if(prevId===key&&elapsed<span&&prevLayer&&manual===null){
  c.save();c.resetTransform();over();c.globalAlpha=1-ramp(elapsed,0,span);c.drawImage(prevLayer,0,0);c.restore()
 }
 if(id!=='intro'&&(marginY>1||marginX>1)&&!['call','last','pen'].includes(id)){
  over();
  if(marginY>1){
   rect(0,-marginY,1600,marginY+62,linear(0,0,0,62,'#020913','#02091300'));
   rect(0,716,1600,184+marginY,linear(0,716,0,895,'#02091300','#020913'))
  }
  if(marginX>1){
   rect(-marginX,0,marginX+62,900,linear(0,0,62,0,'#020913','#02091300'));
   rect(1538,0,62+marginX,900,linear(1538,0,1600,0,'#02091300','#020913'))
  }
 }
 if(burst>=0&&burst<2.4){c.save();add();wave(800,410,720,burst,ivory,.95);c.restore()}
 c.globalAlpha=1;over()
}
function mainPreview(t){playFrame(t,false)}
function galaPreview(t){playFrame(t,true)}
return {playFrame,view,edit,entire,abridged,studioFrame,studioInput,touchChoir};
})();

