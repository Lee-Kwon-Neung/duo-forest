 const laws=['평범한 숲','흉년','거짓말 금지','거인 한 마리','역할 반전','무인도','도토리 부자','밤낮 반전']
 const goals=['구조 한 번 돕기','꽃 선물 받기','식사 세 번','대결 두 번','편지 받기','세력 대표 되기','생선 다섯 마리','한입에 삼키기','열매 열 개','도토리 서른 개']
 const guild=['갈기 왕국','당근 공화국','대식 제국','갈기 정찰대','구름 연합','왕관 의회','물고기 클럽','푸딩 교단','과일 부족','복지 연합']
 const forms=['갈기','긴 귀','둥근 배','갈기 귀','날개','왕관','생선','커튼','과일','눈자루']
 const powers=['힘','점프','식욕','돌진','비행','통솔','흥정','포식','채집','도주']
 const bosses=['연못의 주인','뿌리 할아버지','포식의 왕','거짓말 덩어리','전쟁의 낙서','거대한 지우개']
 const reports=['마을 소식','간식 절도','사라진 주민','숲의 국경','이상한 밤','마지막 장']
 const situations={
  theft:['사라진 도시락',1,'도시락 뚜껑만 돌아왔다.','추리','조사'],
  race:['오솔길 달리기',1,'출발선 좀 봐. 벌써 한 발 나갔어.','왼쪽 응원','오른쪽 응원'],
  treasure:['흙 속의 손잡이',1,'누가 땅에 서랍을 묻어 놨어.','같이 열기','혼자 열기'],
  outsider:['종이 끝의 손',2,'저기. 방금 우리 쪽으로 움직였지?','손 흔들기','가만히 있기'],
  hunt:['푸딩은 배가 고프다',6,'한 발만 더. 거기 그늘이 시원해.','종 울리기','지켜보기'],
  rescue:['배 속에서 난 재채기',6,'여기야! 아니, 한 칸 더 밑에!','꺼내기','모른 척'],
  ghost:['지워진 발자국',6,'연필 자국이 아직 따뜻해.','다시 그리기','조각 보관'],
  plague:['그림자에 붙은 점',7,'나 방금 안 움직였는데.','손전등','따라가기'],
  vote:['경계선 위의 깃발',8,'이쪽 나무 열매는 누구 거야?','같이 따기','경계 긋기'],
  war:['도토리 전쟁',9,'저쪽도 냄비를 쓰고 나왔어.','협상하기','밀어붙이기'],
  spy:['생선 냄새 나는 밀서',10,'봉투가 왜 두 장이지?','공개하기','몰래 넘기기'],
  coup:['대표의 세금 고지서',11,'생선 한 마리당 생선 두 마리래.','다시 투표','세금 걷기'],
  truce:['철책 아래 도시락',10,'밥은 먹었냐? 거짓말하지 말고.','건네기','돌아가기'],
  twin:['토끼가 둘이야',5,'처음 만났을 때 어디였더라?','왼쪽이 진짜','오른쪽이 진짜'],
  house:['발 달린 우리 집',4,'어제 분명 이 문 앞에 신발을 벗었는데.','따라가기','말뚝 박기'],
  shade:['주인 없는 그림자',6,'그림자가 먼저 퇴근했어.','함께 살기','돌려보내기'],
  rub:['하늘에서 지우개가',8,'끝에서부터 사라진다. 뭘 먼저 잡지?','집 붙잡기','식량 지키기'],
  doodle:['꾸깃이의 빈 얼굴',2,'나도 눈 그려 주면 안 돼?','얼굴 그리기','쫓아내기'],
  fusion:['어긋난 선 두 줄',6,'가만. 내 귀가 왜 네 머리에 있어?','선 잇기','선 풀기'],
  boss:['숲이 보낸 청구서',12,'발밑에서 커다란 소리가 들려.','힘 모으기','먹이 주기'],
  fold:['종이를 넘긴 너머',4,'뒤쪽에도 우리 집이 있어. 문이 반대야.','넘어가기','다시 접기']
 }
 const outcome=['행복한 마을','평화로운 공존','곧은털 제국','마지막 포식자','폐허에 남은 깃발','그림자 마을','빌린 얼굴들','하얀 여백','창조자를 본 숲','한 식탁의 기적']

const Models=(()=>{
 const sphere=new T.SphereGeometry(1,12,9),cube=new T.BoxGeometry(2,2,2),cone=new T.ConeGeometry(1,2,12)
 const mats=new Map()
 function add(g,c,x,y,z,w,h=w,d=w,shape=sphere){
  if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c}))
  let o=new T.Mesh(shape,mats.get(c));o.position.set(x,y,z);o.scale.set(w,h,d);g.add(o);return o
 }
 const dark=0x493039,cream=0xffefc4,honey=0xffbe3e,rose=0xe85954,timber=0xa66437,leaf=0x5da443,sea=0x48aaa8
 const actors3=['lion','bun','pig','lion','pig','pig','cat','crab','fruit','dog']
 function create(type){
  let o=lib[type]?rig(type):new T.Group()
  if(type==='oak'){let f=add(o.leaves,0x462b38,0,.94,1.52,.44,.38,.24);add(o.leaves,cream,0,.98,1.61,.403,.34,.226);o.eye=add(o.leaves,dark,0,1,1.81,.15,.221,.082);add(o.eye,0xffffff,-.2,.42,.72,.26,.22,.33)}
  if(type==='cottage')o.smoke=add(o,0xffefdf,.86,4,-.2,.21)
  if(type==='fire'){
   for(let j=0;j<9;j++)add(o,0x83665d,Math.cos(j*.698)*.81,.125,Math.sin(j*.698)*.81,.23,.2,.23)
   o.fire=add(o,0xff7b23,0,.621,0,.62,.85,.62,cone);add(o,honey,0,.35,.32,.33,.48,.31,cone)
  }
  if(type==='person'){
   add(o,sea,0,.82,0,.41,.576,.345);add(o,0xfcc399,0,1.611,0,.51,.515,.487)
   add(o,0x6a3831,0,1.928,-.102,.54,.34,.488);add(o,honey,0,2.06,0,.66,.078,.59);add(o,honey,0,2.131,0,.41,.25,.42)
   for(let r of [-1,1]){add(o,dark,r*.182,1.633,.46,.053);add(o,dark,r*.177,.21,0,.132,.211,.17)}
  }
  if(type==='bird'||type==='deer'||type==='wolf'||type==='boar'){
   let c=type==='bird'?0x4aa4ca:type==='wolf'?0x594c70:0xbe8050
   add(o,c,0,.691,0,.63,.588,.76);add(o,c,0,1.234,.48,.674,.605,.585)
   for(let r of [-1,1]){
    if(type!=='bird')add(o,c,r*.425,1.7,.35,.225,.33,.243,cone)
    if(type==='deer'){add(o,timber,r*.34,1.951,.317,.069,.36,.062);add(o,timber,r*.49,2,.317,.063,.235,.072).rotation.z=-r*.74}
    add(o,type==='wolf'?0xff8443:dark,r*.26,1.34,1.005,.078,.096,.06)
    add(o,c,r*.345,.245,0,.163,.24,.187)
    if(type==='bird')add(o,sea,r*.6,.823,0,.34,.099,.446)
   }
   add(o,type==='bird'?honey:cream,0,1.126,1.066,.279,.161,.178);if(type!=='bird')add(o,dark,0,1.176,1.225,.106)
  }
  if(type.startsWith('lot')){
   const k=Number(type.slice(3))
   if([0,1,4].includes(k)){
    add(o,timber,0,.085,0,.96,.12,.73,cube)
    for(let i=-1;i<=1;i++)for(let j of [-1,1]){
     add(o,leaf,i*.58,.31,j*.347,.299,k===0?.405:.21,.3);add(o,[rose,honey,0xffdbef,0,0xffb4cf][k],i*.58,k===0?.686:.552,j*.347,.162)
    }
   }else if(k===8||k===9){
    for(let j=-1;j<=1;j++)add(o,k===8?timber:0x9eaa9f,j*.67,k===8?.52:.055,0,.252,k===8?.57:.08,.239,cube)
    if(k===8)add(o,0x713b31,0,.71,.27,1,.122,.09,cube)
   }else if(k===10||k===5){
    add(o,k===10?timber:honey,0,.67,0,.771,.794,.752);add(o,k===10?sea:dark,0,k===10?1.255:.76,k===10?0:.735,k===10?.589:.159,.114,k===10?.563:.116)
   }else{
    let h=k===3?1.75:1
    for(let i of [-1,1])add(o,timber,i*.668,h/2,0,.101,h/2,.16,cube)
    if(k!==2)add(o,0xe2aa61,0,h*.56,0,.79,h*.56,.628,cube)
    add(o,k===3?sea:rose,0,h+.29,0,1.262,.62,1,cone)
    if(k===6){add(o,cream,0,.651,.64,.346,.102,.067,cube);add(o,cream,0,.651,.64,.117,.32,.067,cube)}
    else if(k!==2)add(o,dark,0,h*.65,.63,.243,.304,.076,cube)
   }
  }
  return o
 }
 const roofMeshes=new Map()
 function recolor(o,h){
  let col=roofs[h.color]||roofs[0]
  if(!roofMeshes.has(col)){
   let g=lib.cottage.base.clone(),c=g.attributes.color,p=g.attributes.position,ink=new T.Color(col)
   for(let k=0;k<c.count;k++){
    if(p.getY(k)<1.49||c.getX(k)<.38||c.getY(k)>.32||c.getZ(k)>.16)continue
    let f=.54+c.getX(k)*.53;c.setXYZ(k,ink.r*f,ink.g*f,ink.b*f)
   }
   roofMeshes.set(col,g)
  }
  o.base.children[0].geometry=roofMeshes.get(col)
 }
 function interior(i,h,canvas){
  const room=new T.Scene(),eye=new T.OrthographicCamera(-5.6,5.6,3,-3,.1,70)
  eye.position.set(4,7.6,16);eye.lookAt(0,1.28,0)
  const tint=roofs[h.color]||roofs[0]
  room.add(sun.clone(),sky.clone(),rim.clone())
  const box=(c,x,y,z,w,b,d)=>add(room,c,x,y,z,w,b,d,cube)
  box(0x976439,0,-.14,0,4.35,.13,2.42)
  for(let j=0;j<10;j++)box(j%2?0xf3c889:0xe3ab70,0,0,j*.48-2.16,4.31,.04,.229)
  box(cream,0,1.73,-2.385,4.31,1.74,.086);box(0xf2cb90,-4.26,1.72,0,.084,1.74,2.4)
  box(tint,0,3.46,-2.39,4.42,.08,.106);box(tint,-4.26,3.46,0,.106,.08,2.45)
  box(timber,2.18,2,-2.21,1.07,1.003,.072)
  for(let v of [-1,1])for(let w of [-1,1])box(0x9fdde5,2.18+v*.49,2+w*.449,-2.125,.442,.405,.051)
  add(room,tint,.26,.089,.34,1.97,.037,1.43)
  const a=create(by(i)?.kind||'lion');a.position.set(.12,.11,.78);a.rotation.y=.38;room.add(a)
  if(h.items.includes(0)){
   box(timber,-2.74,.279,.65,1.03,.23,1.39);box(tint,-2.74,.62,.65,1.018,.179,1.371);add(room,cream,-2.74,.885,-.16,.856,.15,.4)
   box(timber,-2.74,.669,-.792,1.05,.56,.085)
  }
  if(h.items.includes(1)){
   add(room,sea,-3.3,.43,-1.54,.354,.522,.341)
   for(let j=-1;j<=1;j++){add(room,leaf,-3.3+j*.182,1.046,-1.54,.028,.432,.042);add(room,j?rose:honey,-3.3+j*.28,1.55-Math.abs(j)*.174,-1.54,.19)}
  }
  if(h.items.includes(2)){
   box(timber,-1.75,2.999,-.27,.016,.56,.024);add(room,honey,-1.75,2.396,-.27,.39,.34,.372)
   let light=new T.PointLight(0xffab54,7,6);light.position.set(-1.75,2.19,-.22);room.add(light)
  }
  if(h.items.includes(3)){
   for(let v of [-1,1])for(let w of [-1,1])box(timber,2.75+v*.76,.48,.47+w*.54,.074,.47,.073)
   box(timber,2.75,.983,.47,1.024,.086,.764);add(room,cream,2.75,1.079,.47,.494,.068,.416)
   for(let k=-1;k<=1;k++)add(room,k?rose:honey,2.75+.238*k,1.234,.45,.154)
  }
  if(h.items.includes(4)){
   box(timber,-.624,2,-2.224,.762,.87,.061);box(0xfff9e3,-.624,2,-2.134,.68,.794,.036)
   let a=create(by(h.from??0)?.kind||'lion');a.position.set(-.624,1.33,-2.007);a.scale.set(.55,.55,.14);room.add(a)
  }
  renderer.setSize(840,450,false);renderer.render(room,eye)
  canvas.getContext('2d').drawImage(renderer.domElement,0,0,560,300);resize();draw(0)
 }


