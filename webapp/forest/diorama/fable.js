'use strict'
const Fable=(()=>{
const D=()=>S.fable??={day:0,fish:16,trees:S.land.filter(tree).length,links:{},rumors:[],next:2,diary:[],found:[],style:pick(['포구','정원','왕국']),season:0},tree=a=>a.kind==='oak'||a.kind==='pine'
const real=a=>a&&alive(a)&&a.id<100000&&!a.visitor&&!a.raid, folk=()=>S.folk.filter(a=>a!==me&&real(a)),out=()=>folk().filter(a=>!a.inside),closeTo=(a,b,r)=>a&&b&&dist(a,b)<r
const wishes=['모두 무사히 아침 맞기','둘만의 식탁 차리기','진짜 날개 얻기','물고기 왕국 세우기','디저트 가게 열기','비밀 과수원 만들기','일하지 않고 살기']
const lots=['별빛 광장','달맞이 온천','무지개 나루','물고기 클럽','한입 식당','과수원','보호소','숲속 병원','비밀 연구소','노천 시장','마지막 정원','가시 감옥']
const bases=[9,19,14,16,17,0,2,6,18,13,4,8]
const features=['두 입','여섯 다리','뒤통수 눈','몸속 문','꼬마 날개','머리 없음','왕귀']
const trait=(a,n)=>!!a?.bits50?.includes(n)
const namesOf=a=>a?.name||'마을 친구'
const profile=a=>a.life50??={goal:names.indexOf(a.kind),wood:0,next:S.time+rand(1,8),act:'산책',will:rand(0,1),visits:0}
function note(line,a=me,b=me,rank=3){
 let d=D();d.diary.unshift(date()+'일　'+line);d.diary.length=min(30,d.diary.length)
 Paper.logEvent(a,b,'마을 소식',line,rank);if(closeTo(me,a,9)||rank>=6)hint(line)
}
function bond(a,b){let k=[a.id,b.id].sort((x,y)=>x-y).join('/');return D().links[k]??={ids:[a.id,b.id],warm:0,met:0,word:'이웃'}}
function testimony(a,b,kind){
 let n=namesOf(b)
 if(kind==='도둑')return ({bun:n+'도 배가 고팠겠지. 나한텐 말하지 그랬어.',cat:'나도 당했어. 위로는 생선으로 받을게.',dog:'못 봤어. '+n+'가 빨간 걸 세 개 집는 건.',crab:'접시째 없어졌어? 난 접시는 남겨.',pig:'사과 하나가 그렇게 큰일이야?',fruit:'숲 안쪽에 더 많아. 데려다줄까?'})[a.kind]||n+' 주머니가 불룩하더라.'
 if(kind==='실종')return a.kind==='crab'?'배에서 소리가 난다고? 소화가 잘 안 돼서 그래.':a.kind==='dog'?'발자국은 못 봤는데 왼쪽으로 꺾였더라.':n+' 자리도 비워 두자. 돌아올지 모르잖아.'
 return a.kind==='cat'?'그쪽이 먼저 시작했어. 증언료는 별도야.':a.kind==='bun'?'다친 데 없어? 또 그러면 나 불러.':n+' 얼굴 좀 봐. 피할 새도 없었대.'
}
function incident(b,k,source=me){
 if(!b||b.id>=100000)return
 let d=D(),w=out().filter(a=>a!==b&&closeTo(a,source,trait(a,6)?17:7))
 d.rumors.unshift({at:S.time,k,id:b.id,w:w.map(a=>a.id)});d.rumors.length=min(15,d.rumors.length)
 for(let a of w){a.word50=testimony(a,b,k);if(k==='실종'){let l=bond(a,b);l.word='수색대';a.search50={x:b.x,z:b.z,end:S.time+25};a.scared=2}}
 if(w.length){let a=pick(w);say(a,a.word50);if(a.kind==='dog')me.reply50=S.time+2}
 if(k==='실종'||k==='배신')direct(k==='실종'?b.name+'의 빈자리':'등 뒤의 약속',source)
}
function social(a,b){
 let d=D(),l=bond(a,b);l.met++;l.warm=clamp(l.warm+(a.food<20?-10:a.mad>0?-6:5),-80,90)
 if(a.mate===b.id||a.parentsIds?.includes(b.id))l.word='가족'
 else if(l.warm<-16)l.word='복수'
 else if(l.warm>35)l.word='의형제'
 else if(l.warm>14)l.word=profile(a).will<.5?'비밀 동맹':'짝사랑'
 if(l.word==='복수'&&a.mad<=0){a.rival=b.id;a.mad=4}
 if(l.word==='비밀 동맹'){a.ally=b.id;b.ally=a.id}
 if(l.word==='짝사랑'){a.love=S.time+6;profile(a).crush=b.id}
 if((l.word==='의형제'||l.word==='가족')&&b.food<40&&a.bag>0){a.bag--;b.food+=26;b.love=S.time+4}
 if(a.kind==='dog'&&b.bag&&Math.random()<.19){a.bag++;b.bag--;profile(b).scam=true;incident(a,'도둑',b)}
 if(profile(a).scam&&profile(b).scam){l.word='피해자 모임';a.rival=b.rival=6}
 if(a.kind==='bun'&&by(2)?.party&&!a.party){a.jealous=(a.jealous||0)+.2;bond(a,me).word='질투';if(b.kind==='cat'&&a.jealous>2){a.ally=b.id;a.party=false;a.trust-=4;incident(a,'배신',b)}}
 if(l.met%4===1&&closeTo(a,me,6)&&!a.speech&&!b.speech){say(a,pick(['잠깐만, 여기 흙이 따뜻해.','아침에 누가 네 이름 부르던데.','어제 남긴 거, 같이 먹을래?']));b.answer50={at:S.time+1.9,text:b.food<35?'두 입만 남겨 줘.':'같이 가. 혼자 두지 말고.'}}
}
function build(a,k){
 let d=D();if(S.land.some(o=>o.lot50===k))return false
 for(let i=0;i<330;i++){
 let t=i*2.4+a.id+k*.79,r=6+(i%150)*.108,p={x:Math.sin(t)*r,z:Math.cos(t)*r}
 if(!clearPlot(p)||S.land.some(b=>dist(p,b)<(b.lot50!=null||b.kind==='cottage'?4.7:2.65))||S.folk.some(b=>dist(p,b)<2.3))continue
 let o=install(bases[k],p);o.lot50=k;o.name=lots[k];o.builder50=a.id;profile(a).built=k
 note(a.name+'의 '+o.name+' 터에 첫 기둥이 섰다.',a,me,5)
 return true
 }
 return false
}
function daybreak(){
 let d=D();d.day=date();d.season=Math.floor((date()-1)/8);d.fish=min(26,d.fish+2+(S.weather==='rain'?3:0))
 let n=S.land.filter(tree).length
 if(n<d.trees*.85&&S.weather==='rain'){d.flood=S.time+49;note('강둑이 무너졌다. 고지대로 올라가자.',me,me,6)}
 if(date()>1&&date()%3===0&&folk().length)build(pick(folk()),pick(d.style==='왕국'?[11,8,3,10]:d.style==='정원'?[0,1,7,10]:[2,9,8,7]))
 let ch=Math.floor((date()-1)/5)
 if(date()%5===1||date()===30){
 for(let a of folk()){let p=profile(a);p.side??=p.will>.5?'여백파':'연필파'
 if(ch===2)a.knock40=S.time+5
 if(ch===3&&p.will>.67){a.job='보호';a.rebel50=true;a.mad=0}
 if(ch===4){a.side=p.side==='여백파'?1:2;a.rival=folk().find(b=>profile(b).side!==p.side)?.id}
 if(ch>=5&&p.side==='여백파')p.escape=true}
 if(ch>=2)direct(['','','누가 내 귀를 고쳤어?','내 역할은 내가 정해','찢어진 광장','종이 끝까지','마지막 아침'][ch]||'여백',by(1)||me)
 }
}
function service(a,k){
 let d=D(),p=profile(a);p.visits++;p.act=lots[k]+' 방문'
 switch(k){
 case 0:a.dance=S.time+5;break
 case 1:case 7:a.hp=min(a===me?100:70,a.hp+14);a.wet=S.time+3;break
 case 2:case 3:if(d.fish){d.fish--;a.food=min(100,a.food+25);if(a===me)S.fish++}break
 case 4:{let h=by(4);if(a!==me&&h!==a&&real(h)&&h.food<30&&!trait(a,2)&&!(h.bind40>S.time)&&!S.folk.some(q=>q.caught===h.id)){a.caught=h.id;a.inside=9999;h.food=92;incident(a,'실종',h);note(a.name+'의 빈 접시만 남았다.',h,a,7)}else a.food=min(100,a.food+30);break}
 case 5:case 9:a.bag++;break
 case 6:a.food=min(100,a.food+12);break
 case 8:Paper.awaken(a,12);a.eye40=true;break
 case 10:a.mad=0;a.love=S.time+5;break
 case 11:if(a.mad>0)a.jail40=S.time+10;break
 }
}
function ambition(a){
 let p=profile(a),d=D(),q=near(a,out().filter(b=>b!==a&&dist(a,b)<5))
 if(q)social(a,q)
 if(!real(a))return
 if(a.kind==='cat'&&d.fish<4){a.mad=6;a.rival=2}
 if(a.kind==='pig'&&p.visits>2&&!a.fly40){a.safe40={x:a.x,z:a.z};a.fly40=S.time+9;p.visits=0}
 if(a.kind==='fruit'&&p.wood%3===1){a.bag++;a.dropped50=S.time+2}
 if(a.kind==='dog'&&me.bag>0&&dist(me,a)<3)a.word50='혹시 줄 맨 앞이 어디야? 저 빨간 선부터야?'
 if(a.kind==='bun'&&a.trust>35)bond(a,me).warm+=1
 let k=p.goal
 if(k<1||k>6)k=7+a.id%5
 let b=S.land.find(o=>o.lot50===k)
 if(!b&&p.wood>=3){if(build(a,k))p.wood=0;return}
 let want=!b?near(a,S.land.filter(o=>tree(o)&&dist(a,o)<17)):pick(S.land.filter(o=>o.lot50!=null))
 if(want){p.tx=want.x;p.tz=want.z;p.end=S.time+7;p.act=b?lots[want.lot50]+' 가는 길':'기둥용 가지 모으기'}
 if(p.escape){p.tx=a.x<0?-22:22;p.tz=-14;p.end=S.time+10;p.act='종이 밖으로'}
}
function ai(a,dt){
 if(!real(a)||a.inside||a.stun>0||a.swing>0||a.party||a.mad>0||a.wait>0||a.sleep>S.time||a.held||S.r2?.birth?.id===a.id)return false
 let p=profile(a),s=a.search50
 if(s?.end>S.time){if(dist(a,s)>1.8)move(a,s.x-a.x,s.z-a.z,2,dt);else{a.search50=null;say(a,'여기서 발자국이 끊겼어.')}return true}
 if(p.end>S.time&&a.food>15&&!a.raid){
 if(Math.hypot(p.tx-a.x,p.tz-a.z)>1.8){move(a,p.tx-a.x,p.tz-a.z,1.95,dt);return true}
 p.end=0;let b=S.land.find(o=>o.x===p.tx&&o.z===p.tz)
 if(b&&tree(b)){b.shake=.5;p.wood++;a.swing=.5;p.act='가지 '+p.wood+'개'}
 if(b?.lot50!=null&&b.finish<S.time)service(a,b.lot50)
 if(p.escape){a.knock40=S.time+3;Paper.awaken(a,8)}
 return true}
 return false
}
function tick(dt){
 let d=D();if(!S.intro||S.dead||S.r2.end)return
 if(d.day!==date())daybreak()
 if(me.reply50&&me.reply50<S.time){say(me,'잠깐. 그걸 어떻게 봤어?');me.reply50=0}
 if(d.flood>S.time&&dist(me,pond)<7)me.wet=S.time+3
 if(d.next>S.time)return
 d.next=S.time+.75
 let l=out(),hunters=l.filter(a=>a.job==='포식'&&a.food<45),food=S.land.filter(o=>o.kind==='oak'&&!(o.ready>S.time))
 for(let a of l){
 let p=profile(a)
 if(a.answer50&&a.answer50.at<S.time){say(a,a.answer50.text);delete a.answer50}
 if(a.release50&&a.release50<S.time){free(a);delete a.release50}
 if(a.nextHop50<S.time||!a.nextHop50){if(trait(a,4)){a.hop50=S.time+1.2;a.nextHop50=S.time+9}}
 if(trait(a,5)){a.scared=0;a.stun=0}
 if(hunters.length>2&&a.job!=='포식'&&near(a,hunters)&&dist(a,near(a,hunters))<4){a.scared=3;p.end=0}
 if(p.next>S.time||a.jail40>S.time||a.bind40>S.time)continue
 p.next=S.time+rand(10,17);ambition(a)
 if(food.length<4&&a.food<40){p.tx=17*Math.sign(a.x||1);p.tz=-12;p.end=S.time+12;p.act='먹이 찾아 이동'}
 if(trait(a,0)&&a.food<33){for(let q of l.filter(q=>q!==a&&real(q)&&closeTo(q,a,2)&&!trait(q,2)).slice(0,max(0,2-S.folk.filter(q=>q.caught===a.id).length))){q.caught=a.id;q.inside=9999;a.release50=S.time+34;a.food+=22;incident(q,'실종',a)}}
 }
 townLife(d,l);if(d.witness&&!d.spoken&&S.time>4){let a=by(d.witness);if(real(a)){d.spoken=true;say(a,a.echo);note(a.name+'만 지난 숲을 기억한다.',a)}}
}
function inherit(c,a,b){
 let set=new Set([...(a.bits50||[]),...(b.bits50||[])])
 for(let x of [a,b]){let i=({crab:0,bun:6,pig:4,dog:2,fruit:1,cat:3})[x.kind];if(i!=null)set.add(i)}
 c.bits50=[...set].slice(0,4);c.diet50=pick([a.kind,b.kind]);c.gait50=pick([a.kind,b.kind]);profile(c).goal=names.indexOf(c.diet50)
}
function loop(){
 if(!S.r2?.end)return null
 let a=pick(S.folk.filter(q=>q.id>0&&q.id<=6));if(!a)return null
 let e=D().diary[0];return {id:a.id,s:'지난번엔 “'+S.r2.end.title+'”에서 끝났어. '+(e?'기억나? '+e:'이번엔 끝까지 같이 가자.')}
}
function restore(q){if(q&&by(q.id)){D().witness=q.id;by(q.id).echo=q.s;by(q.id).word50=q.s}}
function talk(a){let s=a.word50;if(s){delete a.word50;return s}
 if(a.rebel50&&!a.told50){a.told50=true;return '종이에 적힌 대로 살기 싫어. 내일부터는 내가 지켜 줄게.'}
 if(profile(a).escape)return '끝이 보여. 저기 하얀 데, 같이 넘어갈래?'
 if(a.diet50)return '걸을 때 꼭 엄마 닮았대. 난 아빠처럼 먹는데.'
 if(a.kind==='bun'&&date()>=11&&!a.ear50){a.ear50=true;a.knock40=S.time+5;return '나 어제 여기까지 귀가 없었어. 저 사람이 밤새 그렸어.'}
}

const geo={},cloth=new T.MeshStandardMaterial({vertexColors:true,roughness:.84}),materials=new Map(),boxGeo=new T.BoxGeometry(),root=new T.Group(),sin=Math.sin,cos=Math.cos
const add=(p,o)=>{p.add(o);return o},grp=p=>add(p,new T.Group())
function part(p,c,x,y,z,w,h=w,d=w,g=orb){
 if(!materials.has(c))materials.set(c,new T.MeshStandardMaterial({color:c,roughness:.77}))
 let o=add(p,new T.Mesh(g,materials.get(c)));o.position.set(x,y,z);o.scale.set(w,h,d);return o
}
function model(p,k,x=0,y=0,z=0,s=1){
 let m=add(p,new T.Mesh(geo[k],cloth));m.position.set(x,y,z);m.scale.setScalar(s);m.castShadow=m.receiveShadow=true;return m
}
function load(){
 for(let [k,[v,c,i]] of Object.entries(Sculpt50)){
 let g=geo[k]=new T.BufferGeometry(),lut={},co=[]
 for(let n of c){let a=lut[n]??=new T.Color('#'+n);co.push(a.r,a.g,a.b)}
 g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('color',new T.Float32BufferAttribute(co,3));g.setIndex(i);g.computeVertexNormals()
 }
 scene.add(root);landscape();woodwork();startUI()
}
function dress(o,a){
 let b=o.body,h=b.head,g=o.fable={},j=a.kind
 if(geo[j]){g.cap=model(h,j,-h.position.x,-h.position.y,-h.position.z);g.suit=model(b,j+'Coat')}
 g.stage=grp(b);g.legs=[];g.ears=[];g.fins=[]
 if(trait(a,0)){let m=part(g.stage,0x472238,0,.58,.428,.17,.093,.043);part(m,0xff9397,0,-.4,.7,.62,.26,.38)}
 if(trait(a,1))for(let k of [-1,1])for(let i of [-1,1])g.legs.push(part(g.stage,0x55383c,k*.36,.224,i*.21,.106,.227,.099))
 if(trait(a,2)){part(g.stage,0xfff9e2,0,1.43,-.57,.24,.19,.1);part(g.stage,0x231730,0,1.43,-.65,.092,.112,.06)}
 if(trait(a,3)){part(g.stage,0x73392c,0,.65,.49,.39,.48,.06,boxGeo);part(g.stage,0xffbf54,.131,.61,.55,.053)}
 for(let k of [-1,1]){
 if(trait(a,4))g.fins.push(part(g.stage,0xfff9e9,k*.49,.88,-.19,.23,.08,.124))
 if(trait(a,6))g.ears.push(part(g.stage,0xe8a375,k*.37,1.96,-.14,.18,.59,.136))
 }
 if(trait(a,5)){h.visible=false;if(b.ears)b.ears.visible=false;part(b,0x536242,0,.97,0,.29,.121,.26)}
 if(j==='cat'){g.fish=grp(b);for(let i=0;i<3;i++){let k=i*TAU/3,f=grp(g.fish);f.position.set(.93*cos(k),1.34,.93*sin(k));f.rotation.y=-k;part(f,0x5ecdc7,0,0,0,.069,.094,.206);part(f,0xff9a66,0,0,-.187,.041,.119,.061);part(f,0x252239,.052,.031,.1,.019)}}
 if(j==='dog'){g.lids=[];for(let k of [-1,1])g.lids.push(part(h,0x2d2234,.18*k,.84,.269,.089,.019,.021))}
 if(j==='lion'){g.sniff=part(h,0x281929,0,.195,.697,.092,.053,.04)}
 g.wet=grp(b);for(let i=0;i<5;i++)part(g.wet,0x99eefa,.52*sin(i*5),1,.49*cos(i*5),.028,.067,.029)
 return g
}
const motions=['걸음','눈인사','고개 갸웃','오른손 인사','발 구르기','어깨춤','한숨','양손 모으기','뒤돌아보기','꾸벅','귀 기울이기','폴짝','빙글','발끝 들기','좌우 살피기','팔 벌리기','간지럼','두 발 쿵','몰래 걷기','얼음','하품','머리 긁기','기대기','흠칫','웅크리기','손 내밀기','냄새 맡기','뒷걸음질','기지개','깜짝','부끄러움','세리머니']
function pose(o,a,t,dt){
 if(!o.visible)return
 let b=o.body
 if(a.id==null){
 if(a.kind==='oak'&&dist(a,me)<17){
 let top=o.top50??=model(b.leaves||b,'grove',0,b.leaves?-1.5:0,0,.89)
 top.rotation.y=.034*sin(t+a.z);top.rotation.z=.018*sin(t*1.7+a.x)
 }
 if(a.kind==='cottage')b.rotation.z=hour()>20?.018*sin(t*1.87+a.z):0
 if(a.lot50!=null&&!o.flag50){let v=o.flag50=grp(b);part(v,0x804538,.6,1,0,.06,2,.06,boxGeo);part(v,[0xe65c4c,0x179b90,0xffb648][a.lot50%3],.92,1.84,0,.72,.39,.09,boxGeo);model(v,'bell',.58,0,.3,1.3)}
 return
 }
 if(!b.head||a.visitor||a.raid||a.id>=100000)return
 let g=o.fable||dress(o,a),h=b.head,run=a.move>0,wet=S.weather==='rain'&&!Wild.inside()||a.wet>S.time
 if(dist(a,me)>18)return
 let f=t*(a.gait50==='bun'||a.kind==='bun'?14:10)+a.id,v=sin(f),s=sin(t*3+a.id),phase=(t+a.id*1.67)%5,k=a.pose50>S.time?a.m50:Math.floor((t+a.id*1.67)/5+7*a.id)%32,u=sin(PI*min(phase/2.4,1)),l=b.armL,r=b.armR
 if(a.pose50>S.time)u=sin(PI*clamp((a.pose50-S.time)/2.4,0,1))
 let turn=Math.atan2(sin(a.dir-b.rotation.y),cos(a.dir-b.rotation.y));h.rotation.y=clamp(turn*.47,-.54,.54)+s*.043
 if(run){
 let hop=Math.abs(v);b.position.y+=hop*.045;h.rotation.z+=v*.046
 if(b.left&&b.right){b.left.position.y=(PIVOTS[a.kind]?.left?.[1]||.47)+max(0,v)*.082;b.right.position.y=(PIVOTS[a.kind]?.right?.[1]||.47)+max(0,-v)*.082}
 if(a.gait50==='bun')b.position.y+=.23*hop
 if(a.gait50==='crab')b.rotation.z+=.15*v
 if(a===me)trail(a,t)
 }else if(l&&r&&!a.swing&&!a.sleep&&!a.knock40||!run&&l&&r&&!(a.sleep>S.time)&&!(a.knock40>S.time)){
 let j=u*sin(t*8)
 switch(k){
 case 0:h.rotation.x+=.07*s;break
 case 1:h.rotation.x+=u*.25;break
 case 2:h.rotation.z+=u*.36;break
 case 3:r.rotation.x-=u*2.3;r.rotation.z=.37*j;break
 case 4:b.left.rotation.x+=.56*j;break
 case 5:b.rotation.z+=j*.16;break
 case 6:b.scale.y-=.067*u;h.rotation.x+=u*.29;break
 case 7:l.rotation.x-=u*1.37;r.rotation.x-=u*1.37;break
 case 8:h.rotation.y+=.72*u;break
 case 9:b.rotation.x+=.4*u;break
 case 10:h.rotation.y-=.53*u;h.rotation.z-=.25*u;break
 case 11:b.position.y+=.38*u;break
 case 12:b.rotation.y+=u*.018;h.rotation.z+=j*.14;break
 case 13:b.position.y+=.102*u;b.left.rotation.x-=.43*u;break
 case 14:h.rotation.y+=.4*j;break
 case 15:l.rotation.z=-u;r.rotation.z=u;break
 case 16:b.rotation.x+=j*.13;h.rotation.z+=.18*j;break
 case 17:b.position.y+=Math.abs(j)*.175;break
 case 18:h.rotation.x+=.16*u;l.rotation.x-=.47*j;break
 case 19:h.rotation.x=0;h.rotation.z=0;break
 case 20:h.rotation.x-=.49*u;r.rotation.x-=1.73*u;break
 case 21:l.rotation.x-=u*2.72+j*.16;break
 case 22:b.rotation.z-=.22*u;break
 case 23:b.position.y+=.2*u;h.rotation.y-=.43*u;break
 case 24:b.scale.y-=.07*u;break
 case 25:r.rotation.x-=u*1.51;break
 case 26:h.rotation.x+=.21*u+.083*j;break
 case 27:b.rotation.x-=.27*u;b.left.rotation.x-=.29*j;break
 case 28:l.rotation.x-=u*2.78;r.rotation.x-=u*2.78;b.position.y+=u*.075;break
 case 29:b.position.y+=.28*u;h.rotation.z+=.18*u;break
 case 30:h.rotation.x+=u*.4;l.rotation.x-=u*2;break
 case 31:l.rotation.x-=u*2.52;r.rotation.x-=u*2.52;b.position.y+=.21*Math.abs(j);break
 }}
 lively(o,a,g,t,k,u,v);if(g.cap){g.cap.rotation.z=(run?.053:.012)*v;g.cap.scale.y=wet?.94:1+.017*s+(a.scared>0?.075:0)}
 if(g.suit)g.suit.rotation.z=(run?.068:.021)*v
 g.wet.visible=wet;if(wet)g.wet.children.forEach((m,i)=>m.position.y=1.88-((t*2+i*.33)%1.57))
 g.legs.forEach((m,i)=>m.rotation.x=.53*sin(f+i*2))
 g.fins.forEach((m,i)=>m.rotation.z=(i?1:-1)*sin(t*23)*.87)
 g.ears.forEach((m,i)=>m.rotation.z=(i?1:-1)*(.25+.12*v))
 if(a.hop50>S.time)b.position.y+=.66*sin(PI*(a.hop50-S.time)/1.2)
 if(g.fish){g.fish.rotation.y=t*1.31;g.fish.position.y=.12*sin(t*4)}
 if(g.sniff)g.sniff.scale.x=.083+.011*sin(t*9)
 if(g.lids)g.lids.forEach(m=>m.visible=a.lie>S.time)
 if(a.kind==='bun'&&b.ears)b.ears.rotation.z+=.09*sin(t*4)
 if(a.kind==='lion'&&b.glasses&&phase<.86&&!run){b.glasses.position.y+=.08*sin(phase*3.65);if(r)r.rotation.x-=2.33*sin(phase*3.65)}
 if(a.kind==='pig'&&wet)b.rotation.z+=.085*s
 if(a.kind==='fruit'&&o.paper40?.apple&&a.dropped50>S.time)o.paper40.apple.position.y=.24+1.8*((a.dropped50-S.time)/2)**2
 if(a.kind==='crab'&&o.extra?.curtains)for(let [i,m] of o.extra.curtains.entries())m.rotation.z=(i?1:-1)*.16*s
}

let footprints=[],stepAt=0,foot=0,groves=[],fish=[],water,moon,cloud,faces=[],mirror,sceneClock={value:0},bloomLight,fade,reflections=[]
function trail(a,t){
 if(t-stepAt<.19||Wild.inside()||a.fly40>S.time||S.r2.belly)return
 stepAt=t;let m=footprints[foot++%footprints.length];m.position.set(a.x+(foot%2?.122:-.122),Canopy.h(a)+.055,a.z);m.rotation.z=-a.dir;m.at=t
}
let flags,twig,time50={value:0},midnight,memorial,pondBun,mirage,sketch50,glints,lightShaft,leaves
function woodwork(){
 let seed=1041,R=()=>((seed=seed*16807%2147483647)/2147483647)
 let gate=grp(root),loop=[]
 for(let [x,z] of [[-3.13,-2.27],[3.65,-3.3],[-3.48,3.65],[4.14,2.3]]){
 let k=grp(gate);k.position.set(x,0,z);loop.push(k)
 part(k,0x7c4334,0,1.48,0,.078,1.53,.078)
 for(let i=0;i<3;i++)part(k,0xe5b376,0,2.81+.066*i,0,.106,.048,.106)
 part(k,0xf0994e,0,3.1,0,.15)
 part(k,0x623540,0,2.3,0,.29,.099,.29)
 part(k,0xffca70,0,2.03,0,.242,.295,.231)
 part(k,0x7b3d31,0,1.78,0,.217,.064,.217)
 }
 flags=grp(gate)
 let geoFlag=new T.BufferGeometry();geoFlag.setAttribute('position',new T.Float32BufferAttribute([-.26,0,0,.26,0,0,0,-.53,.076],3));geoFlag.computeVertexNormals()
 for(let pair of [[0,1],[0,2],[1,3]]){
 let a=loop[pair[0]].position,b=loop[pair[1]].position,pts=[]
 for(let i=0;i<=24;i++){let k=i/24,v=a.clone().lerp(b,k);v.y=2.92-.52*sin(k*PI);pts.push(v)
 if(i%2===0&&i&&i<24){
 let c=[0xe05a49,0xffcb54,0x6fd4b7,0xffefd4,0xf28a6b][(i>>1)%5],m=part(flags,c,v.x,v.y,v.z,1,1,1,geoFlag)
 m.material.side=T.DoubleSide;m.rotation.y=-Math.atan2(b.z-a.z,b.x-a.x)
 }}
 add(gate,new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),24,.016,5,false),new T.MeshBasicMaterial({color:0x805538})))
 }
 let patch=texture(1024,(g,N)=>{
  g.translate(512,512);g.scale(56,56)
  let rect=(x,z,w,h,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x-w/2,z-h/2,w,h,.062);g.fill()}
  for(let i=-18;i<19;i++)for(let j=-9;j<10;j++){
   let x=i*.47+(j%2?.22:0),z=j*.36+1-.18*x,rad=Math.hypot(x,z-1)
   if(rad>2.36&&(Math.abs(j)>2||R()<.27)||Math.hypot(x-7,z+4)<4.1)continue
   if(rad<1.96)continue
   let w=.38+R()*.061,h=.26+R()*.05;g.save();g.translate(x,z);g.rotate(R()*.21-.23);rect(0,.04,w,h,'#8c513d61');rect(0,0,w,h,['#e4b27fbb','#ffe4acdb','#efbd89d1','#f4d699d9'][i*i%3]);rect(0,-h*.29,w*.76,.042,'#fff9d165');g.restore()
  }
  g.translate(0,1);g.lineCap='round'
  for(let i=0;i<38;i++){
   let t=i*TAU/38;g.save();g.rotate(t);rect(0,2.02,.30,.26,'#9b673f99');rect(0,1.98,.285,.24,i%2?'#bf764e':'#f8d99d');rect(0,1.94,.19,.067,'#ffefab');g.restore()
  }
  g.fillStyle='#f7cd9385';g.beginPath();g.arc(0,0,1.87,0,TAU);g.fill()
  g.strokeStyle='#bd694665';g.lineWidth=.037;g.beginPath();g.arc(0,0,1.65,0,TAU);g.stroke()
  for(let i=0;i<16;i++){g.rotate(TAU/16);g.fillStyle=i%2?'#fff5c499':'#ca7b4666';g.beginPath();g.moveTo(0,1.58);g.lineTo(-.16,1.12);g.lineTo(0,.73);g.lineTo(.16,1.12);g.closePath();g.fill()}
 });patch.anisotropy=4;plane(18.29,18.29,new T.MeshLambertMaterial({map:patch,transparent:true,depthWrite:false}),0,.032,0,root)
 let grass=new T.PlaneGeometry(1,1,1,2),col=new T.Color(),tmp=new T.Object3D()
 let gm=new T.MeshLambertMaterial({side:T.DoubleSide})
 gm.onBeforeCompile=s=>{s.uniforms.tw=time50;s.vertexShader='uniform float tw;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat h=position.y+.5; transformed.x*=(1.-.87*h);transformed.x+=h*h*(.54*sin(tw*1.9+instanceMatrix[3].x*.63+instanceMatrix[3].z*.26)+.14);')}
 leaves=add(root,new T.InstancedMesh(grass,gm,mobile?2500:6100))
 for(let i=0;i<leaves.count;i++){
 let x=(R()-.5)*34,z=(R()-.5)*34
 if(i%3===0){x=(R()-.5)*22;z=1-x*.18+(R()>.5?-1:1)*(1.58+R()*.61)}
 if(Math.abs(x)<1.54||Math.hypot(x,z-1)<2.36||Math.abs(z+x*.18-1)<1.52||Math.hypot(x-7,z+4)<3.6){tmp.scale.setScalar(0)}
 else{let h=.062+R()*.29;tmp.scale.set(.058+R()*.045,h,1);tmp.position.set(x,h/2,z);tmp.rotation.set(.22,R()*PI,.3-R()*.6)}
 tmp.updateMatrix();leaves.setMatrixAt(i,tmp.matrix);leaves.setColorAt(i,col.set([0x60943f,0xbad751,0x93bc40,0xffdf76,0x96c357][i%5]))
 }
 let light=texture(256,(g,N)=>{let grad=g.createLinearGradient(0,0,256,0);grad.addColorStop(0,'#fff6ac00');grad.addColorStop(.4,'#fff2ac32');grad.addColorStop(.77,'#ffebaa0e');grad.addColorStop(1,'#ffeaaa00');g.fillStyle=grad;g.fillRect(0,0,N,N)})
 lightShaft=grp(root)
 for(let i=0;i<5;i++){let p=add(lightShaft,new T.Mesh(new T.PlaneGeometry(i%2?1.4:.58,10),new T.MeshBasicMaterial({map:light,opacity:.55,transparent:true,blending:T.AdditiveBlending,depthWrite:false})));p.position.set(i*1.68-4,3,i%2?-2:0);p.rotation.z=-.58}
 pondBun=add(root,rig('bun'));pondBun.scale.set(.51,.12,.51);pondBun.rotation.x=PI/2;part(pondBun,0xffefce,0,2,0,.126,.49,.111)
 mirage=grp(root)
 for(let i=0;i<7;i++){let a=part(mirage,0x443152,0,0,0,.5,.017,.423);a.material.transparent=true;a.material.opacity=.58}
}
function breeze(t){
 time50.value=t
 for(let [i,o] of flags.children.entries())o.rotation.x=.16+.34*sin(t*2.3+i*.73)
 lightShaft.visible=hour()>6&&hour()<17&&S.weather==='sun';lightShaft.position.set(me.x+sin(t*.41),0,me.z-1)
 pondBun.visible=real(by(1))&&dist(by(1),pond)<7;pondBun.position.set(6+sin(t*.7),.211,-4.8)
 for(let [i,m] of mirage.children.entries()){let a=by(i);m.visible=real(a)&&a.sleep>S.time;if(m.visible)m.position.set(a.x+sin(t+i)*1.8,.061,a.z+cos(t+i))}
 if(S.r2.birth){
 let br=S.r2.birth,a=by(br.id),u=S.time-br.start
 if(a?.art&&typeof a.art==='string'&&/^data:image\/(png|webp);base64,/.test(a.art)){
 if(sketch50?.id50!==a.id){if(sketch50){root.remove(sketch50);sketch50.material.map.dispose();sketch50.material.dispose();sketch50.geometry.dispose()}
 let tex=new T.TextureLoader().load(a.art);tex.colorSpace=T.SRGBColorSpace
 sketch50=plane(2.98,2.98,new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,side:T.DoubleSide}),a.x,.52,a.z,root);sketch50.id50=a.id}
 sketch50.visible=u<3.65;sketch50.material.opacity=clamp((u-.12)*.68,0,1)*clamp(3.65-u,0,1);sketch50.rotation.x=-PI*.5+.87*clamp(u-2,0,1);sketch50.position.y=.52+clamp(u-2,0,1)
 }}else if(sketch50)sketch50.visible=false
}


