// Only this adventure owns these choices.
const souls=[
 ['벌 날개','독침이 3초 동안 적을 약화'],['집게','가까운 탄환을 반사'],['먹물 분신','분신이 함께 공격'],['태엽','주변 적의 시간을 늦춤'],['푸딩','주기적으로 보호막 획득'],['안테나','적의 특수기를 지연'],['먹구름','낙뢰가 밀집한 적을 강타'],['지우개 꼬리','주변 탄막 지우기'],['거울 조각','피해 일부 반사'],['창조의 펜','공격할 때 잉크 회복']
]
const rules=[
 ['작은 거인','크기 절반 · 공속 2배'],['피의 계약','잃은 체력에 비례해 공격력 증가'],['광속 세계','나와 적 모두 이동 속도 1.5배'],['연쇄 반응','일반 적이 죽으면 폭발'],['일편단심','첫 무기만 남기고 피해 5배'],['무궁화꽃','멈춘 직후 0.7초 무적 (4초마다) · 이동 중 공격 3배'],['복제 세계','무기 공격과 일반 적 출현 2배'],['째깍째깍','시간에 따라 주는 피해와 받는 피해 증가']
]
const vows=[
 [0,3,'기상캐스터','낙뢰를 떨어뜨려요'],[1,5,'솜사탕 제조기','적을 끌어당기고 하트를 만들어요'],[2,4,'아이돌 데뷔','팬이 된 적이 함께 싸워요'],[0,1,'무한 채널','주변 적을 회전시켜요'],[3,4,'은하수','별자리 사이에 빛이 흘러요'],[0,5,'먹방 방송','적을 먹고 커져요']
]
const endings=[
 ['행복한 낙서','끝까지 함께 달린 우리는 공책 안에 작은 집을 그렸다.'],
 ['괴물의 탄생','마지막 장에서 들려온 포효는 바로 내 목소리였다.'],
 ['공책 탈출','책상 끝에 두 사람이 있었다. 우리는 조심스레 손을 흔들었다.'],
 ['마지막 친구','구겨진 종이 친구가 우리에게 새 공책을 건넸다.'],
 ['창조자','세 번이나 법칙을 고친 우리에게 이제 빈 페이지가 주어졌다.'],
 ['지워진 기억','힘을 얻을 때마다 이름을 한 글자씩 잃었다. 서로의 얼굴만은 기억했다.']
]
function freshBook(){
 return {ink:100,trail:[],runes:0,marks:[],souls:[],laws:[],pairs:[],blends:[],absorbed:0,curse:0,combo:0,peak:0,lastKill:-6,heart:0,mood:0,feeling:'',chat:'',chatTill:0,roll:0,lastPain:-8,counter:0,effects:[],nextPulse:0,bloom:0,rested:0,miss:0,storms:0,choiceMade:[],rescued:false}
}
function say(text,seconds=1.7){R.chat=text;R.chatTill=R.time+seconds}
function capacity(r){return Object.keys(r.arms).length+r.pairs.length+r.blends.length}
function weddings(r){
 return vows.map(([a,b],i)=>r.arms[a]&&r.arms[b]&&!r.pairs.includes(i)&&!r.blends.flat().includes(i)?i:-1).filter(i=>i>=0)
}
function bond(i){
 const r=R
 if(i===-1&&r.pairs.length>=2)r.blends.push(r.pairs.splice(0,2))
 else if(weddings(r).includes(i)){
 const [a,b]=vows[i]
 r.pairs.push(i)
 for(const k of [a,b]){delete r.arms[k];delete r.cd[k];delete r.fused[k]}
 r.held=Number(Object.keys(r.arms)[0]??a)
 }else return
 tone(784,.35);workshop()
}
function workshop(){
 page('forge','<h2>무기 결혼식</h2><p>두 무기를 합쳐 한 칸을 비워요. 재혼하면 두 효과가 더 자주 발동해요.</p>'+vows.map(([a,b,name,desc],i)=>'<div class=duorow>'+badge(a)+badge(b)+'<section>'+name+'<small>'+desc+'</small></section>'+(weddings(R).includes(i)?btn('결혼','bond('+i+')','yellow'):R.pairs.includes(i)||R.blends.flat().includes(i)?'♥':'')+'</div>').join('')+(R.pairs.length>=2?btn('첫 두 커플 재혼','bond(-1)','yellow'):'')+'<div class=row>'+btn('계속하기','resume()')+'</div>','sheet thin')
}
function camp(){
 const r=R,z=r.zone
 const swap=r.souls.length===3,gearList=swap?r.souls.map((n,i)=>btn(souls[n][0]+' 교체','absorb('+i+')')) .join(''):btn('흡수하기','absorb(-1)','yellow')
 page('camp','<div class=stamp>'+lands[z].boss+' 격파</div><h2>'+souls[z][0]+'</h2>'+plate(z,'guardAfter')+'<p class=farewell>“'+saga[z][6]+'”</p><p>'+souls[z][1]+'</p><small>흡수한 힘 '+r.souls.length+' / 3 · '+(r.souls.map(i=>souls[i][0]).join(' · ')||'아직 없어요')+'</small><div class=row>'+gearList+btn('놓아주기 · 잉크 충전','absorb(-2)')+'</div>','sheet thin')
}
function absorb(slot){
 if(mode!=='camp')return
 const r=R
 r.lastChoice=slot;if(slot===-2)r.ink=100
 else{r.absorbed++;if(slot<0)r.souls.push(r.zone);else r.souls[slot]=r.zone}
 if(r.zone===9){
 if(secretReady())return hiddenDoor()
 if(r.runes>=3||r.blends.length||r.rescued)return deskDoor()
 return epilogue()
 }
 if([3,6,9].includes(r.cleared))return rewrite()
 nextChapter()
}
function rewrite(){
 const pool=rules.map((_,i)=>i).filter(i=>!R.laws.includes(i)&&!(i===4&&(R.pairs.length||R.blends.length)))
 R.edits=Phaser.Utils.Array.Shuffle(pool).slice(0,3)
 page('law','<div class=stamp>운명의 페이지</div><h2>한 줄을 다시 쓸 시간</h2><p>이번 판의 끝까지 적용돼요. 붉은 법칙은 저주를 1 쌓아요.</p><div class=options>'+R.edits.map(i=>btn('<i>'+['✧','♥','»','✹','①','Ⅱ','∞','◷'][i]+'</i>'+rules[i][0]+'<small>'+rules[i][1]+'</small>','signLaw('+i+')',[1,2,6,7].includes(i)?'red':'')).join('')+'</div>'+btn('그대로 두기','signLaw(-1)'),'sheet')
}
function signLaw(i){
 if(mode!=='law')return
 const r=R
 if(i>=0){
 r.laws.push(i);if([1,2,6,7].includes(i))r.curse++
 if(i===4){for(const k in r.arms)if(+k!==first)delete r.arms[k]}
 }
 nextChapter()
}
function nextChapter(){fork3()}
function advance3(z){
 const r=R
 r.zone=z;r.pathLog.push(z);r.boss=null;restAfterBoss(r);r.inv=2;r.next=.1;r.skill=0;r.xp=0;r.burst=1;r.slow=0;r.floorAt=0
 for(const k of ['danger','inkShots','mobs','shots','drops','rings','dust','trail','effects','marks','rays'])r[k]=[]
 if([2,5,8].includes(r.cleared))reward();else scene('travel')
}
function epilogue(){
 const r=R
 if(r.finalStats)Object.assign(r,r.finalStats);r.ending=r.escaped?2:r.curse>=2?5:r.rescued&&r.friendHP>0?3:r.absorbed>=8?1:r.laws.length===3?4:0
 r.won=true;r.rubber=false;r.desk=false;r.boss=null;story(true)
}
function deskDoor(){
 page('door','<div class=stamp>비밀 페이지</div><h2>공책 밖에 길이 있어!</h2><p>“어? 내가 그린 낙서가 왜 움직이지?”</p><p>권능과 나라의 책상에서 마지막 손을 피하세요. 이미 달성한 10장 승리는 유지돼요.</p><div class=row>'+btn('책상으로 뛰어들기','onDesk()','yellow')+btn('여기서 끝내기','epilogue()')+'</div>','sheet thin')
}
function onDesk(){
 const r=R
 r.desk=true;r.timeAtDesk=r.time;r.hp=r.max;r.inv=2;r.next=3;r.floorAt=0;r.deskBeat=0;r.x=0;r.y=0;r.boss=null
 for(const k of ['mobs','danger','drops','shots','inkShots','effects','trail','rings','rays','marks'])r[k]=[]
 spawn(4);r.boss.hp=r.boss.max=36500;r.boss.y=-168;r.boss.cool=1.3
 say('저 손을 피해!',2);resume()
}
function lastChance(){
 const r=R
 if(r.desk)return epilogue()
 if(r.reflected)return finish(false)
 r.reflected=true
 page('mirror','<div class=stamp>마지막 기회</div><h2>너는 정말 최선을 다했어?</h2>'+art(hero,r.stage,'portrait')+'<p>나와 같은 무기를 든 그림자를 이기면 체력 30%로 돌아갈 수 있어요.</p><div class=row>'+btn('마주하기','faceSelf()','yellow')+btn('여기서 끝내기','finish(false)')+'</div>','sheet thin')
}
let waitingWorld
function faceSelf(){
 const r=R
 waitingWorld=r
 R={...r,shadow:true,x:0,y:0,hp:r.max*.64,inv:1.6,skill:0,next:999,cd:{...r.cd},mobs:[],danger:[],shots:[],numbers:[],rings:[],drops:[],inkShots:[],trail:[],effects:[],rays:[],marks:[],boss:null}
 spawn(4);let b=R.boss;b.hp=b.max=280+r.lv*107;b.size=25;b.cool=1;b.y=-160
 resume()
}
function returnFromShadow(win){
 const duel=R;R=waitingWorld;waitingWorld=null
 if(!win)return finish(false)
 R.hp=R.max*.3;R.inv=3;R.danger=[];R.inkShots=[];R.meter=duel.meter;R.ink=duel.ink
 R.time=duel.time;R.roll=0;R.trail=[];R.runes=duel.runes;R.slowTime=0;say('한 번 더 그려 보자!',2);resume()
}
function bookHelp(){
 page('guide','<h2>별빛 낙서장</h2><p>이동 궤적으로 도형을 닫거나 ✎ 버튼을 누르고 직접 그리세요. 마법 한 번에 잉크 35를 써요. 적을 쓰러뜨리면 충전돼요.</p><div class=legend>'+glyphNames.map((x,i)=>'<div><b>'+glyphIcons[i]+'</b>'+x+'</div>').join('')+'</div><p>마법을 세 번 쓰면 마지막 장 뒤에 책상으로 가는 문이 열려요. 하트 마법은 종이 친구도 지켜 줘요.</p><p>일시정지에서 무기를 결혼시키세요. 보스를 잡은 뒤에는 힘을 최대 세 개까지 몸에 붙일 수 있어요.</p><p>3·6·9장에서는 세계의 법칙을 고쳐요. 선택과 전투에 따라 여섯 가지 결말이 기다려요.</p><p>첫 패배 때는 그림자에게 도전할 수 있어요. 이번 판에서 얻은 모든 힘은 엔딩과 함께 사라져요.</p>'+btn('돌아가기','menu()','yellow'),'sheet thin')
}
function comic(win){
 const r=R,end=win?endings[r.ending]:['다시 그릴 내일','오늘은 여기까지. 연필을 다시 깎자!']
 return '<section class=comic>'+[species[hero]+' 출발!',r.runes+'번의 마법',r.cleared+'장 · '+r.peak+'콤보',end[0]].map((s,i)=>'<div>'+art(i===2?1-hero:hero,Math.min(i,r.stage))+'<b>'+s+'</b></div>').join('')+'</section><p>'+end[1]+'</p>'
}