const roofs=['#d78d4d','#91b685','#ce7461','#ecbd62','#90b9ce','#9978a3','#67a69f','#4f91d0','#92b771','#cc868e']
function make(a){
 let k=a.facility
 if(k==null)return new T.Group()
 if(k<11)return create('lot'+k)
 let g=new T.Group(),box=(c,x,y,z,w,h,d)=>add(g,c,x,y,z,w,h,d,cube)
 if(k===11){add(g,0xa48d74,0,.4,0,.89,.59,.87);add(g,sea,0,.84,0,.62,.13,.61);for(let r of [-1,1])box(timber,r*.69,1,0,.08,.94,.08);box(dark,0,1.96,0,.91,.081,.107)}
 if(k===12)for(let j=-4;j<=4;j++)box(0xb6a287,j*.32,.12+.29*Math.cos(j*.37),0,.152,.116,.663)
 if(k===13){box(timber,0,.423,0,1,.423,.56);for(let r of [-1,1])box(dark,.91*r,1,0,.08,.88,.08);for(let r=-3;r<=3;r++){box(r%2?rose:cream,r*.31,1.85,0,.16,.109,.775);add(g,r%2?honey:leaf,r*.25,1,0,.16)}}
 if(k===14){add(g,timber,0,.41,0,1.28,.424,.634);add(g,0x60402e,0,.691,0,.946,.19,.512);box(dark,0,1.21,0,.045,.796,.045);box(cream,.411,1.559,0,.391,.417,.044)}
 if(k===15){box(timber,0,.682,0,.066,.681,.066);g.flare=add(g,0xffaf26,0,1.49,0,.27,.39,.27,cone)}
 if(k===16){box(cream,0,.79,0,1.21,.79,.861);add(g,sea,0,1.86,0,1.82,.858,1.79,cone);box(timber,0,.51,.88,.32,.578,.091);for(let r of [-1,1])box(honey,.77*r,1,.867,.2,.26,.11)}
 if(k===17){add(g,dark,0,.74,0,.882,.651,.809);add(g,0xd46039,0,1.194,0,.724,.126,.666);for(let r of [-1,1])box(timber,r*.87,.992,0,.206,.106,.092)}
 if(k===18){box(cream,0,1,0,.721,1,.683);add(g,rose,0,2.309,0,1.273,.719,1.182,cone);g.mill=new T.Group();g.mill.position.set(0,1.68,.82);g.add(g.mill);for(let r=0;r<4;r++){let q=r*PI/2;add(g.mill,timber,.73*Math.sin(q),.73*Math.cos(q),0,.152,.71,.054,cube).rotation.z=-q}add(g.mill,honey,0,0,.09,.19)}
 if(k===19)add(g,0x5fb1c8,0,.045,0,.94,.086,.72)
 if(k===20)for(let r=-1;r<=1;r++)add(g,0x7f929d,r*.276,.29,0,.372,.327,.399)
 if(k===21){box(timber,0,.7,0,.11,.74,.1);box(honey,.41,1.256,0,.446,.272,.045)}
 if(k===22){box(timber,0,.42,0,1.05,.13,.42);box(timber,0,.78,-.24,1.05,.34,.09);for(let r of [-1,1])box(dark,r*.82,.2,.12,.11,.4,.11)}
 if(k===23){box(dark,0,.72,0,.09,1.44,.09);g.flare=add(g,0xffd98a,0,1.58,0,.24,.3,.24);box(timber,0,1.86,0,.42,.09,.42)}
 return g
}
function mask(body,art){
 const map=new T.TextureLoader().load(art);map.colorSpace=T.SRGBColorSpace
 // Wrap the drawing around a curved, thick mask with its own rim.
 const g=new T.SphereGeometry(.74,36,20),pos=g.attributes.position,uv=g.attributes.uv
 for(let j=0;j<pos.count;j++)uv.setXY(j,.5+pos.getX(j)*.64,.5+pos.getY(j)*.64)
 let m=new T.Mesh(g,new T.MeshStandardMaterial({map}));m.scale.z=.34;m.position.set(0,.185,.54);body.head.add(m)
}
function finish(o,a){
 let b=o.body
 if(a.facility!=null)b.traverse(m=>{if(m.isMesh)m.castShadow=m.receiveShadow=true})
 if(a.kind==='cottage'){recolor(b,{color:a.color??0});o.feet=[-1,1].map(i=>add(b,timber,i*.82,.083,0,.292,.499,.314))}
 if(a.id==null)return
 if((a.visitor||a.raid)&&b.armL){b.armL.visible=b.armR.visible=false;if(b.earR)b.earR.visible=false}if(a.visitor){
  let person=create('person');b.base.visible=b.head.visible=b.left.visible=b.right.visible=false;if(b.ears)b.ears.visible=false;b.add(person)
 }
 if(a.raid){let wolf=create('wolf');b.base.visible=b.head.visible=b.left.visible=b.right.visible=false;b.add(wolf)}
 if(a.form===0)for(let r of [-1,1])add(b.head,cream,r*.299,1.154,0,.14,.547,.147)
 if(a.form===1){b.wings=[-1,1].map(r=>add(b,cream,.447*r,.908,-.226,.294,.537,.144))}
 if(a.form===2||a.boss){for(let r=-1;r<=1;r++)add(b.head,honey,r*.235,.964,.064,.186,.261,.18,cone);add(b.head,honey,0,.817,.06,.411,.122,.339)}
 if(a.echo)for(let r of [-1,1])add(b.head,0xf83d36,r*.161,.34,.447,.09)
 if(a.id<100000){
  b.load=add(b,0x965426,0,.647,-.331,.298,.297,.219);b.load.visible=false
  b.heart=add(b,rose,0,2.48,0,.117);b.heart.visible=false
 }
}
function animate(o,a,t){
 let b=o.body
 if(a.facility!=null){b.scale.y=clamp(1-((a.finish||0)-S.time)/6,.17,1);if(b.mill)b.mill.rotation.z=t*.97;if(b.flare)b.flare.scale.y=.4+Math.sin(t*11)*.08}
 if(o.feet){let u=a.walkUntil>S.time;o.feet.forEach((m,i)=>{m.visible=u;m.position.y=.21*Math.cos(t*11+i*PI)});b.position.y=u?.46+.18*Math.abs(Math.sin(t*11)):0}
 if(a.id==null)return
 if(b.wings)b.wings.forEach((v,i)=>v.rotation.z=(i?1:-1)*(.91+.37*Math.sin(t*11)))
 if(a.born!=null)o.scale.multiplyScalar(.54+.46*min(1,(S.time-a.born)/125))
 if(b.heart){b.heart.visible=a.love>S.time;b.heart.position.y=2.5+.19*Math.sin(t*6);b.load.visible=!!a.work}
 if(a.dance>S.time){b.position.y+=Math.abs(Math.sin(t*8))*.48;b.rotation.z=Math.sin(t*8)*.34}
 if(a.sleep>S.time)b.rotation.z=1.17
 if(a===me&&S.town.law===3)o.scale.multiplyScalar(1.57);if(a.boss)o.scale.multiplyScalar(1.48+.07*Math.sin(6*t))
 if(a.jaw>S.time){b.head.scale.y=1.43;b.rotation.x=-.24}
}
let season=-1
function weather(t,p){
 const k=Math.floor((date()-1)/5)%4
 if(k!==season){season=k;mat.color.set([0xffffff,0xdbffed,0xffc38c,0xcaddff][k])}
 if(k===3){sparks.material.color.set(0xffffff);sparks.position.y=2-((t*.76)%2);sparks.material.size=.13}else sparks.material.color.set(0xfff49e)
 if(S.town.law===7)sky.color.set(0x94aaed)
 if(S.town.flash>S.time)rim.intensity+=3
}
return {finish,make,mask,animate,weather,interior,recolor,roofs}
})()