let dreamSky,dreamFloor,starGeo,starMat,rimGeo
function decorate(d){
 let {s,i,hero,orbs,shadow,props}=d
 if(!dreamSky){
 dreamSky=texture(512,(g,N)=>{
  let bg=g.createLinearGradient(0,0,65,N);bg.addColorStop(0,'#231f4e');bg.addColorStop(.48,'#8569b7');bg.addColorStop(1,'#efa4bf');g.fillStyle=bg;g.fillRect(0,0,N,N)
  for(let i=0;i<900;i++){g.fillStyle=i%4?'#ffe7b28c':'#fff6ec';let x=Math.random()*N,y=Math.random()*N;g.fillRect(x,y,i%12?1:2,1.5);if(i%13===0){g.fillRect(x-2,y,5,1);g.fillRect(x,y-2,1,5)}}
 })
 dreamFloor=texture(512,(g,N)=>{
  g.translate(256,256)
  let bg=g.createRadialGradient(0,0,0,0,0,256);bg.addColorStop(0,'#a586af');bg.addColorStop(.78,'#534c8b');bg.addColorStop(1,'#363562');g.fillStyle=bg;g.fillRect(-256,-256,512,512)
  for(let i=0;i<40;i++){g.strokeStyle='#ffd9ba46';g.lineWidth=1.7;g.beginPath();g.ellipse(0,-117,39,98,0,0,TAU);g.stroke();g.rotate(TAU/40)}
  for(let r of [52,58,172,180,219,226,248]){g.strokeStyle='#ffdbaf';g.lineWidth=r===219?4:1.7;g.beginPath();g.arc(0,0,r,0,TAU);g.stroke()}
  for(let i=0;i<60;i++){g.fillStyle='#ffeebc';g.fillRect(-1.4,-238,2.8,i%5?6:15);g.rotate(TAU/60)}
 })
 starGeo=new T.CircleGeometry(5.36,72);starMat=new T.MeshBasicMaterial({map:dreamFloor});rimGeo=new T.TorusGeometry(.41,.025,6,28)
 }
 s.background=dreamSky
 let m=add(s,new T.Mesh(starGeo,starMat));m.rotation.x=-PI/2;m.position.y=.03;d.dial=m
 for(let i=0;i<36;i++){let v=TAU*i/36;part(s,i%2?0xddb0d3:0x9284cd,6.38*sin(v),-.52+.35*sin(12*v),6.38*cos(v),1.01,.83,.97)}
 model(hero.head,'lion',0,-1,0);model(hero,'lionCoat')
 for(let o of orbs){
 let g=part(o,0xffe08d,0,0,0,1,1,1,rimGeo);g.rotation.x=.64
 let h=part(o,0xffeea2,0,0,0,1,1,1,rimGeo);h.rotation.y=1.4
 for(let j of [-1,1])part(o,0x63422e,.102*j,.14,.26,.034,.069,.035)}
 for(let k of [-1,1])part(shadow,0xffbeae,k*.32,.41,.87,.14,.26,.13)
 for(let p of props){
 if(i===3){let b=add(p,rig('cat'));b.scale.setScalar(.26);b.position.set(.56,-.05,0);b.rotation.z=.34}
 if(i===4)part(p,0xf3e7e5,0,.12,0,.75,.09,.73)
 if(i===6)part(p,0x291933,0,.98,0,.47,.092,.46)
 }
}
function lively(o,a,g,t,k,u,v){
 let b=o.body,run=a.move>0,beat=sin(t*6+a.id),turn=sin(t*4.3),pol=k%2?1:-1
 if(!run&&u>.001&&!(a.sleep>S.time)){
 let p=u*(.06+.019*(k%6))
 if(g.suit)g.suit.rotation.y=p*beat*pol
 if(a.kind==='lion'){if(g.cap)g.cap.rotation.z+=p*beat;if(o.tail)o.tail.rotation.y+=p*3*turn;if(k%4===0&&b.glasses)b.glasses.rotation.z=p*.33}
 if(a.kind==='bun'&&b.ears){b.ears.rotation.x+=p*3*turn;if(b.earR)b.earR.rotation.x-=p*2.6*beat;if(k%3===0)b.position.y+=p*Math.abs(v)}
 if(a.kind==='pig'){if(b.snout)b.snout.rotation.z=u*.18*turn;if(o.paper40?.belly)o.paper40.belly.scale.x=.315+p*.37*beat}
 if(a.kind==='cat'&&g.fish){g.fish.rotation.x=p*2*turn;g.fish.scale.setScalar(1+p*.56)}
 if(a.kind==='fruit'&&b.ears){b.ears.rotation.z+=p*3*turn;if(k%5===0)b.position.y+=p*1.5}
 if(a.kind==='dog'&&o.extra?.eyes)for(let [i,x] of o.extra.eyes.entries()){x.rotation.y=p*(i?-4:4)*beat;x.scale.y=1+p*sin(t*8+i)}
 if(a.kind==='crab'&&o.paper40?.jelly)o.paper40.jelly.scale.x=.69+p*turn
 }
}
function townLife(d,l){
 let night=hour()>20||hour()<5
 if(night&&d.housesAt!==date()){
 let h=pick(S.land.filter(o=>o.kind==='cottage'&&dist(o,me)>7&&!o.open&&!o.walkUntil&&!S.folk.some(a=>a.inside&&a.id===o.owner)))
 if(h){let x=h.x+rand(-.64,.64),z=h.z+rand(-.5,.5)
 if(!blocked(x,z,h)&&!S.land.some(q=>q!==h&&Math.hypot(q.x-x,q.z-z)<3.1)&&!S.folk.some(a=>Math.hypot(a.x-x,a.z-z)<2.4)){
 h.x=x;h.z=z;h.walkUntil=S.time+2;d.housesAt=date();d.diary.unshift(date()+'일　아무도 보지 않을 때 집이 한 걸음 옮겨 갔다.');d.diary.length=min(d.diary.length,30)}
 }}
 for(let a of l){
 let p=profile(a)
 if(a.diet50&&a.food<46&&(!p.meal||p.meal<S.time)){
 p.meal=S.time+16
 if(['cat','crab'].includes(a.diet50)){if(dist(a,pond)<6&&d.fish>0){a.food+=18;d.fish--}else{p.tx=4;p.tz=-4;p.end=S.time+8;p.act='물고기 냄새 따라가기'}}
 else if(a.bag){a.bag--;a.food+=24;a.eating=S.time+2}
 }
 if(a.kind==='cat'&&dist(a,pond)<6&&d.fish&&(!p.catch||p.catch<S.time)){p.catch=S.time+24;d.fish--;a.bag++;a.eating=S.time+2}
 if(a.kind==='pig'&&a.food<61){let wing=near(a,l.filter(q=>q!==a&&(trait(q,4)||q.fly40>S.time)));if(wing&&closeTo(a,wing,2)&&!a.fly40){a.fly40=S.time+5;a.safe40={x:a.x,z:a.z};wing.fly40=0;say(a,'딱 한 번만 빌릴게!')}}
 }
}


