'use strict'
const key='duo.forest.remaster2',labels=['사자','토끼','피기','곧은털','푸게','푸치','보이개','꿈나방','들토끼','먹구름'],jobs=['','친구','도둑','장사','포식','유인','사기','보호','야생','포식'],day=150
const hour=()=> (8+S.time*24/day)%24,date=()=>Math.floor(S.time/day)+1
function actor(id,x,z,i=id){return {id,x,z,kind:names[i],name:labels[i],job:jobs[i],hp:i===0?100:65,food:68,bag:i===0?4:2,trust:i===1?32:0,mem:[],size:id>=50?.57:i===0?1:.89,dir:0,move:0,wait:0,mad:0,speech:0,hurt:0,swing:0,cd:0}}
function fresh(){
 let land=[{kind:'cottage',x:-4.7,z:-4.2,owner:1},{kind:'fire',x:2.9,z:2},{kind:'plot',x:-6.9,z:-1.6,owner:1,ready:0},{kind:'cache',x:-2.2,z:-3,owner:1,count:3},{kind:'oak',x:1.82,z:-4.63,eye:true,size:1.17},{kind:'oak',x:-4.25,z:1.25,eye:true},{kind:'cap',x:-2,z:1.87},{kind:'cap',x:3.15,z:-1.33}]
 let folk=[actor(0,0,1),actor(1,-1.75,-.34),actor(2,2.34,-1.78),actor(3,9,1),actor(4,-12,7),actor(5,8,-13),actor(6,-8,-9),actor(100000,5,3,8),actor(100001,-5,5,8)]
 for(let i=0;i<360;i++){
  let x=rand(-26,26),z=rand(-26,26),p={x,z},edge=max(Math.abs(x),Math.abs(z))>20
  if(!edge&&(Math.hypot(x,z)<7||dist(p,pond)<5||Math.abs(z+x*.19-1)<1.53||Math.abs(x)<1.46))continue
  if(land.some(a=>dist(a,p)<(edge?2:3.18))||folk.some(a=>dist(a,p)<2))continue
  let kind=edge?pick(['pine','oak']):pick(['oak','pine','cap','oak'])
  land.push({kind,x,z,eye:Math.random()<.32,size:rand(.8,1.32)})
 }
 return {time:0,land,folk,wood:3,fish:0,woodcut:0,next:33,events:[],weather:'sun',id:10,queue:[],stories:[],intro:false}
}
let S
try{S=JSON.parse(localStorage.getItem(key)??localStorage.getItem("duo.forest.united1")??localStorage.getItem("duo.thicket.3d.1"))}catch{}
const safeCopy=key+'.previous'
 function usableGame(w){
 return !!w&&Number.isFinite(w.time)&&w.time>=0&&Array.isArray(w.land)&&Array.isArray(w.folk)&&w.folk[0]?.id===0&&w.folk.every(f=>f&&Number.isFinite(f.id)&&names.includes(f.kind)&&Array.isArray(f.mem))&&Array.isArray(w.events)&&Array.isArray(w.queue)&&Array.isArray(w.stories)&&w.land.every(o=>o&&Number.isFinite(o.x+o.z))
 }
 let restored35=false,lastBackup35=-100
 if(!usableGame(S)){
 try{let prev=JSON.parse(localStorage.getItem(safeCopy));if(usableGame(prev)){S=prev;restored35=true}else S=null}catch{S=null}
 }
 S=S||fresh()
 for(let f of S.folk){if(!Number.isFinite(f.x+f.z)){f.x=0;f.z=1}if(!Number.isFinite(f.dir))f.dir=0}
 
let me=S.folk[0],watch=false,watchId=1,auto=null,target=null,notice=0,roarCD=0,stickX=0,stickY=0,keys=new Set(),sound=false
const panel=$('panel'),alive=a=>!!a&&!a.gone&&!a.caught,by=id=>S.folk.find(a=>a.id===id),home=a=>S.land.find(b=>b.kind==='cottage'&&b.owner===a.id),follow=()=>watch&&alive(by(watchId)||{gone:1})?by(watchId):me
focus.set(me.x,.83,me.z)
function save(){if(window.loadingForest)return;try{if(S.town)S.town.pending=sceneBeat;if(!usableGame(S))return
 let body=JSON.stringify(S);localStorage.setItem(key,body)
 if(lastBackup35+18<S.time||lastBackup35>S.time){try{localStorage.setItem(safeCopy,body);lastBackup35=S.time}catch{}}
 }catch{$('event').textContent='저장 공간이 부족해.'}}
