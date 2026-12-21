const lines=[
 ['야, 내 꼬리 끝이 없어졌어!','공책을 다 지운대. 마지막 장에 가서 말리자.','나 무서운데. …네 옆이라면 갈게.'],
 ['바다가 종이 끝까지 이어져 있어. 헤엄칠 줄 알아?','아니. 근데 우리 종이배는 접을 줄 알잖아!'],
 ['별도 다 꺼졌어. 길이 안 보여.','네 선글라스부터 벗어 봐.','…어? 저기 불빛이다!'],
 ['저 곰, 태엽이 풀려서 혼자 계속 돌고 있어.','이기고 나면 고쳐 주자. 나도 혼자 남는 건 싫어.'],
 ['내 팔도 지워지기 시작했어. 이제 어떡해?','기다려. 내가 다시 그려 줄게.','조금 삐뚤다. 그래도 내 팔 같아.'],
 ['잠깐, 방송에서 우리 이름을 불렀어.','“못난 그림은 전부 지우겠습니다.” 누가 저런 말을 해?','마지막 장에서 들려와. 직접 만나 보자.'],
 ['우리가 더 멋지게 생겼으면 지워지지 않았을까?','난 네 네모난 얼굴이 좋아. 멀리서도 바로 찾잖아.'],
 ['지우개가 따라와! 나부터 놓고 가!','싫어. 오늘은 내가 네 앞에 설 거야.'],
 ['저 그림자가 자꾸 우린 낙서일 뿐이래.','그래, 낙서 맞아. 근데 이렇게 멀리 온 낙서 봤어?'],
 ['저 손이야. 우릴 처음 그려 준 손.','잘 못 그려서 미안하대. 그래서 다 지우고 다시 그리려고…','그럼 보여 주자. 우리가 얼마나 잘 살아왔는지!'],
 ['손이 지우개를 내려놨어. 저기, 뭔가 쓰고 있는데?','“제일 좋아하는 그림.” 우리 얘기야!','다음 장은 우리가 그리자. 이번엔 네 손부터 잡고.']
]
const routes=[
 ['태양의 왕','달빛 여왕','용기','공격력 +35% · 치명타 확률 증가','#ffe086'],
 ['황금 수호자','솜사탕 수호자','수호','최대 체력 +38 · 받는 피해 18% 감소','#95e8cf'],
 ['쌍둥이 TV','구름 마법사','마법','공격 속도 +35% · 파동 재사용 가속','#c9b7ff']
]
const fusions=[
 ['위성 방송',7,'관통 전파와 추가 발사'],['태양의 고리',8,'팽이 2개 추가 · 회전 가속'],['기상청 방송',6,'대폭발과 두 번째 폭발'],['천둥구름',11,'추가 낙뢰와 관통 강화'],['유성우',9,'별 개수와 위력 증가'],['솜사탕 소용돌이',10,'넓은 범위로 적을 끌어당겨요']
]
const nextTarget=()=>bossLevel(R.cleared)
function heroTitle(){return R.path<0||R.stage===3?forms[R.stage]:routes[R.path][hero]}
function story(end=false){conversation(end)}
function depart(){
 if(mode!=='story')return
 promiseStart()
 R.zoneAge=0;R.eventAt=1.7+rand(2.4);R.eventMsg='';R.eventTime=0;R.boon=0;R.ice=0;R.shake=0;R.stop=0
 newChapter3(R);threadStart(R);R.rays=[];R.joy=.62;evolutionGate()
}
function routeMenu(){
 let best=R.talent.indexOf(Math.max(...R.talent))
 page('branch','<div class=stamp>6장 · Lv.11 · 갈림길</div><h2>어떤 힘으로 지킬까?</h2><p>이번 모험에서 걸어갈 길을 정해요.</p><div class="options paths">'+routes.map((b,i)=>btn('<canvas width=270 height=270 data-path="'+i+'"></canvas><b>'+b[hero]+'</b><small>'+b[3]+'</small><span class=badge>'+(best===i?'추천 · ':'')+b[2]+'</span>','setPath('+i+')',i===best?'yellow':'')).join('')+'</div><small>지금까지 고른 능력치와 무기에 따라 추천이 달라져요.</small>','sheet')
 drawPaths(performance.now())
}
function drawPaths(t){
 for(let c of screenEl.querySelectorAll('[data-path]')){
 let x=c.getContext('2d');x.clearRect(0,0,270,270)
 x.save();x.translate(135,138);mantle(x,+c.dataset.path,222,t/1000,2,hero);x.restore();x.drawImage(drawings[hero][2][Math.floor(t/175)%4],23,28,224,224)
 x.save();x.translate(135,138);dress(x,+c.dataset.path,222,t/1000);x.restore()
 }
}
function setPath(n){
 if(mode!=='branch')return
 R.path=n
 if(n===0)R.damage+=.35
 if(n===1){R.max+=38;R.hp+=38}
 if(n===2)R.rate+=.35
 scene('morph')
}
function dress(c,n,size,t){
 if(n<0)return
 const {p,o}=brush(c);c.save();c.scale(size/100,size/100)
 if(n===0){c.translate(0,-41+Math.sin(t*4)*2);p('M-19 3L-23 -11L-10 -5L0 -19L10 -5L22 -11L17 3Z','#ffbe41',1.6);o(0,-5,3,3,'#ef655a',1)}
 if(n===1){c.translate(-29,17);p('M0 -13L14 -8Q15 9 0 18Q-16 10 -14 -8Z','#84e1c1',1.8);p('M-7 0H7M0 -7V9',null,3)}
 if(n===2){c.translate(0,-46);o(0,0,19,5,'#d3baff',1.6);o(0,-1,13,2,creamInk);o(Math.cos(t*4)*22,Math.sin(t*4)*6,4,4,lemon,1)}
 c.restore()
}
function fusionInfo(){
 page('recipes','<h2>무기 합성 노트</h2><p>무기 3단계와 짝이 되는 능력치 1개를 갖추면 자동 합성돼요.</p><div class="recipes">'+weaponIDs.map(i=>{const [name,n,desc]=fusions[i];return '<div>'+badge(i)+'<section><b>'+name+'</b><small>'+gear[i][0]+' Lv.3 ＋ '+gear[n][0]+'</small><small>'+desc+'</small></section></div>'}).join('')+'</div><div class=row>'+btn('돌아가기','menu()','yellow')+'</div>','sheet')
}
function trackGain(n){
 if(!isArm(n))R.stats[n]=(R.stats[n]||0)+1
 R.talent[n>=12?toyBook[n-12][3]:[0,1,2,2,0,1,0,2,1,0,2,1][n]]++
 for(let i of weaponIDs)if(R.arms[i]>=(R.nature===3?2:3)&&R.stats[fusions[i][1]]&&!R.fused[i]){
 R.fused[i]=true;R.newFusion=i;R.meter=Math.min(100,R.meter+25)
 }
}
function afterGain(){
 if(R.newFusion!==undefined){
 let i=R.newFusion;delete R.newFusion
 page('fusion','<div class="stamp">FUSION</div><div class=combine>'+badge(i)+'<b>＋</b><span>'+gear[fusions[i][1]][1]+'</span></div><h2>✦ '+fusions[i][0]+' 완성!</h2><p>'+fusions[i][2]+'</p>'+btn('장착하기','afterGain()','yellow'),'sheet thin')
 music();return
 }
 if(R.intro)enterFight();else{resume();tone(560)}
}
const events=[
 ['경험치 소나기','초록 조각을 주워요!',r=>{for(let i=0;i<10;i++)r.drops.push({x:r.x+Math.cos(i*.63)*140,y:r.y+Math.sin(i*.63)*140,v:1})}],
 ['느려진 페이지','5초간 일반 적이 느려져요',r=>r.ice=5],
 ['행운의 잉크','궁극기 즉시 충전!',r=>r.meter=100],
 ['황금 러시','7초간 모든 공격이 치명타!',r=>r.boon=7],
 ['별똥별','주변에 별이 떨어져요',r=>{for(let i=0;i<6;i++)wave(r.x+Math.cos(i)*120,r.y+Math.sin(i)*120,110,40,lemon)}],
 ['수상한 상인','무료 강화 하나를 골라요',r=>{r.evolved=false;r.bonus=true;choose()}],
 ['반짝이는 책갈피','이번 판 다시 뽑기 2회 추가',()=>rerolls+=2]
]
function tickFX(r,dt){
 r.zoneAge+=dt;r.eventTime-=dt;r.boon-=dt;r.ice-=dt;r.shake=Math.max(0,r.shake-32*dt)
 r.rays=r.rays.filter(a=>(a.life-=dt)>0)
 if(!r.boss&&r.zoneAge>r.eventAt){
 r.eventAt=Infinity;let e=pick(events.filter(x=>x[0]!==r.lastEvent));r.lastEvent=e[0];r.eventMsg=e[0]+' · '+e[1];r.eventTime=2.6;e[2](r);tone(855,.22)
 }
}
function impact(m,amount,crit){
 const r=R
 if(crit||m.t===4||m.hp<=amount){
 if(r.numbers.length<24)r.numbers.push({x:m.x+rand(24)-12,y:m.y-m.size,life:.56,text:Math.round(amount)+(crit?'!':''),crit})
 if(crit){dust(m.x,m.y,lemon,4);r.shake=Math.max(2.6,r.shake);if(r.time-r.lastFreeze>.45){r.stop=.04;r.lastFreeze=r.time}}
 if(r.time-r.lastHit>.125){tone(crit?660:235,.045);r.lastHit=r.time}
 }
 if(mode!=='ultimate')r.meter=Math.min(100,r.meter+(m.t===4?.41:.04)+(m.hp<=amount?.85:0))
}
function ultimate(){
 if(mode!=='run'||R.meter<100)return
 R.meter=0;unite(R);scene('ultimate')
}
function finishUlt(){
 const r=R
 stageView.cameras.main.shake(290,.009);stageView.cameras.main.flash(330,255,229,174);r.shake=9;r.inv=.95;r.joy=.72;r.inkShots=[];r.danger=[]
 const dmg=(135+22*r.lv)*(r.stage&&r.affinity4===0?1.13:1)*(r.path===0?1.38:1)
 if(r.path===1||hero===1)recover(r,6)
 if(r.path===2)r.boon=4;if(r.stage&&r.affinity4===1)r.inv+=.38
 for(let m of r.mobs)hit(m,dmg)
 r.rings.push({x:r.x,y:r.y,size:Math.min(W,H)*.7,col:hero?pink:lemon,life:.42})
 r.stop=.09;resume()
}
function ultFrame(u){
 let d=Math.min(W,H),c=hero?'#642f61':'#30294e',hi=hero?pink:lemon
 g.save();g.fillStyle=c;g.fillRect(0,0,W,H);panelBackdrop(g,R.zone,W,H);g.translate(W/2,H/2);paperBurst(g,u*7,d,hi)
 for(let j=0;j<55;j++){
 let a=j*2.4;g.strokeStyle=j%3?hi:paper;g.globalAlpha=.4;g.lineWidth=j%4+1;g.beginPath()
 let k=d*(.29+.25*((u*4+j*.33)%1));g.moveTo(Math.cos(a)*k,Math.sin(a)*k);g.lineTo(Math.cos(a)*W*3,Math.sin(a)*H*3);g.stroke()
 }
 g.globalAlpha=1;g.save();g.translate(Math.max(0,.21-u)*4*W,-.07*d);g.rotate(-.13+u*.29)
 const s=d*(.42+.09*u)
 mantle(g,R.path,s,u*3,R.stage,hero);g.drawImage(inUnion(R)&&tile3(11)?tile3(11):drawings[hero][R.stage][8],-s/2,-s/2,s,s);dress(g,R.path,s,u*4);g.restore()
 mark(0,-d*.365,inUnion(R)?'“네가 있어서, 할 수 있어!”':hero?'“다들 달콤하게 사라져!”':'“정규 방송을 종료합니다.”',d*.045,paper)
 mark(0,d*.265,inUnion(R)?joined[R.unionForm]:hero?'솜사탕 대재앙':'전 국민 강제 시청',d*.082,hi)
 if(hero){for(let j=-3;j<=3;j++)drawTool(5,j*d/5,-H*.65+H*u**3+(j%2)*70,j+u*5,d*.23)}
 else{for(let i=0;i<34;i++){g.fillStyle='rgba(255,255,255,.11)';g.fillRect(-W/2,-H/2+((i/34+u)%1)*H,W,3)}}
 g.restore()
}
function extras(){
 const r=R
 if(r.eventTime>0){const text=r.eventMsg;g.font='bold 16px Malgun Gothic';g.textAlign='center';g.textBaseline='middle';g.strokeStyle=ink;g.lineWidth=5;g.strokeText(text,W/2,H*.7);mark(W/2,H*.7,text,16,lemon)}
}