function landscape(){
 let seed=73351,R=()=>((seed=seed*16807%2147483647)/2147483647)
 let u=new T.Object3D()
 for(let k of ['fern','bell']){
 let m=add(root,new T.InstancedMesh(geo[k],cloth.clone(),mobile?180:375));m.material.onBeforeCompile=s=>{s.uniforms.time=sceneClock;s.vertexShader='uniform float time;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=position.y*.16*sin(time*2.3+instanceMatrix[3].x*.7+instanceMatrix[3].z);')}
 for(let i=0;i<m.count;i++){
 let x=(R()-.5)*36,z=(R()-.5)*36
 if(i<48){x=(R()-.5)*17;z=1-x*.2+(i%2?-1:1)*(2.06+R()*.86)}
 if(Math.hypot(x-7,z+4)<3.94||Math.abs(x)<1.28||Math.abs(z+x*.2-1)<1.86){x=R()*9-13;z=-R()*5-7}
 u.position.set(x,Canopy.height(x,z),z);u.rotation.y=R()*1.7-.85;u.scale.setScalar(.68+R()*.84);u.updateMatrix();m.setMatrixAt(i,u.matrix)
 }groves.push(m)}
 for(let i=0;i<12;i++){
 let m=plane(.133,.229,new T.MeshBasicMaterial({color:0x83562f,opacity:0,transparent:true,depthWrite:false,map:shadeMap}),0,0,0,root);m.at=-50;footprints.push(m)
 let f=grp(root);part(f,i%2?0xff915d:0xffdd8c,0,0,0,.102,.077,.194);part(f,0xee713d,0,0,-.211,.121,.035,.075);fish.push(f)
 }
 for(let i=0;i<24;i++){
 let a=i*2.3999,r=3.57+R()*.29,x=7+r*sin(a),z=-4+r*cos(a)
 if(Math.abs(z+4)<.96)continue
 let w=grp(root);w.position.set(x,.11,z)
 for(let k=-1;k<2;k++)part(w,0x55934d,k*.08,.21,.06*k,.045,.28+R()*.22,.046).rotation.z=k*.34
 if(i%2)part(w,0xb35a39,0,.59,0,.063,.166,.056)
 }
 water=add(root,new T.Mesh(new T.CircleGeometry(3.42,72),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{tm:sceneClock},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float tm;void main(){vec2 p=q-.5;float w=length(p);float v=sin(126.*p.y+4.*sin(33.*p.x+tm)+tm*2.);float m=smoothstep(.94,1.,v)*smoothstep(.22,.75,cos(37.*p.x+tm));float edge=smoothstep(.43,.5,w);gl_FragColor=vec4(mix(vec3(.15,.65,.72),vec3(.65,.96,.82),edge)+vec3(.45*m+.18*smoothstep(.96,1.,sin(152.*w+tm*2.))),.53);}' })))
 water.rotation.x=-PI/2;water.position.set(7,.195,-4)
 moon=grp(root);part(moon,0xfff1bc,0,0,0,1.28,1.28,.36);for(let k of [-1,1])faces.push(part(moon,0x463450,k*.38,.076,.344,.104,.188,.07))
 for(let i=0;i<7;i++){let m=grp(root);m.position.set(-3+i*1.12,.32,3.38-.23*i);part(m,0xff9f87,0,0,0,.151,.159,.144);for(let k of [-1,1])part(m,0x452237,.048*k,.02,.14,.019);for(let k=0;k<6;k++)part(m,0xffebaa,.14*sin(k*PI/3),.14*cos(k*PI/3),-.04,.103);reflections.push(m)}
 mirror=grp(root);mirror.position.set(-3.26,.16,-1.78)
 part(mirror,0x8e5437,0,1,0,.74,1,.1);part(mirror,0x80b5ae,0,1,.055,.664,.93,.095);let clone=add(mirror,rig('lion'));clone.scale.setScalar(.65);clone.position.set(0,.34,.21);mirror.actor=clone
 bloomLight=new T.PointLight(0xffb662,2,7);bloomLight.position.set(2.9,1.42,2);root.add(bloomLight)
 for(let i=0;i<28;i++){let x=24*cos(i*.225),z=24*sin(i*.225);part(root,i%2?0x89a657:0x659955,x,.1,z,2.6,1.53+R()*2,3.1)}
}
function world(t,dt){
 sceneClock.value=t;let d=D(),night=hour()>=19||hour()<5
 root.visible=!Wild.inside()&&!S.r2.belly
 if(S.r2.belly)bellyArt()
 if(!root.visible)return;breeze(t)
 let rain=S.weather==='rain',p=follow()
 for(let m of footprints)m.material.opacity=clamp(1-(t-m.at)/4,0,1)*(rain?.92:.51)
 for(let [i,f] of fish.entries()){
 f.visible=i<d.fish;let a=t*(.51+.023*i)+i*3.4,r=1.28+.15*i
 f.position.set(7+r*sin(a),.136,-4+r*cos(a));f.rotation.y=a+PI/2+.21*sin(t*8+i)}
 water.scale.setScalar(d.flood>S.time?1.79:1)
 for(let m of groves)m.material.color.set([0xffffff,0xadffcc,0xffb073,0xecfaff][d.season%4])
 for(let m of reflections)m.rotation.y=Math.atan2(me.x-m.position.x,me.z-m.position.z)
 moon.visible=night;moon.position.set(p.x-3*cos(yaw)-6*sin(yaw),4.1,p.z-6*cos(yaw)+3*sin(yaw))
 moon.quaternion.copy(cam.quaternion);for(let o of faces)o.scale.y=sin(t*1.47)>.979?.02:.188
 mirror.actor.rotation.y+=sin(me.dir-mirror.actor.rotation.y)*min(1,dt*2.3);mirror.actor.head.rotation.z=.129*sin(t*2)
 bloomLight.intensity=night?3+.4*sin(t*4):0
 sun.intensity*=.93+.12*sin(t*.29);sky.intensity*=.94;rim.intensity*=1.25
 if(night){fog.color.lerp(new T.Color(0x334576),.45);rim.color.set(0x9ebaff)}else rim.color.set(0xffdda4)
 let br=S.r2.birth
 if(br&&S.time-br.start>3.78&&!br.reacted){br.reacted=true;let a=by(br.id);if(a){let b=near(a,out().filter(q=>q!==a))||me;say(b,a.job==='포식'?'방금 종이도 같이 먹었어?':'어, 네 발이 아직 연필이야.');say(a,'여기가… 바깥이야?');b.scared=1;b.dir=Math.atan2(a.x-b.x,a.z-b.z)}}
 if(d.haunt>S.time){fog.color.lerp(new T.Color(0x9462b4),.52);sparks.material.color.set(0xff8ca8)}else sparks.material.color.set(0xfff49e)
}

const dreams=['','사자만 남은 들판','아이스크림 소나기','물고기의 낚싯대','접시 위의 나','과일 없는 나무','모두 눈을 감은 밤']
const secrets=['','혼자 남을까 봐 그랬어. 정말이야.','녹아도 좋으니까 날개가 있었으면 좋겠어.','내가 잡은 물고기들도 집에 가고 싶겠지?','먹히는 쪽은 이렇게 무섭구나.','머리에 아무것도 없어도 같이 놀아 줄래?','거짓말한 다음 날엔 눈을 못 뜨겠어.']
let dream=null,insideArt=null,cut=null
function sleep(id){
 if(S.dead||S.r2.end||S.r2.belly||movie||dream)return
 let a=by(id)||pick(folk().filter(q=>q.id<=6))
 if(!a)return hint('아직 아무도 꿈을 꾸지 않아.')
 let i=clamp(names.indexOf(a.kind),1,6),s=new T.Scene(),c=new T.PerspectiveCamera(40,cam.aspect,.1,60)
 let lamp=add(s,new T.DirectionalLight(0xffead8,2.15));lamp.position.set(4,8,4);add(s,new T.HemisphereLight(0xffefee,0xefd3f0,1.85))
 s.background=new T.Color([0,0xa38ad8,0xffb5ba,0x61bcca,0xcc6a7d,0x74bfa3,0x49466d][i])
 part(s,i===4?0xfff3da:0x584672,0,-.23,0,5.3,.24,5.3)
 let hero=add(s,rig('lion')),orbs=[],props=[]
 for(let j=0;j<10;j++){
 let o=grp(s),v=j*.628;o.position.set(4.32*sin(v),0,4.32*cos(v));props.push(o)
 if(i===1||i===6){let p=add(o,rig(i===1?'lion':names[1+j%6]));p.rotation.y=v+PI;p.scale.setScalar(.72)}
 if(i===2){part(o,0xffddb3,0,.4,0,.27,.6,.27);part(o,j%2?0xfd83a6:0xfff4ca,0,.92,0,.46)}
 if(i===3){part(o,0xffb056,0,.9,0,.65,.35,.34);part(o,0x2a1740,.31,1,.28,.048);part(o,0x593539,.5,.47,0,.021,.74,.021)}
 if(i===4){let p=add(o,rig('crab'));p.scale.setScalar(.64)}
 if(i===5){part(o,0x775650,0,.8,0,.18,1.3,.19);model(o,'grove',0,.03,0,.58)}
 }
 for(let [x,z] of [[-2,1],[1.2,-2.3],[2.5,.9]]){let o=grp(s);o.position.set(x,.45,z);part(o,0xffda63,0,0,0,.32);part(o,0xfff5b7,0,0,.25,.09,.18,.065);orbs.push(o)}
 let shadow=part(s,0x351838,0,.3,0,.38)
 dream={s,c,hero,a,i,orbs,props,shadow,x:0,z:2.4,t:0,hit:0,dx:0,dz:2.4};decorate(dream);reset();document.body.classList.add('dream50');$('wake50').hidden=false;$('dream50').hidden=false;score()
}
function wake(win){
 if(!dream)return
 let {a,i}=dream;dream=null;document.body.classList.remove('dream50');$('wake50').hidden=$('dream50').hidden=true;reset()
 if(win){a.word50=secrets[i];if(!D().found.includes(i)){D().found.push(i);a.trust+=12;Paper.awaken(a,12);me.food=min(100,me.food+15)}
 note(a.name+'의 꿈에서 들었다. “'+secrets[i]+'”',a,me,6);D().haunt=S.time+16}
 else hint('꿈에서 깼다.');score();save()
}
function dreamFrame(dt){
 let d=dream;if(!d||document.hidden)return
 let {c,s,hero,orbs,shadow}=d;d.t+=dt;let t=d.t
 c.aspect=cam.aspect;c.position.set(0,9,7).multiplyScalar(max(1,.94/c.aspect));c.lookAt(0,0,0);c.updateProjectionMatrix();c.updateMatrixWorld()
 let x=keys.has('KeyD')-keys.has('KeyA'),z=keys.has('KeyS')-keys.has('KeyW')
 if(!x&&!z){x=d.dx-d.x;z=d.dz-d.z}else{d.dx=d.x;d.dz=d.z}
 let l=Math.hypot(x,z)
 if(l>.08){let m=min(3.9*dt,l);d.x=clamp(d.x+x*m/l,-3.37,3.37);d.z=clamp(d.z+z*m/l,-3.37,3.37);hero.rotation.y=Math.atan2(x,z)}
 hero.position.set(d.x,.047+.12*Math.abs(sin(t*8)),d.z);hero.scale.setScalar(.67)
 shadow.position.x=sin(t*1.56)*2.66;shadow.position.z=cos(t*1.9)*1.71
 if(dist(d,shadow.position)<.61&&t>d.hit){d.hit=t+3;d.x=0;d.z=2.4;R2.sfx('hit')}
 d.props.forEach((o,i)=>{o.position.y=d.i===2?4-(t+i*1.6)%4:.24*sin(t+i);o.rotation.y=.18*sin(t*.7+i)})
 for(let o of orbs){o.position.y=.47+.15*sin(t*4);if(o.visible&&dist(o.position,d)<.69){o.visible=false;R2.sfx('bell')}}
 let n=orbs.filter(o=>o.visible).length
 $('dream50').textContent=d.a.name+'의 꿈 · '+dreams[d.i]+'　'+(3-n)+'/3\n바닥을 누르거나 WASD로 불빛을 모아 줘.'
 d.dial.rotation.z=t*.024;renderer.render(s,c);if(!n)wake(true)
}
let tilt,focusState=true
function render(dt){
 if(!focusState||!ForestTech.enabled()||Wild.inside()||S.r2.belly||S.r2.birth||!renderer.capabilities.isWebGL2)return ForestTech.render(dt)
 try{
 let w=el.width,h=el.height
 if(!tilt){
 let rt=new T.WebGLRenderTarget(w,h);rt.depthTexture=new T.DepthTexture(w,h)
 let s=new T.Scene(),c=new T.OrthographicCamera(-1,1,1,-1,0,2)
 let u={colorTex:{value:rt.texture},zTex:{value:rt.depthTexture},stepUV:{value:new T.Vector2()},focal:{value:12},lens:{value:new T.Vector2()}}
 let material=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:u,vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:`
 varying vec2 q;
 uniform sampler2D colorTex,zTex;
 uniform vec2 stepUV,lens;
 uniform float focal;
 void main(){
 float z=texture2D(zTex,q).r;
 float depth=lens.x*lens.y/(lens.y-z*(lens.y-lens.x));
 float dist=abs(depth-focal);
 float amount=smoothstep(1.8,7.8,dist);
 vec3 color=texture2D(colorTex,q).rgb;
 vec3 b=vec3(0.);
 for(int k=0;k<8;k++){
 float theta=float(k)*2.399;
 vec2 v=vec2(sin(theta),cos(theta))*stepUV*(.35+amount*sqrt(float(k))*1.28);
 b+=texture2D(colorTex,q+v).rgb;
 }
 b*=.125;
 color=mix(color,b,.19+.77*amount);
 color+=max(b-.65,vec3(0.))*.16;
 color*=vec3(1.035,1.015,.998);
 float corner=dot(q-.5,q-.5);
 color*=1.-.32*corner;
 gl_FragColor=vec4(color,1.);
 #include <colorspace_fragment>
 }`})
 add(s,new T.Mesh(new T.PlaneGeometry(2,2),material));tilt={s,c,rt,u}
 }
 let {s,c,rt,u}=tilt
 if(w!==rt.width||h!==rt.height)rt.setSize(w,h)
 u.stepUV.value.set(1/w,1/h);u.lens.value.set(cam.near,cam.far);u.focal.value=cam.position.distanceTo(focus)
 renderer.setRenderTarget(rt);renderer.render(scene,cam);renderer.setRenderTarget(null);renderer.render(s,c);ForestTech.stats.fx++
 }catch(e){renderer.setRenderTarget(null);focusState=false;console.warn('렌즈 효과를 껐어.',e);ForestTech.render(dt)}
}
function itemMenu(){
 let l=S.land.filter(a=>a.lot50!=null)
 box('마을 산책',l.length?'장소를 고르면 사자가 찾아가. 도착한 뒤 마을 메뉴에서 이용할 수 있어.':'아직 공사를 시작하지 않았어. 모은 가지 세 개로 첫 건물이 생겨.',l.map(a=>[a.name+' · '+(a.finish>S.time?'공사 중':Math.round(dist(a,me))+'걸음'),()=>{if(dist(a,me)<3&&a.finish<=S.time){service(me,a.lot50);hint(a.name+'에 다녀왔어.')}else{auto={x:a.x,z:a.z+1.49,until:S.time+32};hint(a.name+' 쪽으로 출발!')}}]))
}
function insideDecor(){
 let g=grp(scene);g.position.y=45
 let base=part(g,0xa4475d,0,.018,0,3.7,.026,3.71);base.receiveShadow=true
 for(let i=0;i<16;i++){
 let t=i*TAU/16;part(g,i%2?0xea9188:0xc9697e,3.4*sin(t),.32,3.4*cos(t),.27,.43,.241)
 part(g,0xffc598,2.89*sin(t),.14,2.89*cos(t),.072)
 }
 for(let i=0;i<8;i++){
 let p=grp(g);p.position.set(2.77*sin(i*1.5),0,2.77*cos(i*1.5))
 part(p,0xffd49b,0,.24,0,.068,.22,.068);part(p,0xc64843,0,.44,0,.166,.122,.166)
 }
 g.towns=[]
 for(let i=0;i<4;i++){let h=grp(g);g.towns.push(h);h.position.set((i%2?1:-1)*1.51,.05,i<2?-1.42:1.47)
 part(h,0xffcf80,0,.35,0,.77,.71,.73,boxGeo);part(h,0x78496a,0,.76,0,.63,.41,.59)
 part(h,0x66364b,0,.226,.379,.24,.46,.04,boxGeo);part(h,0xffac44,.06,.247,.41,.036)
 part(h,0xffdea2,.39,.59,0,.064,.236,.191)
 }
 g.friends=[]
 for(let i=0;i<3;i++){let q=add(g,rig(['bun','pig','cat'][i]));q.scale.setScalar(.39);g.friends.push(q)}
 return g
}