function hint(s){$('event').textContent=s;notice=4}
function log(s,show=true){R2.record(s);S.events.unshift(date()+'일 · '+s);S.events.length=min(42,S.events.length);if(show)hint(s)}
function say(a,s){if(a.line!==s||!a.speech)Paper.voice(a,s);if(a.line!==s||!a.speech){S.lines??=[];S.lines.unshift(date()+'일 · '+a.name+'　'+s);S.lines.length=min(60,S.lines.length)}a.line=s;a.speech=3.4}
function memory(a,s,v){a.trust=clamp(a.trust+v,-100,100);a.mem.unshift(s);a.mem.length=min(5,a.mem.length)}
function near(a,list){let closest,r=Infinity;for(let b of list){let d=dist(a,b);if(d<r){r=d;closest=b}}return closest}
function radius(a){return a.facility!=null?buildingRadius(a):a.kind==='cottage'?1.52:a.kind==='oak'||a.kind==='pine'?.46:0}
function blocked(x,z,skip){if(!Number.isFinite(x+z))return true;
 if(typeof Grove!=="undefined"&&Grove.barrier(x,z))return true
 if(Math.abs(x)>49||Math.abs(z)>49||Wild.wall(x,z)||Math.hypot(x-7,z+4)<3.6&&!(S.paper?.bridge&&Math.abs(z+4)<.8))return true
 for(let a of S.land)if(a!==skip&&radius(a)&&Math.abs(x-a.x)<2&&Math.hypot(x-a.x,z-a.z)<radius(a)+.31)return true
 return false
}
function move(a,x,z,v,dt){if(!Number.isFinite(x+z+v+dt+a.x+a.z))return;if(a.jail40>S.time)return;let flying=a.fly40>S.time||Fable.trait(a,1)&&S.land.some(o=>o.facility===8&&dist(o,a)<1.6),step35=!flying&&Flow.detour(a,x,z);if(step35&&Number.isFinite(step35.x+step35.z)){x=step35.x-a.x;z=step35.z-a.z}if(a===me&&S.canopy?.snare>S.time)v*=.25;
 if(a.dna?.[3]===1||a.dna?.[3]===8)v*=1.3;let l=Math.hypot(x,z);if(l<.001)return
 for(let r of [0,.56,-.56,1,-1,1.46,-1.46,1.89]){
  let dx=(x*Math.cos(r)-z*Math.sin(r))/l,dz=(x*Math.sin(r)+z*Math.cos(r))/l,nx=a.x+dx*v*dt,nz=a.z+dz*v*dt
  if(flying&&Math.abs(nx)<48&&Math.abs(nz)<48&&!Wild.inside()||!blocked(nx,nz)){a.dir=Math.atan2(dx,dz);a.x=nx;a.z=nz;a.move=.1;return}
  if(a===me&&!auto&&r===0){if(!blocked(nx,a.z)){a.x=nx;a.move=.1}else if(!blocked(a.x,nz)){a.z=nz;a.move=.1}return}
 }
}
function clearPlot(p){return !blocked(p.x,p.z)&&dist(p,pond)>5.4&&!S.land.some(b=>dist(p,b)<(b.kind==='cottage'?4:2.45))}
function house(a,p){S.land.push({kind:'cottage',x:p.x,z:p.z,owner:a.id});log(a.name+'의 집에 첫 불이 켜졌다.')}
function spawn(i=9,draft){
 let a=actor(S.id++,rand(-17,17),rand(-17,17),i)
 for(let j=0;j<70&&(blocked(a.x,a.z)||dist(a,me)<6);j++){a.x=rand(-17,17);a.z=rand(-17,17)}
 if(draft)Object.assign(a,draft)
 if(a.job==='포식')a.food=23
 S.folk.push(a);if(draft?.i!=null)R2.birth(a,draft);log('새 발자국이 생겼다. '+a.name+' 등장!');return a
}
function erase(a){S.land=S.land.filter(b=>b!==a);remove(a)}
function free(b){for(let a of S.folk)if(a.caught===b.id){a.caught=null;a.inside=0;a.hp=39;a.food=53;a.x=b.x;a.z=b.z;say(a,'밖이다!');memory(a,'날 꺼내 줬어.',24);log(a.name+' 구출!')}}
function damage(a,n,b){
 if(Fable.trait(a,2)&&b&&Math.cos(Math.atan2(b.x-a.x,b.z-a.z)-a.dir)<-.25&&!(a.watch50>S.time)){a.watch50=S.time+3;a.dir=Math.atan2(b.x-a.x,b.z-a.z);say(a,"뒤에도 눈 있거든.");return}if(b?.bind40>S.time||b?.jail40>S.time||a.hurt>0||a.gone||Wild.avoid(a,b)||R2.parry(a,b))return;if(a.boss&&b===me)n*=.65
 n=R2.damage(a,b,Wild.hit(a,b,n));a.hp-=n;Paper.harmed(a,b,a.hp<=0);a.hurt=.38;hitFx(a,a===me||n>=14)
 if(b&&a.hp>0){let d=max(.2,dist(a,b)),kx=(a.x-b.x)/d*.5,kz=(a.z-b.z)/d*.5;if(!blocked(a.x+kx,a.z+kz)){a.x+=kx;a.z+=kz}}
 if(a===me)shake=max(shake,.34);else if(b===me)shake=max(shake,.2)
 if(a===me){Flow.interrupt();flash=.25;beep(112);if(a.hp<=0&&!R2.swallow(b))end(b);return}
 if(b===me&&a.id<100000){if(a.mad<=0)Fable.incident(a,"다툼",b);memory(a,'내게 앞발을 휘둘렀어.',-21);a.mad=12}
 if(a.hp>0)return
 Fable.death(a,b);Wild.consume(b,a);a.gone=true;R2.loss(a,b);Grove.data().loss=S.time+12;Canopy.death(a,b);Canopy.eaten(b);free(a);b.food=min(100,b.food+35);b.bag+=a.bag+1
 log(b.name+'에게 '+a.name+'이 잡아먹혔다.')
 for(let f of S.folk)if(f!==b&&f.id<100000&&alive(f)&&dist(f,a)<5){f.scared=6;if(b===me)memory(f,'눈앞에서 '+a.name+'을 잃었어.',a.mad&&a.job==='포식'?5:-8)}
 if(a.boss||a.raid){S.town.wins++;S.town.nuts+=6;log('숲을 지켰다! 도토리 여섯 개를 받았다.')}if(a.id>=100000){a.returnAt=S.time+45;if(b.party){me.bag+=2;log(b.name+'이 사냥한 먹이를 나눠 줬다.')}}
}
function end(b){
 Wild.exit(true);
 if(S.dead)return
 let folk=S.folk.filter(a=>a!==me&&alive(a)&&a.id<100000),guests=folk.filter(a=>a.trust>10),heir=folk.sort((a,b)=>b.trust-a.trust)[0]
 S.dead={cause:b?.name||'허기',guests:guests.map(a=>a.name),heir:heir?.name,bag:me.bag}
 for(let a of guests){a.bereaved=S.time+20;a.inside=a.wait=0}if(heir){heir.bag+=me.bag;me.bag=0;for(let a of S.land)if(a.owner===0)a.owner=heir.id}
 S.land.push({kind:'grave',x:me.x,z:me.z});me.gone=true;log('사자의 발자국이 여기서 끊겼다.',false);save();funeral()
}
function event(){
 S.next=S.time+rand(31,55)
 let a=pick(S.folk.filter(f=>f!==me&&f.id<100000&&alive(f))),r=Math.random()
 if(S.queue.length){let q=S.queue.shift();spawn(q.i,q);return}
 if(r<.2){S.weather='fog';log('안개 속에서 나무들이 일제히 눈을 떴다.');for(let o of S.land)if(o.kind==='oak'&&!o.eye){o.eye=true;remove(o)}}
 else if(r<.42){S.weather='rain';for(let o of S.land)if(o.kind==='plot')o.ready=0;log('소나기가 지나간 자리에 작물이 익었다.')}
 else if(r<.63&&a){S.weather='sun';a.food=6;a.mad=a.trust<0?14:0;log(a.name+'의 배에서 천둥소리가 났다.')}
 else if(S.folk.filter(a=>alive(a)&&a.id<100000).length<13){let f=spawn(pick([7,9,9,7]));f.name+=f.id;S.weather='sun'}
 else{S.weather='sun';for(let o of S.land)if(o.kind==='oak')o.ready=0;log('오늘은 가지마다 열매가 주렁주렁 열렸다.')}
}
function ai(a,dt){if(Flow.npc(a,dt)||Fable.ai(a,dt))return;if(Canopy.specialAI(a,dt)||Grove.brain(a,dt))return;if(R2.brain(a,dt))return;
 if(a.stun>0||a.caught||a.inside)return; if(Wild.think(a,dt)||jobAI(a,dt))return
 let d=dist(a,me),wild=a.id>=100000,go=(p,v=1.55)=>move(a,p.x-a.x,p.z-a.z,v,dt),away=p=>move(a,a.x-p.x,a.z-p.z,3,dt)
 if(wild){if(!S.dead&&d<3.7)return away(me)}
 if(a.wait>0)return
 let folk=S.folk.filter(b=>a!==b&&alive(b)&&!b.inside&&!Wild.hidden(a,b))
 let friend=a.trust>=20||a.party
 if(a.ally!=null&&!alive(by(a.ally)))delete a.ally
 if(a.bereaved>S.time){if(dist(a,me)>1.7)go(me,2.15);else {a.dir=Math.atan2(me.x-a.x,me.z-a.z);if(!a.mourned){a.mourned=true;say(a,'내일도 여기 올게.')}}return}
 if(a.job==='나무먹보'&&a.food<55){
  let tree=near(a,S.land.filter(o=>o.kind==='oak'||o.kind==='pine'))
  if(tree){if(dist(a,tree)>1.45)return go(tree);erase(tree);a.food+=19;log(a.name+'이 나무를 뿌리째 삼켰다.');a.wait=3;return}
 }
 if(a.job==='집도둑'&&a.cd<=0){
  let h=near(a,S.land.filter(o=>o.kind==='cottage'&&o.owner!==a.id))
  if(h){if(dist(a,h)>2.26)return go(h)
   let old=by(h.owner);h.owner=a.id;a.cd=80;h.open=1.4
   if(old&&alive(old)){old.rival=a.id;old.inside=0;log(old.name+'의 문패가 '+a.name+'의 이름으로 바뀌었다!')}return}
 }
 if(a.job==='기억도둑'&&a.cd<=0){
  let f=near(a,folk.filter(b=>b.mem.length>0))
  if(f){if(dist(a,f)>1.72)return go(f);a.cd=30;f.mem.shift();f.trust=Math.trunc(f.trust*.45);f.party=false;say(f,'우리… 어디서 만났더라?');log(a.name+'이 '+f.name+'의 기억 하나를 가져갔다.');return}
 }
 if(a.job==='흉내쟁이'&&!a.copied){
  let dead=S.folk.find(b=>b.gone&&b.id>0&&b.id<100000)
  if(dead){remove(a);a.kind=dead.kind;a.name=dead.name+'?';a.copied=true;a.tint='#b5acd9';log('떠났던 '+dead.name+'이 돌아왔다. 그런데 조금 낯설다.')}
 }
 if(a.job==='따라쟁이'&&!S.dead){a.party=true;if(d<2&&a.cd<=0){say(a,'엄마!');a.cd=14}}
 if(a.job==='보호'&&!S.dead&&d<3&&a.cd<=0&&me.hp<85){me.hp+=12;a.cd=18;say(a,'다친 데 보여 줘.');return}
 if(a.ally!=null&&by(a.ally)?.mad>0&&a.trust<15&&!S.dead&&a.mad===0)a.mad=by(a.ally).mad*.72
 if(a.rival!=null&&(!by(a.rival)||!alive(by(a.rival))))delete a.rival
 let enemy=near(a,folk.filter(b=>b.job==='포식'&&b.food<45||b.mad>0&&b!==me))
 if(a.scared>0&&enemy)return away(enemy)
 let prey
 if(a.rival!=null&&a.id!==0)prey=by(a.rival);else if(a.mad>0&&!S.dead&&!Wild.hidden(a,me))prey=me
 else if(a.job==='포식'&&a.food<45)prey=near(a,folk.filter(b=>b!==me||!friend))
 else if(friend&&enemy&&dist(a,enemy)<6)prey=enemy
 else if(a.party&&me.hunting) prey=by(me.hunting)
 if(prey&&alive(prey)&&prey!==a&&!Wild.hidden(a,prey)){
  if(dist(a,prey)>1.42)return go(prey,2.33)
  if(a.cd<=0){a.swing=.31;a.cd=1.23;damage(prey,a.job==='포식'?14:9,a);say(a,a.job==='포식'?'딱 한 입만.':'저리 가!')}
  return
 }
 if(!wild&&!S.dead&&!Wild.hidden(a,me)&&d<2.2&&a.cd<=0){
  if(friend&&me.food<35&&a.bag){a.bag--;me.food+=25;say(a,'내 몫 남겨 놨어. 먹어.');a.cd=12;return}
  if(a.job==='사기'&&me.bag&&a.trust<10){a.bag++;me.bag--;say(a,'안 보여서 그만… 어, 빨간 사과네?');log('보이개의 눈이 사과를 따라갔다.');a.cd=33;return}
  if(a.job==='도둑'&&a.food<42&&me.bag&&!friend){a.bag++;me.bag--;say(a,'이거 떨어진 거 맞지?');a.cd=25;a.dest={x:-12,z:8};Wild.theft(a,me);log('가방이 가벼워졌다. 피기가 달아난다!');return}
 }
 if(a.job==='유인'&&a.cd<=0&&!S.folk.some(b=>b.caught===a.id)){
  let b=near(a,folk.filter(b=>b!==me&&b.id<100000&&b.job!=='유인'&&b.food<52&&!b.party))
  if(b&&dist(a,b)<9){say(a,'저기, 더 달콤한 게 있어.');if(dist(a,b)>1.33)return go(b);b.caught=a.id;Wild.trace(a,b,"유인");b.inside=9999;a.cd=35;log(b.name+'의 발자국이 '+a.name+' 앞에서 사라졌다.');return}
 }
 if(a.ally!=null&&!a.party&&dist(a,by(a.ally))>8)return go(by(a.ally),1.72);if(a.party&&d>2.7 &&!S.dead)return go(me,3.56)
 if(!wild&&a.food<48){
  if(a.bag){a.bag--;a.food+=37;a.hp=min(70,a.hp+7);say(a,'아삭!');return}
  let b=near(a,S.land.filter(o=>['oak','plot','cache'].includes(o.kind)&&(!o.ready||o.ready<S.time)&&(o.kind!=='cache'||o.count>0)&&(o.owner==null||o.owner===a.id||['도둑','장사'].includes(a.job))))
  if(b){if(dist(a,b)>1.42)return go(b);if(b.kind==='cache'){b.count--;if(b.owner!==a.id&&by(b.owner)){by(b.owner).rival=a.id;let ally=by(by(b.owner).ally);if(ally)ally.rival=a.id;}log(a.name+'이 창고에서 사과를 꺼냈다.',false)}else{b.ready=S.time+29;b.shake=.5}a.bag+=2;a.wait=1.4;return}
 }
 if(!wild&&a.id<100000){
  let h=home(a)
  if(!h&&!a.visitor&&!a.raid&&dist(a,me)>2.25&&S.time>45+a.id*7&&clearPlot(a)&&!blocked(a.x,a.z+2.09)){house(a,a);a.z+=2.09;return}
  if(h&&(hour()>20||hour()<5||S.weather==='rain')&&!a.party&&a.cd<=0){
   if(dist(a,h)>2.27)return go(h)
   if(!Flow.enterNpc(a,h,8))return;a.cd=24;a.hp=min(70,a.hp+12);return
  }
  let b=near(a,folk.filter(b=>b.id>0&&b.id<100000&&b.cd<=0&&b.mad<=0&&!b.stun))
  if(b&&dist(a,b)<1.93&&a.cd<=0&&b.cd<=0){
   a.cd=b.cd=16;a.wait=b.wait=2.6
   a.dir=Math.atan2(b.x-a.x,b.z-a.z);b.dir=a.dir+Math.PI
   a.visit=b.visit=null
   if((a.bag&&b.food<55)||(b.bag&&a.food<55)){
    let giver=a.bag&&b.food<55?a:b,guest=giver===a?b:a
    giver.bag--;guest.food=min(100,guest.food+24);a.ally=b.id;b.ally=a.id
    say(giver,'반 나눠 먹자.');say(guest,'씨는 내일 심자.');log(giver.name+'와 '+guest.name+', 사과 한 알로 친구가 됐다.',false)
   }
   else if(a.job==='장사'&&b.bag){b.bag--;a.bag++;a.ally=b.id;say(a,'물고기 클럽 회비야.');say(b,'나 가입했어?');log('곧은털의 물고기 클럽에 '+b.name+' 가입.',false)}
   else{let pair=pick([['아까 나무가 웃던데.','뒤돌아보지 마.'],['오늘도 그 꿈 꿨어?','응. 종이가 접히는 꿈.'],['잠깐, 네 발자국이 몇 개야?','…하나가 더 있네.']]);say(a,pair[0]);say(b,pair[1])}return
  }
  if(!a.party&&a.cd<=0&&a.mad<=0){
   if(!a.visit&&b&&dist(a,b)<8&&(a.socialAt||0)<=S.time){
    a.visit=b.id;a.visitEnd=S.time+5;a.socialAt=S.time+rand(20,34)
   }
   let buddy=folk.find(f=>f.id===a.visit)
   if(buddy&&buddy.cd<=0&&a.visitEnd>S.time)return go(buddy,1.52)
   a.visit=null
  }
 }
 if(!a.dest||dist(a,a.dest)<.52||a.until<S.time||blocked(a.dest.x,a.dest.z)){
  for(let attempt=0;attempt<10;attempt++){
  a.dest=a.party&&!S.dead?{x:me.x+rand(-2,2),z:me.z+rand(-2,2)}:a.job==='장사'?{x:rand(2,11),z:rand(-1,3)}:{x:clamp(a.x+rand(-8,8),-19,19),z:clamp(a.z+rand(-8,8),-19,19)}
   if(!blocked(a.dest.x,a.dest.z)&&dist(a,a.dest)>1.2)break
  }
  a.until=S.time+rand(4,9);a.wait=rand(.25,1.15)
 }else go(a.dest,wild?1.8:1.16)
}
// Saved timestamps stay in simulation seconds. Direct controls use the original frame step.
const worldRate=150/240
function tick(dt,inputDt=dt){if(R2.freeze(dt)||Canopy.stopTime())return;
 if(!S.town)initTown(false)
 let today=date();S.time+=dt;if(S.time>S.next)event();townStep(dt);Wild.step(dt);R2.step(dt);if(R2.paused())return;Grove.tickWorld();Canopy.tick(dt);Flow.audit();Paper.tick(dt);Fable.tick(dt);if(S.dead)return
 if(today!==date()){S.weather='sun';log(date()+'일째 아침. 수첩에 새 잉크 냄새가 난다.');if(S.queue.length){let q=S.queue.shift();spawn(q.i,q)}}
 for(let b of S.land){if(b.shake>0)b.shake-=dt;if(b.open>0)b.open-=dt}
 roarCD=max(0,roarCD-dt);notice-=dt;if(notice<=0)$('event').textContent=''
 for(let j=1;j<S.folk.length;j++){
  let a=S.folk[j];if(!alive(a)||a.inside)continue
  for(let i=0;i<j;i++)Flow.bump(a,S.folk[i],dt)
 }
 for(let a of S.folk){
  if(a.returnAt&&a.returnAt<S.time){a.bleed=0;a.mad=0;a.rival=null;a.caught=null;a.inside=0;a.food=60;a.genes=[];a.gone=false;a.hp=45;a.returnAt=0;a.x=12;a.z=2}
  if(!alive(a))continue
  for(let k of ['speech','wait','cd','move','swing','hurt','mad','stun','scared'])if(a[k]>0)a[k]=max(0,a[k]-dt)
  if(a.inside>0){a.inside=max(0,a.inside-dt);if(!a.inside&&home(a))home(a).open=1}
  a.food=max(0,a.food-dt*(a===me?.41:a.job==='포식'?.61:.43))
  if(a===me){
   if(Wild.control(inputDt)||R2.rollStep(dt))continue
   if(a.food===0&&!watch)damage(a,1,null)
   if(S.dead)return
   if(a.hunting&&(!by(a.hunting)||!alive(by(a.hunting))))a.hunting=null
   if(watch){if(a.food<30&&a.bag){a.food+=30;a.bag--}if(a.wait<=0){if(!a.dest||dist(a,a.dest)<.55||a.until<S.time){a.dest={x:rand(-15,15),z:rand(-15,15)};a.until=S.time+7;a.wait=1}else move(a,a.dest.x-a.x,a.dest.z-a.z,1.55,dt)}continue}
   if(Flow.progress(dt))continue;let x=stickX+keys.has('KeyD')-keys.has('KeyA'),z=stickY+keys.has('KeyS')-keys.has('KeyW')
   if(Math.hypot(x,z)>.1){auto=null;move(a,x*Math.cos(yaw)+z*Math.sin(yaw),z*Math.cos(yaw)-x*Math.sin(yaw),Wild.speed(keys.has("ShiftLeft")||dashEnd>S.time),inputDt)}
   else if(auto){if(dist(a,auto)<.26||S.time>auto.until)auto=null;else ForestTech.seek(a,auto,4.3,inputDt)}
  }else if(!(a.jail40>S.time||a.bind40>S.time))ai(a,dt);else if(a.bind40>S.time)move(a,Math.sin(S.time),Math.cos(S.time),.75,dt)
 }
}