let placing=null,dashEnd=0
const places=['베리 덤불','작은 텃밭','비 가림막','감시탑','꽃밭','꿀벌집','진료소','저장고','나무 울타리','돌길','빗물통','공동 우물','돌다리','노천 시장','나룻배','별빛 횃불','마을 회관','공동 부엌','풍차','작은 연못','바위','깃발','벤치','등불']
const cost=[1,2,3,4,1,3,4,3,1,1,2,3,5,4,4,2,7,4,6,1,1,1,2,3]
const decorApple=k=>[8,22,23].includes(k) // 울타리·벤치·등불은 사과로 꾸민다
const roles=['자율','채집','돌봄','경비','탐험','휴식'],furniture=['통나무 침대','꽃병','조개 등','식탁','친구 초상화']
const hybrids=['갈기토끼','날개피기','왕관피기'],parents=[[0,1],[1,2],[0,2]],seasons=['봄','여름','가을','겨울']
const residents=()=>S.folk.filter(a=>a.id<100000&&!a.visitor&&!a.raid&&!a.gone),neighbors=()=>residents().filter(a=>a!==me&&alive(a))
const pickText=(title,rows,actions=[])=>box(title,'<p>'+safe(rows.filter(Boolean).join('\n'))+'</p>',actions)
const note=t=>{log(t);save()}
function initTown(importOld){
 if(!S.town)sceneBeat=null
 if(!S.town){
 S.town={last:date(),nuts:8,star:2,law:0,quest:0,fire:80,stock:[2,2,3,1,2,1,1],seen:{},next:S.time+29,auto:true,wins:0,fx:.75,policy:0,projects:0,ledger:[],pledge:0,vol:.34,amb:.24,flags:[],cooked:0,sales:0,mail:[],clock:0,rumor:0}
 if(importOld)try{
 let v=JSON.parse(localStorage.getItem('duo.forest.village3')||localStorage.getItem('duo.forest.grove1')||'null')
 if(v?.team&&v.day){
 let t=S.town,stock=v.pages?.stock||v.page?.stock
 t.nuts=max(t.nuts,stock?.[9]||0);t.star=max(v.stars||0,t.star);S.wood=max(S.wood,stock?.[0]||0);me.bag=max(me.bag,v.berries||0)
 S.time=max(S.time,(v.day-1)*day+(v.t||0)*1.5);t.last=date();t.next=S.time+29;S.next=S.time+36
 for(let q of v.team){
 let a=q.i<3?by(q.i):q.i<6?fuse(q.i-3,true):by(q.i-3)
 if(!a)continue
 a.name=String(v.names?.[q.i]||a.name);a.pets=q.pets||0;a.games=q.games||0;a.trust=max(a.trust||0,Number(q.trust)||0)
 const h=v.pages?.plots?.[q.i]||v.page?.plots?.[q.i]
 if(h?.level===3&&!home(a)){let loc=vacant();if(loc)house(a,loc)}
 if(h&&home(a))Object.assign(home(a),{items:h.items||[],color:h.color||0})
 }
 for(let b of v.grove?.sites||[]){let p=vacant();if(p&&b.built&&places[b.type])install(b.type,p,true)}
 t.law=v.legends?.law||0;t.quest=min(5,v.lion?.chapter||0);t.wins=v.wins||0
 log('예전 마을의 기록을 이 숲으로 가져왔다. 집터는 새로 골랐다.',false)
 }
 }catch(e){console.warn(e)}
 }
 sceneBeat=S.town.pending||null;if(sceneBeat&&(!Number.isFinite(sceneBeat.at+sceneBeat.limit)||!situations[sceneBeat.k]||sceneBeat.k==='twin'&&!by(sceneBeat.fake)))sceneBeat=null;if(sceneBeat)sceneBeat.featured=false;bg.volume=S.town.vol
 document.body.classList.toggle('large',!!S.town.large)
 save()
}
function vacant(){
 for(let k=0;k<180;k++){let p={x:rand(-18,18),z:rand(-18,18)};if(clearPlot(p)&&dist(p,me)>4)return p}
}
function buildingRadius(a){return [4,9,12,19,21].includes(a.facility)?0:a.facility===16?1:.41}
function install(k,p,done=false){
 let item={kind:'lot'+k,facility:k,x:p.x,z:p.z,name:places[k],finish:S.time+(done?0:6),hp:100,ready:S.time+17,done}
 S.land.push(item);return item
}
function stopPlace(){placing=null;$('place').hidden=true}
function plan(k){
 if(k>=0&&decorApple(k)&&me.bag<cost[k])return hint('사과가 '+(cost[k]-me.bag)+'개 더 필요해.')
 if(k>=0&&!decorApple(k)&&S.wood<cost[k])return hint('나무가 '+(cost[k]-S.wood)+'개 더 필요해.')
 placing=k;$('place').hidden=false;$('place').textContent=(k===-2?'가위':k<0?'철거':places[k])+' · 땅을 눌러 배치 / 취소'
}
function placeAt(p){
 let k=placing;if(k==null)return
 let b=near(p,S.land.filter(q=>q.facility!=null))
 if(k===-2){
  let tree=near(p,S.land.filter(o=>['oak','pine','cap'].includes(o.kind)));if(!tree||dist(tree,p)>2.2)return hint('지울 나무나 버섯을 눌러 줘.')
  if(S.town.nuts<3)return hint('도토리가 세 알 필요해.')
  erase(tree);S.town.nuts-=3;stopPlace();note('숲 안쪽에 길을 냈다.');return
 }
 if(k<0){if(!b||dist(p,b)>1.65)return hint('철거할 시설 가까이를 눌러 줘.');return demolish(b)}
 if(blocked(p.x,p.z)||S.land.some(q=>dist(p,q)<(radius(q)||.27)+.91)||S.folk.some(a=>alive(a)&&dist(a,p)<1.02))return hint('여기엔 자리가 부족해. 옆 빈 땅을 눌러 봐.')
 if(decorApple(k)?me.bag<cost[k]:S.wood<cost[k])return stopPlace()
 if(k===1){if(!me.bag)return hint("사과가 하나 필요해.");me.bag--}if(decorApple(k))me.bag-=cost[k];else S.wood-=cost[k];install(k,p);stopPlace();note(places[k]+(decorApple(k)?'를 놓았다. 숲이 조금 우리 것이 됐다.':' 공사가 시작됐다.'))
}
function demolish(b){stopPlace();box(b.name+' 철거','<p>사용한 목재의 절반을 돌려받아.</p>',[['철거하기',()=>{S.wood+=Math.floor(cost[b.facility]/2);erase(b)}]])}
function construction(tab=0){
 let range=tab===0?[0,11]:tab===1?[11,19]:[19,24]
 box('건설 · 나무 '+S.wood,'<p>시설을 고르고 숲의 빈 땅을 눌러 줘. 공사 중인 곳에는 주민들이 찾아와.</p>',[['생활 시설',()=>construction()],['공동 사업',()=>construction(1)],['그림 도구',tools],...places.slice(...range).map((n,i)=>{let k=i+range[0];return [n+' · '+(decorApple(k)?'🍎':'나무 ')+cost[k],()=>plan(k)]}),['철거',()=>plan(-1)],['내 집과 밭',build]])
}
function produce(b){
 let k=b.facility,t=S.town
 if(k===0)me.bag+=2
 if(k===1)t.stock[0]+=2
 if(k===4)t.stock[3]++
 if(k===5)t.stock[1]+=has(4)?3:1
 if(k===10||k===11)t.stock[4]+=3
 if(k===14)S.fish++
 if(k===18)S.wood+=2
 if(k===19)t.stock[5]++
 if(k===20)t.stock[6]++
 b.ready=S.time+32
}
const has=k=>S.land.some(a=>a.facility===k&&a.done)
function facility(b){
 let k=b.facility,can=[0,1,4,5,10,11,14,18,19,20].includes(k)
 if(!b.done)return hint('공사 중이야. 잠깐만 기다려 줘.')
 let actions=[['수리 · 나무 1',()=>{if(S.wood){S.wood--;b.hp=100;hint('수리 완료!')}}],['철거',()=>demolish(b)]]
 if(can)actions.unshift(['수확',()=>{if(b.ready>S.time)return hint('아직 준비 중이야.');produce(b);hint('창고에 챙겨 뒀어.')}])
 if([2,6,22].includes(k))actions.unshift(['쉬기',()=>{me.hp=min(100,me.hp+30);me.food+=4;hint('한결 나아졌다.')}])
 if(k===13)actions.unshift(['교역',trade]);if(k===17)actions.unshift(['요리',kitchen]);if(k===16)actions.unshift(['회의',council])
 box(b.name,'<p>내구도 '+Math.ceil(b.hp)+(can?'　수확까지 '+max(0,Math.ceil(b.ready-S.time))+'초':'')+'</p>',actions)
}
function visitHome(h){if(dist(h,me)<4.5&&!Wild.inside())return Wild.enter(h);return homePanel(h)}
function homePanel(h){
 let a=by(h.owner)||me;h.items??=[];h.color??=0;h.open=2
 box(a.name+'의 집','<canvas id="room" width="560" height="300"></canvas><p>도토리 '+S.town.nuts+'개 · 가구 한 개에 두 알</p>',[
 [Wild.inside()?"방으로 돌아가기":"직접 들어가기",()=>Wild.enter(h)],...furniture.map((n,i)=>[h.items.includes(i)?'✓ '+n:n,()=>{if(!h.items.includes(i)&&S.town.nuts>=2){S.town.nuts-=2;h.items.push(i);h.from=0;memory (a,'집들이 선물을 받았다.',4)}if(Wild.inside())Wild.enter(h);visitHome(h)}]),
 ['지붕 색 바꾸기',()=>{h.color=(h.color+1)%Models.roofs.length;remove(h);visitHome(h)}],
 ['집터 옮기기',()=>{let p={x:me.x+Math.sin(me.dir)*3,z:me.z+Math.cos(me.dir)*3};if(clearPlot(p))Object.assign(h,p);else hint('앞쪽에 더 넓은 땅이 필요해.')}],
 ['현관으로',()=>Wild.inside()?Wild.exit():walkTo(h)],a===me?['잠자기',Wild.sleep]:['찬장 뒤지기',()=>{if(a.bag){a.bag--;me.bag++;memory(a,'우리 집 찬장을 털었다.',-25);a.mad=10;note('문 뒤에서 발소리가 났다.')}}]])
 Models.interior(a.id,h,$('room'))
}
function walkTo(b){if(!b||!Number.isFinite(b.x+b.z))return hint('대상을 다시 골라 줘.');if(Wild.inside())Wild.exit();watch=false;auto={x:b.x,z:b.z,until:S.time+10};hint('가까이 가면 행동 버튼을 눌러 줘.')}
function commons(){
 let t=S.town
 box('우리 마을　·　'+seasons[Math.floor((date()-1)/5)%4],'<p>주민 '+residents().length+'명　도토리 '+t.nuts+'　별씨 '+t.star+'　불씨 '+Math.floor(t.fire)+'%</p><small>가까운 소식</small><p>'+safe(S.events[0]||'숲이 조용히 눈을 떴다.')+'</p>',[
 ['숲의 생활',R2.hub],['행동',Wild.actions],['사건 조사',Wild.cases],['원정 지도',Wild.atlas],['아내의 신 모드',Wild.god],['주민',roster],['건설',()=>construction()],['운영',council],['교역',trade],['기록',book],['집 꾸미기',homes],['마을 일감',tasks],['밭과 부엌',kitchen],['그림 도구',()=>construction(2)],['도감 · 합성',catalog],['숲의 사건',episodes],['소문 · 신문',press],['지도',mapPanel],['마을 과제',charter],['세력',guilds],['사자의 일기',quest],['새 괴물 그리기',draft] ,['촬영',reels],['음악과 자막',settings],['처음부터',resetAsk]])
}
function roster(){pickText('주민 · 하고 있는 일',[],residents().map(a=>[a.name+'　'+(a.caught?'실종':a.work||a.role||'자율'),()=>social(a)]))}
function homes(){let list=S.land.filter(a=>a.kind==='cottage');pickText('집과 가구',[],[...list.map(h=>[(by(h.owner)?.name||'빈집')+'의 집',()=>visitHome(h)]),['건설',build]])}
function social(a){
 if(a.caught)return pickText('실종된 주민',[a.name+'의 마지막 목격자가 '+by(a.caught)?.name+'을 봤대.'],[['구하러 가기',()=>walkTo(by(a.caught))]])
 let desc=a.born==null?'':S.time-a.born<125?'자라는 중':'다 자랐어요'
 box(a.name+'　'+desc,strip(max(0,names.indexOf(a.kind)),a.role||'자율',a.mem[0]||'오늘은 어디까지 가 볼까?')+'<p>체력 '+Math.ceil(a.hp)+'　포만 '+Math.ceil(a.food)+'　친밀 '+a.trust+'<br>쓰다듬기 '+(a.pets||0)+'　놀이 '+(a.games||0)+'</p>',[
 ['속마음과 기억',()=>Wild.profile(a)],['쓰다듬기',()=>{a.pets=(a.pets||0)+1;memory(a,'가만히 머리를 쓰다듬어 줬다.',4);a.love=S.time+3;say(a,'한 번만 더. 딱 한 번!')}],
 ['열매 주기',()=>{if(!me.bag)return hint('사과가 없어.');me.bag--;recover(a);a.trust+=8;a.fed=true}],
 ['친구 맺기',()=>friends(a)],['함께 놀기',()=>games(a)],['대결',()=>duel(a)],['특기',()=>skill(a)],['역할 배정',()=>pickText(a.name+'의 일',[],roles.map(r=>[r,()=>{a.role=r;a.wait=0;note(a.name+' · '+r)}]))],
 ['이름과 성격',()=>edit(a)],['찾아가기',()=>walkTo(a)],['따라 보기',()=>{watch=true;watchId=a.id}],['주민 목록',roster]])
}
function edit(a){box('이름과 성격','<input id="nick" maxlength="12" value="'+safe(a.name)+'"><select id="nature">'+[...new Set([a.job,...jobs.slice(1,8)])].map(s=>'<option>'+safe(s)+'</option>').join('')+'</select>',[['저장',()=>{a.name=$('nick').value.trim()||a.name;a.job=$('nature').value}]])}
function friends(a){pickText('친구 맺기',['사과 두 알을 둘이 나눠 먹어요.'],residents().filter(b=>a!==b&&alive(b)).map(b=>[b.name,()=>{if(me.bag<2)return hint('사과 두 알이 필요해.');me.bag-=2;a.ally=b.id;b.ally=a.id;a.love=b.love=S.time+4;recover(a);recover(b);memory(a,b.name+'과 친구가 됐다.',10);note(a.name+' ♥ '+b.name)}]))}
function games(a){pickText('함께 놀기',[],['숨바꼭질','술래잡기','춤 대결','노래','소풍','종이비행기','사과 던지기','꼬리 잡기'].map((n,i)=>[n,()=>{a.games=(a.games||0)+1;a.trust+=3;me.dance=a.dance=S.time+4;a.playAt=S.time+6;a.game=i;burst(a,0xffabbe);say(a,pick(['이번엔 내 차례야!','또 하자!','내가 이긴 거 맞지?']));note(a.name+' · '+n)}]))}
function duel(a){if(a===me)a=neighbors()[0];if(!a)return hint('상대가 없어.');box('한판 승부',strip(names.indexOf(a.kind),a.name,'가위바위보처럼 한 번에 결정하자!'),['앞발','막기','돌진'].map((n,i)=>[n,()=>{let r=Math.floor(rand(0,3));let won=(i+1)%3===r;me.swing=a.swing=.36;burst(a,0xffed8c);a.games=(a.games||0)+1;if(won){S.town.nuts+=2;S.town.wins++}else if(i!==r)me.food=max(0,me.food-5);note(i===r?'동점! 다시 붙자.':won?'사자 승리! 도토리 두 알.':a.name+' 승리! 다음엔 이겨 주지.')}]))}
function skill(a){if(a.power>S.time)return hint('잠깐 숨을 고르는 중이야.');a.power=S.time+18;a.dance=S.time+2
 let t=S.town
 let actions=[()=>t.fire=100,()=>me.bag+=2,()=>t.star++,()=>S.fish++,()=>{for(let b of neighbors())b.food=min(100,b.food+9)},()=>t.stock[0]+=3,()=>t.nuts+=2];(actions[a.id]||(()=>t.star++))();burst(a,0xffd751);note(a.name+' · '+(['어흥 응원','열매 수집','별씨 발굴','물고기 클럽','푸딩 잔치','과일 따기','도토리 찾기'][a.id]||'별씨 발굴'))}