function bellyArt(){
 let p=S.r2.belly
 if(!insideArt)insideArt=insideDecor()
 insideArt.visible=true;insideArt.towns.forEach((o,i)=>o.visible=i<(p.houses||0))
 let n=S.folk.filter(a=>a.caught===p.who&&!a.gone).length
 insideArt.friends.forEach((o,i)=>{o.visible=i<n;o.position.set(sin(p.t+i)*1.7,.16+.1*sin(6*p.t+i),1.88*cos(p.t+i));o.rotation.y=p.t+i})
}
function bellyStep(p,dt){
 let a=by(p.who);if(!a)return
 S.time+=dt
 if(S.time>=day*30){S.time=day*30;delete S.r2.belly;return}
 if(p.t>(p.next50||0)){
 p.next50=p.t+.5
 for(let q of out())if(q!==a){q.food=max(1,q.food-.21);if(!q.party)move(q,sin(q.id+p.t*.1),cos(q.id*.3+p.t*.1),1,.45)}
 tick(.5)
 }
 if(p.pilot){move(a,stickX+keys.has('KeyD')-keys.has('KeyA'),stickY+keys.has('KeyS')-keys.has('KeyW'),3,dt);p.x=-2;p.z=2}
}
function bellyMenu(){
 let p=S.r2.belly;if(!p)return
 let a=by(p.who),l=S.folk.filter(q=>q.caught===p.who&&!q.gone)
 box('안쪽 마을','<p>'+safe(namesOf(a))+'의 배 속 · '+(p.houses||0)+'채<br>'+safe(l.map(namesOf).join(', ')||'누군가 구석에서 손을 흔든다.')+'</p><p>밖에서도 시간이 흘러. 집을 지으면 위액을 피할 수 있어. 조종 중에는 이동 키로 주인의 몸을 움직여.</p>',[['친구와 집 짓기',()=>{if(!p.rescued)return hint('왼쪽 아래에서 먼저 친구를 찾아 줘.');p.houses=min(4,(p.houses||0)+1);p.pilot=false;note('뱃속에 집을 지었다.',me,a)}],[p.pilot?'조종 멈추기':'몸 조종하기',()=>{p.pilot=!p.pilot;hint(p.pilot?'방향을 바꿔 봐. 바깥에서 발이 움직여.':'다시 배 속으로.')}],['친구와 매듭 풀기',()=>{if(!p.rescued)return hint('왼쪽 아래 친구를 먼저 찾아 줘.');let n=[0,1,2].find(i=>!p.knots.includes(i));if(n!=null)p.knots.push(n);if(p.knots.length===3)R2.leaveBelly(true)}],['밖으로 탈출',()=>R2.leaveBelly(false)]])
}
function direct(title,a){
 if(!a||S.dead||S.r2.end||S.r2.belly||Wild.inside()||panel.open||dream)return
 R2.reel(title,a);if(Wild.privateMode())return
 if(S.r2.director&&!cut&&dist(me,a)<10){cut={a,t:performance.now(),other:near(a,out().filter(q=>q!==a))||me};muteUntil=performance.now()+560}
}
function camera(){
 if(!cut)return
 let t=(performance.now()-cut.t)/1000
 if(t>3.6||Wild.inside()||S.r2.belly||keys.size||stickX||stickY||auto){cut=null;return}
 let a=t<2.1?cut.a:cut.other
 if(!real(a))return
 let w=sin(PI*t/3.6)*.62,p=new V(a.x,Canopy.h(a)+1.17,a.z)
 cam.position.lerp(p.clone().add(new V(3*sin(yaw),1.51,3*cos(yaw))),w);cam.lookAt(focus.clone().lerp(p,w));cam.updateMatrixWorld()
}
function hub(){
 let d=D(),q=near(me,S.land.filter(o=>o.lot50!=null&&o.finish<=S.time)),door=near(me,out().filter(a=>trait(a,3)))
 let actions=[['마을 산책',itemMenu],['주민들의 속마음',residents],['마을 연대기',history],['꿈에 들어가기',dreamMenu],['몸짓 연습',()=>motionPage(0)],[ForestTech.enabled()?'렌즈 효과 끄기':'렌즈 효과 켜기',()=>{ForestTech.toggle()}],[S.r2.director?'자동 감독 끄기':'자동 감독 켜기',R2.direct]]
 if(q&&dist(q,me)<3)actions.unshift([q.name+' 이용',()=>{service(me,q.lot50);hint(q.name+'에 다녀왔어.')}])
 if(door&&dist(door,me)<4)actions.unshift([door.name+' 속으로',()=>R2.swallow(door)])
 box('5.0　·　살아 있는 마을','<p>'+d.style+' 마을　·　물고기 '+d.fish+'마리<br>주민이 세운 시설 '+S.land.filter(o=>o.lot50!=null).length+'곳　·　꿈 '+d.found.length+'/6</p><p>'+safe(d.diary[0]||'곧 첫 이웃이 가지를 주우러 떠날 거야.')+'</p>',actions)
}
function history(){box('마을 연대기',D().diary.map(x=>'<p>'+safe(x)+'</p>').join('')||'아직 첫날이야.',[['마을로',hub]])}
function residents(){
 box('주민들의 속마음',folk().map(a=>{let p=profile(a),r=Object.values(D().links).filter(l=>l.ids.includes(a.id)&&l.word!=='이웃').slice(-3)
 return '<p><b>'+safe(a.name)+'</b>　'+(p.side||'')+'<br>'+safe(wishes[p.goal]||'자유로운 여행')+' · '+safe(p.act)+'<br>'+safe(r.map(l=>namesOf(by(l.ids.find(i=>i!==a.id)))+'와 '+l.word).join(' / '))+' '+safe((a.bits50||[]).map(i=>features[i]).join(' · '))+'</p>'}).join(''),[['마을로',hub]])
}
function dreamMenu(){box('잠든 이웃의 꿈','<p>집에서 잠을 잘 때도 가끔 꿈에 들어가. 검은 그림자를 피해 황금 불빛 세 개를 모아 봐.</p>',folk().filter(a=>a.id<=6).map(a=>[a.name+' · '+dreams[a.id],()=>sleep(a.id)]))}
function motionPage(i){box('몸짓 연습','<p>사자 또는 관찰 중인 이웃이 보여 줘.</p>',motions.slice(i,i+8).map((s,j)=>[s,()=>{let a=follow();a.m50=i+j;a.pose50=S.time+2.4;a.wait=2.4}]).concat([['다음 동작',()=>motionPage((i+8)%32)]]))}
function startUI(){
 document.body.insertAdjacentHTML('beforeend','<button hidden id="wake50">꿈에서 깨기</button><div id="dream50" hidden></div><button hidden id="gut50">안쪽 마을</button>')
 $('wake50').onclick=()=>wake(false);$('gut50').onclick=bellyMenu
 window.addEventListener('pointerdown',e=>{if(!dream||e.target===$('wake50'))return;e.stopImmediatePropagation();let ray=new T.Raycaster(),v=new V();ray.setFromCamera(new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2),dream.c)
 if(ray.ray.intersectPlane(new T.Plane(new V(0,1,0),0),v)){dream.dx=clamp(v.x,-3.37,3.37);dream.dz=clamp(v.z,-3.37,3.37)}},true)
 window.addEventListener('keydown',e=>{if(!dream)return;e.stopImmediatePropagation();if(e.code==='Escape')wake(false);else keys.add(dirs[e.code]||e.code)},true)
}

