'use strict'
const $=id=>document.getElementById(id),board=$('field'),g=board.getContext('2d'),screenEl=$('screen')
const species=['사자','토끼'],forms=['성장기','성숙기','완전체','절대완전체'],levels=[1,5,11,17],gear=[
 ['리모컨','▣','가까운 적을 향해 전파 발사'],['갈기 팽이','✹','몸 주위를 회전하며 공격'],['채널 폭발','✷','적 무리 한가운데 폭발'],
 ['구름 지팡이','☁','적을 뚫고 가는 구름 발사'],['리본 별','✧','별을 사방으로 흩뿌리기'],['솜사탕','◎','주변 적을 밀어내는 파동'],
 ['공격력','↑','모든 피해량 +25%'],['공격 속도','»','공격 빈도 +22%'],['튼튼한 낙서','♥','최대 체력 +30, 체력 45 회복'],['잰걸음','➜','이동 속도 +18%'],['자석','∩','경험치 획득 반경 +55'],['다시 그리기','✚','피격 3초 뒤부터 초당 체력 +0.5']]
const rec=JSON.parse(localStorage.doodleBest||'[{},{}]'),TAU=2*Math.PI,rand=n=>Math.random()*n,pick=a=>a[Math.floor(rand(a.length))]
let mode='home',hero=0,first=0,perk=6,R,keys={},stick=null,W,H,zoom,sound=localStorage.doodleSound!=='off',audio,options=[],rerolls=2
function tone(hz,len=.09){
 if(!sound||!window.AudioContext)return
 try{audio??=new AudioContext();if(audio.state==='suspended')audio.resume();const osc=audio.createOscillator(),v=audio.createGain();osc.type='triangle';osc.frequency.value=hz;v.gain.setValueAtTime(.065,audio.currentTime);v.gain.exponentialRampToValueAtTime(.0001,audio.currentTime+len);osc.connect(v).connect(audio.destination);osc.start();osc.stop(audio.currentTime+len)}catch{}
}
function resize(){
 let d=Math.min(2,devicePixelRatio||1);board.width=innerWidth*d;board.height=innerHeight*d
 zoom=Math.max(.82,Math.min(1.5,Math.min(innerWidth,innerHeight)/630))
 W=innerWidth/zoom;H=innerHeight/zoom;g.setTransform(d*zoom,0,0,d*zoom,0,0)
}
resize();addEventListener('resize',()=>{resize();stageView?.fit()})
function art(i,s,id=''){return '<canvas '+(id?'id="'+id+'"':'')+' data-actor="'+i+s+'" width="420" height="420"></canvas>'}
function preview(t){
 if(mode==='branch')drawPaths(t)
 if(mode==='book')animateBook(t)
 screenEl.querySelectorAll('[data-actor]').forEach(c=>{
 let [i,s]=c.dataset.actor,ctx=c.getContext('2d');ctx.clearRect(0,0,420,420)
 const costumed=R&&+i===hero&&R.path>=0&&+s>=2&&['story','upgrade','end','paused'].includes(mode)
 if(costumed){ctx.save();ctx.translate(210,210);mantle(ctx,R.path,387,t/1000,+s,hero);ctx.restore()}
 const f=Math.floor((t+370*i)/155),active=c.closest('button')?.matches(':hover,:focus-visible')
 const pose=c.closest('.said')?([7,7,0,7,5,0,4,7][f%8]):active?7:f%26===19?4:f%26===21?7:10+f%8
 ctx.drawImage(drawings[i][s][pose],0,0,420,420)
 if(costumed){ctx.save();ctx.translate(210,210);dress(ctx,R.path,345,t/1000);ctx.restore()}
 })
}
const btn=(text,fn,cls='')=>'<button class="'+cls+'" onclick="'+fn+'">'+text+'</button>'
function page(m,html,cls=''){
 mode=m;keys={};stick=null;const play=['upgrade','paused','end'].includes(m)
 document.body.classList.toggle('echo',m==='mirror'||!!(play&&R?.shadow));screenEl.className=play?'shade':'';screenEl.hidden=false;board.hidden=!play;$('hud').hidden=true;$('loadout').hidden=true
 screenEl.innerHTML='<main class="'+cls+'">'+html+'</main>';screenEl.scrollTop=0;folioPage(m);preview(performance.now())
}
function soundBtn(){return btn(sound?'♪ 소리 켜짐':'♪ 소리 꺼짐','toggleSound()')+btn(musicOn&&sound?'BGM 켜짐':'BGM 꺼짐','toggleMusic()')}
function toggleSound(){sound=!sound;localStorage.doodleSound=sound?'on':'off';tone(600);if(mode==='paused')pause();else menu()}
function menu(){
 document.body.classList.remove('echo')
 folioMenu()
}
function gallery(){
 page('gallery','<h2>낙서 진화 도감</h2><small>3장 성숙기 · 6장 완전체와 진로 선택 · 9장 절대완전체</small>'+species.map((n,i)=>'<h3>'+n+'　<span class=red>'+ (rec[i].kills||0)+'마리 처치</span></h3><div class=tree>'+forms.map((f,s)=>'<div>'+art(i,s)+'<b>'+f+'</b><small>'+((rec[i].form??-1)>=s?'✓ 달성':evolveAt[s]+'장 · Lv.'+levels[s])+'</small></div>').join('')+'</div>').join('')+btn('돌아가기','menu()','yellow'),'sheet')
}
function help(){
 page('help','<h2>공책에서 살아남기</h2><p>방향키나 WASD로 움직여요. 휴대폰은 빈 곳을 누르고 원하는 방향으로 끌어요.</p><p>공격은 자동이에요. 적을 피해 초록색 경험치 조각과 빨간 하트를 주워요.</p><p>레벨이 오르면 무기 또는 능력치를 골라요. 무기는 4종까지 동시에 써요.</p><p>두 번 레벨을 올리고 포위망을 뚫으면 왕관 쓴 수문장이 나타나요. 처치하면 보스전! 홀수 장에는 추가 강화가 있어요. 3장(Lv.5), 6장(Lv.11), 9장(Lv.17)에 들어가면 진화해요.</p><p>빨간 예고선 바로 밖에서 공격을 피하면 잠시 공격력 +35%, 궁극기 +11! 보스전 초록 조각은 궁극기를 채워요. 다음 장으로 넘어갈 때 체력을 일부 회복해요.</p><p>몬스터를 잡고 궁극기를 채워 Q 또는 왼쪽 아래 버튼으로 발동하세요. 무기 3단계와 짝 능력을 얻으면 자동 합성돼요.</p><p>보스의 체력이 절반이 되면 필살기가 시작돼요. 탈진했을 때 궁극기를 쓰세요. 2·5·8장 뒤엔 보물도 고를 수 있어요. 붉은 경고 원에서 벗어나세요. P로 일시정지할 수 있어요. 스페이스바 또는 오른쪽 아래 버튼으로 9초마다 사자 포효나 토끼 회복파를 써요.</p><small>매 판 Lv.1부터 시작해요. 두 캐릭터의 최고 기록은 이 브라우저에 따로 남아요.</small><div class=row>'+btn('알겠어!','menu()','yellow')+'</div>','sheet thin')
}
function card(n,fn,chosen=false,sub=''){
 let [label,sym,desc]=gear[n];if(mode==='upgrade'&&isArm(n)&&!R.arms[n]){const match=vows.find(([a,b])=>a===n&&R.arms[b]||b===n&&R.arms[a]);if(match)desc+=' · ♥ '+match[2]+' 가능'};if(mode==='upgrade'&&isArm(n)&&R.arms[n]===2&&R.stats[fusions[n][1]])label+=' ✦ 합성';if(mode==='upgrade'&&!isArm(n)&&Object.keys(R.arms).some(i=>R.arms[i]>=3&&!R.fused[i]&&fusions[i][1]===n))label+=' ✦ 합성'
 return btn('<i>'+(isArm(n)?badge(n):perkArt(n))+'</i><b>'+label+sub+'</b><small>'+desc+'</small>',fn,chosen?'sel':'')
}
function selectHero(i){hero=i;tray=0;first=24+i*12;perk=6;tone(510);prepare()}
function prepare(){
 const group=(arr,which)=>'<div class=options>'+arr.map(n=>card(n,which+'='+n+';prepare()',n===(which==='perk'?perk:first))).join('')+'</div>'
 page('setup','<div class="tryOn"><canvas id="try104" width="360" height="180"></canvas><div><h2>'+species[hero]+'의 무기고</h2>'+playerChoice()+'</div></div>'+racks()+lobbyPick()+'<h3>시작 능력치 하나</h3>'+group([6,8,9],'perk')+'<div class=row>'+btn('다시 고르기','menu()')+btn('출발하기 →','start()','yellow')+'</div>','sheet kit')
}
function start(){
 if(!stageView){alert('게임 화면을 준비 중이에요. 잠시 후 다시 눌러 주세요.');return} if(window.parent!==window)window.focus()
 localStorage.twoPlayer=adventurer;R={...freshBook(),blockAt:0,player:adventurer,ticket:ticket(),stats:{},fused:{},path:-1,talent:[0,0,0],rays:[],meter:0,stop:0,shake:0,lastHit:-1,lastFreeze:-1,zone:0,cleared:0,hurt:0,joy:0,special:0,numbers:[],skill:0,swing:0,aim:0,held:first,inkShots:[],x:0,y:0,lv:1,stage:0,hp:hero?95:125,max:hero?95:125,speed:hero?195:165,damage:hero?1:1.13,rate:1,magnet:116,regen:0,xp:0,goal:5,kills:0,time:0,next:0,inv:0,blink:0,arms:{},cd:{},mobs:[],drops:[],shots:[],dust:[],rings:[],danger:[],boss:null,burst:0}
 initThird(R);rerolls=2;gain(first);gain(perk);saveRecord(false);tone(660);story()
}
for(const b of rec)b.form??=[1,3,6,10].filter(n=>n<=b.lv).length-1
function saveRecord(win){
 const b=rec[hero];b.form=Math.max(R.stage,b.form??-1);b.lv=Math.max(R.lv,b.lv||0);b.kills=Math.max(R.kills,b.kills||0);if(win)b.wins=(b.wins||0)+1
 localStorage.doodleBest=JSON.stringify(rec)
}
function gain(n){
 const r=R
 if(isArm(n)){r.mods[n]??=[...r.kit];r.arms[n]=(r.arms[n]||0)+1;r.cd[n]=0}
 else if(n===6)r.damage+=.25
 else if(n===7)r.rate+=.22
 else if(n===8){r.max+=30;r.hp=Math.min(r.max,r.hp+45)}
 else if(n===9)r.speed+=(hero?195:165)*.18
 else if(n===10)r.magnet+=55
 else r.regen+=.5
 trackGain(n)
}
function resume(){
 if(window.parent!==window)window.focus()
 g.clearRect(0,0,W+1,H+1);mode='run';screenEl.hidden=true;board.hidden=false;$('hud').hidden=false;$('loadout').hidden=false
 $('loadout').innerHTML=Object.keys(R.arms).map(k=>'<span>'+badge(k)+' '+(R.fused[k]?'✦ '+fusions[k][0]:gear[k][0])+' '+R.arms[k]+'</span>').join('')
 for(const i of [...R.pairs,...R.blends.flat()])$('loadout').innerHTML+='<span>♥ '+vows[i][2]+'</span>';hud();board.focus()
}
function pause(){
 if(!['run','paused'].includes(mode))return
 page('paused','<h2>'+traits[R.nature][0]+' · 잠깐 쉬는 중</h2>'+art(hero,R.stage,'portrait')+'<p>Lv.'+R.lv+' '+species[hero]+' · '+R.kills+'마리 처치</p><small>'+R.souls.map(i=>souls[i][0]).concat(R.laws.map(i=>rules[i][0])).join(' · ')+'</small><small>공격 배율 '+R.damage.toFixed(2)+'　이동 속도 '+Math.round(R.speed)+'　자석 '+R.magnet+'</small><div class=row>'+btn('계속하기','resume()','yellow')+soundBtn()+(Object.keys(R.arms).length?btn('무기 조립','workbench(true)'):'')+btn('♥ 무기 결혼','workshop()')+btn('이번 판 포기','abandon()')+'</div>','sheet thin')
}
function abandon(){if(confirm('이번 판을 끝내고 캐릭터 선택으로 돌아갈까요?')){if(R.desk)return epilogue();logResult(2);saveRecord(false);waitingWorld=null;menu()}}
function finish(win){
 if(win&&R.finalStats)Object.assign(R,R.finalStats)
 if(!win){logResult(0);saveRecord(false)};tone(win?980:160,.5)
 page('end','<div class=stamp>'+(win?'CLEAR!':'GAME OVER')+'</div><h2>'+(win?'마지막 장까지 해냈어요!':'공책 밖으로 밀려났다…')+'</h2>'+comic(win)+'<p>'+species[hero]+' · '+heroTitle()+' Lv.'+R.lv+'</p><b>'+timeText()+'　'+R.kills+'마리 처치</b><small id=saveState></small><p>보스 '+R.cleared+' / 10 격파 · 편지 '+(R.threads||0)+'개 · 피격 '+(R.hitsTaken||0)+'회 · 반격 '+(R.countersWon||0)+'회</p><p>'+Object.keys(R.arms).map(k=>'<span class=badge>'+(R.fused[k]?fusions[k][0]:gear[k][0])+' '+R.arms[k]+'</span>').join('')+[...R.pairs,...R.blends.flat()].map(i=>'<span class=badge>♥ '+vows[i][2]+'</span>').join('')+'</p><div class=row>'+btn('랭킹과 전적','league()')+btn('캐릭터 선택','menu()')+btn('한 판 더','start()','yellow')+'</div>','sheet thin')
 recordState()
}
function level(){
 R.xp-=R.goal;R.lv++;R.goal=5+Math.floor(R.lv*1.36);R.intro=false;if(R.lv>=nextTarget()){R.xp=0;threadNotice(R,"포위망 돌파  ·  왕관을 찾아!",1.5)}
 R.evolved=false;saveRecord(false);tone(710,.25);choose()
}
function choose(){
 let pool=classPool().filter(n=>(R.arms[n]||0)<5&&(R.arms[n]||!R.laws.includes(4)&&capacity(R)<4))
 const stats=[6,7,8,9,10,11]
 let target=Object.keys(R.arms).map(Number).sort((a,b)=>R.arms[b]-R.arms[a]).find(k=>!R.fused[k])

 options=[];for(let list of [pool.length?pool:stats,stats,pool.length>1?pool:stats])options.push(list.splice(Math.floor(rand(list.length)),1)[0])
 const matches=vows.flatMap(([a,b])=>R.arms[a]&&!R.arms[b]?[b]:R.arms[b]&&!R.arms[a]?[a]:[]).filter(n=>pool.includes(n))
 if(matches.length&&isArm(options[2])&&Math.random()<.34)options[2]=pick(matches)
 if(target!==undefined){
 let companion=fusions[target][1]
 if(R.arms[target]>=(R.nature===3?2:3)&&!R.stats[companion]&&!options.includes(companion))options[1]=companion
 if(R.arms[target]<(R.nature===3?2:3)&&!options.includes(target)&&Math.random()<.8)options[0]=target
 }
 page('upgrade','<h2>'+(R.sealBonus?'왕관 획득 · 추가 강화':R.bonus?'수상한 상인 · 선물 하나':R.evolved?'✦ '+heroTitle()+' 진화!':'레벨 업!　Lv.'+R.lv)+'</h2>'+(R.evolved?art(hero,R.stage,'portrait')+'<small>'+['','체력 회복 · 추가 공격력','자동 파동 발동 · 체력 회복',(hero?'구름 폭발':'쌍둥이 TV 전파')+' 발동!'][R.stage]+'</small>':'')+'<p>이번에는 뭘 그려 넣을까?</p><div class=options>'+options.map((n,i)=>card(n,'take('+i+')',false,isArm(n)?(R.arms[n]?' Lv.'+(R.arms[n]+1):' ＋'):'')).join('')+'</div>'+(rerolls?btn('다시 뽑기 ('+rerolls+')','rerolls--;choose()'):'<small>하나를 선택하면 계속 진행돼요.</small>'),'sheet upgrade')
}
function take(i){if(mode!=='upgrade')return;R.sealBonus=false;R.bonus=false;gain(options[i]);R.inv=Math.max(R.inv,.65);afterGain()}
function timeText(){return String(Math.floor(R.time/60)).padStart(2,'0')+':'+String(Math.floor(R.time%60)).padStart(2,'0')}
function hud(){
 $('ultimate').disabled=R.meter<100;$('ultimate').textContent=R.meter>=100?'궁극기 Q':'✦ '+Math.floor(R.meter)+'%';$('ultimate').style.setProperty('--charge',R.meter+'%')
 battleHud();tell(R);bookHud(R)
 $('status').textContent=(inUnion(R)?joined[R.unionForm]:species[hero])+' Lv.'+R.lv+' · '+heroTitle()
 $('hp').style.width=100*R.hp/R.max+'%';$('xp').style.width=100*(R.boss?R.meter/100:R.lv<nextTarget()?Math.min(1,R.xp/R.goal):R.route4.elite?Math.max(0,R.route4.elite.hp/R.route4.elite.max):Math.min(1,R.zoneAge/R.route4.threshold))+'%'
 $('health').textContent='HP '+Math.ceil(R.hp)+' / '+R.max+(R.boss?'　♥ '+(R.threads||0):R.lv>=nextTarget()?'　편지 '+R.route4.found:'　XP '+R.xp+'/'+R.goal)
 $('clock').innerHTML=(Math.min(10,R.cleared+1))+' · '+(R.shadow?'나의 그림자':R.boss?wakeName(R):lands[R.zone].title)+'<small>'+timeText()+' · '+R.kills+' 처치</small><small>'+(R.boss?'보스 '+Math.ceil(Math.max(0,R.boss.hp)/R.boss.max*100)+'%':threadHint(R))+'</small>'
}