const safe=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';')
function reset(){keys.clear();stickX=stickY=0;$('joy').firstChild.style.transform='';auto=null}
function close(){panel.close();reset();save()}
function box(title,text,actions=[],back=true){Flow.panelOpening();
 if(back&&actions.length>7&&!Wild.privateMode()&&(/우리 마을　·|사자의 행동|괴물의 숲  2.0/.test(title))){
 let all=actions,sections=title.startsWith('우리 마을')?[['주민과 일감',[5,7,8,11,18,19]],['짓고 꾸미기',[6,10,12,13]],['지도와 탐험',[1,2,3,15,17]],['기록과 소문',[9,16,20,22]],['그림과 합성',[4,14,21]],['숲의 생활',[0,23,24]]]:title.startsWith('사자의')?[['움직임',all.map((_,i)=>i).slice(3,9)],['생존과 탐험',all.map((_,i)=>i).slice(9)],['관계와 전투',[0,1,2]]]:[['이웃과 마을',[0,1,2,12]],['몸과 전투',[3,4,5,11]],['기록과 창작',[6,7,8]],['휴식',[9,10]]]
 actions=sections.map(([label,ids])=>[label,()=>box(label,'',ids.map(i=>all[i]).filter(Boolean).concat([['이전',()=>box(title,text,all)]]))])
 }
 if(title==='지금 여기')text+='<small id="groveHelp">행동 길게 · 손재주　 공격 길게 · 포효</small>'

 if(Wild.privateMode())back=false
 reset();panel.innerHTML='<h2>'+safe(title)+'</h2>'+text
 for(let [label,fn] of [...actions,...(back?[['닫기',close]]:[])]){
  let b=document.createElement('button');b.textContent=label;b.onclick=()=>{close();try{fn();save()}catch(e){recoverError(e)}};panel.append(b)
 }
 if(!panel.open)panel.showModal()
 panel.scrollTop=0
}
panel.oncancel=e=>{e.preventDefault();if(!S.dead){S.intro=true;close()}}
function strip(i,title,s){return '<div class="comic"><img src="'+portraits[i]+'"><div><b>'+safe(title)+'</b>'+safe(s)+'</div></div>'}
function comic(){
 box('괴물의 숲 5.0　·　아내가 만든 세계',strip(0,'어젯밤, 아내의 수첩','“여보, 이 사자 좀 봐. 선글라스 끼니까 딱 자기지?”')+strip(0,'오늘 아침, 수첩 안','“여보? …나 지금 종이 안에 있어! 잠깐, 이거 내 꼬리야?”')+strip(1,'토끼','“쉿. 위에서 사각사각 소리 들려? 네 아내가 뭘 또 그리나 봐.”')+'<p>이 수첩엔 서른 장이 남았다. 한 장에 하루씩. 마지막 장을 덮을 때, 누가 내 곁에 있을까?</p><p>주민을 누르면 찾아가고, 길게 누르면 선물할 수 있어. 오른쪽 위 그림에서 살아 있는 마을을 열면 이웃의 꿈과 마을 소식을 볼 수 있어.</p>',[['숲으로',()=>{S.intro=true;say(by(1),'배고프면 사과부터 따자.')}]],false)
}
function funeral(){
 let d=S.dead
 box('마지막 장 · '+date()+'일을 살았다',strip(0,'사자의 일기',d.cause==='허기'?'사과 한 알만 남겨 둘걸.':'마지막으로 본 건 '+d.cause+'의 얼굴이었다.')+'<p>'+safe(d.guests.join(', ')||'아무도')+(d.guests.length?'이 찾아와 무덤 앞에 작은 꽃을 놓았다.':' 오지 않았다.')+'</p><p>'+safe(d.heir?d.heir+'에게 사과 '+d.bag+'개와 내 땅을 남겼다.':'집엔 주인 없는 열쇠만 남았다.')+'</p>',[['남겨진 숲 보기',()=>{watch=true;watchId=0;focus.set(me.x,.83,me.z)}],['다음 수첩 펼치기',resetAsk]],false)
}
function restart(){R2.archive();if(movie)stopFilm();Wild.exit(true);
 let witness50=Fable.loop(),loop40=witness50?null:Paper.legacy(),echo=Archive3.legacy();S=fresh();Paper.inherit(loop40);Fable.restore(witness50);if(echo)Canopy.data().legacy=echo;me=S.folk[0];initTown(false);Wild.init();R2.init();save();location.reload()
}
function resetAsk(){
 box('처음부터 시작할까?','<p>지금 숲의 주민과 건물, 직접 그린 괴물이 모두 초기화돼. 이전 버전의 저장 기록은 바뀌지 않아.</p>',[['새 숲 만들기',restart],['취소',()=>{if(S.dead)funeral()}]],false)
}
function villageMode(){if(!S.dead)commons();else funeral()}
let speed=1
function toggleFilm(){let v=document.body.classList.toggle('clean');$('backFilm').hidden=!v}
function switchSpeed(){speed=speed===1?2:speed===2?4:1;hint('시간 속도 ×'+speed)}
$('reels').onclick=()=>reels();$('sounds').onclick=music;$('village').onclick=villageMode;$('backFilm').onclick=toggleFilm

