'use strict'
// 빈 숲에서 시작: 1일차에는 사자와 토끼만 있고, 숲과 주민이 날짜별로 자라난다.
// 기존 저장(S.empty 없음)은 완성된 마을로 취급해 그대로 둔다.
const EmptyForest=(()=>{
 const ARRIVALS={
  2:{id:2,x:10,z:-2,log:'숲 가장자리에서 피기가 날아왔다. 날개 자랑을 하고 싶어 한다.',line:'여기, 내 날개 펼칠 자리 비워 뒀지?'},
  3:{id:5,x:-9,z:-6,log:'버섯 그늘에서 푸치가 얼굴을 내밀었다. 달콤한 냄새가 난다.',line:'저기, 더 달콤한 게 있어. 따라올래?'},
  4:{id:3,x:11,z:4,log:'곧은털이 장사 짐을 지고 들어왔다. 벌써 가게 자리를 재고 있다.',line:'빈 숲이라니, 딱 내 가게 자리네.'},
  5:{id:4,x:-13,z:8,log:'푸게가 큰 입을 벌리며 나타났다. 토끼가 사자 뒤로 숨었다.',line:'딱 한 입만. 농담이야, 아마도.'},
  6:{id:6,x:-9,z:-10,log:'보이개가 사과를 쳐다보며 슬그머니 들어왔다.',line:'안 보여서 그만… 어, 빨간 사과네?'}
 }
 // 날짜별 누적 나무 수(시작 나무 제외). 12일차에 숲이 다 찬다.
 const GROWN={1:0,2:14,3:32,4:54,5:80,6:108,7:138,8:166,9:190,10:208,11:220,12:228}
 const TOTAL=228
 function plan(){
  // 고정 시드 배치라 저장하지 않아도 매일 같은 자리에 자란다.
  let seed=20261221,list=[]
  const rnd=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648}
  for(let i=0;i<900&&list.length<TOTAL;i++){
   let x=rnd()*52-26,z=rnd()*52-26,p={x,z},edge=Math.max(Math.abs(x),Math.abs(z))>20
   if(!edge&&(Math.hypot(x,z)<7||dist(p,pond)<5.2||Math.abs(z+x*.19-1)<1.53||Math.abs(x)<1.46))continue
   if(list.some(a=>dist(a,p)<(edge?2:3.18)))continue
   list.push({kind:edge?(rnd()<.5?'pine':'oak'):['oak','pine','cap','oak'][Math.floor(rnd()*4)],x,z,eye:rnd()<.32,size:.8+rnd()*.52})
  }
  return list
 }
 const TREES=plan()
 function state(){
  if(!S.empty)S.empty={v:1,legacy:true,day:date(),arrived:S.folk.filter(a=>a.id>0&&a.id<100000).map(a=>a.id),grown:TOTAL}
  return S.empty
 }
 function pondScale(){
  let e=state();if(e.legacy)return 1
  return [0,.22,.34,.5,.66,.8,.92][Math.min(date(),6)]||1
 }
 function apply(){
  let e=state(),d=date()
  if(typeof pondGroup!=='undefined')pondGroup.scale.setScalar(pondScale())
  if(typeof floraMeshes!=='undefined'){
   let f=e.legacy?1:Math.min(1,.06+d*.13)
   for(let n of ['blossom','tuft']){let m=floraMeshes[n];if(m)m.count=Math.floor(m.userData.total*(n==='tuft'?Math.min(1,f+.25):f))}
  }
 }
 function grow(d){
  let e=state(),target=GROWN[Math.min(d,12)]||TOTAL
  if(e.grown>=target)return 0
  let added=0
  for(let i=e.grown;i<target&&i<TREES.length;i++){
   let t=TREES[i]
   if(S.land.some(a=>dist(a,t)<1.6)||S.folk.some(a=>alive(a)&&dist(a,t)<1.2))continue
   S.land.push({...t});added++
  }
  e.grown=target
  return added
 }
 function arrive(d){
  let e=state(),spec=ARRIVALS[d]
  if(!spec||by(spec.id))return
  let a=actor(spec.id,spec.x,spec.z)
  a.dest={x:2.5,z:1.5};a.until=S.time+25
  S.folk.push(a)
  if(!e.arrived.includes(spec.id))e.arrived.push(spec.id)
  log(spec.log);say(a,spec.line)
 }
 function daybreak(){
  let e=state();if(e.legacy){apply();return}
  let d=date()
  for(let day=e.day+1;day<=d;day++){
   let added=grow(day)
   if(added)log(day+'일째, 숲에 나무 '+added+'그루가 새로 자랐다.'+(day===3?' 연못도 조금 넓어졌다.':day===7?' 연못이 제 모습을 갖췄다.':''))
   arrive(day)
  }
  e.day=Math.max(e.day,d)
  apply();save()
 }
 function init(){
  let e=state()
  if(!e.legacy){
   // 저장을 오래 비웠거나 날짜가 건너뛰어졌어도 오늘 날짜까지 따라잡는다.
   if(e.day<date())daybreak()
   if(date()===1&&!e.introLog){e.introLog=true;log('빈 숲에 사자와 토끼만 있다. 사과를 따고, 숲을 우리 것으로 만들자.')}
  }
  apply()
 }
 init()
 return {daybreak,apply,pondScale,state}
})()