const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function spawn(type){
 const r=R,a=rand(TAU),d=Math.min(420,Math.min(W,H)*.54)+rand(90),boss=type===4
 const hp=boss?[720,1280,2420,4100,6200,9100,13100,18800,24200,34900][Math.min(9,r.cleared)]:[12,9,34,23,0,19,16,24,28][type]*(1+.17*(r.lv-1)+r.zone*.21)*(1+r.zone*.18)*(lands[r.zone].pool.indexOf(type)===2?1.42:1)
 r.mobs.push({x:r.x+Math.cos(a)*d,y:r.y+Math.sin(a)*d,hp,max:hp,t:type,speed:[49,88,34,58,68,81,55,57,68][type]+r.cleared*5+Math.min(14,r.time*.085),size:[15,12,21,16,49,16,15,16,17][type],flash:0,cool:rand(1.8)+.8,phase:rand(TAU)})
 const unit=r.mobs.at(-1)
 if(!boss){
 if(r.study!=null&&Math.random()<.29){unit.strategy=r.study;unit.side=Math.random()<.5?-1:1}
 unit.speed*=1.08+r.cleared*.009
 if(Math.random()<.22+r.zone*.011){unit.role=(r.zone+Math.floor(rand(3)))%7;unit.act=r.time+.8}
 }
 unit.hp=unit.max=hp*(boss?1.12+r.cleared*.034+(r.nectar||0)*.025+r.zone*.035:1.16+r.cleared*.092)
 if(boss){r.boss=r.mobs.at(-1);r.boss.x=r.x;r.boss.y=r.y-Math.min(220,H*.27);r.boss.cool=1.9}
}
function dust(x,y,col,n=6){
 stageView.sparks.explode(n,x,y)
}
function hit(m,power,n=R.source){
 if(m.hp<=0||m.fan>R.time)return
 power=proc3(R,m,n,power)
 const crit=R.feeling==="자신감"&&Math.random()<.14||R.boon>0||Math.random()<(R.path===0?.24:.09)
 let amount=power*R.damage*heartPower(R)*(R.buffUntil>R.time?1.35:1)*(crit?1.75:1)*damageFactor(R)*(m.poison>R.time?1.22:1);if(m.t===4&&!R.shadow)amount=bossHit(m,amount*(1+(R.bonusBoss||0)))
 if(m.elite){const age=R.time-R.route4.at;amount=Math.min(amount,m.max*.12)*(age<.45?.45:1+Math.max(0,age-9)*.25)};if(crit&&!(R.chipAt>R.time)){R.chipAt=R.time+.42;knock([hero?1.44:.66],.035)}if(crit){R.critTill=R.time+.23;R.critX=m.x;R.critY=m.y;stageView.cameras.main.shake(85,.002,false)}impact(m,amount,crit);m.hp-=amount;m.flash=.085
 if(m.hp<=0){
 if(m.t===8&&R.mobs.length<90){for(let d of [-1,1]){spawn(0);let baby=R.mobs.at(-1);baby.x=m.x+d*26;baby.y=m.y;baby.size=10;baby.hp=6}}
 if(R.zone===3&&m.t!==4&&R.danger.length<8)blot(m.x,m.y,44,1.48);R.kills++;dust(m.x,m.y,m.t===4?lemon:ink,8)
 R.drops.push({x:m.x,y:m.y,v:m.t===2?3:1})
 if(Math.random()<(R.hp<R.max*.4?.016:.006))R.drops.push({x:m.x+7,y:m.y+8,v:0})
 }
}
function wave(x,y,size,power,col,push=0){
 R.counters[2]+=1.3;R.rings.push({x,y,size,col,life:.42})
 for(let m of R.mobs){
 let d=Math.hypot(m.x-x,m.y-y)||1
 if(overlaps({x,y},size,m,m.size)){hit(m,power);if(m.t!==4){m.x+=(m.x-x)*push/d;m.y+=(m.y-y)*push/d}}
 }
}
function fire(n,l,m){R.source=n;try{return fireBase(n,l,m)}finally{R.source=undefined}}
function fireBase(n,l,m){
 const r=R,a=Math.atan2(m.y-r.y,m.x-r.x)
 if(n>=24)return newStrike(r,n,l,m,a)
 if(n>=12)return toyStrike(r,n,l,m,a)
 r.cd[n]=[.54,.16,1.34,.73,1.20,1.36][n]/(r.rate+.09*(l-1))
 if(r.fused[n]){
 l+=1
 if(n===0||n===3){
 const x=m.x,y=m.y;r.rays.push({x:n===3?x+40:r.x,y:n===3?y-280:r.y,tx:x,ty:y,life:.2,color:n===3?sky:lemon})
 if(n===3)wave(x,y,76,22+l*3,sky);else hit(m,16+l*4)
 }
 if(n===2)wave(m.x+44,m.y+28,118,30+6*l,lemon)
 if(n===5)wave(r.x,r.y,215,27+l*4,pink,-65)
 }
 r.blink=.15;r.swing=.27;r.held=n;r.aim=a
 function shot(angle,speed,power,size,pierce,color){
 r.shots.push({x:r.x,y:r.y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,power,size,pierce,color,life:1.8,seen:new Set(),n})
 }
 if(n===0||n===3){
 let count=1+Math.floor(l/2)+(r.fused[n]?1:0)+(r.stage===3?1:0)
 for(let j=0;j<count;j++)shot(a+(j-(count-1)/2)*.14,425,12+l*4,n===0?8:12,n===0?(r.fused[0]?6:1):3+l,n===0?lemon:paper)
 }else if(n===2)wave(m.x,m.y,78+9*l,22+10*l,'#ff947a')
 else if(n===4)for(let j=0;j<6+2*l+(r.fused[4]?6:0);j++)shot(a+j*TAU/(6+2*l+(r.fused[4]?6:0)),275,10+5*l,9,2,pink)
 else if(n===5)wave(r.x,r.y,119+l*12,19+8*l,pink,48)
}
function orbit(cb){
 const l=R.arms[1]
 if(!l)return
 let num=2+Math.floor(l/2)+(R.fused[1]?2:0)
 for(let j=0;j<num;j++){let a=R.time*(R.fused[1]?5:3)+j*TAU/num;cb(R.x+Math.cos(a)*80,R.y+Math.sin(a)*80,l)}
}
function harm(n){hurtPlayer(n)}
function update(dt){
 const r=R
 if(r.stop>0){r.stop-=dt;return}
 seasonTick(r,dt);if(mode!=='run')return
 if(!r.shadow)tickFX(r,dt);else r.rays=r.rays.filter(a=>(a.life-=dt)>0);if(mode!=='run')return
 r.hurt-=dt;r.joy-=dt;r.special-=dt
 for(let n of r.numbers){n.life-=dt;n.y-=dt*55}
 r.numbers=r.numbers.filter(n=>n.life>0)
 r.swing-=dt;r.skill-=dt;r.time+=dt;r.inv-=dt;r.next-=dt;r.blink-=dt;r.burst-=dt
 let x=+(keys.ArrowRight||keys.KeyD||0)-(keys.ArrowLeft||keys.KeyA||0),y=+(keys.ArrowDown||keys.KeyS||0)-(keys.ArrowUp||keys.KeyW||0)
 if(stick){x=stick.x-stick.sx;y=stick.y-stick.sy;if(Math.hypot(x,y)<5)x=y=0}
 let mag=(Math.hypot(x,y)||1)*(r.slow>0?1.45:1)
 if(r.route4?.sprint>r.time)mag/=1.45;if(r.laws.includes(2))mag/=1.5
 if(r.feeling==='공포')mag/=1.36
 if(r.vacuum>r.time){r.x+=(r.boss.x-r.x)*dt*.7;r.y+=(r.boss.y-r.y)*dt*.7}
 r.motionX=x/mag*r.speed;r.motionY=y/mag*r.speed;r.x+=x/mag*r.speed*dt;r.y+=y/mag*r.speed*dt;r.moving=x||y
 if(r.time>=(r.healDelay||0))recover(r,dt*r.regen)
 life(r,dt);const frozen=r.freeze>r.time,enemyDT=frozen?0:dt*(r.laws.includes(2)?1.5:1);if(r.next<=0&&r.mobs.length<95){
 r.next=r.boss?Math.max(.87,2.1-r.zone*.16):Math.max(.45,.79-r.cleared*.045)
 const count=r.boss?1+Math.floor(r.zone/6):Math.min(4,r.cleared+2)+(Math.floor(r.time/11)>r.pack?4:0);r.pack=Math.floor(r.time/11)
 for(let j=0;j<count*(r.laws.includes(6)?2:1)+(!r.boss&&(r.nature===4||r.hill===r.cleared)?1:0);j++)spawn(pick(lands[r.zone].pool))
 }
 let near=null,min=Infinity
 for(let m of r.mobs){
 if(m.hp<=0)continue;let d=dist(r,m)||1
 if(d>Math.max(W,H,850)){let a=rand(TAU),rad=Math.min(W,H)*.56;m.x=r.x+Math.cos(a)*rad;m.y=r.y+Math.sin(a)*rad;d=rad}
 if(!frozen&&m.t!==4&&ecology(m,r,enemyDT,d))continue; if(d<min){near=m;min=d}
 m.flash-=dt;if(frozen)continue;m.cool-=dt
 if(m.t===4){if(r.shadow)mirrorAI(m,r,enemyDT,d);else if(r.rubber)eraserAI(m,r,enemyDT);else duelAI(m,r,enemyDT,d);if(overlaps(r,r.laws.includes(0)?8:15,m,m.size))harm(16+r.cleared*2);continue}
 let speed=m.speed*enemyDT*(r.ice>0?.22:1)
 if(m.t===3&&d<230)speed*=.48
 
 m.casting=(m.casting||0)-dt;wild(m,r,dt,d);advance(m,r,dt,d,m.casting>0?0:speed)
 if(overlaps(r,r.laws.includes(0)?8:15,m,m.size))harm(9+r.cleared*1.35)
 if(m.t===3&&m.cool<=0&&d<510){m.cool=4.5;r.danger.push({x:r.x,y:r.y,size:43,life:1.12})}
 }
 promiseCue(r,near)
 if(near&&r.swing<=0){r.aim=Math.atan2(near.y-r.y,near.x-r.x);r.held=r.arms[first]?first:+Object.keys(r.arms)[0]||0}
 for(let b of r.inkShots){if(frozen||b.life<=0)continue;graze(b,r);if(b.spin){let a=Math.atan2(b.vy,b.vx)+b.spin*dt,v=Math.hypot(b.vx,b.vy);b.vx=v*Math.cos(a);b.vy=v*Math.sin(a)}b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(overlaps(b,7,r,r.laws.includes(0)?8:15)){if(r.zone===1)r.slow=.72;harm(8+r.cleared*.68);b.life=0}}
 r.inkShots=r.inkShots.filter(b=>b.life>0)
 if(r.stage>=2&&r.burst<=0){
 wave(r.x,r.y,r.stage===3?235:155,r.stage===3?59:21,hero?pink:lemon,22)
 if(r.stage===3&&near){
 if(hero){wave(near.x,near.y,114,64,pink);dust(near.x,near.y,pink,24)}
 else{for(let side of [-1,1]){let x=r.x+side*52;let a=Math.atan2(near.y-r.y,near.x-x);r.shots.push({x,y:r.y,vx:Math.cos(a)*520,vy:Math.sin(a)*520,power:67,size:18,pierce:16,color:lemon,life:1.6,seen:new Set(),n:0})}}
 }
 r.burst=(r.stage===3?2.6:4.2)*(r.path===2?.68:1)
 }
 if(near)for(let k in r.arms){
 let n=+k;r.cd[n]-=dt*(r.laws.includes(0)?2:1)*(r.feeling==="광기"?1.42:1)
 if(r.cd[n]<=0&&n!==1&&(n!==5||min<=130+12*r.arms[k])){fire(n,r.arms[k],near);if(r.laws.includes(6))fire(n,r.arms[k],near)}
 }
 orbit((ox,oy,l)=>{for(let m of r.mobs)if(overlaps({x:ox,y:oy},19,m,m.size)&&!(m.orbit>r.time)){m.orbit=r.time+.24/(r.laws.includes(0)?2:1);hit(m,(15+7*l)*(r.laws.includes(6)?2:1),1)}})
 for(let b of r.shots){
 if(b.n>=12||b.seek)flyToy(b,r,dt)
 b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt
 for(let m of r.mobs)if(m.hp>0&&!b.seen.has(m)&&overlaps(m,m.size,b,b.size)){
 hit(m,b.power,b.aux?-1:b.n);if(!b.aux&&b.n>=24)shardHit(b,m);if(!b.aux&&b.n===17)popcorn(r,b);b.seen.add(m);if(--b.pierce<=0){b.life=0;break}
 }
 }
 if(!frozen){hazards(r,dt);duelPace(r)}
 
 for(let b of r.rings)b.life-=dt
 for(let k of ['shots','dust','rings'])r[k]=r[k].filter(b=>b.life>0)
 r.mobs=r.mobs.filter(m=>m.hp>0)
 for(let b of r.drops){if(b.gone)continue;
 let d=dist(r,b)||1
 if(d<r.magnet||b.pull){b.pull=true;b.x+=(r.x-b.x)/d*dt*465;b.y+=(r.y-b.y)/d*dt*465}
 if(overlaps(r,15,b,10)){if(b.v){if(!r.boss&&r.lv<nextTarget())r.xp+=b.v;else r.meter=Math.min(100,r.meter+.23)}else{r.hp=Math.min(r.max,r.hp+(r.nature===2?14:9));r.joy=.66};b.gone=true}
 }
 r.drops=r.drops.filter(b=>!b.gone).slice(-450)
 if(r.shadow&&(r.boss.hp<=0||r.hp<=0))return returnFromShadow(r.boss.hp<=0);if(r.boss&&r.boss.hp<=0){if(r.zone===9&&!r.desk){r.cleared=10;r.finalStats={time:r.time,kills:r.kills};logResult(1)}stageView.cameras.main.flash(280,255,230,158);chime([60,64,67,72,79],.08);r.victoryAt=performance.now();scene('victory');return}
 if(r.hp<=0)return lastChance()
 if(!r.boss&&r.lv<nextTarget()&&r.xp>=r.goal){level();return}
 if(mode==='run')threadTick(r,dt)
}
function circle(x,y,d,fill,stroke=ink,w=2,g=board.getContext('2d')){
 g.beginPath();g.arc(x,y,d,0,TAU);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.lineWidth=w;g.strokeStyle=stroke;g.stroke()}
}
function mark(x,y,t,size,color=ink){
 g.fillStyle=color;g.font='bold '+size+'px Malgun Gothic';g.textAlign='center';g.textBaseline='middle';g.fillText(t,x,y)
}
function draw(){
 const r=R;stageView.paint(r)
 g.clearRect(0,0,W+1,H+1);
 if(r.boss){let a=Math.atan2(r.boss.y-r.y,r.boss.x-r.x);if(Math.abs(r.boss.x-r.x)>W/2||Math.abs(r.boss.y-r.y)>H/2)mark(W/2+Math.cos(a)*W*.42,H/2+Math.sin(a)*H*.35,'♛',32,'#cb5843')}
 if(stick){let x=stick.sx/zoom,y=stick.sy/zoom;circle(x,y,57,'#fff9','#766b75aa');let a=Math.atan2(stick.y-stick.sy,stick.x-stick.sx);circle(x+Math.cos(a)*34,y+Math.sin(a)*34,19,'#faaf8a')}
 drawMapNodes(r);extras();illustrate(r);effects3(r);secondAct3(r);warnLayer(r);threadDraw(r);
}
addEventListener('keydown',e=>{if(chatKey(e))return;
 if(e.code==='Space'&&!e.repeat&&['run','morph','arrival','travel'].includes(mode)){e.preventDefault();if(mode==='run'&&!drawing)cast();else skipScene();return}
 if(e.code==='KeyQ'&&!e.repeat&&!drawing)ultimate();if(e.code==='KeyP'&&!e.repeat){if(mode==='run')pause();else if(mode==='paused')resume()}
 if(mode==='reward'&&['Digit1','Digit2','Digit3'].includes(e.code)&&!e.repeat)claim(+e.code.slice(-1)-1);else if(mode==='upgrade'&&['Digit1','Digit2','Digit3'].includes(e.code)&&!e.repeat)take(+e.code.slice(-1)-1)
 if(mode==='run'&&!drawing){keys[e.code]=1;if(e.key.startsWith('Arrow'))e.preventDefault()}
})
addEventListener('keyup',e=>delete keys[e.code])
board.onclick=()=>{if(['morph','travel','arrival'].includes(mode))skipScene()};board.onpointerdown=e=>{if(mode!=='run')return;if(stick)return;board.setPointerCapture(e.pointerId);stick={id:e.pointerId,sx:e.clientX,sy:e.clientY,x:e.clientX,y:e.clientY}}
board.onpointermove=e=>{if(stick&&stick.id===e.pointerId){stick.x=e.clientX;stick.y=e.clientY}}
board.onlostpointercapture=board.onpointercancel=board.onpointerup=e=>{if(stick?.id===e.pointerId)stick=null}
addEventListener('blur',()=>{if(mode==='run')pause()})
document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='run')pause()})
let last=0,prev=0
function defeatFrame(){
 const r=R,u=((performance.now()-r.victoryAt)/1850)**1.5
 if(u>=1){clearZone();return}
 draw();g.save()
 g.translate(W/2,H*.46);paperBurst(g,u*6,Math.min(W,H),lemon)
 for(let i=0;i<30;i++){
 const a=i*TAU/30,d=(.09+u*.42)*Math.min(W,H)*(i%2?.8:1)
 mark(Math.cos(a)*d,Math.sin(a)*d,'✦',14+8*Math.sin(a*4),i%2?paper:'#ffb830')
 }
 g.save();g.rotate(u*u*u*7);let k=4.3*(1-u*u*u);g.scale(k,k);const defeated=tile3(r.rubber?10:r.zone);if(defeated)g.drawImage(defeated,-24,-24,48,48);else actor(g,r.zone,4,u*16,u<.18);g.restore()
 g.font='900 27px Malgun Gothic';g.textAlign='center';g.textBaseline='middle';g.lineWidth=6;g.strokeStyle=ink
 const label=(r.rubber?'지우개와 화해했어요':wakeName(r)+' 격파!')
 g.strokeText(label,0,122);mark(0,122,label,27,lemon);g.restore()
}
function loop(t){
 let dt=Math.max(0,Math.min(.045,(t-last)/1000));last=t
 music();if(mode==='awakening'){title3();return}if(mode==="setup")fitWeapon(t);if(writingFrame())return;if(R?.slowTime>0){R.slowTime-=dt;dt*=.26}if(mode==='ultimate'){let u=(performance.now()-R.cue)/1650;if(u>=1)finishUlt();else ultFrame(u)}else if(mode==='victory')defeatFrame();else if(mode==='morph'||mode==='arrival'||mode==='travel')film(dt);else if(mode==='run'){update(dt);if(mode!=='run')return;draw();if(t-prev>100){hud();prev=t}}
 else if(t-prev>110){preview(t);prev=t}
 
}
buildGear();registerToys();addCollections();duetRecipes();setupPen();windLayer();startDuoScene();menu()


