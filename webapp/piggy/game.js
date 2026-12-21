const $=id=>document.getElementById(id),ui=$('ui'),veil=$('veil')
let mode='title',step=0,keys={},sound=localStorage.pigSound!=='off',paused=false,dialogue,mini,battle,sceneTime=0,finished=false
const music=Object.fromEntries(['butter','sundae','rainbow'].map(id=>{
 const m=new Audio(id+'.wav?v=midnight1')
 m.loop=true;m.volume=0;m.preload=id==='butter'?'auto':'metadata'
 return [id,m]
}))
const blip=new Audio('pop.wav')
function chirp(rate=1){if(sound&&!paused){const n=blip.cloneNode();n.volume=.14;n.preservesPitch=false;n.playbackRate=rate;n.play().catch(()=>{})}}
let cue='',fadeFrame=0
function quiet(){
 cancelAnimationFrame(fadeFrame)
 for(const m of Object.values(music)){m.pause();m.volume=0}
}
function audio(){
 if(document.hidden||paused||!sound||mode==='title'){
  quiet()
  if(mode==='title')cue=''
  return
 }
 const next=mode==='battle'?'sundae':finished?'rainbow':'butter'
 const volume=mode==='extra'&&mini.i===2?0:mode==='song'?.038:mode==='talk'?.145:mode==='battle'?.255:.225
 const source=music[next];source.preservesPitch=false;source.playbackRate=next==='sundae'?.94+battle.round*.105:next==='butter'&&run.dark?.82:1
 if(next!==cue){source.currentTime=0;cue=next}
 if(source.paused)source.play().catch(()=>{})
 cancelAnimationFrame(fadeFrame)
 const start=performance.now(),tracks=Object.values(music).map(m=>[m,m.volume,m===source?volume:0])
 function fade(now){
  const a=Math.min(1,Math.max(0,(now-start)/480)),k=a*a*(3-2*a)
  for(const [m,from,to] of tracks){
   m.volume=from+(to-from)*k
   if(a===1&&!to)m.pause()
  }
  if(a<1)fadeFrame=requestAnimationFrame(fade)
 }
 fadeFrame=requestAnimationFrame(fade)
}