let muteUntil=0,lastBeat='',lastStep=0,nextFx=0
const tempo=[88,112,102,120,108,85,68,139,76,63,94,72],keys50=[62,65,60,64,63,62,57,60,65,59,62,62],chords=[[0,4,5,3],[0,2,3,4],[3,4,2,5],[0,5,1,4],[1,4,0,5],[0,5,3,4],[0,1,0,5],[0,5,6,4],[0,6,3,5],[0,3,5,4],[0,4,3,0],[0,5,2,0]]
function musicLayer(tone,hush){
 if(!sound||!audio||!tempo[track]||hush||document.hidden)return
 let t=audio.currentTime,step=Math.floor(bg.currentTime*tempo[track]/30),bar=Math.floor(step/8)%16,minor=[5,6,7,8,9,11].includes(track)
 let chord=(bar>=12?[3,5,4,0]:chords[track])[bar%4],vol=S.town.vol,fx=S.town.fx
 if(t>nextFx){nextFx=t+rand(3,6)
 let q=near(me,out().filter(a=>a.work||a.speech||a.swing>0))
 if(q&&dist(q,me)<12){if(q.swing>0)tone(290,53,.21,.21*fx,q,0,'square');else tone(277,237,.14,.065*fx,q)}
 if(Wild.inside()){tone(1330,1260,.19,.041*fx);tone(1862,1856,.21,.023*fx,me,.11);if(hour()>19)for(let i=0;i<3;i++)tone(174,83,.12,.26*fx,{x:me.x-2,z:me.z},i*.215,'triangle')}
 }
 if(me.move>0&&t>lastStep){
 let stone=S.land.some(o=>o.facility===9&&dist(o,me)<1.3),mud=S.weather==='rain'||dist(me,pond)<4.7
 let h=Wild.inside()?225:stone?406:mud?82:138
 tone(h,h*.42,.101,.12*fx,me,0,stone?'square':'triangle');if(mud)tone(120,257,.166,.09*fx,me,.055)
 lastStep=t+.235}
 if(lastBeat===track+'/'+step)return
 lastBeat=track+'/'+step
 function hz(n){return 440*2**((keys50[track]-69+12*Math.floor(n/7)+(minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11])[((n%7)+7)%7])/12)}
 for(let i=1;i<=6;i++){
 let a=by(i);if(!real(a)||dist(me,a)>8||a.inside||step%[0,4,2,4,4,2,8][i]!==i%2)continue
 let f=hz(chord+([0,7,4,0,-7,2,9][i])+[0,2,4,2][(step>>1)%4])
 if(D().haunt>S.time||S.r2.ink>73)f*=1+.014*sin(t)
 tone(f,i===1?f*1.009:f,[0,.79,.27,.37,.78,.2,1.12][i],vol*.125,a,0,i===3||i===4?'triangle':'sine')
 if(i===2)tone(f*2.72,f*2.72,.092,vol*.044,a)
 }
 if(R2.danger()&&step%4===0)tone(hz(chord-14),hz(chord-14)*.98,.61,.14*vol,me,0,'triangle')
}
function before(o,a){
 if(a.id==null)return
 let b=o.body
 b.scale.y=1
 if(b.armL)b.armL.rotation.z=0;if(b.armR)b.armR.rotation.z=0
 for(let k of ['left','right'])if(b[k])b[k].position.y=PIVOTS[a.kind]?.[k]?.[1]??.47
}
function death(a,b){
 incident(a,'실종',b);let d=D();d.haunt=S.time+12
 if(!S.land.some(q=>dist(q,a)<1.4)){let m=install(4,{x:a.x,z:a.z},true);m.name=a.name+'의 기억꽃';m.grave50=a.id}
 if(b&&a.id<7)note(a.name+'의 선율이 숲에서 사라졌다.',a,b,6)
}
function status(){
 $('gut50').hidden=!S.r2.belly
 if(insideArt&&!S.r2.belly)insideArt.visible=false
 if(S.r2.belly?.pilot){let a=by(S.r2.belly.who);if(a)$('hint').textContent='조종 중 · '+a.name+'　'+Math.round(a.x)+' / '+Math.round(a.z)}
}
return {render,load,pose,before,world,camera,ai,tick,hub,trait,features,inherit,incident,death,loop,restore,talk,bellyMenu,bellyStep,status,direct,sleep,wake,dreamFrame,dream:()=>dream,musicLayer,muted:()=>performance.now()<muteUntil,build,service,profile,social,daybreak}
})()