function fuse(i,imported=false){
 let t=S.town,[a,b]=parents[i].map(by)
 if(t.flags.includes(i))return
 if(!imported&&(!alive(a)||!alive(b)||t.star<2||date()<[3,6,9][i]||a.ally!==b.id&&b.ally!==a.id))return hint('날짜와 우정, 별씨 두 개를 확인해 줘.')
 if(!imported)t.star-=2
 t.flags.push(i);let c=spawn(i===0?0:2,{form:i,born:S.time,name:hybrids[i],job:'보호',trust:26})
 c.x=me.x+1.35;c.z=me.z;R2.inherit(c,a,b);burst(c,0xffeaba);say(c,'안녕, 내가 좀 늦었지?');return c
}
function catalog(){
 let t=S.town
 pickText('숲 도감 · 별씨 '+t.star,parents.map(([a,b],i)=>[3,6,9][i]+'일 · '+by(a).name+' + '+by(b).name+' → '+hybrids[i]+(t.flags.includes(i)?' ✓':'')),[['유전자 조합',R2.genes],['자동 합성 '+(t.auto?'끄기':'켜기'),()=>{t.auto=!t.auto;catalog()}],...hybrids.map((n,i)=>[n+' 합성',()=>fuse(i)]),...residents().map(a=>[a.name,()=>social(a)])])
}
function tasks(){
 let t=S.town
 pickText('마을 일감',['동료를 모아 함께 일하면 도토리 세 알과 재료를 얻어.',t.task?'진행 중 · '+t.task.name:'', '마을 과제 · '+(t.projects+1)+'번째 협동 작업'],['거대 당근','꿀벌 작전','통나무 나르기','왕물고기 낚시','마을 잔치','마을 순찰'].map((n,i)=>[n,()=>{
 if(t.task)return hint('다른 일을 마친 다음 시작하자.')
 let crew=neighbors().slice(0,2);if(!crew.length)return hint('동료가 필요해.')
 t.task={name:n,i,crew:crew.map(a=>a.id),end:S.time+10};for(let a of crew){a.wait=0;say(a,'내가 이쪽 들게!')}note(n+' 시작')
 }]))
}
function jobAI(a,dt){if(a.battle&&a.rival!=null)return false;
 const t=S.town,k=t.task
 if(sceneBeat?.featured&&a!==me&&S.time-sceneBeat.at<sceneBeat.limit){
  if([sceneBeat.b,sceneBeat.fake,sceneBeat.k==='hunt'?4:-1].includes(a.id)&&!a.raid){a.work='';return true}
  if(!a.raid&&dist(a,me)<4.6){a.work='';a.speech=0;move(a,a.x-me.x,a.z-me.z,3.6,dt);return true}
 }
 if(a.visitor){a.dir=Math.atan2(me.x-a.x,me.z-a.z);return true}
 if(a.raid&&Wild.hidden(a,me))return true;if(a.raid){let d=dist(a,me);if(d>1.39)move(a,me.x-a.x,me.z-a.z,a.boss?1.42:2.05,dt);else if(!a.cd&&!S.dead){damage(me,a.boss?16:8,a);a.cd=1.88;a.swing=.3}return true}
 if(a.id>=100000)return false
 a.work=''
 if(a.mad>0||a.food<25)return false
 if(a.rally>S.time&&a.id!==t.leader&&by(t.leader)&&alive(by(t.leader))){let l=by(t.leader);a.work='집결';if(dist(a,l)>2)move(a,l.x-a.x,l.z-a.z,2.2,dt);return true}
 if(a.playAt>S.time){
  a.work='놀이 중'
  let k=a.game;let u=S.time*2+a.id
  if([0,1,5,7].includes(k))move(a,(k===0?a.x-me.x:me.x-a.x)+Math.sin(u)*2,me.z-a.z+Math.cos(u)*2,2.8,dt)
  else if(k===4)a.food=min(100,a.food+dt*4);else a.dance=S.time+.1
  return true
 }
 let b=near(a,S.land.filter(o=>o.facility!=null&&!o.done))
 if(k?.crew?.includes(a.id)){a.work=k.name;if(dist(a,me)>1.85)move(a,me.x-a.x,me.z-a.z,2.5,dt);else a.dance=S.time+.22;return true}
 if(b&&dist(a,b)<8){a.work='공사 중';if(dist(a,b)>1.53)move(a,b.x-a.x,b.z-a.z,2,dt);else {a.swing=.24;b.finish-=dt*.62}return true}
 if(a.role==='휴식'){a.sleep=S.time+.22;a.hp=min(70,a.hp+dt);return true}
 if(a.role==='경비'){let w=near(a,neighbors().filter(q=>q.mad>0).concat(S.folk.filter(q=>q.raid&&alive(q))))
 if(w){if(dist(a,w)>1.66)move(a,w.x-a.x,w.z-a.z,2.4,dt);else if(!a.cd){damage(w,14,a);a.cd=1.35}return true}}
 if(a.jobAt>S.time)return false
 if(a.role==='채집'||a.role==='탐험'){a.jobAt=S.time+24;if(a.role==='채집'){S.wood++;me.bag++}else t.star++;say(a,'이거 가져왔어!')}
 if(a.role==='돌봄'){let b=residents().find(q=>q.hp<45);if(b){b.hp+=15;a.jobAt=S.time+18;say(a,'괜찮아?')}}
 return false
}
function townStep(dt){
 const t=S.town
 if(!t||S.dead)return
 if(t.last!==date()){
  if(date()===2&&!S.folk.some(a=>a.visitor)&&t.law!==5)spawn(7,{visitor:true,name:'도토리 상인'})
  if(date()%3===0&&t.law!==5&&!S.folk.some(a=>a.raid&&alive(a)))raid()
  if(t.law===2)for(let a of neighbors())if(a.job==='사기'){a.job='친구';a.trust+=10}
  if(t.law===4)for(let a of neighbors()){a.role=pick(roles);a.jobAt=0}
  if(t.law===5)me.food=max(0,me.food-10)
  if(t.law===7)S.weather='fog'
  t.last=date();t.mail.unshift(date()+'일 · '+pick(['오늘은 꿀을 사 가고 싶어요.','연못에 그림자가 하나 더 늘었어.','밤에 우리 집이 또 걸어갔어.']))
  t.mail.length=min(12,t.mail.length);if(t.law===1)me.bag=Math.floor(me.bag*.68)
  if(t.law===6)t.nuts+=12
  if(t.policy===1)me.bag+=2;if(t.policy===2)S.wood+=2;if(t.policy===3)neighbors().forEach(a=>a.hp=min(70,a.hp+15))
  if(date()%30===0)log('서른 날의 연감 · '+residents().length+'명, 승리 '+t.wins+'번, 협동 '+t.projects+'번')
 }
 if(t.auto){parents.forEach(([a,b],i)=>{if(!t.flags.includes(i)&&date()>=[3,6,9][i]&&S.time%day>25&&alive(by(a))&&alive(by(b))){by(a).ally=b;by(b).ally=a;t.star=max(t.star,2);fuse(i)}})}
 t.fire=max(0,t.fire-dt*(S.weather==='rain'?.42:.18));if(t.fire<=0&&S.wood){S.wood--;t.fire=65;log('장작 하나로 모닥불을 다시 살렸다.',false)}
 if(t.task&&t.task.end<=S.time){
 let k=t.task;t.task=null;t.nuts+=3;t.projects++
 if(k.i===2)S.wood+=5;else if(k.i===3)S.fish+=3;else if(k.i<2)t.stock[k.i]+=4;else residents().forEach(a=>{a.food=min(100,a.food+19);a.love=S.time+2})
 note(k.name+' 완료! 도토리 세 알을 받았다.')
 }
 for(let b of S.land){
 if(b.walkUntil>S.time){let x=b.x+dt*1.65*Math.cos(b.walkUntil),z=b.z+dt*1.65*Math.sin(b.walkUntil);if(!blocked(x,z,b)&&dist({x,z},me)>radius(b)+.45&&!S.land.some(o=>o!==b&&radius(o)>0&&dist(o,{x,z})<radius(o)+radius(b)+.2)){b.x=x;b.z=z}}
 if(b.facility==null)continue
 if(!b.done&&b.finish<=S.time){b.done=true;t.nuts++;log(b.name+' 완공!',false)}
 if(!b.done||b.ready>S.time||b.hp<=0)continue
 if([9,12].includes(b.facility)&&dist(b,me)<1.5)dashEnd=S.time+.38
 let k=b.facility
 if(k===3||k===8){
 let enemy=near(b,S.folk.filter(a=>alive(a)&&(a.raid||a.mad>0)))
 if(enemy&&dist(b,enemy)<(k===3?8:2)){damage(enemy,12,me);enemy.stun=.62;b.hp-=4;b.ready=S.time+2}
 }
 if(k===6||k===2||k===4||k===15){for(let a of residents())if(dist(a,b)<4){a.hp=min(a===me?100:70,a.hp+4);a.food=min(100,a.food+2)}b.ready=S.time+5}
 if(k===7||k===16||k===5||k===10||k===11){if(k===7)me.bag++;else if(k===16)t.nuts++;else produce(b);b.ready=S.time+35}
 }
 if(t.next<=S.time&&!sceneBeat&&!movie&&!Wild.inside()){t.next=S.time+rand(42,69);let n=pick(Object.keys(situations).filter(k=>situations[k][1]<=date()&&eligible(k)));if(n)beginScene(n)}
 sceneStep(dt)
}
function kitchen(){
 let t=S.town
 pickText('밭과 부엌',['당근 '+t.stock[0]+' · 꿀 '+t.stock[1]+' · 버섯 '+t.stock[2]+' · 꽃 '+t.stock[3]+' · 물 '+t.stock[4],'요리 '+t.cooked+'번'],[...['생선구이','당근 수프','꿀 케이크','버섯전골','꽃차'].map((n,i)=>[n,()=>{
 if(i===0?!S.fish:!t.stock[i-1])return hint('재료가 부족해. 장터를 찾아가자.')
 if(i)t.stock[i-1]--;else S.fish--;t.cooked++;recover()
 if(has(17))neighbors().forEach(a=>recover(a));note(n+' 완성!')
 }]),['씨앗 심기',()=>{if(!me.bag)return hint('사과가 필요해.');if(S.wood>=2)plan(1);else hint("나무 두 개가 필요해.")}],['물 주기',()=>{if(!t.stock[4])return hint('물이 없어.');t.stock[4]--;for(let b of S.land)if(b.kind==='plot'||b.facility===1)b.ready=0;hint('수확할 수 있어.')}],['장터',trade]])
}
function trade(){
 let t=S.town,n=['당근','벌꿀','버섯','꽃','물','조개','돌'],p=has(13)?1:2
 pickText('교역 · 도토리 '+t.nuts,['주문 · '+n[date()%7]+' 두 개를 보내면 도토리 일곱 알','거래 '+t.sales+'회'],[
 ['주문 납품',()=>{let k=date()%7;if(t.stock[k]<2||t.delivered===date())return hint('수량이 모자라거나 이미 보냈어.');t.stock[k]-=2;t.nuts+=7;t.delivered=date();t.sales++;trade()}],
 ['사과 팔기',()=>{if(me.bag){me.bag--;t.nuts++;t.sales++}trade()}],['생선 팔기',()=>{if(S.fish){S.fish--;t.nuts+=3;t.sales++}trade()}],['나무 구매',()=>{if(t.nuts){t.nuts--;S.wood++}trade()}],['별씨 구매 · 3',()=>{if(t.nuts>=3){t.nuts-=3;t.star++}trade()}],...n.map((s,i)=>[s+' 구매 · '+p,()=>{if(t.nuts>=p){t.nuts-=p;t.stock[i]++;t.sales++}trade()}])])
}
function council(){let t=S.town
 pickText('회의와 운영',['오늘의 규칙 · '+laws[t.law],'날마다 적용할 정책을 골라 줘.'],[...['자율','식량 비축','목재 비축','서로 돌보기'].map((r,i)=>[(t.policy===i?'✓ ':'')+r,()=>{t.policy=i;council()}]),['세계 규칙',()=>pickText('나만의 규칙',[],laws.map((n,i)=>[n,()=>{t.law=i;note(n+' 규칙이 시작됐다.')}]))],['일감',tasks],['역할 배정',roster],['세력 회의',()=>beginScene('vote')]])}
