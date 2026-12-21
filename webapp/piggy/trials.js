const prompts=['실 끝에서 이어지는 금빛 구멍을 차례로 꿰매','그림자가 덮칠 때 숨어! 세 번 피하기','음악이 멎고 말이 멈추면 뛰어내려!','찌가 물에 쑥 잠길 때 낚아채!','좌우가 반대야. 별까지 이동해','처음 얼굴을 기억해. 어디가 바뀌었지?','등을 보일 때만 한 발씩!']
const holes=[[-120,-44],[-75,29],[-32,-38],[16,38],[70,-27],[117,37]]
const maze=['..#..','..#.#','#...#','.##..','...#.']
function beginTrial(i){
 mini={i,n:0,cycle:0,stamp:0,until:0,note:'',change:Phaser.Math.Between(0,2),x:0,y:0,due:1.8+Math.random()*1.6,beat:-1}
 let buttons=[[],['숨기'],['뛰어내리기'],['낚아채기'],['←','↑','↓','→'],['눈','입','고개'],['한 걸음']][i]
 let dots=i===0?holes.map(([x,y],j)=>'<button style="left:'+((x+160)/3.2)+'%;top:'+((y+80)/1.6)+'%" onclick="trialAction('+j+')">'+(j+1)+'</button>').join(''):''
 setMode('extra',btn('마을로','walk()','skip')+'<div class="center trialbuttons">'+buttons.map((s,j)=>btn(s,'trialAction('+j+')')).join('')+'</div>'+(i===0?'<div class="stitches">'+dots+'</div>':''))
 if(i===0)ui.querySelector('.stitches button').classList.add('lit')
}
function finishTrial(){
 let i=mini.i;if(!has(i))run.wins.push(i);give(prizes[i]);persist();chirp(1.65)
 talk([['피기',clues[i]],['삐요',prizes[i]+' 챙겼어. 수첩에서 조합해 보자.']],walk)
}
function trialAction(j){
 if(mode!=='extra'||paused)return
 let m=mini,t=sceneTime-m.stamp
 function miss(s){m.note=s;m.until=sceneTime+.84;chirp(.48)}
 switch(m.i){
 case 0:
 if(j!==m.n)return miss('다음 구멍은 '+(m.n+1)+'번!')
 if(++m.n===6)return finishTrial()
 ui.querySelectorAll('.stitches button')[m.n].classList.add('lit');break
 case 1:
 if(t<1.55||t>2.55)return miss('눈이 붉어지면 숨어!')
 if(++m.n===3)return finishTrial()
 m.stamp=sceneTime;m.until=sceneTime+.65;m.note='들키지 않았어!';break
 case 2:case 3:
 if(t>=m.due&&t<m.due+(m.i===2?1.26:.93)){
 if(++m.n===2)return finishTrial()
 m.note='좋아! 한 번 더';m.until=sceneTime+.6
 }else miss('조금 더 기다려!')
 m.stamp=sceneTime;m.due=1.65+Math.random()*2;break
 case 4:{
 let x=m.x+[1,0,0,-1][j],y=m.y+[0,-1,1,0][j]
 if(maze[y]?.[x]!=='.')return miss('거울 벽이야')
 m.x=x;m.y=y;if(x===4&&y===4)return finishTrial();break
 }
 case 5:
 if(t<2.6)return miss('조금만 더 살펴봐!')
 if(j!==m.change){m.stamp=sceneTime;m.change=Phaser.Math.Between(0,2);return miss('다른 얼굴로 다시 해 보자.')}
 return finishTrial()
 case 6:
 if(t%3.6>=2.16){m.n=Math.max(0,m.n-2);return miss('들켰어! 두 걸음 뒤로')}
 if(sceneTime<(m.next||0))return
 m.next=sceneTime+.33;if(++m.n===10)return finishTrial();break
 }
 chirp(1+.06*m.n)
}
function trialUpdate(dt){
 const m=mini,t=sceneTime-m.stamp,i=m.i,s=Math.min(W/380,H/460,1.8),x=W/2,y=H*.51
 nightScene(.57)
 let hint=prompts[i]
 at(x,y,s,()=>{
 glow(0,0,195,'#bc854334')
 if(!i){
 puppet(0,0,100,265)
 for(let j=1;j<=Math.min(5,m.n);j++)line(...holes[j-1],...holes[j],j===m.n?sun:milk,4)
 let el=ui.querySelector('.stitches');el.style.width=320*s+'px';el.style.height=160*s+'px'
 }else if(i===1){
 let attack=t>=1.55
 pig(-66,60,1.24,1,0,false);box(-132,34,120,43,4,'#502f28')
 if(m.until>sceneTime&&m.note.startsWith('들키지'))box(-132,-57,120,128,4,'#502f28')
 at(145-t*82,40,1,()=>{oval(0,-48,57,81,'#050812ed');for(let d of [-1,1])oval(d*19,-65,7,12,attack?'#ff4837':milk)})
 if(attack)hint='지금 숨어!'
 if(t>2.55){m.stamp=sceneTime;m.note='발각! 다시 기회를 노려 봐';m.until=sceneTime+.8}
 }else if(i===2){
 let u=Math.min(t,m.due)*3
 timber(-143,64,286,16);path('M-146 -76 L0 -126 L146 -76 Z','#692e35','#bc995c')
 for(let k=0;k<3;k++){let a=u+k*TAU/3,b=Math.sin(a)*106;line(b,-76,b,64,sun,3);pig(b,33+18*Math.cos(a),.9,1,1)}
 if(t<m.due){let beat=Math.floor(t*5);if(m.beat!==beat){m.beat=beat;chirp([1,1.25,1.5,1.25][beat%4])}}
 else hint='정적… 지금!'
 }else if(i===3){
 const bite=t>=m.due,z=bite?48:5*Math.sin(t*6)
 oval(0,30,152,62,'#10283d','#987c56');line(-110,-75,0,z,milk,2);oval(0,z,8,21,rose);oval(0,z-12,8,7,sun)
 for(let j=1;j<4;j++)oval(0,14,j*24+6*Math.sin(t*6),j*8,null,'#a1c2c677')
 if(bite)hint='물었다!'
 }else if(i===4){
 maze.forEach((row,j)=>[...row].forEach((v,k)=>{let X=(k-2)*45,Y=(j-2)*45;box(X-21,Y-21,42,42,5,v==='#'?'#98624c':'#203247');if(j===4&&k===4)star(X,Y,15);if(m.x===k&&m.y===j)pig(X,Y+16,.39,1,0,true)}))
 }else if(i===5){
 const changed=t>=2.6
 at(0,0,1,()=>{g.beginPath();g.arc(0,0,108,0,TAU);g.clip();g.fillStyle='#392b2c';g.fillRect(-110,-110,220,220);
 const cell=sheets.dawn.width/4
 const head=col=>g.drawImage(sheets.dawn,col*cell+4,2*cell+4,cell-8,cell-8,-118,-109,236,236)
 if(changed&&m.change===2)g.rotate(-.32)
 head(0)
 if(changed&&m.change!==2){
   g.beginPath()
   if(m.change===0){g.ellipse(19,-60,85,31,-.17,0,TAU);g.clip();head(2)}
   else{g.ellipse(21,16,83,31,-.12,0,TAU);g.clip();head(1)}
 }
 })
 if(t>2.28&&t<2.6)oval(0,0,112,112,ink)
 hint=changed?'어디가 달라졌지?':'처음 얼굴을 기억해'
 }else{
 const watch=t%3.6>=2.16
 timber(-168,66,336,17);at(122,64,1,()=>puppet(8,0,0,115,watch?-1:1))
 pig(-132+m.n*21,65,.92,1,0,m.next>sceneTime)
 hint=watch?'멈춰!':t%3.6>1.75?'곧 돌아봐!':'지금 걸어!'
 oval(122,-110,10,10,watch?rose:'#88deac')
 }
 if((i===2||i===3)&&t>m.due+(i===2?1.26:.93)){m.stamp=sceneTime;m.note='놓쳤어. 한 번 더!';m.until=sceneTime+.65}
 })
 let total=[6,3,2,2,0,0,10][i]
 label(x,H*.175,places[i]+(total?'　'+m.n+'/'+total:''),Math.min(20,W/20),sun,'serif',4)
 label(x,H*.82,m.until>sceneTime?m.note:hint,Math.min(17,W/22),milk,'sans-serif',4)
}
function prepareBoss(){
 setMode('book','<section class="folio room"><h2>마지막 배달</h2><p>점주 → 살아난 트럭 → 버려진 인형</p><p>같은 높이에서 세 겹을 묻힌 뒤 달려들어 밀어! 붉은 예고선은 점프로 피해.</p><p>♥ '+(made(5)?7:5)+'　'+(run.ammo?recipes[run.ammo][2]:'기본 똥')+'</p>'+btn('도전하기','talk(story[8],fight)')+btn('조합','book(2)')+btn('돌아가기','walk()')+'</section>')
}
function wonFight(){
 run.won=true;give('아이스크림');save()
 talk([...story[9],...(unlocked()?[['피기','잠깐. 이 인형, 자리표를 꼭 쥐고 있어.'],['삐요','옆자리 비워 뒀어. 같이 가자.']]:[])],()=>craft(7))
}
function newRound(b){
 b.armor=b.round;b.crack=0;b.dash=0;b.count=0;b.warn=null;b.intro=sceneTime+1.9;b.next=sceneTime+2.5;b.freeze=0;b.ammo=Math.max(b.ammo,4+b.round)
 if(b.round===0)b.intro=1.9,b.next=2.5
 music.sundae.playbackRate=.94+b.round*.105;chirp(.8+b.round*.25)
}
function shoot(b){
 if(sceneTime<b.intro-.55)return
 b.cool=.42;b.ammo--
 for(let vy of run.ammo===4?[-.26,0,.26]:[0])b.balls.push({x:b.x,y:b.y+.12,v:Math.sign(b.enemy-b.x||1)*1.1,vy,type:run.ammo})
}
function applyAmmo(b,a){
 let power=a.type===1?2:1
 if(b.armor){const used=Math.min(power,b.armor);b.armor-=used;power-=used;b.crack=sceneTime+.48;b.next=Math.min(b.next,sceneTime+.27)}
 b.hit=Math.min(3,b.hit+power)
 if(a.type===2){b.next+=.9;b.freeze=sceneTime+.9}
}
function drawAmmo(a,x,y,s){
 if(a.type===3)a.vy=(battle.level+.14-a.y)*7
 if(a.type)glow(x,y,41*s,['','#ff6521','#65dbff','#f996fb','#a3e67a'][a.type])
 at(x,y,.81*s,poo,T*9)
}
function patterns(b,dt,X,Y,s){
 const t=sceneTime,r=b.round
 if(t<b.freeze)return
 if(t<b.intro)return
 if(r===2)b.enemy=.19+.105*Math.sin(t*1.9)
 if(b.dash>t)b.enemy=clamp(b.enemy+b.direction*dt*1.18,.12,.88)
 if(!b.warn&&t>=b.next-.86){
 let kind=[[1,2,0],[4,5,3],[8,7,6,9]][r];b.warn={x:b.x,k:kind[b.count%kind.length]};chirp(.62)
 }
 if(!b.warn)return
 let {x,k}=b.warn
 const dx=x-b.enemy,dir=Math.sign(dx||1),a=Math.atan2(b.y-b.level,dx)
 function bolt(x,y,v,vy,kind=k){b.balls.push({x,y,v,vy,kind,spit:true})}
 if(k===2||k===4||k===7)line(X(x),Y(0),X(x),Y(1.3),'#ef595baa',4)
 else line(X(b.enemy),Y(b.level+.13),X(x),Y(b.y+.13),'#ffa75a88',3)
 label(W/2,H*.37,['침 뱉기','동전 강탈 돌진','콘 비','냉기 분사','얼음 폭우','트럭 돌진','따라 뱉기','바닥 균열','그림자 소환','날 두고 가지 마!'][k],16,sun,'sans-serif',4)
 if(t<b.next)return
 if(k===1||k===5){b.dash=t+.5;b.direction=dir;bolt(b.enemy,b.level+.13,dir*1.18,0)}
 else if(k===2||k===4)for(let j=-1;j<=1;j++)bolt(x+j*.22,1.14+.13*Math.abs(j),0,-.91)
 else if(k===7)for(let j=-1;j<=1;j++)bolt(x+j*.066,0,0,.63)
 else if(k===8){bolt(.98,.1,-.55,0);bolt(.02,.54,.55,0)}
 else for(let j of k===0?[0]:k===9?[-.68,-.34,0,.34,.68]:[-.28,0,.28])bolt(b.enemy,b.level+.14,Math.cos(a+j)*.63,Math.sin(a+j)*.63)
 b.count++;b.warn=null;b.next=t+[2.4,2.1,1.86][r];chirp(.35)
}
function enemyBolt(a,x,y,s){
 at(x,y,s,()=>{
 if(a.kind===2||a.kind===4)at(0,0,.51,cream)
 else if(a.kind===1)ball(0,0,13,13,sun,'#996521')
 else if(a.kind===8){oval(0,0,19,19,ink,rose);for(let d of [-1,1])oval(d*7,-3,3,4,sun)}
 else if(a.kind===6)poo()
 else {glow(0,0,26,a.kind>=7?'#f65367':'#7ac2fe');ball(0,0,10,9,a.kind>=7?rose:'#77e2d9','#246e8c')}
 })
}
function showBoss(b,x,y,s){
 if(!b.round)return vendor(x,y,s,b.next-sceneTime<.6)
 if(b.armor)oval(x,y-72*s,91*s,92*s,'#68dac313','#94e7de',2)
 if(b.round===2&&b.count>=2&&b.hit===2&&b.count<4&&!b.warn){b.count=3;b.next=Math.min(b.next,sceneTime+.77)}
 let k=s*(b.round===1?154:184)*(.5+.5*clamp((sceneTime-b.intro+1.9)*1.7,0,1))*(1+.02*Math.sin(T*6))
 at(x,y,k/887,()=>{
 g.drawImage(sheets.beasts,(b.round-1)*887,0,887,887,-444,-887,887,887)
 if(b.round===1){glow(-206,-235,122,'#ffb62e');oval(-206,-235,52,52,null,sun,6)}
 },b.flash>0?.1:.025*Math.sin(T*5),b.enemy>b.x?1:-1)
}
function bossHUD(b){
 if(sceneTime<b.crack)label(W/2,H*.45,'보호막 파괴!',16,sun,'sans-serif',4)
 if(sceneTime<b.intro){
 const title=['Ⅰ　웃음을 파는 점주','Ⅱ　허기진 냉동 트럭','Ⅲ　날개를 기다린 인형'][b.round]
 box(W*.1,H*.34,W*.8,65,5,'#0e0e1ce8','#c88f56')
 label(W/2,H*.34+21,title,Math.min(W/20,22),sun,'serif')
 label(W/2,H*.34+46,['“웃었지? 동전 내놔!”','“배고파… 더 줘…”','“나도 데려가.”'][b.round],14,milk)
 }
}