function axis(a,b){return Number(!!keys[a])-Number(!!keys[b])}
const btn=(text,fn,c='')=>'<button class="'+c+'" onclick="'+fn+'">'+text+'</button>'
function topUI(){return '<div class="top">'+btn(sound?'♫':'×♪','toggleSound()','sound')+(mode==='title'||mode==='finish'?'':btn('Ⅱ','pauseGame()'))+'</div>'}
function toggleSound(){sound=!sound;localStorage.pigSound=sound?'on':'off';document.querySelector('.sound').innerText=sound?'♫':'×♪';audio();chirp()}
function setMode(m,html){mode=m;sceneTime=0;keys={};ui.innerHTML=html+topUI();audio()}
function panel(title,body,buttons){keys={};paused=true;audio();veil.innerHTML='<div class="panel"><h2>'+title+'</h2>'+body+'<div>'+buttons+'</div></div>'}
function unpause(){paused=false;veil.innerHTML='';audio()}
function pauseGame(){if(paused)return;panel('잠깐 쉬어 갈까?',mode==='battle'?'방향키 이동 · ↑ 또는 X 점프 · 스페이스 뱉기<br>바닥 똥으로 충전 → 같은 높이에서 3번 뱉기 → 점주에게 달려들기<br>점프로 침을 피해!':'목표를 누르면 길을 찾아가요.<br>진행은 이 브라우저에 자동 저장돼요.',btn('계속하기','unpause()','primary')+btn('제목으로','title()'))}
const saveKey='piggy.hill.1'
function save(){persist();localStorage.setItem(saveKey,String(step))}
function title(){
 mode='title';finished=false;unpause();let v=Number(localStorage.getItem(saveKey))
 setMode('title','<div class="center start">'+(v>0&&v<=5?btn('이어서 모험하기 ›','start(true)','primary')+btn('처음부터','restart()'):btn(v===5?'다시 모험하기 ›':'숲으로 들어가기','start(false)','primary'))+'<small>달빛 아래 사라진 날개</small></div>')
}
function restart(){panel('처음부터 갈까?','현재 저장된 여정이 새 모험으로 바뀌어요.',btn('취소','unpause()')+btn('새 모험','start(false)','primary'))}
function start(cont){unpause();finished=false;step=cont?Number(localStorage.getItem(saveKey)):0;hero={x:470,y:499};face=1;walking=false;target=null;near=-1;restoreRun(cont);save();chirp()
 if(cont&&step>0){let n=village[step-1];hero.x=n.x;hero.y=n.y+76;walk()}else talk(story[0],walk,'intro')
}
function talk(lines,done,bg='world'){dialogue={lines,idx:0,done,bg};target=null;walking=false;setMode('talk',btn('건너뛰기','advance(true)','skip')+'<button class="talk" onclick="advance()"></button>');say()}
function say(){
 const d=dialogue,[who,msg]=d.lines[d.idx]
 portrait=lineAct(who,msg)
 const dots=d.lines.map((_,i)=>'<em class="'+(i<=d.idx?'past':'')+'"></em>').join('')
 ui.querySelector('.talk').innerHTML='<canvas width="360" height="360" class="cameo"></canvas><b>'+who+'</b><span class="words">'+msg+'</span><small>'+dots+'<span>'+(d.idx+1===d.lines.length?'계속':'다음')+'</span></small>'
 animatePortrait();chirp(who==='삐요'?1.45:.82)
}
function advance(skip=false){if(mode!=='talk'||paused)return;if(skip||++dialogue.idx===dialogue.lines.length)dialogue.done();else say()}
function walk(){near=-1;target=null;setMode('walk','');walkUI()}
function walkUI(){villageUI()}
function go(i){if(mode!=='walk')return;let n=village[i];target={x:n.x,y:n.y+64,i};chirp(1.25)}
function meet(i){
 if(mode!=='walk')return
 if(run.dark||run.won)return echoMeet(i);if(i===0&&step>0)return talk([['삐요',['','연못에선 노래가 끝나면 도, 미, 솔을 눌러 봐.','사과밭에 하얀 게 보여! 분홍 칸에서 세 번 멈춰 봐.','텃밭에는 돌도 섞여 있어. 회색은 피해야 해.','점주가 위로 올라가면 너도 발판에 뛰어올라. 가운데 틈으로 내려올 수 있어.'][step]]],walk);if(i!==step)return talk([other[i].split('|'),['삐요',objectives[step]+'! 왼쪽 위 목표를 톡 눌러 봐.']],walk)
 if(i===0){step=1;save();return talk(story[1],walk)}
 if(i===4)return prepareBoss()
 talk(story[i*2],()=>challenge(i))
}
function success(){
 let j=step++;rewardMain(j);save();chirp(1.7)
 if(j===2)return setMode('wings','');talk(story[j*2+1],walk)
}
function arrows(attack=false){return '<div class="pad"><button data-key="left">◀</button><button data-key="right">▶</button></div>'+(attack?'<div class="pad right"><button data-key="jump">점프</button><button class="fire" data-key="act">뱉기</button></div>':'')}
function challenge(i){
 mini={score:0,msg:'',last:0,items:[],next:.5,pos:.5,seq:[]}
 if(i===1){setMode('song','<div class="center row notes">'+['도','미','솔'].map((s,j)=>btn(s,'sing('+j+')')).join('')+'</div>'+btn('다시 듣기','repeatSong()','skip'));repeatSong()}
 if(i===2)setMode('timing',btn('끈 풀기　SPACE','press(\'act\')','primary center interact'))
 if(i===3)setMode('catch',arrows()+'<div class="note badge" style="bottom:90px">◀ ▶ 로 이동 · 똥만 받아!</div>')
}
function repeatSong(){if(!mini.seq.length)mini.seq=Array.from({length:3+mini.score},()=>Phaser.Math.Between(0,2));mini.input=0;mini.playAt=sceneTime+.6;mini.shown=-1;mini.msg='개굴이의 노래를 기억해!'}
function light(j){let b=ui.querySelectorAll('.notes button')[j];b.classList.add('lit');chirp([.7,.88,1.05][j]);setTimeout(()=>b.classList.remove('lit'),330)}
function sing(j){if(mode!=='song'||mini.playAt!=null||paused)return;light(j)
 if(j!==mini.seq[mini.input]){repeatSong();mini.msg='괜찮아. 한 번 더 들어 봐!';return}
 if(++mini.input===mini.seq.length){if(++mini.score===2)return success();mini.seq=[];repeatSong()}}