function press(){pickText('마을 신문 · 소문',[...S.town.mail,...S.events.slice(0,14)],[['지난 대화',()=>pickText('대화 기록',S.lines||[])],['연감 저장',()=>download('마을연감.txt',new Blob([[date()+'일 기록',...S.events,...(S.lines||[])].join('\n')],{type:'text/plain'}))]])}
function settings(){
 box('음악과 화면','<p>배경 음악</p><input id="volume" type="range" min="0" max="1" step=".05" value="'+S.town.vol+'"><p>효과음</p><input id="fx" type="range" min="0" max="1" step=".05" value="'+S.town.fx+'">',[[sound?'음악 끄기':'음악 켜기',music],['자막 크기',()=>{S.town.large=document.body.classList.toggle('large')}],['자막 표시 전환',()=>{S.town.hide=!S.town.hide}],['속도 ×'+speed,switchSpeed],[['풍경 효과 끄기','풍경 효과 켜기'][ForestTech.enabled()?0:1],()=>{ForestTech.toggle();settings()}],['화면 저장',snapshot]])
 $('volume').oninput=e=>bg.volume=S.town.vol=+e.target.value;$('fx').oninput=e=>S.town.fx=+e.target.value
}
function tools(){
  pickText('숲에 그리기',['도구를 선택하고 원하는 자리를 눌러 줘. 가위로 나무를 지우면 도토리 세 알이 들어.'],[['연필 · 돌길',()=>plan(9)],['물감 · 연못',()=>plan(19)],['스티커 · 꽃밭',()=>plan(4)],['깃발',()=>plan(21)],['색연필 · 지붕',homes],['가위',()=>plan(-2)],['얼굴 그리기',draft]])
 }
 function charter(){
  let t=S.town,steps=[['첫 텃밭',has(1)||S.land.some(a=>a.kind==='plot'&&a.owner===0)],['협동 일감',t.projects>0],['첫 요리',t.cooked>0],['교역 한 번',t.sales>0],['나의 집',!!home(me)],['마을 회관',has(16)],['새 식구',t.flags.length>0],['숲의 파수꾼',t.wins>0]]
  let step=steps[t.pledge]
  pickText('마을 과제',steps.map(([s,ok],i)=>(i<t.pledge?'✓ ':ok?'완료 · ':'○ ')+s),step?[[step[0]+' 보상 받기',()=>{if(!step[1])return hint('아직 과제가 남았어.');t.pledge++;t.nuts+=4;t.star++;note('도토리 네 알과 별씨 하나를 받았다.')}]]:[['기념사진',snapshot]])
 }
 function guilds(){return Wild.factions(legacyGuilds)} function legacyGuilds(){
  let t=S.town,l=by(t.leader)||me
  pickText('숲의 세력',['대표 · '+l.name,'충돌 '+(t.wars||0)+'회',...neighbors().map(a=>a.name+' · '+(guild[a.id]||'떠돌이')+(by(a.ally)?' · 동맹 '+by(a.ally).name:''))],[['대표 선출',()=>beginScene('vote')],['다 같이 모이기',()=>{t.leader=l.id;for(let a of neighbors())a.rally=S.time+10}],['휴전 제안',()=>beginScene('truce')],['도토리 전쟁',()=>beginScene('war')]])
 }
 function mapPanel(){return Wild.atlas(legacyMap)} function legacyMap(){
 box('전체 지도','<canvas id="mini" width="420" height="420"></canvas><p>금색은 사자, 흰색은 이웃, 붉은색은 위험. 지도를 누르면 그쪽으로 걸어가.</p>',[['주민 따라가기',nextWatch],['내 집',()=>home(me)?walkTo(home(me)):build()]])
 let c=$('mini'),g=c.getContext('2d');g.fillStyle='#749969';g.fillRect(0,0,420,420)
 for(let a of [pond,...S.land,...S.folk,me]){if(a.gone)continue;g.beginPath();g.arc(210+a.x*10,210+a.z*10,a===pond?35:a===me?8:a.id!=null?5:a.kind==='cottage'?8:4,0,TAU);g.fillStyle=a===me?'gold':a===pond?'#71ceee':a.id!=null?a.raid||a.job==='포식'?'red':'white':a.kind==='cottage'?'#884736':'#476746';g.fill()}
 c.onclick=e=>{let r=c.getBoundingClientRect();close();walkTo({x:(e.clientX-r.left)/r.width*42-21,z:(e.clientY-r.top)/r.height*42-21})}
}
function townHud(){ if(!S.town)return;$('tags').hidden=!!S.town.hide;$('clock').textContent+=' · '+seasons[Math.floor((date()-1)/5)%4]}