function recover(a=me){Canopy.eaten(a);a.eating=S.time+1.4;a.food=min(100,a.food+32);a.hp=min(a===me?100:70,a.hp+12)}
function eat(){if(me.bag<1)return hint('사과나무나 밭을 찾아보자.');if(me.food>=99&&me.hp>=99)return hint('아직 배가 불러.');me.bag--;recover();say(me,'아삭!')}
function talk(a){if(R2.dialog(a))return;return originalTalk(a)}
function originalTalk(a){if(S.wildlife?.incident?.i===9)return say(a,"죄송한데, 저희 어디서 만났나요?");
 if(!alive(a))return
 let trapped=S.folk.find(b=>b.caught===a.id)
 let line=trapped?'쉿. 저 안에 있는 애, 지금 자는 중이야.':a.mad>0?'아까 때린 거, 아직 아파.':a.trust<0?'또 내 거 가져가려고?':a.party?'난 네 뒤에 있을게. 가끔 뒤도 좀 봐 줘.':a.trust>45?'네가 와서 다행이야. 오늘은 혼자 있기 좀 그랬어.':a.food<26?'…그 가방에서 사과 냄새가 나.':({친구:'여기선 나무도 자는 척해. 눈 마주치면 먼저 웃어 줘.',도둑:'내 주머니? 원래 이렇게 볼록해. 진짜라니까.',장사:'속상했겠다. 그건 그렇고 물고기는 가져왔어?',포식:'나 푸딩 맞아. 한 입만 더 가까이 와 봐.',유인:'딱 하나만 따 먹어 봐. 집 생각도 안 날걸?',사기:'눈이 침침해서… 잠깐, 저기 사과 하나 떨어졌다!',보호:'어제 네 꿈에 비가 새더라. 내가 좀 꿰맸어.'})[a.job]||'여기 오니까 이상하지? 나도 어제까진 종이였어.'
 let choices=[['속마음과 기억',()=>Wild.profile(a)],['손잡기',()=>Wild.link(a)],['교감 · 놀이 · 특기',()=>social(a)],['사과 나누기',()=>{if(!me.bag)return hint('가방이 비었다.');me.bag--;recover(a);memory(a,'배고플 때 사과를 나눠 줬어.',18);a.mad=0;say(a,a.trust>25?'다음엔 내가 챙겨 올게.':'…나 주는 거야?')}],
 [a.party?'따로 걷기':'같이 걷자',()=>{if(!a.party&&a.trust<20)return say(a,'아직은 좀 어색해서…');a.party=!a.party;a.wait=0;say(a,a.party?'나도 갈래!':'집에서 보자.')}],
 ['주머니 슬쩍',()=>{if(a.bag<1)return hint('빈 주머니였다.');a.bag--;me.bag++;a.party=false;a.mad=6;memory(a,'내 주머니에서 사과를 꺼냈어.',-36);say(a,'그 손, 다 보이거든?');log(a.name+'의 사과를 훔쳤다.')}]]
 if(a.party)choices.unshift(['함께 사냥',()=>{let b=near(me,S.folk.filter(q=>q.id>=100000&&alive(q)));if(!b)return hint('들토끼가 굴에 숨었다.');me.hunting=b.id;say(a,'내가 몰아올게!')}])
 if(a.job==='장사')choices.unshift(['물고기 한 마리 팔기',()=>{if(!S.fish)return hint('연못에서 물고기를 잡아 오자.');S.fish--;me.bag+=3;memory(a,'물고기 클럽의 단골이야.',13);say(a,'이건 회장 전용이야.')}])
 if(trapped)choices.unshift(['몰래 꺼내기',()=>{free(a);a.mad=10}])
 box(a.name+' · '+(a.trust>40?'단짝':a.trust>=20?'친구':a.trust<0?'경계':'이웃'),strip(names.indexOf(a.kind),a.name,line)+'<p>'+safe(a.mem[0]||'우리 사이엔 아직 아무 일도 없었다.')+'</p>',choices)
}
function build(){
 let p={x:me.x+Math.sin(me.dir)*2.63,z:me.z+Math.cos(me.dir)*2.63}
 function place(kind,cost){
  if(S.wood<cost)return hint('나무가 '+(cost-S.wood)+'개 더 필요해.')
  if(!clearPlot(p))return hint('바라보는 쪽이 좁아. 조금 더 탁 트인 곳으로 가자.')
  if(kind==='cottage'&&home(me))return hint('이미 내 집이 있어.')
  if(kind==='plot'&&!me.bag)return hint('씨앗으로 쓸 사과가 필요해.')
  S.wood-=cost
  if(kind==='cottage')house(me,p)
  else{if(kind==='plot')me.bag--;S.land.push({...p,kind,owner:0,count:0,ready:S.time+26});hint('내 손으로 만들었다!')}
 }
 box('손으로 짓는 마을','<p>사자가 보는 쪽에 지어. 지금 가진 나무는 '+S.wood+'개야.</p>',[['오두막 · 나무 6',()=>place('cottage',6)],['밭 · 나무 2, 사과 1',()=>place('plot',2)],['마을 시설 · 공동 사업',construction],['창고 · 나무 3',()=>place('cache',3)],['모닥불 · 나무 2',()=>place('fire',2)]])
}
const pondAct={...pond,kind:'lake'},verbs={oak:'사과나무',pine:'나무하기',cap:'버섯',cottage:'문 열기',plot:'수확',cache:'창고',fire:'불 쬐기',lake:'낚시',grave:'추모'}
function getTarget(){
 let list=[...S.land,...S.folk.filter(a=>a!==me&&alive(a)&&!a.inside),pondAct],best=1.98,q
 for(let a of list){let d=dist(a,me)-(a===pondAct?3.22:radius(a));if(d<best){best=d;q=a}}
 return q
}
function act(){
 if(!panel.open&&!S.dead){let x=Grove.special();if(x&&!["단서","탐험"].includes($("action").textContent))return x[1]()}
 if(R2.act()||Wild.act())return
 if(watch)return nextWatch() 
 let a=getTarget()
 if(!a)return Grove.more()
 if(Flow.clear())return Flow.enqueue(a,Flow.standard(a),false)
 return directAct(a)
}
function directAct(a,mode){
 if(a.facility!=null)return facility(a);if(a.kind==='cottage')return visitHome(a);if(a.id!=null){if(a.visitor)return trade();if(a.id>=100000){me.hunting=a.id;return strike(false)}return talk(a)}
 let owner=by(a.owner)
 function steal(){Grove.rumor(a,"사자가 남의 식량을 가져갔어.");if(owner&&owner!==me&&alive(owner)){R2.betray(me,owner);Wild.trace(me,owner,'절도');memory(owner,'우리 집 식량을 훔쳤어.',-33);owner.party=false;owner.mad=9;log(owner.name+'이 빈자리를 눈치챘다.')}}
 function cut(){Grove.trees(a);me.perform=11;me.untilPose=S.time+.95;burst(a,0xb9ed6b);a.shake=.55;S.wood+=2;me.swing=.28;me.food=max(0,me.food-3);a.cuts=(a.cuts||0)+1;if(a.cuts>=3){S.parcels??=[];S.parcels.push({kind:'parcel',x:a.x,z:a.z,until:S.time+50});erase(a);log('나무가 쓰러졌다. 숲 한쪽이 훤해졌다.')}else hint('장작 두 토막을 챙겼다.')}
 switch(a.kind){
 case 'oak':if(mode==='cut')return cut();if(a.ready>S.time)return hint('아직 열매가 익지 않았어.');a.ready=S.time+28;a.shake=.51;me.bag+=2;if(a.eye&&Math.random()<.31){damage(me,6,{name:'눈 달린 나무'});hint('나무가 손을 깨물었다!')}else say(me,'두 알이면 충분해.');break
 case 'pine':cut();break
 case 'cap':erase(a);me.forbidden=true;me.growAt=S.time;if(Math.random()<.34){let f=spawn(9);f.x=a.x;f.z=a.z;f.food=4;say(f,'누가 내 모자를 땄지?')}else{recover();say(me,'…어라. 달콤해.')}break
 case 'lake':if(S.fable?.fish<=0)return hint('연못에 치어만 남았어. 내일 오자.');if(S.cast>S.time)return hint('물고기가 다시 모일 때까지 기다리자.');me.perform=10;me.untilPose=S.time+1.8;S.cast=S.time+7;if(S.fable)S.fable.fish--;S.fish++;say(me,'잡았다!');break
 case 'fire':if(S.fish){S.fish--;recover();me.hp=min(100,me.hp+18);say(me,'잘 구워졌다!')}else if(S.wood&&S.town.fire<88){S.wood--;S.town.fire=100;say(me,'밤새 따뜻하겠어.')}else say(me,'생선을 가져오면 구워 먹을 수 있겠어.');break
 case 'cottage':a.open=3;box((owner?.name||'주인 없는')+'의 집','<p>문틈으로 구운 사과 냄새가 흘러나온다.</p>',owner===me?[['한숨 자기',()=>{for(let i=0;i<240&&!S.dead;i++)tick(.05);if(!S.dead){me.hp=min(100,me.hp+25);say(me,'잘 잤다.')}}]]:[['찬장 뒤지기',()=>{if(!owner?.bag)return hint('찬장이 비었다.');owner.bag--;me.bag++;steal()}]]);break
 case 'plot':if(a.ready>S.time)return hint('새싹이 좀 더 자라야 해.');me.perform=12;me.untilPose=S.time+1.4;a.ready=S.time+37;me.bag+=4;steal();hint('사과 네 개를 수확했다.');break
 case 'cache':box('창고 · 사과 '+a.count+'개','',[['넣기',()=>{if(me.bag){me.bag--;a.count++}}],['꺼내기',()=>{if(a.count){me.bag++;a.count--;steal()}else hint('누가 먼저 다녀갔나 봐.')}]]);break
 }
}
function strike(power){
 if(R2.intercept(power)||Wild.intercept(power))return
 if(panel.open||watch||me.cd>0||power&&roarCD>0)return
 let list=S.folk.filter(a=>a!==me&&alive(a)&&!a.inside&&!a.visitor&&dist(me,a)<(power?4.25:2.36))
 list.sort((a,b)=>((b.mad>0||b.job==='포식')?1:0)-((a.mad>0||a.job==='포식')?1:0)||dist(me,a)-dist(me,b))
 me.swing=.26;me.cd=.39;beep(power?98:233);shake=max(shake,power?.42:.1)
 if(power){Grove.roar();roarCD=6;wave=.54;pulse.position.set(me.x,.23,me.z);for(let a of list)if(!a.party){a.stun=2.6;a.wait=0;say(a,'으악!')}}
 else if(list.length){
  let a=list[0];me.dir=Math.atan2(a.x-me.x,a.z-me.z);if(a.id>=100000)me.hunting=a.id
  if(a.party){say(a,'나야, 나!');return}
  damage(a,23+R2.weapon(),me);R2.team(a)
 }
}
function field(){me.pocket=S.time+2;box('지금 여기','<p>사과 '+me.bag+'개　나무 '+S.wood+'개　물고기 '+S.fish+'마리</p>',[['수첩',Grove.diary],['사과 먹기',eat],['집과 밭 짓기',build],['장비와 전투',R2.battle],['도구와 미끼',Grove.tricks],['제작과 요리',kitchen],['숲의 생활',R2.hub]])}
function nextWatch(){let all=S.folk.filter(a=>a!==me&&alive(a)&&a.id<100000);if(!all.length){if(S.dead)return funeral();watch=false;return}watchId=all[(all.indexOf(by(watchId))+1)%all.length].id;watch=true;hint(by(watchId).name+'을 따라가는 중')}
function draft(){
 box('아내의 새 그림','<p>다음에 수첩이 열리면 새 이웃이 숲에 들어와. 어떤 모습일까?</p><input maxlength="10" id="newname" placeholder="이름"><select id="shape">'+labels.slice(1,8).map((l,i)=>'<option value="'+(i+1)+'">'+l+' 체형</option>').join('')+'</select><select id="habit">'+['포식','도둑','친구','유인','장사','사기','보호','나무먹보','집도둑','기억도둑','흉내쟁이','따라쟁이'].map(l=>'<option>'+l+'</option>').join('')+'</select><div id="traits50">'+Fable.features.map((s,i)=>'<label><input type="checkbox" value="'+i+'">'+s+'</label>').join('')+'</div><input type="color" id="tint" value="#e9b9ff"><p>얼굴을 직접 그려 줘도 돼. 그림은 입체 몸에 가면으로 붙어.</p><canvas id="ink" width="192" height="192"></canvas><input type="color" id="pen" value="#251626"><button id="clean">다시 그리기</button><br>',[['수첩에 넣기',()=>{let name=$('newname').value.trim();if(!name&&Wild.privateMode())return Wild.god();if(!name)return hint('이름이 필요해.');if(Wild.design({name,bits50:[...$("traits50").querySelectorAll("input:checked")].map(e=>+e.value),strokes,art:painted?ink.toDataURL():'',i:+$('shape').value,job:$('habit').value,tint:$('tint').value}))return;S.next=min(S.next,S.time+8);hint('종이 너머에서 발소리가 난다.')} ]])
 let ink=$('ink'),p=ink.getContext('2d'),painted=false,strokes=[]
 function startMask(){p.fillStyle='#fff4cf';p.beginPath();p.arc(96,96,91,0,TAU);p.fill()}
 startMask()
 $('clean').onclick=()=>{p.clearRect(0,0,192,192);startMask();painted=false;strokes=[]}
 function point(e){let r=ink.getBoundingClientRect();return [(e.clientX-r.left)*192/r.width,(e.clientY-r.top)*192/r.height]}
 ink.onpointerdown=e=>{if(strokes.length<800)strokes.push(null);ink.setPointerCapture(e.pointerId);p.beginPath();p.lineWidth=7;p.lineCap='round';p.lineJoin='round';p.strokeStyle=$('pen').value;p.moveTo(...point(e));ink.onpointermove(e)}
 ink.onpointermove=e=>{if(ink.hasPointerCapture(e.pointerId)){painted=true;let xy=point(e);if(strokes.length<800)strokes.push(xy.map(Math.round));p.lineTo(...xy);p.stroke()}}
}
function book(){
 box('우리 숲의 수첩','<small>제 '+date()+'일　·　주민들의 기억</small><p>'+S.folk.filter(a=>a!==me&&a.id<100000).map(a=>safe(a.name+'　'+(a.gone?'떠남':a.caught?'실종':a.inside?'집 안':a.party?'동행 중':a.trust>=20?'친구':a.trust<0?'경계':'이웃')+'　'+(a.rival!=null?'다투는 중 · '+by(a.rival)?.name:a.ally!=null?'친구 · '+by(a.ally)?.name:a.mem[0]||''))).join('\n')+'</p><small>최근 이야기</small><p>'+safe(S.events.slice(0,5).join('\n')||'아직 첫 장이 비어 있다.')+'</p>',[['도감 · 합성',catalog],['새 괴물 만들기',draft],['사건 수첩',episodes],['사자의 일기',quest],['만화 다시 보기',comic],['마을 일기',()=>box('마을 일기','<p>'+safe(S.events.join('\n'))+'</p>')]])
}
function menu(){return Grove.options()}