function challengeFrame(dt){
 const m=mini,x=W/2,y=H*.51,s=Math.min(W/460,H/490)
 trialScene()
 if(mode==='song'){
 let k=Math.floor((sceneTime-m.playAt)/.72)
 if(m.playAt!=null&&k>=0&&k!==m.shown){if(k>=m.seq.length){m.playAt=null;m.msg='같은 순서로 눌러 봐!'}else{m.shown=k;light(m.seq[k])}}
 shadow(x,y+56*s,106*s);neighbor(1,x,y+56*s,1.8*s)
 for(let j=0;j<m.seq.length;j++)oval(x+(j-(m.seq.length-1)*.5)*36*s,y+105*s,9*s,9*s,j<m.input?rose:milk)
 }else if(mode==='timing'){
 m.msg=sceneTime<m.last?m.msg:'구슬이 분홍 칸에 오면 눌러!'
 at(x,y-26*s,2.3*s,wing,swing(T*.58)*.6);let w=330*s
 box(x-w/2,y+50*s,w,28*s,14*s,milk);box(x-w*.14,y+50*s,w*.28,28*s,10*s,rose)
 oval(x+slider()*w,y+64*s,14*s,14*s,sun)
 }else{
 m.msg=sceneTime<m.last?m.msg:'삐요의 똥 주머니'
 let width=Math.min(500,W-50),floor=H-Math.min(160,H*.26)
 m.pos=clamp(m.pos+axis('right','left')*dt*.95,0,1)
 if(sceneTime>=m.next){m.items.push({x:.1+Math.random()*.8,y:0,rock:!!(m.num%3===1)});m.num=(m.num||0)+1;m.next+=.83}
 for(let b of m.items){b.y+=dt*.58;let X=x+(b.x-.5)*width,Y=H*.25+b.y*(floor-H*.25-38)
 if(b.rock)ball(X,Y,17,16,'#82818a','#514d65');else at(X,Y,1.1,poo)
 if(b.y>=1&&Math.abs(b.x-m.pos)*width<49){b.y=2;if(b.rock){m.score=Math.max(0,m.score-1);m.msg='돌멩이야! −1';m.last=sceneTime+.6;chirp(.35)}else{chirp(1.35);if(++m.score===5)return success()}}}
 m.items=m.items.filter(b=>b.y<1)
 let X=x+(m.pos-.5)*width;shadow(X,floor,40);pig(X,floor,.86,1,1,!!axis('right','left'),'happy')
 }
 label(x,H<440?32:Math.max(76,H*.175),m.msg,Math.min(21,W/19),milk,'sans-serif',4)
 label(x,H<440?61:Math.max(103,H*.175+30),m.score+' / '+(step===1?2:step===2?3:5),17,sun)
}
function slider(){return Math.sin(sceneTime*(2.7+.48*mini.score))*.47}
function fight(){
 unpause()
 battle={x:.15,lane:0,y:0,v:0,hp:5+Number(made(5))*2,inv:1,ammo:3,cool:0,enemy:.83,level:0,hit:0,round:0,next:1.15,balls:[],drop:.32,rolling:0,stun:0}
 newRound(battle);setMode('battle',arrows(true)+'<div class="hint badge" id="health"></div>')
}
function press(k){
 if(paused)return
 if(k==='act'){
 if(mode==='talk')return advance()
 if(mode==='extra')return trialAction(mini.i===0?mini.n:0);if(mode==='walk'&&run.dark&&near<0)return route(7);if(mode==='walk')return near>=0?meet(near):go(step)
 if(mode==='timing'&&sceneTime>=mini.last){let ok=Math.abs(slider())<.14;mini.last=sceneTime+.43;mini.msg=ok?'쏙!':'조금만 더!';chirp(ok?1.4:.42);if(ok&&++mini.score===3)success();return}
 if(mode==='battle'){let b=battle;if(b.hit===3||b.cool>0||b.ammo<=0||b.rolling>0)return;shoot(b);chirp(.53)}
 }
 if(k==='jump'&&mode==='battle'&&battle.y===.42&&!battle.v&&keys.down){battle.y=.39;return}if(k==='down'&&mode==='battle'&&battle.y===.42)battle.y=.4; if(k==='jump'&&mode==='battle'&&!battle.v){battle.v=made(0)?2.52:2.22;chirp(1.5)}
}
function combat(dt){
 const b=battle,w=Math.min(W-48,910),L=(W-w)/2,f=H-Math.min(113,H*.24),h=Math.min(296,(f-85)*.77),s=Math.min(w/525,h/168,1.28),X=a=>L+w*a,Y=a=>f-h*a
 nightScene(.41)
 function deck(a,z,y){timber(X(a),Y(y),w*(z-a),19*s)}
 deck(-.04,1.04,0);deck(.02,.44,.42);deck(.55,.98,.42)
 b.cool-=dt;b.inv-=dt;b.flash=(b.flash||0)-dt;b.bite=(b.bite||0)-dt
 b.x=clamp(b.x+axis('right','left')*dt*.66,.02,.98)
 let prev=b.y;b.v-=dt*4.35;b.y+=b.v*dt
 if(b.v<0&&prev>=.42&&b.y<=.42&&(b.x<=.44||b.x>=.55)){b.y=.42;b.v=0}
 if(b.y<=0){b.y=0;b.v=0}
 if(Math.abs(b.x-b.drop)<.069&&b.y<.18&&b.ammo<6){b.bite=.37;b.ammo=Math.min(6,b.ammo+3);b.drop=b.drop<.26?.39:.15;chirp(.92)}
 at(X(b.drop),f-14*s,1.1*s,poo)
 if(b.rolling>0){
 b.rolling-=dt;b.enemy+=dt*1.52*b.dir
 if(b.rolling<=0){b.rolling=0;
 if(++b.round>=3){return wonFight()}
 b.x=b.round===1?.2:.79;b.y=0;b.v=0;b.enemy=b.round===1?.82:.18;b.level=b.round===1?.42:0;b.hit=0;b.balls=[];b.ammo=Math.max(3,b.ammo);b.next=sceneTime+1.16;b.inv=1.3;b.stun=0;newRound(b)
 }
 }else if(b.hit===3){
 if(Math.abs(b.enemy-b.x)<.115&&Math.abs(b.level-b.y)<.26){b.rolling=.64;b.dir=b.enemy>b.x?1:-1;chirp(.32)}
 }else{
 patterns(b,dt,X,Y,s);
 }
 for(let a of b.balls){a.x+=a.v*dt;a.y+=(a.vy||0)*dt
 if(a.gone)continue;if(a.spit){
 enemyBolt(a,X(a.x),Y(a.y),s)
 if(b.inv<=0&&Math.abs(a.x-b.x)<.047&&Math.abs(a.y-b.y-.12)<.14){a.gone=true;b.inv=1.45;chirp(.27);if(a.kind===1)b.ammo=Math.max(0,b.ammo-1);if(--b.hp<=0)return panel('콧구멍에 침이…','날개랑 준비물은 그대로야. 한 번 더 해 볼까?',btn('재도전','fight()','primary')+btn('마을로','unpause();walk()'))}
 }else{
 drawAmmo(a,X(a.x),Y(a.y),s)
 if(b.hit<3&&Math.abs(a.x-b.enemy)<.078&&Math.abs(a.y-b.level-.14)<(b.round===1?.105:.2)){b.flash=.21;applyAmmo(b,a);a.gone=true;chirp(.72);if(b.hit===3)b.balls.forEach(q=>q.gone=true)}
 }}
 b.balls=b.balls.filter(a=>!a.gone&&a.x>-.1&&a.x<1.1&&Math.abs(a.y)<1.6)
 let ex=X(b.enemy),ey=Y(b.level)
 if(b.flash>0)for(let j=0;j<7;j++){let a=TAU*j/7,d=(1-b.flash/.22)*66*s;star(ex+Math.cos(a)*d,ey-43*s+Math.sin(a)*d,6,milk)}
 if(b.hit===3){at(ex,ey-37*s,2.15*s,poo,b.rolling?T*17:0);label(ex,ey-89*s,'밀어!',17,milk)}
 else{showBoss(b,ex,ey,s);if(b.next-sceneTime<.6)label(ex,ey-151*s,'!',27,sun)
 for(let j=0;j<b.hit;j++)at(ex+(j-.6)*23*s,ey-16*s,.96*s,poo)}
 const fdir=b.enemy>=b.x?1:-1
 if(b.level===0&&b.y===.42&&b.v===0&&b.hit===3)label(W/2,H*.43,'가운데 틈으로 내려가!',14,milk,'sans-serif',4);if(b.inv<=0||Math.floor(T*12)%2) pig(X(b.x),Y(b.y),.89*s,fdir,1,axis('right','left')!==0,b.inv>.9?'ouch':b.bite>0?'happy':b.cool>.22?'spit':'')
 if(b.bite>0){let u=b.bite/.37;at(X(b.x)+fdir*(19+28*u)*s,Y(b.y)-s*(14+20*Math.sin(pi*u)),s*u,poo);label(X(b.x),Y(b.y)-87*s,'냠! +3',14,milk,'sans-serif',3)}
 for(let j=0;j<3;j++)oval(W*.5+(j-1)*27,Math.min(123,H*.31),8,8,j<b.hit?'#ae5d38':milk,ink,2)
 bossHUD(b);if(b.inv>1.18&&b.hp<5){g.strokeStyle='#ff677f';g.lineWidth=9;g.strokeRect(0,0,W,H)}
 $('health').innerHTML='♥'.repeat(b.hp)+'　똥 '+b.ammo+'　'+(b.round+1)+'/3<small>'+(b.armor>0?'보호막 '+b.armor+' · '+(b.level?'점프 후 전조등 맞히기':'인형의 실밥 풀기'):b.hit===3?(b.level?'점프해서 몸으로 밀기!':'다가가서 몸으로 밀기!'):!b.ammo?'바닥의 똥을 주워요':b.level?'점프 후 뱉기 '+b.hit+'/3':'같은 높이에서 뱉기 '+b.hit+'/3')+'</small>'
}
function transform(){finished=true;setMode('magic','');chirp(1.72)}
function ending(){finishRun()}
function frame(ms){
 let dt=Math.min(.045,ms/1000)
 if(paused)return
 T+=dt;sceneTime+=dt;g.lineJoin=g.lineCap='round'
 if(mode==='extra')trialUpdate(dt);else if(mode==='book')bookScene();else if(mode==='origin')originScene();else if(mode==='title'||mode==='finish')titleArt(finished)
 else if(mode==='talk'){if(dialogue.bg==='world')world();else titleArt(finished);dialogueLight();animatePortrait()}
 else if(mode==='walk'){tickVillage(dt);move(dt);world()}
 else if(mode==='battle')combat(dt)
 else if(mode==='wings'){
 const u=sceneTime/2.35,x=W/2,y=H*.54,s=Math.min(W/380,H/400)
 nightScene(.68)
 for(let j=0;j<15;j++){let a=j*TAU/15+u;star(x+s*Math.cos(a)*146,y+s*Math.sin(a)*114,7,milk)}
 bird(x-108*s,y-96*s,s,-1)
 pig(x,y+s*(87-37*Math.max(0,Math.sin((u-.5)*TAU))),2.23*s,1,u>.47?1:0,false,u>.47?'happy':'')
 if(u<=.47)at(x+(154-u*224)*s,y+(-91+184*u)*s,1.45*s,wing,u*5)
 if(u>.4&&u<.6){g.fillStyle='rgba(255,255,255,'+(1-Math.abs(u-.5)*10)+')';g.fillRect(0,0,W,H)}
 label(x,H*.16,u<.46?'구름 날개 한 입!':'파닥파닥!',23,milk,'sans-serif',4)
 if(u>=1)talk(story[5],walk)
 }else if(mode==='magic'){
 nightScene(.68);let u=sceneTime/3,s=Math.min(W/450,H/460)
 for(let i=0;i<22;i++){let a=i*2.4+u*4,d=s*205*Math.abs(u*2-1);star(W/2+Math.cos(a)*d,H/2+Math.sin(a)*d,9,milk)}
 pig(W/2,H*.5+65*s,2.4*s,1,u>.5?2:1,true,'happy')
 if(u<.5)at(W/2+s*(205-315*u),H*.5-14*s,s*1.1,cream,-u*2)
 g.fillStyle='rgba(255,255,255,'+Math.max(0,1-Math.abs(u-.5)*8)+')';g.fillRect(0,0,W,H)
 if(u>=1)talk(story[10],ending,'end')
 }else challengeFrame(dt)
}
function resize(){W=innerWidth;H=innerHeight}
class Piggy extends Phaser.Scene{
 create(){
 resize();this.surface=this.textures.createCanvas('page',W,H);g=this.surface.context;this.page=this.add.image(0,0,'page').setOrigin(0);garden();title()
 this.scale.on('resize',()=>{resize();this.surface.setSize(W,H);this.page.frame.setSize(W,H);this.page.setSize(W,H);g=this.surface.context})
 this.input.on('pointerdown',ptr=>{if(!paused)point(ptr.x,ptr.y)})
 }
 update(t,dt){if(W!==innerWidth||H!==innerHeight||this.game.canvas.width!==innerWidth||this.game.canvas.height!==innerHeight)this.scale.resize(innerWidth,innerHeight);frame(dt);this.surface.refresh()}
}
const controls={ArrowRight:'right',KeyD:'right',ArrowLeft:'left',KeyA:'left',ArrowDown:'down',KeyS:'down',ArrowUp:'up',KeyW:'up',KeyE:'act',Space:'act',Enter:'act',KeyZ:'act',KeyX:'jump'}
addEventListener('keydown',e=>{
 if(e.code==='Escape'){e.preventDefault();if(!paused&&mode!=='title'&&mode!=='finish')pauseGame();return}
 if(paused)return
 if(mode==='extra'&&mini.i===4&&['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].includes(e.code)){e.preventDefault();if(!e.repeat)trialAction(['ArrowLeft','ArrowUp','ArrowDown','ArrowRight'].indexOf(e.code));return}
 let k=controls[e.code];if(e.code==='KeyP'&&!e.repeat&&mode!=='title')pauseGame();if(mode==='battle'&&k==='up')k='jump'
 if(mode==='song'&&['Digit1','Digit2','Digit3'].includes(e.code)&&!e.repeat)sing(+e.key-1)
 if(k){e.preventDefault();if(!e.repeat){keys[k]=true;if(mode==='title'&&k==='act')ui.querySelector('.start button').click();else press(k)}}})
addEventListener('keyup',e=>{delete keys[controls[e.code]];if(controls[e.code]==='up')delete keys.jump})
ui.addEventListener('pointerdown',e=>{let k=e.target.dataset.key;if(k&&!paused){e.target.setPointerCapture(e.pointerId);e.target.classList.add('held');keys[k]=true;press(k)}})
for(const ev of ['pointercancel','pointerup','lostpointercapture'])ui.addEventListener(ev,e=>{delete keys[e.target.dataset.key];e.target.classList.remove('held')})
addEventListener('blur',()=>{keys={};if(['walk','battle','song','timing','catch','extra'].includes(mode)&&!paused)pauseGame()})
addEventListener('pagehide',quiet)
document.addEventListener('visibilitychange',()=>{audio()})
ready.then(()=>new Phaser.Game({type:Phaser.CANVAS,parent:'game',scale:{mode:Phaser.Scale.NONE,width:innerWidth,height:innerHeight},scene:Piggy,backgroundColor:'#ffdc32',audio:{noAudio:true},banner:false})).catch(()=>{ui.innerHTML='<div class="panel">무대를 불러오지 못했어. <button onclick="location.reload()">다시 열기</button></div>'})