let sceneBeat=null
const eligible=k=>k==='rescue'?S.folk.some(a=>a.caught):k==='ghost'?S.folk.some(a=>a.gone&&a.id>0&&a.id<100000):k==='house'?S.land.some(a=>a.kind==='cottage'):k==='twin'?alive(by(1)):k==='hunt'?alive(by(4))&&neighbors().some(a=>a.id!==4):true
function episodes(){
 pickText('사건 수첩',['자동으로 일어나는 사건을 기다리거나 직접 골라 봐.',sceneBeat?'진행 중 · '+sceneBeat.title:''],[...(sceneBeat?[['선택하기',decide]]:[]),...Object.entries(situations).map(([k,v])=>[(S.town.seen[k]?'✓ ':'')+v[0]+' · '+v[1]+'일',()=>date()>=v[1]&&eligible(k)?beginScene(k):hint('날짜나 주민 조건이 아직 맞지 않아.')])])
}
function positionFriend(a,x,z){if(!a||a===me)return;for(let i=0;i<18;i++){let u=me.x+x+Math.sin(i*1.7)*i*.32,v=me.z+z+Math.cos(i*1.7)*i*.32;if(!blocked(u,v,a)&&(!radius(a)||dist({x:u,z:v},me)>radius(a)+.55)){a.x=u;a.z=v;break}}a.inside=a.wait=0;a.speech=0;a.dir=0}
function raid(boss=false){
 let a=spawn(9,{name:boss?pick(bosses):'잉크 늑대',job:'포식',raid:true,boss,hp:boss?148:54,food:0});positionFriend(a,2,-4);return a
}
function beginScene(k,feature=false){if(R2.paused())return;
 if(Wild.inside())return
 if(sceneBeat)return decide()
 if(!eligible(k))return hint('함께할 주민이 필요해.')
 let [title,,line]=situations[k],b=pick(neighbors())||me
 if(!feature)R2.reel(title,b);let e=sceneBeat={k,title,line,b:b.id,at:S.time,limit:feature?9:14,featured:feature,answer:Math.random()<.5?0:1}
 if(feature){
  watch=false;angle=0;speed=1;zoom=1;startFilm(title)
  for(let a of S.folk)if(a!==me&&alive(a)&&dist(a,me)<4){
   a.speech=0;a.work='';a.wait=0
   a.until=S.time+8;a.dest={x:a.x>me.x?18:-18,z:me.z-7}
  }
 }
 if(k==='twin'){
 let rabbit=by(1),fake=spawn(1,{name:rabbit.name,echo:true,job:'흉내쟁이',copied:true})
 e.fake=fake.id;positionFriend(rabbit,e.answer?1.22:-1.22,-2);positionFriend(fake,e.answer?-1.22:1.22,-2)
 rabbit.wait=fake.wait=e.limit;fake.dir=rabbit.dir=0;e.b=1;e.line='둘 중 하나는 가짜다. 눈을 잘 봐!'
 }
 if(k==='house'){
 let h=near(me,S.land.filter(a=>a.kind==='cottage'));e.owner=h.owner;positionFriend(h,0,-3.7);h.walkUntil=S.time+e.limit;e.line='잠깐, 집이 도망가고 있어!'
 }
 if(k==='hunt'){
 let crab=by(4),victim=neighbors().find(a=>a!==crab)
 positionFriend(crab,-1,-2);positionFriend(victim,1,-2);e.b=victim.id;crab.jaw=S.time+e.limit;crab.wait=victim.wait=e.limit;e.line='푸딩한테 이빨이 왜 있어?'
 }
 if(k==='boss'){let w=raid(true);e.b=w.id;e.line=w.name+' 등장!'}
 if(k==='race'){let group=neighbors().slice(0,2);for(let [i,a] of group.entries()){positionFriend(a,i?1:-1,-1);a.wait=0;a.playAt=S.time+5;a.game=1}}
 if(k==='shade'){let q=spawn(0,{echo:true,tint:'#523865',name:'어제의 나',job:'따라쟁이'});e.b=q.id;positionFriend(q,1.42,-2)}
 if(k==='war'){let f=neighbors().slice(0,4);for(let [i,a] of f.entries()){if(f.length>1)a.rival=f[(i+1)%f.length].id;a.wait=0}}
 if(k==='doodle')e.b=spawn(7,{name:'꾸깃이'}).id
 S.town.flash=S.time+.23;beep(110);log(title+' · '+e.line);sceneStep(0)
}
function decide(){
 if(!sceneBeat)return
 let e=sceneBeat,v=situations[e.k]
 pickText(e.title,[e.line],[[v[3],()=>resolveScene(0)],[v[4],()=>resolveScene(1)]])
}
function resolveScene(n){
 let e=sceneBeat;if(!e)return
 let t=S.town,b=by(e.b)||me,yes=n===0,txt='',alt=false
 switch(e.k){
 case 'twin':{
  let a=by(e.fake);if(!a||!by(1)){txt='쌍둥이의 흔적이 사라졌다.';break}by(1).wait=0;a.wait=0
  if(n===e.answer){a.gone=true;by(1).dance=S.time+2;t.nuts+=4;txt='빨간 눈이 깜빡이더니 가짜가 사라졌다.'}
  else{a.name='가짜 토끼';a.job='도둑';a.dance=S.time+2;a.bag+=me.bag;me.bag=0;txt='가짜한테 사과를 전부 줘 버렸다!'}break}
 case 'hunt':{
  let crab=by(4);crab.wait=b.wait=0;crab.jaw=S.time+.5
  if(yes){memory(b,'푸게한테서 날 구했다.',30);b.dance=S.time+2;txt='종소리에 푸게가 입을 벌렸다. 살았다!'}
  else if(b!==me){b.caught=4;b.inside=9999;crab.food=100;txt=b.name+'이 삼켜졌다. 푸게에게서 꺼내야 해!'}break}
 case 'rescue':{let a=S.folk.find(q=>q.caught);if(a&&yes&&by(a.caught))free(by(a.caught));txt=yes?'다시 햇빛을 봤다.':'배 속에서 노랫소리가 난다.';break}
 case 'ghost':{let a=S.folk.find(q=>q.gone&&q.id>0&&q.id<100000);if(a&&yes){a.gone=false;a.hp=44;a.food=52;a.raid=false;a.boss=false;positionFriend(a,1,1);txt=a.name+'의 발자국이 돌아왔다.'}else{t.star++;txt='별씨 하나가 남았다.'}break}
 case 'house':{let h=S.land.find(a=>a.kind==='cottage'&&a.owner===e.owner);if(h){h.walkUntil=yes?S.time+4:0;if(yes)t.nuts+=3}txt=yes?'발자국에 도토리가 떨어져 있다.':'집이 발을 쏙 집어넣었다.';break}
 case 'theft':case 'spy':if(yes){t.nuts+=2;txt=b.name+'의 가방에서 증거가 나왔다.'}else{memory(b,'내 비밀을 지켰다.',20);txt='우리 둘만의 비밀이 생겼다.'}break
 case 'race':if(n===e.answer){t.nuts+=5;txt='간발의 차로 이겼다!'}else{txt='결승선 앞에서 발이 꼬였다.';me.food=max(0,me.food-4)}break
 case 'treasure':case 'truce':if(yes){if(e.k==='truce')for(let a of neighbors()){delete a.rival;a.mad=0;}memory(b,'도시락을 나눴다.',18);b.mad=0;b.ally=0;t.nuts+=2;txt='반씩 나누고 한편이 됐다.'}else{t.nuts+=4;b.mad=9;txt='혼자 챙기는 걸 들켰다.'}break
 case 'outsider':if(yes)spawn(7,{visitor:true,name:'떠돌이 상인'});else t.star++;txt=yes?'상인이 찾아왔다.':'발밑에 별씨가 떨어졌다.';break
 case 'plague':if(yes){t.flash=S.time+1;b.hp+=8;txt='그림자가 제자리를 찾았다.'}else{raid();txt='그림자 속에 늑대가 숨어 있었다.'}break
 case 'vote':case 'coup':t.policy=yes?1:2;t.leader=b.id;t.nuts+=yes?0:6;txt=b.name+' 대표가 '+(yes?'나눔':'목재 비축')+'을 선언했다.';break
 case 'war':for(let q of neighbors()){q.mad=yes?0:10;if(yes)delete q.rival}t.wars=(t.wars||0)+1;txt=yes?'울타리 너머 악수를 했다.':'숲이 두 편으로 갈라졌다.';if(!yes)raid();break
 case 'shade':if(yes)b.party=true;else if(b!==me)b.gone=true;txt=yes?'그림자가 식구가 됐다.':'노을이 그림자를 데려갔다.';break
 case 'rub':if(yes)me.bag=Math.floor(me.bag/2);else{let h=home(me);if(h)erase(h)}txt=yes?'사과 절반이 사라졌다.':'사과는 무사하다.';break
 case 'doodle':if(yes)alt=true;else if(b!==me)b.gone=true;txt=yes?'어떤 얼굴로 그려 줄까?':'종이 끝으로 달아났다.';break
 case 'fusion':if(yes){t.star+=2;t.auto=true}else t.auto=false;txt=yes?'별씨 두 알이 남았다.':'자동 합성을 멈췄다.';break
 case 'boss':if(yes){neighbors().slice(0,3).forEach(q=>{q.role='경비';q.wait=0});txt='경비대가 전투에 합류했다!'}else if(me.bag>=3){me.bag-=3;b.gone=true;txt='사과 세 개면 충분했나 보다.'}else txt='사과가 부족해. 달려!';break
 case 'fold':if(yes){let p=vacant();if(p)Object.assign(me,p);t.law=7}else t.law=0;txt=yes?'종이 뒷면은 밤이었다.':'익숙한 아침 냄새다.';break
 }
 t.seen[e.k]=(t.seen[e.k]||0)+1;sceneBeat=null;$('storyFlag').hidden=true;t.flash=S.time+.19;burst(me,0xffcf65);note(txt)
 if(movie){movie.caption=txt;movie.until=performance.now()+2800}
 if(alt)draft()
}
function sceneStep(dt){
 let e=sceneBeat;if(!e)return
 let u=S.time-e.at,r=e.limit-u
 if(e.k==='hunt'&&u>2){let b=by(e.b),a=by(4);if(b&&b!==me&&a){b.x+=(a.x-b.x)*dt*.41;b.z=a.z+.39}}
 if(e.k==='twin'&&by(e.fake)&&r>0){for(let f of [by(1),by(e.fake)]){f.wait=1;f.dir=0;f.work='';f.stun=.15}}
 if(u>1.35&&!e.spoken){say(by(e.b)||me,e.line);e.spoken=true}
 if(e.k==='twin'&&by(e.fake)&&u>3&&!e.lied){say(by(e.fake),'내가 진짜야!');e.lied=true}
 if(r<=0){resolveScene(e.featured?1:e.answer);return}
 $('storyFlag').hidden=false;$('storyFlag').textContent=e.title+' · 선택 '+Math.ceil(r)+'초'
}
$('storyFlag').onclick=decide
const chapters=[['사과나무에 걸린 쪽지','“얘는 밤에만 눈을 뜸.” 종이 아래에 발톱 자국이 세 줄 나 있었다.'],['고목에 숨겨진 목도리','“주인이 오면 주려고 했어.” 토끼가 웃었다. “사과나무가 씨앗일 때부터.”'],['잉크 늑대','마른 가지가 부러졌다. 이번에는 바로 등 뒤였다.'],['돌아갈 집','“네가 돌아오면 불이 켜져 있으면 좋겠어.” 둘이 잘 곳을 짓자.'],['아내의 마지막 한 줄','“여보, 이제 안 심심하지?” 그 밑에 새 이빨을 그린 자국이 보였다.']]
function quest(){
 let t=S.town,i=t.quest
 if(i>=5)return pickText('수첩의 뒷장',['토끼는 내일도 모닥불을 지키겠다고 했다. 그 뒤의 이야기는 우리 몫이다.'],[['모닥불로',()=>walkTo(near(me,S.land.filter(b=>b.kind==='fire'))||me)]])
 let b=[near(me,S.land.filter(o=>o.kind==='oak')),near(me,S.land.filter(o=>o.kind==='pine')),by(t.wolf),home(me),{x:0,z:1}][i]
 pickText((i+1)+'장 · '+chapters[i][0],[chapters[i][1]],[[i===2&&!b?'맞서기':i===3&&!b?'집 짓기':'계속',()=>{
 if(i===2){if(!b){t.wolf=raid().id;return}if(!b.gone)return walkTo(b)}
 else if(!b&&i===3)return build()
 else if(b&&dist(me,b)>3){walkTo(b);return hint('가까이 가서 일기를 다시 펼쳐 봐.')}
 t.quest++;t.star++;if(i===4)beginScene('shade');else quest()
 }]])
}