const bg=new Audio();bg.loop=true;bg.volume=.34;let audio,track
function syncSound(){$('sounds').textContent=sound?'음악 끄기':'음악 켜기';$('sounds').setAttribute('aria-pressed',String(sound))}
function music(){sound=!sound;R2.music(sound);ForestTech.audioSwitch(sound);syncSound();if(sound){audio??=new AudioContext();audio.resume();track=-1;score()}else bg.pause()}
document.addEventListener('visibilitychange',()=>{if(document.hidden){bg.pause();save()}else if(sound){track=-1;score()}})
function score(){let n=S.wildlife?.war||R2.danger()||sceneBeat?.featured||S.folk.some(a=>alive(a)&&dist(a,me)<6&&(a.mad>0||a.job==='포식'&&a.food<45));n=Paper.song(n);if(sound&&!document.hidden&&n!==track){track=n;bg.src='paper'+n+'.mp3';bg.play().catch(e=>{if(e.name!=='AbortError'){sound=false;syncSound();hint('음악을 재생할 수 없어. 다시 눌러 줘.')}})}}
function beep(h){if(!audio||!sound)return;let o=audio.createOscillator(),g=audio.createGain();o.frequency.value=h;o.frequency.exponentialRampToValueAtTime(h*.45,audio.currentTime+.18);g.gain.value=max(.0001,S.town.fx*.12);g.gain.exponentialRampToValueAtTime(.001,audio.currentTime+.22);o.connect(g).connect(audio.destination);o.start();o.stop(audio.currentTime+.25)}
$('rotate').onclick=()=>angle+=PI/4;$('action').onclick=act;$('hit').onclick=()=>strike(false);$('roar').onclick=()=>strike(true);$('book').onclick=()=>Wild.inside()?Wild.roomMenu():S.dead?funeral():book();$('menu').onclick=menu;$('hud').onclick=()=>watch||Wild.inside()?menu():field()
$('bag').onclick=()=>watch||Wild.inside()?menu():field()
const dirs={ArrowUp:'KeyW',ArrowLeft:'KeyA',ArrowRight:'KeyD',ArrowDown:'KeyS'}
onkeydown=e=>{
 if(panel.open||Wild.privateMode()&&e.code!=='Escape')return
 let k=dirs[e.code]||e.code
 if(['KeyW','KeyS','KeyA','KeyD','Space','KeyE','KeyQ','KeyB','KeyI'].includes(k)){e.preventDefault();keys.add(k)}
 if(e.repeat)return
 if(Wild.key(k)||R2.key(k))return;if(k==='KeyF')quest();if(k==='KeyE')act() ;if(k==='Space')strike(false);if(k==='KeyQ')strike(true);if(k==='KeyB'&&!watch)build();if(k==='KeyI')$('bag').click();if(k==='Escape'&&placing!=null){stopPlace();return}if(k==='Escape')document.body.classList.contains('clean')?toggleFilm():menu()
}
onkeyup=e=>keys.delete(dirs[e.code]||e.code)
onblur=()=>{reset();drag=null};onpagehide=()=>{reset();save()};document.addEventListener('visibilitychange',()=>{reset();drag=null;last=performance.now()})
let joy=$('joy'),drag
function steer(e){if(!joy.hasPointerCapture(e.pointerId))return;let b=joy.getBoundingClientRect(),x=e.clientX-b.left-b.width/2,z=e.clientY-b.top-b.height/2,l=max(33,Math.hypot(x,z));stickX=x/l;stickY=z/l;joy.firstChild.style.transform='translate('+stickX*31+'px,'+stickY*31+'px)'}
joy.onpointerdown=e=>{joy.setPointerCapture(e.pointerId);steer(e)};joy.onpointermove=steer;joy.onpointercancel=joy.onlostpointercapture=joy.onpointerup=()=>{stickX=stickY=0;joy.firstChild.style.transform=""}
el.onpointerdown=e=>{Flow.down(e);el.setPointerCapture(e.pointerId);drag={x:e.clientX,y:e.clientY,angle}}
el.onpointermove=e=>{Flow.moved(e);if(drag&&!Wild.inside())angle=drag.angle+(drag.x-e.clientX)*.009}
el.onpointercancel=()=>drag=null
el.onpointerup=e=>{
 if(drag&&!watch&&Math.hypot(drag.x-e.clientX,drag.y-e.clientY)<9){
  let ray=new T.Raycaster(),v=new V();ray.setFromCamera({x:e.clientX/innerWidth*2-1,y:1-e.clientY/innerHeight*2},cam)
  if(ray.ray.intersectPlane(new T.Plane(new V(0,1,0),Wild.inside()?-60:0),v)){if(!Wild.inside()){for(let j=0;j<4;j++)ray.ray.intersectPlane(new T.Plane(new V(0,1,0),-Canopy.h(v)),v)}if(Wild.tap(v)||Flow.tap(e,v)){drag=null;return}if(placing!=null)placeAt(v);else auto={x:v.x,z:v.z,until:S.time+5}}
 }drag=null
}
el.onwheel=e=>{e.preventDefault();zoom=clamp(zoom+e.deltaY*.001,.7,1.65)}
function hud(){
 Wild.refresh()
 let a=follow(),q=getTarget(),h=hour(),label=q?(q.id!=null?q.id>=100000?'사냥':q.visitor?'교역':'대화':q.facility!=null?'살피기':verbs[q.kind]):'가방'
 $('action').textContent=watch?'다음 주민':label
 $('roar').textContent=roarCD>0?Math.ceil(roarCD)+'초':'포효'
 $('roar').hidden=$('hit').hidden=watch
 $('clock').textContent=date()+'일 · '+String(Math.floor(h)).padStart(2,'0')+'시 '+(S.weather==='rain'?'비':S.weather==='fog'?'안개':h>18||h<6?'달밤':'맑음')
 let statsHtml='♥ 체력 <span class="bar" title="체력"><i style="width:'+clamp(a.hp,0,100)+'%"></i></span> 🍎 포만감 <span class="bar" title="포만감"><i style="background:#ffc553;width:'+a.food+'%"></i></span>';if($('stats').dataset.html!==statsHtml){$('stats').innerHTML=statsHtml;$('stats').dataset.html=statsHtml}
 $('stock').textContent=watch?a.name+' 관찰 중':'사과 '+me.bag+'　나무 '+S.wood+'　물고기 '+S.fish
 $('hint').textContent=watch?'메뉴에서 돌아가기':me.food<20?'배가 고파. 가방을 열어 보자.':q?(q.name||({oak:q.eye?'눈을 깜빡이는 사과나무':'사과나무',pine:'전나무',cap:'수상한 버섯',cottage:(by(q.owner)?.name||'누군가')+'의 집',plot:'작은 밭',fire:'모닥불',cache:'사과 창고',lake:'달빛 연못'})[q.kind]||'')+'　·　'+label:''
 score();townHud();Wild.status();R2.status();Fable.status();Grove.status();document.body.classList.toggle('prompt35',!!(watch||S.wildlife.tree||S.wildlife.fake||Grove.special()||['단서','탐험','구출','구하기','훔치기'].includes($('action').textContent)))
}
let last=performance.now(),since=0
function frameStep(now){if(Fable.dream()){let dt=clamp((now-last)/1000,0,.12);last=now;Fable.dreamFrame(dt);return}if(Paper.showing()){last=now;Paper.replay();return}
 let dt=min(.16,(now-last)/1000);last=now;if(skipJob&&advanceRest(dt))return;if(Wild.privateMode()&&!panel.open){hud();draw(dt)}
 if(panel.open)R2.preview(dt);if(!panel.open&&!document.hidden&&!Wild.privateMode()){
  for(let r=dt*R2.rate()*(keys.size||auto||stickX||stickY||track===7?1:speed);r>0&&!panel.open;r-=.04){const step=min(.04,r);tick(step*worldRate,step)}
  since+=dt;if(since>.14){hud();since=0}
  flash=max(0,flash-dt);el.style.filter=flash>0?'sepia(.55) saturate(1.8)':''
  draw(dt)
 }
}
let badFrames=0,contextLost=false,needsRetry=false
function showRetry(reason){
 let bar=$('resume');bar.hidden=false;bar.firstChild.textContent=reason
 bar.lastChild.onclick=()=>{if(contextLost){save();location.reload();return}
 reset();Wild.cancelPrivate();badFrames=0;needsRetry=false;bar.hidden=true;last=performance.now()
 if(!S.dead&&!R2.paused()){if(Wild.inside())Wild.exit();else Wild.recoverPosition()}
 }
}
function recoverError(e){if(Fable.dream())Fable.wake(false);cancelRest()
 console.error('Forest recovery',e)
 reset();drag=null
 if(Wild.privateMode())Wild.cancelPrivate()
 if(!panel.open)hint('동작을 다시 시도해 줘. 메뉴에서 위치를 복구할 수 있어.')
}
el.addEventListener('webglcontextlost',e=>{
 e.preventDefault();contextLost=true;reset();save();showRetry('그래픽 연결을 복구하고 있어.')
})
el.addEventListener('webglcontextrestored',()=>{
 contextLost=false;last=performance.now();$('resume').hidden=true;resize();reset()
})
function frame(now){
 try{
 if(!contextLost&&!needsRetry){frameStep(now);badFrames=0}
 }catch(error){
 recoverError(error)
 if(++badFrames>=3){needsRetry=true;showRetry('장면을 불러오지 못했어.')}
 }finally{requestAnimationFrame(frame)}
}
let skipJob=null
const wakeButton=document.createElement('button')
wakeButton.style.cssText='position:fixed;bottom:22%;left:50%;transform:translateX(-50%);background:#fff3c9;color:#241f19;border-radius:24px;padding:12px 20px;z-index:999;white-space:nowrap;display:none'
document.body.appendChild(wakeButton)
function beginRest(left,step,stop,done){
 reset()
 skipJob={left,step,stop,done,owner:me,inside:Wild.inside()}
 wakeButton.textContent='자는 중 · 일어나기'
 wakeButton.style.display='block'
}
function cancelRest(){
 if(!skipJob)return
 const owner=skipJob.owner
 skipJob=null;wakeButton.style.display='none'
 if(owner===me){S.wildlife.sleep=false;me.sleep=0;save()}
}
wakeButton.onclick=cancelRest
for(const k of ['keydown','pointerdown','pagehide','blur'])window.addEventListener(k,cancelRest,true)
document.addEventListener('visibilitychange',cancelRest)
function advanceRest(dt){
 const j=skipJob,until=performance.now()+9
 const blocked=()=>j.owner!==me||j.inside!==Wild.inside()||panel.open||document.hidden||S.dead||R2.paused()||Wild.privateMode()
 if(blocked()){cancelRest();return false}
 for(let n=0;n<120;n++){
 tick(j.step);S.wildlife.sleep=false
 if(blocked()||j.stop()||--j.left<=0){
 const complete=!blocked()&&j.left<=0
 cancelRest()
 if(complete){j.done();save()}
 break
 }
 if(performance.now()>=until)break
 }
 hud();draw(dt);return true
}