function mantle(c,n,size,t,stage,kind){
 if(n<0)return
 const {p,o}=brush(c)
 c.save();c.scale(size/100,size/100)
 const big=stage===3
 for(let d of [-1,1]){
 c.save();c.scale(d,1);c.translate(kind===0?22:17,10);c.rotate(Math.sin(t*6)*.1)
 if(n===0){
 if(!kind)p(big?'M-17 15L17 36L14 22L32 23L18 10L31 -5L14 -2L16 -17L-16 -8Z':'M-8 8L19 29L15 16L25 12L-8 -9Z','#ff9051',1.5)
 else{ o(13,0,big?20:15,big?23:17,'#ffcd62',1.3);o(9,-4,big?17:12,big?20:14,'#fff7cb') }
 }else if(n===1){
 if(!kind){p('M-17 -6L13 -10L24 1L15 13L21 31L-16 24Z','#4c9d97',1.8);p('M12 -10L24 1L17 5L6 -6Z',lemon,1.6)}
 else for(let i=0;i<(big?5:3);i++){o(11+Math.sin(i*3)*4,i*9-12,12,11,'#d3fbf0',1.4)}
 }else{
 if(!kind){p('M-5 22L16 16L20 -12',null,2);p('M10 -21L30 -20L29 -4L11 -5Z','#c9bdfd',1.5);p('M14 -13L18 -13L22 -17L24 -10L28 -13',null,1.3)}
 else p(big?'M-5 11Q20 -37 38 -30Q37 -9 29 -6Q38 2 23 10Q33 23 -3 24Z':'M-9 9L30 -20Q33 6 17 8Q26 19 -7 19Z','#c4b3ff',1.7)
 }
 c.restore()
 }
 c.restore()
}