let movie=null,lastClip=null
function download(name,blob){
 let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function snapshot(){draw(0);el.toBlob(b=>{if(b)download('괴물의숲-'+date()+'일.png',b)})}
function reels(){
 if(movie)return stopFilm()
 box('숲에서 생긴 일','<p>장면을 고르면 지금 숲에서 사건이 시작돼. 선택 결과는 저장돼. 9초 안에 선택하지 않으면 두 번째 결말로 이어져.</p><small>세로 720 × 1280 · 자동 자막 · 음악을 켜면 지원 기기에서 게임 소리도 담겨. 자동 감독은 직전 2초를 포함해 최근 네 편을 이 탭에 임시 저장해. 다음 촬영 전에 저장해 줘.</small>',[
 ['자동 감독 '+(S.r2.director?'끄기':'켜기'),R2.direct],...(lastClip?[['마지막 영상 저장',saveFilm]]:[]),...['twin','hunt','house','shade','boss'].map(k=>[situations[k][0],()=>beginScene(k,true)]),['자유 촬영 · 30초',()=>startFilm('아내가 그린 괴물의 숲')],['사진 저장',snapshot],['화면 숨기기',toggleFilm]])
}
function saveFilm(){if(lastClip)download('괴물의숲-'+Date.now()+(lastClip.type.includes('mp4')?'.mp4':'.webm'),lastClip)}
function startFilm(title){
 if(movie)return
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)return hint('영상 녹화는 이 브라우저에서 지원되지 않아.')
 const c=document.createElement('canvas');c.width=720;c.height=1280
 try{
 let mime=['video/mp4;codecs=avc1.42E01E','video/webm;codecs=vp8','video/webm'].find(m=>MediaRecorder.isTypeSupported(m))
 let stream=c.captureStream(30),rec=R2.recorder(stream,mime),chunks=[]
 rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
 rec.onstop=()=>{stream.getTracks().forEach(t=>t.stop());if(chunks.length){lastClip=new Blob(chunks,{type:rec.mimeType});Canopy.storeClip(lastClip,title);$('clip').hidden=false;$('clip').textContent='영상 저장';$('clip').onclick=saveFilm}else hint('영상이 저장되지 않았어.')}
 rec.onerror=()=>{movie=null;hint('영상 녹화 오류')}
 document.body.classList.add('recording');rec.start(1000);let now=performance.now()
 movie={title,c,g:c.getContext('2d'),rec,start:now,until:now+30000,caption:'',lapse:0}
 $('clip').hidden=false;$('clip').onclick=stopFilm
 }catch{hint('이 환경에서 녹화를 시작하지 못했어.')}
}
function stopFilm(){document.body.classList.remove('recording');if(!movie)return;let r=movie.rec;movie=null;if(r.state!=='inactive')r.stop();$('clip').hidden=true}
function filmFrame(){
 if(!movie)return
 let m=movie,g=m.g,t=performance.now()
 if(t>=m.until)return stopFilm()
 if(t-m.lapse<32)return;m.lapse=t
 let w=min(el.width,el.height*9/16),h=w*16/9
 R2.shot(g,m,t,w,h);Canopy.frame(g,m,t)
 let gradient=g.createLinearGradient(0,0,0,1280);gradient.addColorStop(0,'#101b20d4');gradient.addColorStop(.26,'#101b2000');gradient.addColorStop(.65,'#101b2000');gradient.addColorStop(1,'#101b20c9');g.fillStyle=gradient;g.fillRect(0,0,720,1280)
 function text(s,y,size,c){g.textAlign='center';g.font='900 '+size+'px Malgun Gothic,sans-serif';g.strokeStyle='#241b20';g.lineJoin='round';g.lineWidth=7;g.strokeText(s,360,y,650);g.fillStyle=c;g.fillText(s,360,y,650)}
 text('괴물의 숲   /   '+(Paper.filmDay()||date())+'일째',111,27,'#fff6dc');text(m.title,194,54,'#ffda55')
 let talk=near(follow(),S.folk.filter(a=>a.speech>0&&alive(a)))
 text(Paper.caption()||R2.caption(m,t)||m.caption||sceneBeat?.line||(talk?talk.name+'  “'+talk.line+'”':'아내는 그리고 남편은 살아남는다'),1040,40,'#ffffff')
 $('clip').textContent='● '+Math.ceil(sceneBeat?.featured?max(0,sceneBeat.limit-(S.time-sceneBeat.at)):(m.until-t)/1000)+'초 · 종료'
}

initTown(true);Wild.init();ForestTech.start();R2.init();Grove.installUI();Flow.install();Paper.install();Fable.load();save();hud();draw(.01);if(S.r2?.end)R2.ending();else if(S.dead)funeral();else if(!S.intro)comic();setInterval(save,5500);requestAnimationFrame(frame);if(restored35)hint('마지막 정상 기록으로 돌아왔어.')