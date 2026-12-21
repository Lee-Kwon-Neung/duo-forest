'use strict'
const Grove=(()=>{
 const now=()=>S.time, night=()=>hour()>=19||hour()<5
 const data=()=>S.grove??={next:2,turn:0,rumors:[],tracks:[],stock:0,deck:[],history:[],built:0}
 const pick=a=>a[Math.floor(Math.random()*a.length)], awake=a=>alive(a)&&!a.inside&&!a.visitor&&!a.raid&&a.id<100000
 const folk=()=>S.folk.filter(awake), pos=a=>({x:a.x,z:a.z}), speak=(a,s)=>{if(awake(a))say(a,s)}
 const goal={bun:'사자 곁을 혼자 차지하고 싶다',pig:'뿔이 돋는 열매를 찾는다',cat:'생선으로 표를 모은다',crab:'가게에 손님을 들인다',fruit:'과일로 친구를 숨긴다',dog:'빈집의 식량을 노린다',lion:'오늘도 살아남는다'}
 const tales=['두 번째 토끼','숨죽인 밤','하늘에서 온 손','거꾸로 걷는 숲','돌아온 생일 손님','핏빛 달','멈춰 버린 마을','도망친 그림자','두 번째 아침','벗어 놓은 얼굴']
 function note(s){
 let g=data();g.history.unshift(date()+'일 '+Math.floor(hour())+'시　'+s);g.history.length=min(24,g.history.length);log(s,false)
 }
 function absorb(b,a){
 if(!b||!a||b===a||b.id==null||b.id>=100000)return
 b.echo=a.line||a.mem?.[0]||'여기 있으면 아무도 못 찾겠지?'
 b.instinct=a.kind;b.twinFace=b.twinFace||b.kind===a.kind;b.growAt=now()
 if(a.job==='도둑')b.bag++;if(a.kind==='bun')b.trust+=4
 }
 function rumor(a,what,suspect=0){
 let g=data(),w=folk().filter(b=>b!==me&&b!==a&&dist(b,a)<7)
 let source=w[0]||by(a.owner)||a;if(!source||source===me||source.id==null||!awake(source))return
 let r={what,suspect,source:source.id,heard:[source.id],expires:now()+185}
 g.rumors.unshift(r);g.rumors.length=min(6,g.rumors.length)
 Paper.witness(source,suspect,what);source.gossip='나 봤어. '+what;speak(source,source.gossip);note(source.name+'의 목격담이 퍼지기 시작했다. '+what)
 }
 function whisper(){
 let g=data();g.rumors=g.rumors.filter(r=>r.expires>now())
 for(let r of g.rumors){
 let from=pick(folk().filter(a=>r.heard.includes(a.id))),b=from&&near(from,folk().filter(a=>a!==me&&!r.heard.includes(a.id)&&a.id!==r.suspect))
 if(!b||dist(from,b)>7)continue
 r.heard.push(b.id);b.gossip=from.name+'한테 들었어. '+r.what
 memory(b,b.gossip,r.suspect===0?-6:0);if(r.suspect)b.rival=r.suspect
 speak(from,'잠깐, 너만 알고 있어.');speak(b,'정말? '+r.what);break
 }
 }
 function seek(a,b,verb,time=11){if(b)a.intent={...pos(b),who:b.id,verb,end:now()+time}}
 function assign(){
 let g=data(),actors=folk().filter(a=>a!==me&&!a.intent&&!a.party&&!a.mad&&!a.stun)
 if(!actors.length)return
 let a=actors[g.turn++%actors.length],kind=a.instinct&&Math.random()<.38?a.instinct:a.kind
 if(a.echo&&Math.random()<.5)speak(a,a.echo)
 let friends=folk().filter(b=>b!==me&&b!==a&&!b.party&&!b.intent),b=near(a,friends)
 let food=near(a,S.land.filter(o=>o.kind==='oak'||o.kind==='plot'))
 let missing=S.folk.find(x=>x.caught!=null&&alive(by(x.caught)))
 if(missing&&a.id!==missing.caught&&a.job!=='포식'&&kind!=='fruit'&&Math.random()<.65){speak(a,missing.name+' 목소리야!');return seek(a,by(missing.caught),'구출',17)}
 if(a.host!=null&&night()&&by(a.host)&&home(by(a.host))){seek(a,home(by(a.host)),'동거');return}
 if(a.food<26&&a.bag){a.bag--;recover(a);return}
 if((g.turn%4===0||a.bag===0)&&food)return seek(a,food,'채집')
 if(kind==='bun'){if(!Wild.inside()&&!watch)return seek(a,me,'선물')}
 if(kind==='pig'){let cap=near(a,S.land.filter(o=>o.kind==='cap'));if(cap)return seek(a,cap,'열매')}
 if(kind==='cat')return seek(a,a.votes&&b?b:{x:7,z:.38},a.votes&&b?'포섭':'낚시')
 if(kind==='dog'){let h=near(a,S.land.filter(o=>o.kind==='cache'&&o.count>0||o.kind==='cottage'&&by(o.owner)?.bag>0&&o.owner!==a.id));if(h)return seek(a,h,'절도')}
 if((kind==='fruit'||kind==='crab')&&b&&!S.folk.some(x=>x.caught===a.id)&&friends.length>1){
 speak(a,kind==='crab'?'푸딩 하나 남았어.':'저 위에 더 큰 게 있어.')
 seek(b,a,'유인');return seek(a,b,kind==='crab'?'포식':'납치')
 }
 seek(a,b||food,b?'나눔':'채집')
 }
 function brain(a,dt){
 if(a.intent?.end<now())delete a.intent
 if(!awake(a)||a.toss||a.stun||a.party||a.id===S.wildlife.carry||a.id===S.wildlife.hand||sceneBeat?.featured||S.r2.birth||a.hurt||a.mad||a.battle)return false
 let e=data().odd
 if(e?.i===6&&a.id!==e.keep){a.dir=Math.atan2(me.x-a.x,me.z-a.z);return true}
 if(e?.i===1){a.dir=Math.atan2(me.x-a.x,me.z-a.z);return true}
 if(a.sleepUntil>now()){if(a.mad||a.hurt)a.sleepUntil=0;else return true}
 let q=a.intent;if(!q)return false
 let b=q.who!=null?by(q.who):q
 if(!b||q.end<now()||q.who!=null&&(!awake(b)||b===me&&Wild.inside())){delete a.intent;return false}
 if(dist(a,b)>(['동거','절도'].includes(q.verb)?2.2:1.65)){move(a,b.x-a.x,b.z-a.z,2.55,dt);return true}
 delete a.intent;a.wait=.68;a.dir=Math.atan2(b.x-a.x,b.z-a.z)
 let g=data(),v=q.verb
 if(v==='동거'){let h=S.land.find(o=>o.kind==='cottage'&&o.owner===a.host);if(h&&!(h.barricade>now())){if(!Flow.enterNpc(a,h,8))return true;note(a.name+'이 '+by(a.host).name+'의 집으로 들어갔다.')}return true}
 if(v==='절도'){
 let h=S.land.find(o=>o.x===q.x&&o.z===q.z),owner=by(h?.owner)
 if(h?.count>0)h.count--;else if(owner?.bag>0)owner.bag--;else return false
 a.bag++;a.crime=(a.crime||0)+1;a.remorse=79;speak(a,'문이 열려 있길래.');rumor(a,a.name+'가 창고를 털었대.',a.id)
 }else if(v==='채집'||v==='낚시'){
 g.stock++;a.bag++;a.perform=v==='채집'?11:9;a.untilPose=now()+1.4
 if(v==='낚시'){a.votes=1;a.fishCount=(a.fishCount||0)+1;speak(a,'회원만 한 마리씩이야.')}
 else speak(a,'회관 지을 때 쓰자.')
 }else if(v==='포섭'){a.votes=0;b.ally=a.id;a.ally=b.id;b.bag++;b.side=a.side;speak(b,'생선값은 했네.');note(b.name+'의 앞발에 물고기 클럽 도장이 찍혔다.')}
 else if(v==='열매'){let cap=S.land.find(o=>o.kind==='cap'&&o.x===b.x&&o.z===b.z);if(cap){erase(cap);a.horn=true;recover(a);burst(a,0xff95ee);speak(a,'이마가 간질거려!');note(a.name+'의 이마에 작은 뿔이 났다.')}}
 else if(v==='포식'||v==='납치'){
 if(b===me||b.party||b.trust>80||S.folk.some(f=>f.caught===a.id||f.caught===b.id)||folk().length<5)return false
 b.caught=a.id;b.inside=9999;delete b.intent;a.eating=now()+2;a.food=88;a.releaseAt=now()+34;a.cd=36
 Wild.trace(a,b,v);if(v==='포식')Wild.consume(a,b)
 note(b.name+'이 사라졌다. '+a.name+'의 발밑에 발자국이 두 쌍이다.');speak(a,'왜? 나 혼잔데.');burst(a,0xdf7894)
 }else if(v==='구출'){free(b);speak(a,'내 손 잡아!');b.stun=2;note(a.name+'이 숨겨 둔 친구를 찾아냈다.')}
 else if(v==='선물'||v==='나눔'){
 if(a.bag>0){a.bag--;b.bag++;b.food=min(100,b.food+6);speak(a,b===me?'다른 애한텐 주지 마.':'반은 네 거야.');if(b===me)memory(a,'사과를 나눴다.',3)}
 else {speak(a,'우리 집에서 같이 살래?');if(home(a)&&!home(b)&&b!==me){b.host=a.id;b.ally=a.id}}
 }
 return true
 }


 function anomaly(i){
 let g=data(),a=near(me,folk().filter(a=>a!==me))||me
 g.odd={i,at:now(),until:now()+21,who:a.id,keep:a.id,x:me.x,z:me.z,phase:Math.random()*6}
 let e=g.odd
 if(i===0){let bunny=folk().find(x=>x.kind==='bun')||a;e.who=bunny.id;speak(bunny,'내가 먼저 왔는데?')}
 if(i===1){S.r2.chat=null;for(let b of folk())b.speech=0}
 if(i===2)speak(a,'저 손, 어제도 봤어.')
 if(i===4){e.name=S.folk.find(x=>!alive(x))?.name||'이름 없는 친구';speak(a,e.name+'도 온대. 초 하나 더 꽂아 줘.')}
 if(i===5)for(let b of folk())if(b!==me&&['bun','hare','pig'].includes(b.kind)){b.mad=13;b.rage=now()+15;speak(b,'한 입만.')}
 if(i===6)speak(a,'내 옆에서 떨어지지 마.')
 if(i===7)speak(me,'발밑에 있어야지!')
 if(i===8)speak(a,'새벽인데 닭이 두 번 울었어.')
 if(i===9){g.tracks.push({...pos(a),skin:a.kind,until:now()+60});a.size=max(.67,a.size*.96);speak(a,'어제 입던 거야.')}
 note(tales[i]+' · '+a.name+' 곁에서 이상한 일이 벌어졌다.')
 }
 function hamlet(){
 let g=data(),group=folk().filter(a=>a!==me)
 if(g.stock<3||!group.length)return
 let p=vacant();if(!p)return
 let a=pick(group),h=S.land.find(x=>x.kind==='cottage'&&!alive(by(x.owner))&&dist(me,x)>5)
 if(!home(a)&&h){h.owner=a.id;note(a.name+'이 빈집에 불을 켰다.')}
 else if(!home(a)&&g.built%3===0){house(a,p);note(a.name+'이 이웃들과 지붕을 올렸다.')}
 else if(g.built<14){
 let lot=install([1,17,13,16,11,3,6,5,15,7,10,4,21,8][g.built],p,true)
 lot.founder=a.id;note(a.name+'과 이웃들이 '+lot.name+'을 열었다.')
 if(lot.facility===15){a.cult=true;for(let b of group)if(b.ally===a.id)b.cult=true}
 if(lot.facility===21&&S.wildlife.clans.length>1){a.side=((a.side||0)+1)%S.wildlife.clans.length;a.ally=null}
 }else S.town.nuts+=3
 g.stock-=3;g.built++
 }
 function trees(t){
 for(let o of S.land)if(o!==t&&['oak','pine'].includes(o.kind)&&dist(o,t)<5){
 let p={x:o.x+Math.sign(o.x-t.x)*.85,z:o.z+Math.sign(o.z-t.z)*.85}
 if(dist(me,o)>3&&!blocked(p.x,p.z,o)&&!S.land.some(q=>q!==o&&dist(p,q)<radius(q)+1.25)&&!S.folk.some(a=>dist(a,p)<1.5)){o.x=p.x;o.z=p.z}
 o.shake=.9
 }
 if(t.cuts===2){
 let angle=Math.atan2(t.x-me.x,t.z-me.z)
 data().tracks.push({...pos(t),angle,log:true,until:now()+26})
 for(let a of folk())if(a!==me&&dist(t,a)<3)a.stun=2
 }
 }
 function houses(){
 if(Wild.inside())return
 let all=S.land.filter(o=>o.kind==='cottage'&&!(o.barricade>now())&&dist(me,o)>5&&dist(me,o)<22)
 let h=pick(all);if(!h)return
 let rival=near(h,all.filter(x=>x!==h)),target=near(h,folk().filter(a=>a!==me&&!a.party))
 if(!target)return
 let duel=rival&&dist(h,rival)<6
 let dest=duel?rival:target,d=dist(h,dest)||1
 let p={x:h.x+(dest.x-h.x)*1.6/d,z:h.z+(dest.z-h.z)*1.6/d}
 if(duel){rival.shake=1;rival.open=2;h.shake=1;note('두 집이 서로의 울타리를 물어뜯었다.')}
 if(dist(p,me)>4&&!blocked(p.x,p.z,h)&&!S.land.some(o=>o!==h&&dist(p,o)<radius(o)+2)&&!folk().some(a=>dist(p,a)<2.3)){
 h.from={...pos(h),time:now()};h.x=p.x;h.z=p.z
 }
 h.open=3;h.hungry=now()+12
 if(dist(h,target)<3&&!target.intent){target.inside=6;target.food=max(0,target.food-14);h.shake=1;note('문이 먼저 입을 벌렸다. '+target.name+'의 신발만 남았다.')}
 }
 function tickWorld(){
 if(S.dead||R2.paused())return
 let g=data(),e=g.odd,t=now()
 if(e&&e.until<t){delete g.odd;e=null}
 if(g.cover&&dist(me,g.cover)>1.4)delete g.cover
 if(t<g.next&&!(g.stone&&g.stone.until<t))return
 g.next=t+1
 g.tracks=g.tracks.filter(q=>q.until>t).slice(-14)
 if(g.cover&&dist(me,g.cover)>1.4)delete g.cover
 if(g.stone&&g.stone.until<t){let a=by(g.stone.id);if(awake(a)&&dist(a,g.stone)<9){damage(a,5,me);a.stun=1}delete g.stone}
 if(g.lure&&g.lure.until<t)delete g.lure
 if(e?.i===2&&t-e.at>4&&!e.taken){let a=by(e.who);if(awake(a)&&a!==me){a.inside=6;note('손이 '+a.name+'을 데려갔다. 여섯 번 숨을 쉬자 돌아왔다.')}e.taken=true}
 if(e&&e.i===7&&Math.hypot(me.x-e.x,me.z-e.z)>6&&!e.paid&&!Wild.inside()){
 e.paid=true;if(me.bag>0){me.bag--;note('내 그림자가 사과를 하나 물고 달아났다.');speak(me,'사과 돌려줘!')}
 }
 if(e&&e.i===8&&!e.paid&&t-e.at>8){e.paid=true;for(let a of folk())if(a!==me){a.sleepUntil=0;a.wait=0}note('잠이 덜 깬 이웃들이 한꺼번에 문을 나섰다.')}
 if(!e&&night()&&!Wild.inside()&&!S.r2.birth&&!sceneBeat&&!S.wildlife.incident&&!(g.lastNight>t)){
 if(!g.deck.length)g.deck=tales.map((_,i)=>i)
 anomaly(g.deck.splice(Math.floor(Math.random()*g.deck.length),1)[0]);g.lastNight=t+64
 }
 if(!(g.nextJob>t)){assign();g.nextJob=t+2.6}
 if(!(g.news>t)){
 whisper();hamlet();if(night())houses();g.news=t+10
 for(let a of folk())if(a!==me){
 if(a.releaseAt&&a.releaseAt<t){free(a);delete a.releaseAt}
 if(a.cult&&night()){a.perform=9;a.untilPose=t+2;a.food=min(100,a.food+5)}
 let h=home(a)||by(a.host)&&home(by(a.host))
 if(night()&&h&&!a.party&&!a.intent&&Math.random()<.23){a.sleepUntil=t+7;a.wait=7}
 if(g.odd?.i===6)continue
 let prisoner=S.folk.find(b=>b.caught===a.id)
 if(prisoner)speak(a,prisoner.name+' 목소리로… 꺼내 줘.')
 if(a.rival!=null&&a.gossip&&a.trust<0&&S.land.some(o=>o.facility===16)&&!a.cell){let b=by(a.rival);if(awake(b)&&b!==me&&dist(a,b)<3){b.stun=5;a.cell=t+20;speak(a,'회관에서 판결이 날 때까지 기다려.');g.tracks.push({...pos(b),cell:true,until:t+5})}}
 if(a.cell<t)delete a.cell
 }
 }
 if(g.odd?.i===1){for(let b of folk())b.speech=0;S.r2.chat=null}
 if(S.r2.birth&&g.birth!==S.r2.birth.start){g.birth=S.r2.birth.start;let b=near(me,folk().filter(b=>b!==me&&b.id!==S.r2.birth.id));if(b)speak(b,'연필이다! 다들 비켜!')}
 if(g.lure){
 let list=folk().filter(a=>a!==me&&dist(a,g.lure)<2.3)
 if(list.length){let a=list[0];recover(a);if(g.lure.bitter){a.stun=4;speak(a,'어… 혀가 파래.')}else if(list[1]){a.rival=list[1].id;list[1].rival=a.id;damage(list[1],6,a)}delete g.lure}
 }
 }
 function barrier(x,z){
 return S?.grove?.tracks?.some(a=>{
 if(!a.log||a.until<now())return false
 let dx=x-a.x,dz=z-a.z,u=dx*Math.sin(a.angle)+dz*Math.cos(a.angle)
 return u>-.3&&u<2.9&&Math.abs(dx*Math.cos(a.angle)-dz*Math.sin(a.angle))<.47
 })||false
 }
 function item(){return data().tracks.find(a=>a.skin&&dist(a,me)<2)}
 function roar(){
 let g=data(),e=g.odd;if(!e||Wild.inside())return
 if(e.i===1||e.i===2&&!e.taken||e.i===7||e.i===6){
 if(e.i===7&&e.paid)me.bag++
 let b=by(e.who);if(awake(b)&&b!==me)memory(b,'네 포효가 어둠을 걷어 냈어.',8)
 note(tales[e.i]+'을 포효로 끝냈다.');delete g.odd;burst(me,0xffdf85)
 }
 }
 function special(){
 if(watch||Wild.inside()||R2.paused()||S.dead||S.wildlife.tree||S.wildlife.fake)return
 let custom=Canopy.site();if(custom)return custom
 let a=getTarget(),g=data()
 let e=g.odd,b=by(e?.who)
 if(e&&e.i===0&&awake(b)&&dist(me,b)<3.8)return ['구별하기',()=>box('둘 중 누가 진짜야?','<p>한쪽은 어제의 일을 기억한다. 다른 쪽은 내 말만 따라 한다.</p>',[['어제 얘기를 꺼낸다',()=>{speak(b,b.mem[0]||'네가 처음 여기 왔을 때 나랑 눈이 마주쳤지.');memory(b,'진짜 나를 알아봤다.',8);g.peel=(g.peel||0)+1;delete g.odd;note('가짜 이웃이 얇은 껍질로 접혔다.')}],['가짜와 악수한다',()=>{me.forbidden=true;me.growAt=now();delete g.odd;note('손이 닿자 갈기 사이로 눈이 떴다.')} ]])]
 if(e?.i===4&&awake(b)&&dist(me,b)<4)return ['생일상',()=>{if(!me.bag)return hint('사과 한 알이 필요해.');me.bag--;for(let a of folk())if(a!==me&&dist(a,me)<7)memory(a,'빈자리에도 접시를 놓아 주었다.',6);delete g.odd;note(e.name+'의 접시에서 사과가 사라졌다.');burst(me,0xfdd679)}]
 if(item())return ['탈피 조사',()=>{let q=item();if(!q)return;g.tracks.splice(g.tracks.indexOf(q),1);g.peel=(g.peel||0)+1;note('껍질에 아직 심장 소리가 남았다.');hint('껍질을 얻었다. 행동을 길게 눌러 미끼를 만들 수 있어.')}]
 if(a?.kind==='cottage'&&a.barricade>now())return ['치우기',()=>{a.barricade=0;S.wood++;hint('탁자를 걷어 냈어.')}]
 if(a?.kind==='cottage'&&a.hungry>now())return ['엿보기',()=>box('문틈 사이','<p>문고리가 스스로 돌아갔다. 아래쪽 경첩 사이로 젖은 혀가 보인다.</p>',[['들어가기',()=>Wild.enter(a)],['막기',tricks]])]
 if(a?.id!=null&&S.folk.some(b=>b.caught===a.id))return ['구출',()=>{free(a);a.stun=2;speak(a,'우리끼리 비밀이랬잖아!')}]
 if(a?.id!=null&&a.trapped>now())return ['구하기',()=>{a.stun=0;a.trapped=0;memory(a,'덫을 풀어 줬다.',16);say(a,'살았다!')}]
 if(a?.sleepUntil>now())return ['훔치기',()=>{if(!a.bag)return hint('빈 주머니야.');a.bag--;me.bag++;rumor(a,'사자가 잠든 이웃의 사과를 훔쳤어.');a.sleepUntil=0}]
 if(a?.kind==='grave'&&!a.searched)return ['조사',()=>{hint('이끼 아래 발자국 두 쌍. 하나는 무덤 안에서 나왔다.');g.peel=(g.peel||0)+1;a.kind==='grave'&&(a.shake=1);a.searched=true}]
 
 }


 function tricks(){
 let a=getTarget(),g=data(),actions=[]
 const add=(label,fn)=>actions.push([label,fn])
 if(a?.facility===11)add('우물에 귀 대기',()=>say(me,(S.folk.find(b=>!alive(b))?.name||'내')+' 목소리야. 아래에서 날 불러.'))
 if(a?.kind==='cottage'){
 add('탁자로 문 막기 · 나무 2',()=>{
 if(S.wood<2)return hint('나무 두 토막이 필요해.')
 if(a.barricade>now())return hint('이미 문을 막았어.')
 S.wood-=2;a.barricade=now()+32;a.hungry=0
 note('문 앞에 탁자를 세웠다. 32초 동안 집이 움직이거나 주민을 삼킬 수 없다.')
 })

 add('창문 엿보기',()=>{let owner=by(a.owner);hint(a.hungry>now()?'저 안에 혀가 있어.':owner?.inside?'커튼 뒤로 '+owner.name+'의 그림자가 움직인다.':'불은 켜졌는데 아무도 없다.')})
 add('창문에 돌 던지기',()=>{a.broken=true;a.shake=1;burst(a,0xbefafe);rumor(by(a.owner)||me,'사자가 유리창을 깼대.');a.open=3})
 }
 if(a?.id!=null&&a.id<100000){
 add('목격자 매수 · 사과 1',()=>{let r=g.rumors.find(r=>r.heard.includes(a.id));if(!r||!me.bag)return hint('지금은 거래할 수 없어.');me.bag--;a.bag++;r.heard=r.heard.filter(n=>n!==a.id);delete a.gossip;memory(a,'모른 척하기로 했다.',5);speak(a,'나? 아무것도 못 봤는데.')})
 add('누명 씌우기',()=>{me.nose=min(7,(me.nose||0)+1);rumor(a,a.name+'가 어젯밤 창고 앞에 있었어.',a.id);memory(a,'없는 얘기를 꾸며냈다.',-12)})
 }
 if(a?.facility===0||a?.kind==='oak'||a?.kind==='pine')add('잎 사이에 숨기',()=>{g.cover=pos(me);hint('움직이면 들켜.')})
 add('돌 던지기',()=>{let b=near(me,folk().filter(a=>a!==me&&!a.party&&dist(me,a)<8));if(!b)return hint('사정거리 안에 아무도 없어.');g.stone={...pos(me),id:b.id,until:now()+.5};me.swing=.32})
 add('먹이 던지기',()=>bait(false))
 if(g.peel)add('껍질 섞은 미끼',()=>bait(true))
 add('덫 놓기 · 나무 1',()=>{if(!S.wood)return hint('나무 한 토막이 필요해.');S.wood--;S.wildlife.traps.push(pos(me));hint('덫을 놓았다.')})
 add(S.wildlife.carry!=null?'내려놓기':'들기 · 업기',()=>Wild.key('KeyT'))
 function bait(bitter){
 if(!me.bag)return hint('사과가 필요해.')
 let x=me.x+Math.sin(me.dir)*3,z=me.z+Math.cos(me.dir)*3
 if(blocked(x,z))return hint('앞이 막혀 있어.')
 me.bag--;if(bitter)g.peel--
 g.lure={x,z,bitter,until:now()+12}
 for(let f of folk())if(f!==me&&dist(f,g.lure)<10)seek(f,g.lure,'미끼')
 }
 box('손재주','<p>사과 '+me.bag+'　껍질 '+(g.peel||0)+'</p>',actions)
 }
 function diary(){
 let g=data()
 box('숲의 뒷이야기','<div class="ink3">3.0　/　'+date()+'일째　·　저주 '+Canopy.data().rules.length+'개</div><small>마을 공동 재료 '+g.stock+' / 3　·　침식 '+S.r2.ink+'%</small><p>'+safe(g.history.slice(0,4).join('\n')||'첫 발자국을 기다리는 중.')+'</p>',[
 ['주민의 속마음',()=>box('아무한테도 말하지 마','<p>'+safe(S.folk.filter(a=>a.id<100000&&!a.visitor).map(a=>a.name+'　'+(!alive(a)?a.caught!=null?'실종':'떠남':a.intent?.verb||goal[a.instinct||a.kind]||a.job)+(a.gossip?'\n“'+a.gossip+'”':'')).join('\n\n'))+'</p>',[['관계',R2.people],['기억과 도감',book]])],
 ['소문과 기록',()=>box('밤의 기록','<p>'+safe(g.rumors.map(r=>r.what+' · '+r.heard.length+'명').concat(g.history).join('\n')||'아직 기록이 없어.')+'</p>',[['사건 조사',Wild.cases],['주민 일기',book]])],
 ['지도',Canopy.navigator],['마을과 가족',Canopy.social],['마을 생활',commons],['그리는 자',()=>box('그리는 자','<p>얼굴을 그려 두면 다음 아침에 종이 밖으로 나와.</p>',[['괴물 그리기',draft],['숲 그리기',tools],['아내의 저주',()=>Canopy.lawMenu()],['신 모드',Wild.god]])]])
 }
 function options(){
 if(Wild.inside())return Wild.roomMenu()
 if(R2.special())return
 if(S.dead)return funeral()
 box('잠깐 쉬기','<p>주민을 누르면 대화, 길게 누르면 행동 선택. 빈 땅을 길게 누르면 생활 도구가 열려. 공격을 길게 누르면 포효해.</p>',[
 ['수첩',diary],[sound?'음악 끄기':'음악 켜기',music],['화면과 소리',settings],['저장과 이어하기',Archive3.menu],['위치 복구',Wild.recoverPosition],['촬영과 관찰',()=>box('렌즈','',[['릴스 촬영',reels],['하이라이트',Canopy.cuts],[watch?'사자로 돌아가기':'주민 따라가기',()=>watch?watch=false:nextWatch()],['시점 거리',()=>zoom=zoom===1?1.46:zoom>1?.78:1],['전체 화면',()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.().catch(()=>hint('새 창으로 열어 줘.'))]])],['처음부터',resetAsk]])
 }
 function more(){
 if(R2.special())return
 if(Wild.inside())return Wild.roomMenu()
 if(watch)return options()
 box('지금 여기','<p>가까이 다가가면 할 수 있는 일이 달라져.</p>',[['손재주',tricks],['상자와 밧줄',Canopy.cargo],['달리기',()=>dashEnd=now()+5],['방어',()=>$('block').click()],['구르기',()=>$('dodge').click()],['생활 행동',Wild.actions],['마을과 전투',R2.hub]])
 }
 function installUI(){
 $('menu').onclick=options;$('book').onclick=()=>Wild.inside()?Wild.roomMenu():diary()
 for(let id of ['hit','action']){
 let button=$(id),timer,held=false
 button.oncontextmenu=e=>e.preventDefault()
 button.addEventListener('pointerdown',e=>{
 if(!e.isPrimary)return
 held=false;clearTimeout(timer)
 timer=setTimeout(()=>{held=true;if(!panel.open&&!document.hidden){if(id==='action')more();else if(!Wild.inside())strike(true);else Wild.exit()}},480)
 })
 for(let event of ['pointerup','pointerleave','pointercancel','lostpointercapture'])button.addEventListener(event,()=>clearTimeout(timer))
 window.addEventListener('blur',()=>clearTimeout(timer))
 button.addEventListener('click',e=>{if(held&&e.detail){e.stopImmediatePropagation();held=false}},true)
 }
 }
 function status(){
 let s=special();if(s&&!['단서','탐험'].includes($('action').textContent))$('action').textContent=s[0]
 if(!Wild.inside()&&!watch&&!R2.paused()){
 if($('action').textContent==='가방')$('action').textContent='행동'
 if(s&&$('action').textContent===s[0])$('hint').textContent=s[0]+' · 길게 누르면 다른 행동'
 let goal=date()===1?(data().firstGoal??={bag:me.bag||0,picked:0}):null
 if(goal&&goal.picked<3){
 if(me.bag>goal.bag)goal.picked=min(3,goal.picked+me.bag-goal.bag)
 goal.bag=me.bag||0
 if(goal.picked>=3)hint('첫 목표 달성 · 사과 3개를 땄다')
 }
 if(Canopy.stopTime())$('hint').textContent='시간 정지 · 걸으면 다시 흐른다'
 else if(goal&&goal.picked<3&&!s&&!S.wildlife.fake&&!S.wildlife.tree&&me.food>=20)$('hint').textContent='첫 목표 · 사과 3개 따기 ('+goal.picked+'/3)'
 else if(now()<8&&!s&&!S.wildlife.fake&&!S.wildlife.tree)$('hint').textContent='주민 터치 · 대화　길게 · 행동 선택'
 }
 document.body.classList.toggle('dangerNow',R2.danger()&&!Wild.inside()&&!watch)
 }


 const root=new T.Group();scene.add(root)
 const mats=new Map(),wood=0x885635,cream=0xffebc0,ink=0x341d36,pink=0xff8795
 const cube=new T.BoxGeometry(1,1,1),cone=new T.ConeGeometry(1,1,10)
 function piece(parent,c,x,y,z,w,h=w,d=w,geo=orb){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.84}))
 let m=new T.Mesh(geo,mats.get(c));parent.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);return m
 }
 function group(p=root){let q=new T.Group();p.add(q);return q}
 function eye(p,x,y,z,r){
 let q=group(p);q.position.set(x,y,z);piece(q,cream,0,0,0,r,r,.7*r);q.pupil=piece(q,ink,0,0,.62*r,r*.49,r*.63,r*.27);piece(q.pupil,0xffffff,-.3,.36,.89,.24);return q
 }
 function mutate(b,a){
 let q=group(b),j=a.genes||[],s=a.kind
 q.eyes=[];q.position.y=1.93
 if(a.horn||s==='lion'&&a.forbidden)for(let i=0;i<4;i++)piece(q,i%2?0xf3adf3:0xffd56a,0,.16+i*.14,.25,.18-i*.037,.25,.18-i*.037,cone)
 if(j.includes('bun'))for(let k of [-1,1]){
 let e=piece(q,cream,k*.3,.27,0,.16,.51,.145);piece(e,pink,0,0,.69,.59,.79,.38);e.rotation.z=-k*.24}
 if(j.includes('dog'))for(let k of [-1,1]){
 piece(q,ink,k*.26,.28,.16,.035,.45,.035);q.eyes.push(eye(q,k*.26,.7,.16,.17))}
 if(a.forbidden||j.includes('moth'))for(let i=0;i<5;i++){let f=(i-2)*.62;q.eyes.push(eye(q,.8*Math.sin(f),-.54+.8*Math.cos(f),.4,.128))}
 if(j.includes('fruit')||a.fishCount>=5&&s==='fruit'){
 piece(q,wood,0,.35,0,.055,.56,.06);piece(q,0x68a44d,0,.88,0,.52,.36,.39);for(let i=-1;i<=1;i++)piece(q,pink,i*.31,.78,.32,.105)}
 if(j.includes('pig')){piece(q,pink,0,-1.17,.39,.27,.17,.135);for(let k of [-1,1])piece(q,ink,k*.096,-1.15,.52,.042)}
 if(j.includes('crab'))for(let k of [-1,1])for(let i of [-1,1])piece(q,0xff6250,k*.76,-1+i*.12,.1,.28,.14,.13).rotation.z=k*i*.27
 if(j.includes('cat')||a.fishCount>=5)for(let i=-1;i<=1;i++){piece(q,0x6fc6c3,i*.27,-.52,-.47,.16,.36,.14);q.eyes.push(eye(q,i*.27,-.32,-.36,.08))}
 if(a.twinFace||j.includes('lion')||j.includes('ghost')){piece(q,0xe4a261,.63,-.43,0,.49);for(let i of [-1,1])q.eyes.push(eye(q,.63+i*.16,-.4,.39,.11));piece(q,ink,.63,-.55,.45,.075)}
 return q
 }
 const fade=new WeakMap()
 function pose(o,a,t,dt){
 if(!o.visible)return
 let b=o.body,e=data().odd
 if(a.id!=null){
  let sig=[a.horn,a.forbidden,a.twinFace,a.fishCount>=5,...(a.genes||[])].join('/')
 if(o.geneSig!==sig){if(o.morph)b.remove(o.morph);o.morph=mutate(b,a);o.geneSig=sig}
 let m=o.morph;m.scale.setScalar(clamp((now()-(a.growAt??-2))*1.25,.05,1))
 m.rotation.z=.06*Math.sin(t*3+a.id)+.04*b.rotation.z
 for(let eye of m.eyes){eye.scale.y=Math.sin(t*2.7+a.id)>.98?.09:1;eye.pupil.position.x=Math.sin(t*2)*.032}
 if(Wild.inside()||S.r2.birth?.id===a.id)return
 let f=t*(a.kind==='pig'?14:a.kind==='bun'?8:10)+a.id
 if(e?.i===3&&a!==me)b.rotation.y=a.dir+PI
 if(a.sleepUntil>now()){b.rotation.z=1.27;b.position.y=.48+.03*Math.sin(t*3)}
 else if(a.stun>0)b.rotation.z+=.31*Math.sin(t*6)
 else if(a.move>0){b.rotation.z+=.045*Math.sin(f);b.position.y+=.045*Math.abs(Math.sin(f));if(a.kind==='crab')b.position.x=.07*Math.sin(f)}
 else if(a.kind==='crab')b.position.x=0
 let fat=1+(a.food-60)*.0016+(a.eating>now()?.048*Math.sin(t*21):0)
 o.scale.x*=fat;o.scale.z*=fat
 if(a===me&&data().cover)o.scale.y*=.52
 if(a.scared>0)b.head.rotation.z+=.06*Math.sin(t*36)
 if(a.kind==='fruit'&&a.eating>now()&&!a.fruitAte){a.fruitAte=true;a.fishCount=(a.fishCount||0)+1}
 if(!(a.eating>now()))a.fruitAte=false
 }else if(a.kind==='cottage'){
 if(a.barricade>now()&&!o.plank){o.plank=group(b);piece(o.plank,wood,0,.64,1.48,1.8,.16,.68,cube);for(let k of [-1,1])piece(o.plank,wood,k*.68,.32,1.5,.12,.64,.12,cube)}
 if(o.plank)o.plank.visible=a.barricade>now()
 if(!o.watchEye)o.watchEye=eye(b,0,2.36,1.23,.27)
 o.watchEye.visible=!a.broken&&(night()||a.hungry>now());o.watchEye.scale.y=Math.sin(t*2+a.x)>.93?.08:1
 o.watchEye.pupil.position.x=clamp((me.x-a.x)*.04,-.1,.1)
 if(a.from&&now()-a.from.time<1.6){let u=(now()-a.from.time)/1.6;o.position.x+=(a.from.x-a.x)*(1-u);o.position.z+=(a.from.z-a.z)*(1-u);o.position.y=.34*Math.abs(Math.sin(u*PI*3))}
 b.rotation.z=a.shake>0?.06*Math.sin(t*16):.009*Math.sin(t*2+a.x)
 }
 }
 const hand=group(),shadow=group(),ball=piece(root,0x93838b,0,0,0,.15),apple=piece(root,pink,0,0,0,.25)
 piece(hand,0xf0cdba,0,0,0,.79,.64,.4);for(let i=-2;i<=2;i++)piece(hand,0xf0cdba,i*.33,-.48+.06*i*i,.15,.182,.76,.22).rotation.z=i*.15
 piece(hand,ink,0,1,0,.62,1.2,.45);eye(hand,0,0,.36,.23)
 piece(shadow,ink,0,.05,0,.65,.05,.92);for(let k of [-1,1])piece(shadow,0xffd5ac,k*.19,.11,.35,.075,.04,.12)
 const debris=Array.from({length:14},()=>group())
 const pool=new Map()
 function ghost(i,kind){
 let key=i+kind;if(!pool.has(key)){let q=rig(kind);root.add(q);pool.set(key,q)}
 return pool.get(key)
 }
 const glow=new T.PointLight(0xf45461,0,12);root.add(glow)
 const moss=new T.InstancedMesh(new T.ConeGeometry(.055,.31,4),new T.MeshStandardMaterial({color:0xffffff}),mobile?300:640)
 moss.frustumCulled=false;root.add(moss)
 const dummy=new T.Object3D(),color=new T.Color()
 const blades=Array.from({length:moss.count},(_,i)=>[Math.sin(i*171.3)*135.7,Math.cos(i*7.91)*173.1,Math.sin(i*21)])
 blades.forEach((v,i)=>moss.setColorAt(i,color.setHex(i%17===0?0xffc36a:i%2?0x8fbc65:0x63944b)))
 const rings=Array.from({length:5},()=>{
 let m=new T.Mesh(new T.RingGeometry(.94,1,32),new T.MeshBasicMaterial({transparent:true,opacity:.54,depthWrite:false,color:0xb4ebef,side:T.DoubleSide}))
 root.add(m);m.rotation.x=-PI/2;return m
 })
 const leaf=new T.InstancedMesh(new T.SphereGeometry(1,5,3),new T.MeshStandardMaterial({color:0xffb84a}),28);leaf.frustumCulled=false;root.add(leaf)
 let breeze=0
 function draw(t,dt){
 let g=data(),e=g.odd,p=follow()
 root.visible=!Wild.inside()&&!S.r2.belly;if(!root.visible)return
 for(let m of pool.values())m.visible=false
 hand.visible=shadow.visible=false
 glow.intensity=e?.i===5?9:e?.i===4?3:0;glow.position.set(p.x,3,p.z)
 if(e){
 let u=now()-e.at,a=by(e.who)||me
 if(e.i===0||e.i===4){let b=ghost(0,e.i===0?'bun':'ghost');b.visible=true;b.position.set(a.x+Math.cos(t)*1.9,.09+.07*Math.sin(4*t),a.z+1.5);b.rotation.y=t*.8}
 if(e.i===2){let victim=objects.get(a);if(a!==me&&victim&&e.taken&&u<7){victim.visible=true;victim.position.y=(u-4)*1.44}
 hand.visible=u<7;hand.position.set(a.x,1.82+Math.abs(4-u)*1.45,a.z);hand.rotation.y=yaw;hand.rotation.z=.24*Math.sin(t)}
 if(e.i===7){shadow.visible=true;shadow.position.set(e.x+2*Math.sin(t),.02,e.z+1.8*Math.cos(t))}
 if(e.i===8){sun.intensity=2.2;sky.intensity=1.9;fog.color.copy(dawn)}
 if(e.i===5){sun.color.set(0xff7777);fog.color.set(0xba6078)}
 }
 debris.forEach((q,i)=>{
 let a=g.tracks[i];q.visible=!!a
 if(!a)return
 if(q.item!==a){q.clear();q.item=a;q.position.set(a.x,0,a.z);q.rotation.y=a.angle||0
 if(a.log)piece(q,wood,0,.25,1.26,.58,.5,2.8,cube)
 if(a.cell)for(let j=0;j<9;j++)piece(q,ink,Math.sin(j*.7)*.77,1,Math.cos(j*.7)*.77,.055,1,.055)
 if(a.skin){let b=ghost(1+i,a.skin);q.add(b);b.scale.set(.81,.15,.8);b.visible=true;q.shell=b}
 }
 if(a.skin)q.shell.visible=true
 })
 apple.visible=!!g.lure;if(g.lure)apple.position.set(g.lure.x,.3,g.lure.z)
 ball.visible=!!g.stone;if(g.stone){let s=g.stone,a=by(s.id)||me,u=clamp(1-(s.until-now())*2,0,1);ball.position.set(s.x+(a.x-s.x)*u,1+Math.sin(u*PI)*2,s.z+(a.z-s.z)*u)}
 rings.forEach((m,i)=>{let u=(t*.92+i*.2)%1;m.visible=S.weather==='rain'||dist(pond,p)<5.4
 if(u<.09||!m.fired){m.fired=true;let a=S.weather==='rain'?p:pond;m.position.set(a.x+Math.sin(11*i+t)*2.7,.065,a.z+Math.cos(7*i+t)*2.7)}
 m.scale.setScalar(u*.78+.04);m.material.opacity=(1-u)*.54})
 if(t>breeze){
 for(let i=0;i<28;i++){
 let v=(i*.618+t*.16)%1
 dummy.position.set(p.x+Math.sin(i*41.3)*8+v*3,5*(1-v),p.z+Math.cos(i*19.4)*7)
 dummy.rotation.set(t*3+i,i,t+i);dummy.scale.set(.045,.012,.095);dummy.updateMatrix();leaf.setMatrixAt(i,dummy.matrix)}
 leaf.instanceMatrix.needsUpdate=true;dummy.rotation.set(0,0,0);breeze=t+.09
 blades.forEach(([x,z,k],i)=>{
 let X=x+Math.round((p.x-x)/19)*19,Z=z+Math.round((p.z-z)/19)*19
 let bend=clamp(1-Math.hypot(X-p.x,Z-p.z),0,1)
 dummy.position.set(X,.1,Z);dummy.rotation.z=.19*Math.sin(t*2+x)+1.33*bend
 dummy.scale.setScalar(Math.hypot(X-7,Z+4)<4||Math.abs(X)<1.45||Math.abs(Z+X*.19-1)<1.53?0:.8+k*.26)
 dummy.updateMatrix();moss.setMatrixAt(i,dummy.matrix)
 });moss.instanceMatrix.needsUpdate=true}
 }


 let zoomMix=1,nextBeat=0,count=0
 function camera(dt){
 let scale=Wild.inside()||S.r2?.birth?1:S.r2?.chat?.who!=null||me.speech>0?.88:R2.danger()?1.14:1
 zoomMix+=(scale-zoomMix)*min(1,dt*3);return zoomMix
 }
 function audioLayer(tone){
 if(audio.currentTime<nextBeat)return
 let g=data(),a=near(me,folk().filter(a=>a!==me&&(a.job==='포식'||a.mad>0))),war=S.wildlife.war,alarm=R2.danger()||war,rain=S.weather==='rain'
 let seq=war?[98,147,98,196,110,165,110,220]:alarm?[65,63,98,73]:g.odd?[147,155,220,311]:g.loss>now()?[880,740,660,494]:rain?[196,247,294,370,330,247]:night()?[220,330,494,440,392,330]:[294,370,440,554,494,440,370,330]
 let n=seq[count++%seq.length],v=S.town.vol
 nextBeat=audio.currentTime+(alarm?.27:rain?.61:.83)
 tone(n,n*.999,alarm?.23:1.06,v*.066,me,0,alarm?'triangle':'sine')
 tone(n*1.5,n*1.5,.48,v*.026,me,.1)
 if(a&&dist(me,a)<7){tone(96,49,.2,.24*S.town.fx,a);tone(78,45,.16,.17*S.town.fx,a,.17)}
 }
 return {roar,data,absorb,rumor,brain,tickWorld,trees,barrier,special,more,installUI,options,status,pose,draw,camera,audioLayer,anomaly,assign,hamlet,tricks,diary}
})()

