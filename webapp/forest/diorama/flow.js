'use strict'
const Flow=(()=>{
 const pos=a=>({x:a.x,z:a.z}),time=()=>S.time,live=a=>alive(a)&&!a.inside&&a.caught==null,person=a=>a?.id!=null
 const clear=()=>!watch&&!S.dead&&!Wild.inside()&&!Wild.privateMode()&&!R2.paused()&&!skipJob&&placing==null&&!document.hidden
 const surface=()=>clear()&&!panel.open&&!S.wildlife.tree&&!S.wildlife.fake
 const make=(id,tag='div',parent=document.body)=>{let m=document.createElement(tag);if(id)m.id=id;parent.append(m);return m}
 let wheel=make('orbit'),chat=make('liveTalk'),rail=make('jobs'),edge=make('compass','button'),bag=make('fruitDrag','button'),mark=make('landing')
 function btn(parent,text,fn){let b=make('','button',parent);b.textContent=text;b.onclick=e=>{e.stopPropagation();touch();fn()};return b}
 function clearEl(m){m.replaceChildren();m.hidden=true}
 for(let m of [wheel,chat,rail,edge,mark])m.hidden=true
 bag.textContent='사과';bag.title='주민에게 끌어서 선물 · 눌러서 먹기'
 let todo=[],active=null,focusId=null,conversation=null,held=null,timer=0,dragFruit=null,ring=null,lastTap=null,queueMode=false,paused=false,idleAt=0,stage=0,visitor=null,nextVisit=18,lastHurt=0,shown='',checkAt=0,nextRepair=0,poor=0,reduced=false,clock=0
 const labels={chat:'대화',gift:'선물',join:'동행',pet:'쓰다듬기',look:'관찰',fight:'공격',gather:'채집',cut:'나무 베기',enter:'입장',wake:'깨우기',sleep:'잠자기',walk:'이동',save:'구출',use:'살피기',pick:'줍기',fish:'낚시',guest:'초대',hug:'인사',visit:'마중',goHome:'귀가'}
 function title(a){return a.name||({oak:'사과나무',pine:'전나무',plot:'밭',fire:'모닥불',lake:'연못',cap:'버섯',cache:'창고',grave:'무덤',cottage:(by(a.owner)?.name||'빈')+' 집'})[a.kind]||''}
 function hostile(a){return a.raid||a.id>=100000||a.mad>0&&!a.party||a.job==='포식'&&a.food<29&&!a.party}
 function standard(a){
 if(person(a))return a.visitor?'use':a.trapped>time()||S.folk.some(q=>q.caught===a.id)?'save':hostile(a)?'fight':'chat'
 return ({oak:'gather',pine:'cut',plot:'use',cap:'pick',cottage:'enter',lake:'fish',parcel:'pick',ground:'walk'})[a.kind]||'use'
 }
 function span(a){return clamp((a.size||1)*(a.swollen||1)*(a.boss?1.45:1)*.55,.32,1.65)}
 function touch(){idleAt=time();stage=0;if(active?.idle)end();if(visitor)visitor=null}
 function dismiss(){clearEl(wheel);ring=null}
 function quiet(){if(conversation){let a=conversation.a;if(a.line===conversation.line)a.speech=0}conversation=null;clearEl(chat)}
 function end(){if(active?.a)active.a.flowWait=0;active=null;mark.hidden=true;shown=''}
 function stop(s){quiet();dismiss();end();todo=[];paused=false;queueMode=false;auto=null;focusId=null;renderQueue();if(s)hint(s)}
 function valid(a){return a&&(person(a)?S.folk.includes(a)&&live(a)&&!a.toss&&S.wildlife.carry!==a.id:a.kind==='ground'||a===pondAct||S.land.includes(a)||S.parcels?.includes(a))}
 function enqueue(a,k,add=queueMode,idle=false){
 if(!valid(a))return hint('지금은 그곳에 갈 수 없어.')
 if(!add)stop()
 else {dismiss();quiet();if(todo.length+!!active>=5)return hint('다섯 가지까지만 예약할 수 있어.')}
 auto=null
 let job={a,k,idle}
 if(!active&&!paused)start(job);else todo.push(job)
 if(!idle){graceNow();renderQueue()}
 }
 function graceNow(){idleAt=time();stage=0}
 function start(q){
 active=q;Object.assign(q,{start:time(),plan:0,check:time()+1.4,prev:pos(me),retries:0,hit:0})
 if(!valid(q.a)){end();return}
 if(person(q.a)&&q.k!=='fight')focusId=q.a.id
 }
 function renderQueue(){
 let next=[active,...todo].filter(Boolean)
 let key=next.map(j=>j.k+title(j.a)).join('/')+paused+queueMode
 if(shown===key)return;shown=key
 clearEl(rail)
 if(!next.length&&!queueMode)return
 rail.hidden=false
 if(paused)btn(rail,'다시 시작',()=>{paused=false;shown=''})
 for(let j of next){
 let b=btn(rail,(j===active?'▶ ':'')+labels[j.k]+(person(j.a)?' · '+j.a.name:''),()=>{if(j===active)end();else todo=todo.filter(q=>q!==j);shown='';renderQueue()})
 b.title='누르면 취소'
 }
 if(todo.length>1)btn(rail,'순서 ↻',()=>{todo.push(todo.shift());shown='';renderQueue()})
 btn(rail,queueMode?'예약 중':'＋ 예약',()=>{queueMode=!queueMode;renderQueue()})
 btn(rail,'×',()=>stop())
 }
 function circle(a,x,y){
 dismiss();quiet();ring=a;wheel.hidden=false
 const w=min(312,innerWidth-12,innerHeight-10),r=w*.349
 wheel.style.width=wheel.style.height=w+'px'
 wheel.style.left=clamp(x,w/2+4,innerWidth-w/2-4)+'px';wheel.style.top=clamp(y,w/2+4,innerHeight-w/2-4)+'px'
 let list=person(a)?a.visitor||a.id>=100000?[standard(a),'look']:['chat','gift','join','pet','look','fight']:a.kind==='cottage'?['enter','sleep','look']:a.kind==='oak'?['gather','cut','look']:[standard(a),'look']
 if(person(a)&&standard(a)==='save')list[0]='save'
 let c=btn(wheel,title(a)+'\n'+(queueMode?'예약 중':'＋ 예약'),()=>{queueMode=!queueMode;circle(a,x,y);renderQueue()});c.className='core'
 list.forEach((k,i)=>{let b=btn(wheel,k==='join'&&a.party?'동행 끝':labels[k],()=>{if(k==='look'){dismiss();observe(a);return}enqueue(a,k)})
 let u=TAU*i/list.length;b.style.marginLeft=r*Math.sin(u)+'px';b.style.marginTop=-r*Math.cos(u)+'px';b.className=k==='fight'?'red':''})
 }
 function observe(a){
 if(person(a))focusId=a.id
 let note=person(a)?'체력 '+Math.round(a.hp)+'　허기 '+Math.round(100-a.food)+'　신뢰 '+Math.round(a.trust)+'\n'+(a.mem[0]||a.intent?.verb||a.job):a.kind==='cottage'?'문을 누르면 들어가.':'가까이 가서 살펴보자.'
 line(a,note,[['따라가기',()=>{focusId=a.id;enqueue(a,person(a)?'visit':'use')}],...(person(a)&&a.id<100000?[['자세히',()=>Wild.profile(a)]]:[])],true)
 }
 function line(a,text,options=[],info=false){
 quiet();dismiss();conversation={a,line:text,until:time()+12,info,origin:pos(me)};chat.hidden=false
 if(!info){a.dir=Math.atan2(me.x-a.x,me.z-a.z);me.dir=Math.atan2(a.x-me.x,a.z-me.z);say(a,text);a.speech=0}
 let h=make('','strong',chat);h.textContent=title(a);let exit=btn(chat,'×',quiet);exit.className='close35'
 make('','p',chat).textContent=text;let row=make('','div',chat)
 for(let [s,fn] of options)btn(row,s,()=>{quiet();if(valid(a))fn()})
 }
 function talk(a,opening){
 let text=opening||Fable.talk(a)||Paper.recall(a)||a.gossip||a.echo|| (a.food<22?'혹시 가방에 먹을 거 남았어?':a.trust<0?'오늘은 또 무슨 일이야?':pick(({bun:['네 갈기에 꽃잎 붙었다. 잠깐만.','있잖아, 오늘은 나랑 걸을래?'],pig:['나 이마 좀 봐. 이거 뿔 맞지?','나눠 먹자. 큰 쪽은 내가 먹고.'],dog:['손에 든 거 사과지? …냄새로 알았어.'],cat:['무슨 고민이야? 생선부터 내려놔 봐.'],crab:['한 입만 먹고 가. 문은 내가 닫을게.'],fruit:['저쪽 나무에만 달리는 과일이 있어.']})[a.kind]||['같이 한 바퀴 돌까?','어제 저 집, 저기 있었나?']))
 if(!opening)delete a.gossip
 line(a,text,[['반가워',()=>{memory(a,'먼저 인사를 건넸다.',2);a.dance=time()+1.6;say(a,'나도!')}],['사과 줄게',()=>enqueue(a,'gift',false)],['더 듣기',()=>line(a,a.mem[0]?'난 아직 기억해. '+a.mem[0]:'방금 나무 뒤에서 내 목소리가 들렸어.',[['같이 가자',()=>enqueue(a,'join',false)],['다른 이야기',()=>R2.dialog(a)]])]])
 }
 function heldNPC(a){return conversation?.a===a&&!conversation.info||active?.a===a&&active.phase&&active.k!=='fight'||a.flowWait>time()}
 function project(a,y=1){
 let v=new V(a.x,Canopy.h(a)+y,a.z).project(cam)
 return {x:(1+v.x)*innerWidth/2,y:(1-v.y)*innerHeight/2,z:v.z}
 }
 function hit(x,y){
 let best=null,rank=Infinity
 for(let a of [...S.folk,...S.land,...(S.parcels||[])]){
 if(a===me||!valid(a)||dist(me,a)>25||!objects.get(a)?.visible&&a.kind!=='parcel')continue
 let size=person(a)?span(a)*1.83:a.size||1,level=person(a)?1.05:a.kind==='cottage'?1.63:['oak','pine'].includes(a.kind)?1.86:.42
 let b=project(a,level*size),f=project(a,.05);if(b.z>1||b.z< -1)continue
 let height=max(18,Math.abs(f.y-b.y)),width=clamp(height*(person(a)?.67:1.08),22,person(a)?70:95)
 let n=Math.hypot((x-b.x)/width,(y-b.y)/(height+7))
 if(n<1.06){n+=person(a)?0:a.kind==='parcel'?.07:.46;if(n<rank){best=a;rank=n}}
 }
 return best
 }
 function down(e){
 if(!surface()||!e.isPrimary)return
 touch();let a=hit(e.clientX,e.clientY)
 let q=held={x:e.clientX,y:e.clientY,a};clearTimeout(timer)
 timer=setTimeout(()=>{if(held===q&&drag&&surface()){q.long=true;drag.angle=angle;if(a&&valid(a))circle(a,q.x,q.y);else Grove.more()}},420)
 }
 function cancelHold(){held=null;clearTimeout(timer)}
 function moved(e){if(held&&Math.hypot(e.clientX-held.x,e.clientY-held.y)>8){clearTimeout(timer);held.moved=true}}
 function tap(e,v){
 let q=held;cancelHold()
 if(q?.long||q?.moved)return true
 if(!surface())return false
 if(ring){dismiss();return true}
 if(q?.a&&valid(q.a)){enqueue(q.a,standard(q.a));return true}
 if(dist(v,pondAct)<3.5){enqueue(pondAct,'fish');return true}
 if(lastTap&&performance.now()-lastTap.t<330&&dist(v,lastTap)<1.5)dashEnd=time()+4
 lastTap={...pos(v),t:performance.now()}
 let target={kind:'ground',x:clamp(v.x,-48,48),z:clamp(v.z,-48,48)}
 if(!queueMode)stop()
 enqueue(target,'walk');return true
 }
 function openSide(a,b,except){
 let n=Math.ceil(dist(a,b)/.3)
 for(let j=1;j<n;j++)if(blocked(a.x+(b.x-a.x)*j/n,a.z+(b.z-a.z)*j/n,except))return false
 return true
 }
 function path(a,b,range){
 // Octile grid, no corner cutting. Only expand near an obstructed route.
 const step=.6,k=pos(a),cells=new Map(),open=[],dx=b.x-k.x,dz=b.z-k.z
 function add(i,j,g,parent){
 let id=i*1000+j,old=cells.get(id)
 if(old&&old.g<=g)return
 let x=k.x+i*step,z=k.z+j*step
 if(parent&&blocked(x,z))return
 let l=Math.hypot(dx-i*step,dz-j*step),v={x,z,i,j,g,l,f:g+l,parent}
 cells.set(id,v);open.push(v)
 }
 add(0,0,0,null)
 let n=0,best=open[0]
 while(open.length&&n++<750){
 let m=0;for(let i=1;i<open.length;i++)if(open[i].f<open[m].f)m=i
 let q=open[m];open[m]=open.at(-1);open.pop()
 if(q.l<best.l)best=q
 if(q.l<=range&&openSide(q,b,person(b)?undefined:b)){best=q;break}
 for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++)if(i||j){
 if(i&&j&&(blocked(q.x+i*step,q.z)||blocked(q.x,q.z+j*step)))continue
 add(q.i+i,q.j+j,q.g+step*(i&&j?1.415:1),q)
 }
 }
 let out=[]
 while(best.parent){out.unshift(pos(best));best=best.parent}
 return out
 }


 function reach(a,k){return k==='walk'?.32:a===pondAct?4.2:person(a)?max(1.58,span(me)+span(a)+.34):max(1.22,radius(a)+.86)}
 function approach(actor,q,b,range,dt,speed){
 let d=dist(actor,b)
 if(d<=range&&(b===pondAct||openSide(actor,b,person(b)?undefined:b)))return true
 let direct=openSide(actor,b,person(b)?undefined:b)
 if(direct){q.path=null}
 else if(time()>=q.plan||!q.path){
 q.path=path(actor,b,max(.46,range-.08));q.plan=time()+.77
 }
 while(q.path?.length&&dist(actor,q.path[0])<.25)q.path.shift()
 let goal=q.path?.[0]||b
 move(actor,goal.x-actor.x,goal.z-actor.z,speed,min(dt,dist(actor,goal)/max(speed,.01)))
 return false
 }
 function perform(q){
 const a=q.a,k=q.k
 if(!valid(a))return
 if(k==='chat'){if(todo.length){say(a,'같이 걷자!');a.dance=time()+1}else talk(a)}
 if(k==='hug'){say(a,'왔어?');say(me,'응, 그냥 얼굴 보러.');memory(a,'먼저 찾아와 줬다.',1)}
 if(k==='gift'){
 if(!me.bag)return hint('사과가 없어. 사과나무를 눌러 봐.')
 Paper.gift(a);me.bag--;a.bag++;a.food=min(100,a.food+13);a.hp=min(70,a.hp+5);a.love=time()+4;memory(a,'내 몫까지 챙겨 줬다.',10);a.dance=time()+1.4;burst(a,0xff9b99);say(a,a.kind==='pig'?'두 입이면 끝인데. 고마워!':'고마워. 다음엔 내가 줄게.')
 }
 if(k==='pet'){memory(a,'가만히 머리를 쓰다듬었다.',3);a.love=time()+3;a.dance=time()+1;say(a,'딱 거기. 조금만 더.')}
 if(k==='join'){a.party=!a.party;a.ally=a.party?0:null;delete a.intent;say(a,a.party?'같이 가자!':'여기서 기다릴게.')}
 if(k==='enter'||k==='sleep'){
 if(a.barricade>time()){hint('문 앞의 탁자를 먼저 치워 줘.');return}
 Wild.enter(a);if(Wild.inside()&&todo.length)returnAfter=time()+1.8;if(k==='sleep'&&Wild.inside())Wild.sleep()
 }
 if(k==='save'){free(a);a.stun=0;a.trapped=0;a.releaseAt=0;say(me,'이쪽으로!')}
 if(k==='pick'&&a.kind==='parcel'){S.parcels.splice(S.parcels.indexOf(a),1);me.bag++;beep(660);return}
 if(k==='gather'||k==='cut'||k==='use'||k==='fish'||k==='pick')directAct(a,k)
 if(k==='fight'&&me.cd<=0&&!a.party&&dist(a,me)<reach(a,k)+.6){me.swing=.3;me.cd=.4;beep(210);damage(a,23+R2.weapon(),me);R2.team(a)}
 }
 function progress(dt){
 let t=time()
 if(conversation&&(conversation.until<t||!valid(conversation.a)||dist(me,conversation.origin)>.42||!conversation.info&&dist(me,conversation.a)>3.9||me.hurt>0||conversation.a.hurt>0))quiet()
 if(me.hurt>0&&lastHurt<=0&&active&&active.k!=='fight'){
 if(!active.idle)todo.unshift({a:active.a,k:active.k})
 paused=!!todo.length;end();dismiss();hint('공격받았어! 예약을 잠깐 멈췄어.');touch()
 }
 lastHurt=me.hurt
 if(!surface()||paused||conversation||ring)return false
 if(!active&&todo.length)start(todo.shift())
 if(!active){idle();return false}
 let q=active,a=q.a,k=q.k
 if(!valid(a)||t-q.start>38||a===me||k==='fight'&&a.party){end();hint('대상이 바뀌어서 다음 행동으로 넘어갈게.');return true}
 if(q.idle&&(R2.danger()||me.food<10&&k!=='gather')){end();return true}
 if(!q.phase){
 if(q.check<t){
 if(dist(me,q.prev)<.28){q.plan=0;q.retries++;if(q.retries>=3){end();hint('길이 막혀서 멈췄어.');return true}}
 else q.retries=0
 q.check=t+1.3;q.prev=pos(me)
 }
 if(person(a)&&k!=='fight'&&dist(a,me)<3.8&&!hostile(a))a.flowWait=t+.32
 if(!approach(me,q,a,reach(a,k),dt,Wild.speed(dashEnd>t||dist(me,a)>6)))return true
 if(k==='walk'||k==='visit'||k==='goHome'){end();return true}
 if(k==='fight'&&me.cd>0)return true
 me.dir=Math.atan2(a.x-me.x,a.z-me.z);me.move=0
 if(person(a)&&k!=='fight')a.dir=me.dir+PI
 q.phase=t;q.duration=({gift:.89,gather:1.08,cut:.94,enter:1,sleep:1,pet:.84,fight:.25,fish:1.4})[k]||.28
 if(k==='enter'||k==='sleep')a.open=1.55
 if(k==='gather'||k==='cut')a.shake=.9
 if(k!=='chat'){me.perform=k==='cut'?11:k==='fish'?10:12;me.untilPose=t+q.duration}
 }
 if(t-q.phase>=q.duration){
 if(dist(me,a)>reach(a,k)+.58){q.phase=0;q.check=t+1;return true}
 if(k==='fight'&&a.hp>0&&t-q.start<14){q.phase=0;q.check=t+2;perform(q);if(!valid(a))end()}
 else{end();perform(q)}
 }
 return true
 }
 function idle(){
 let t=time(),u=t-idleAt
 if(!S.intro||S.dead||auto||keys.size||stickX||stickY||me.hurt>0||sceneBeat||queueMode||visitor||R2.danger()||S.r2.birth||S.wildlife.carry!=null)return
 if(stage<1&&u>5){me.dir+=.81;stage=1}
 else if(stage<2&&u>10){me.perform=4;me.untilPose=t+1.9;stage=2}
 else if(stage<3&&u>20){stage=3;let a=near(me,S.folk.filter(a=>a!==me&&live(a)&&!hostile(a)&&dist(me,a)<4&&!a.visitor));if(a)enqueue(a,'hug',false,true)}
 else if(stage<4&&u>30){stage=4;if(me.food<52){let tree=near(me,S.land.filter(a=>a.kind==='oak'&&!a.eye&&!(a.ready>t)&&dist(me,a)<6));if(tree)enqueue(tree,'gather',false,true)}}
 else if(u>60){stage=0;idleAt=t;let a=home(me)||near(me,S.folk.filter(a=>a.party&&live(a)&&dist(a,me)<9));if(a&&dist(a,me)<10)enqueue(a,'goHome',false,true)}
 }
 function npc(a,dt){
 if(!live(a)||a.mad>0||a.hurt>0||a.stun||a.toss||S.wildlife.carry===a.id||S.r2.birth||sceneBeat?.featured)return false
 if(heldNPC(a)){a.move=0;a.dir=Math.atan2(me.x-a.x,me.z-a.z);return true}
 if(visitor?.a===a){
 if(!surface()||conversation||active||dist(a,me)>9||time()>visitor.end||me.hurt||R2.danger()){visitor=null;return false}
 if(approach(a,visitor,me,1.8,dt,2.32)){
 visitor=null;me.dir=Math.atan2(a.x-me.x,a.z-me.z)
 if(a.kind==='pig')line(a,'잠깐, 나 네 뒤에 좀 숨자. 발소리 들려?',[['같이 가자',()=>{a.party=true;a.scared=0;say(a,'살았다!')}],['누가 따라와?',()=>say(a,'저기, 머리에 사과 달린 애.')]])
 else if(a.kind==='dog')line(a,'저기, 길 좀 알려 줘. 나 아무것도 안 보여.',[['안내하기',()=>a.party=true],['그럼 이건 몇 개?',()=>{a.retreat=time()+6;say(a,'두 개… 아차.')} ]])
 else if(a.kind==='crab')line(a,'오늘 시식은 공짜야. 딱 한 입만.',[['먹어 보기',()=>{if(hour()>18||hour()<6)R2.swallow(a);else recover()}],['다음에',()=>say(a,'식기 전에 와.')]])
 else talk(a,a.kind==='bun'?'잠깐만! 혼자 가면 또 길 잃잖아.':'이쪽이야! 잠깐 얘기 좀 하자.')
 }
 return true
 }
 return false
 }
 function bump(a,b,dt){
 if(a.toss||b.toss||S.wildlife.carry===a.id||S.wildlife.carry===b.id||!live(b)||b===me&&Wild.inside())return
 let size=span(a)+span(b)+.08,d=dist(a,b);if(d>=size)return
 let dx=d?(a.x-b.x)/d:1,dz=d?(a.z-b.z)/d:0,s=min(.17,(size-d)*min(1,dt*7))
 for(let [u,v] of [[dx,dz],[dz,-dx],[-dz,dx]]){let x=a.x+s*u,z=a.z+s*v;if(!blocked(x,z)){a.x=x;a.z=z;return}}
 }
 const paths=new WeakMap()
 const outlineMat=new T.MeshBasicMaterial({color:0xffec93,side:T.BackSide,transparent:true,opacity:.83,depthTest:true,depthWrite:false})
 function silhouette(a,o,through){
 if(!o?.body?.head||a.raid||a.visitor)return
 if(through&&!o.trim35){
 o.trim35=[]
 for(let part of [o.body.head,o.body.base]){
 let mesh=part?.children.find(q=>q.isMesh)
 if(!mesh)continue
 let shell=new T.Mesh(mesh.geometry,outlineMat);shell.position.copy(mesh.position);shell.scale.copy(mesh.scale).multiplyScalar(1.023);shell.rotation.copy(mesh.rotation);shell.renderOrder=-5
 part.add(shell);o.trim35.push(shell)
 }
 }
 if(o.trim35)for(let s of o.trim35)s.visible=through
 }
 function level(a,o,d){
 if(!o||a.raid||a.visitor||!live(a))return
 let far=d>16&&a!==follow()&&o.visible
 if(far&&!o.far35){
 let g=o.far35=new T.Group();o.add(g)
 let col=[0xe59846,0xfff0ce,0xff9587,0x544a45,0xed975e,0xaa7052,0xfff4df,0xa490c6,0xe4c795,0x786b80][names.indexOf(a.kind)]||0xa26f50
 blob(g,col,0,.59,0,.42,.56,.4);blob(g,col,0,1.32,0,.63,.63,.59)
 for(let k of [-1,1])blob(g,col,.33*k,1.86,0,.14,a.kind==='bun'?.46:.17,.15)
 }
 if(o.far35){o.far35.visible=far;o.far35.rotation.y=a.dir;o.far35.position.y=a.move>0?.1*Math.abs(Math.sin(clock*10)):.02}
 if(!Wild.inside())o.body.visible=!far
 }
 function detour(a,x,z){
 if(a===me||a.toss||a.stun||heldNPC(a)||visitor?.a===a||a.battle||a.raid)return
 let goal=a.intent?(a.intent.who!=null?by(a.intent.who):a.intent):a.dest
 if((hour()>20||hour()<5||S.weather==='rain')&&!a.party&&a.cd<=0&&home(a))goal=home(a)
 if(!goal||!Number.isFinite(goal.x+goal.z)||dist(a,goal)<1.8)return
 let q=paths.get(a)
 if(!q||time()-q.at>1.35){let stuck=q&&dist(a,q)<.42
 q={...pos(a),at:time()};paths.set(a,q)
 if(stuck&&time()>nextRepair){q.path=path(a,goal,1.65);nextRepair=time()+.18}
 }
 while(q.path?.length&&dist(q.path[0],a)<.35)q.path.shift()
 if(q.path?.length)return q.path[0]
 }
 let returnAfter=0
 const doors=new WeakMap()
 function enterNpc(a,h,delay){
 if(doors.get(h)>time()){a.wait=.48;return false}
 doors.set(h,time()+1.28);a.inside=delay;h.open=1.5;return true
 }
 function audit(){
 if(returnAfter&&time()>returnAfter&&!skipJob){
 if(Wild.inside()&&todo.length&&!S.dead&&!R2.paused())Wild.exit()
 returnAfter=0
 }
 let t=time()
 if(t<checkAt)return;checkAt=t+.56;if(visitor&&(!live(visitor.a)||t>visitor.end))visitor=null
 if(t>nextVisit&&stage<3&&surface()&&!visitor&&!active&&!conversation&&!ring&&!R2.danger()&&!auto&&!stickX&&!stickY&&!keys.size&&S.intro&&!sceneBeat){
 let a=near(me,S.folk.filter(a=>a!==me&&live(a)&&!a.party&&!a.visitor&&!hostile(a)&&!a.stun&&!a.toss&&a.id<100000&&dist(me,a)<7))
 if(a){visitor={a,end:t+7,plan:0};nextVisit=t+rand(35,58);say(a,'잠깐만!')}else nextVisit=t+4
 }
 for(let a of S.folk){
 if(a.gone)continue
 if(a.caught!=null){let b=by(a.caught)
 if(!b||b===a||b.gone||b.caught===a.id){a.caught=null;a.inside=0;a.stun=0;a.hp=max(1,a.hp)}else continue}
 if(!Number.isFinite(a.inside)||a.inside<0||a.inside>90)a.inside=0
 if(!Number.isFinite(a.x+a.z)||Math.abs(a.x)>55||Math.abs(a.z)>55){let h=home(a)||{x:0,z:0};a.x=h.x;a.z=h.z+2.5}
 if(a!==me&&!(a.fly40>S.time)&&!a.inside&&!a.toss&&S.wildlife.carry!==a.id&&blocked(a.x,a.z)){
 for(let i=1;i<64;i++){let x=a.x+Math.cos(i*2.4)*i*.09,z=a.z+Math.sin(i*2.4)*i*.09;if(!blocked(x,z)){a.x=x;a.z=z;break}}
 }
 if(!Number.isFinite(a.size)||a.size<.2)a.size=.89
 if(!Number.isFinite(a.dir))a.dir=0
 if(a.toss&&(!Number.isFinite(a.toss.start)||t-a.toss.start>3))delete a.toss
 if(!Number.isFinite(a.flowWait)||a.flowWait>t+2)a.flowWait=0
 let o=objects.get(a);if(!o){sprite(a);continue}
 if(!o.body){objects.delete(a);scene.remove(o);tagMap.get(a)?.remove();tagMap.delete(a);sprite(a);continue}
 if(o.parent!==scene)scene.add(o)
 if(o.body?.parent!==o&&o.body)o.add(o.body)
 if(o.body&&(!o.body.head||!Number.isFinite(o.body.rotation.y))){a.dir=0;remove(a);sprite(a)}
 }
 if(S.parcels)S.parcels=S.parcels.filter(q=>q.until>t)
 }


 const props=new T.Group();scene.add(props)
 function orbAt(c,s){let m=new T.Mesh(orb,new T.MeshStandardMaterial({color:c}));props.add(m);m.scale.setScalar(s);return m}
 const apple=orbAt(0xe95436,.16),leaf=orbAt(0x679245,.073),fruit=[],marker=orbAt(0xffd35a,.13)
 const entry=new WeakMap(),labelsAt=new Map(),faded=new WeakMap(),arrows=new WeakMap()
 let used=new Set()
 function label(a,s,x,y,z){
 let m=labelsAt.get(a)
 if(!m){m=make('','span');m.className='where35';labelsAt.set(a,m)}
 used.add(a);let v=new V(x,y,z).project(cam)
 m.hidden=v.z>1||v.z< -1||Math.abs(v.x)>1||Math.abs(v.y)>1
 if(!m.hidden){m.textContent=s;m.style.left=clamp((v.x+1)*innerWidth/2,62,innerWidth-62)+'px';m.style.top=clamp((1-v.y)*innerHeight/2,93,innerHeight-100)+'px'}
 }
 function transition(a,o){
 let t=time(),state=a.gone?'gone':a.caught!=null?'caught':a.inside>0?'in':'out',prev=entry.get(a)
 if(!prev||prev.state!==state){
 let h=near(a,S.land.filter(h=>h.kind==='cottage'))
 if(h&&dist(h,a)>4.5)h=null
 if(state==='out'&&prev?.state==='in'&&prev.h&&S.land.includes(prev.h))h=prev.h
 let next={state,t:prev?t:t-2,x:a.x,z:a.z,h}
 if(h&&prev&&(state==='in'||prev.state==='in'))h.open=1.24
 if(prev?.state==='in'&&state==='out'&&h){let x=h.x,z=h.z+2.32;if(!blocked(x,z)){a.x=x;a.z=z}}
 entry.set(a,next);prev=next
 }
 if(S.r2.belly||Wild.inside()){o.body.visible=true;if(o.far35)o.far35.visible=false;silhouette(a,o,false);return}
 let h=prev.h,u=clamp((t-prev.t)/1.04,0,1),tag=tagMap.get(a),carrier=by(a.caught)
 if(state!=='out'){o.body.visible=true;if(o.far35)o.far35.visible=false;if(tag)tag.hidden=true}
 if(state==='in'&&h&&dist(h,me)<12)label(a,a.name+' · 집 안',h.x,Canopy.h(h)+3.6,h.z)
 if(state==='caught'&&carrier&&live(carrier)&&dist(carrier,me)<10)label(a,a.name+' · 구출',carrier.x,Canopy.h(carrier)+2.9,carrier.z)
 if(state!=='out'&&u>=1){if(!(S.grove?.odd?.i===2&&S.grove.odd.who===a.id&&t-S.grove.odd.at<7))o.visible=false;return}
 if(state==='out'){
 o.visible=true;o.body.visible=true
 if(!a.visitor&&!a.raid){if(o.body.base)o.body.base.visible=true;if(o.body.head)o.body.head.visible=!Fable.trait(a,5)}
 if(!Number.isFinite(o.position.x+o.position.y+o.position.z)||o.position.y<Canopy.h(a)-.45)o.position.set(a.x,Canopy.h(a),a.z)
 if(a===me||a.toss||S.wildlife.carry===a.id)return
 if(h&&u<1){o.position.x=h.x+(a.x-h.x)*u;o.position.z=h.z+1.12+(a.z-h.z-1.12)*u;o.body.position.y+=.11*Math.abs(Math.sin(u*PI*3))}
 if(a.work==='공사 중'){o.body.right.rotation.x=-1.1+.76*Math.sin(t*14);o.body.rotation.x+=.2}
 if(S.grove?.odd?.i===6&&a!==me)o.body.rotation.y=Math.atan2(me.x-a.x,me.z-a.z)
 return
 }
 if(a===me||dist(a,me)>28)return
 o.visible=true
 if(state==='gone'){o.body.rotation.z=u*1.53;o.position.y+=.26*Math.sin(u*PI);if(u>.7)o.scale.multiplyScalar(max(.08,(1-u)/.3))}
 if(state==='in'&&h){
 let x=h.x,z=h.z+1.07
 o.position.set(prev.x+(x-prev.x)*u,Canopy.h(h)+.1*Math.abs(Math.sin(PI*3*u)),prev.z+(z-prev.z)*u)
 o.body.rotation.y=Math.atan2(x-prev.x,z-prev.z);o.body.left.rotation.x=-1.2
 }else if(state==='caught'&&carrier){
 o.position.set(prev.x+(carrier.x-prev.x)*u,Canopy.h(carrier)+.87*Math.sin(u*PI),prev.z+(carrier.z-prev.z)*u)
 o.body.rotation.z=u*1.6;o.scale.multiplyScalar(1-u*.93)
 let b=objects.get(carrier);if(b)b.body.rotation.x=.44*Math.sin(PI*u)
 }else if(state==='in'&&S.grove?.odd?.i!==2){o.position.y+=u*1.4;o.scale.multiplyScalar(1-u*.94)}
 }
 function veil(a,o,targets,dt){
 if(!o.visible||!['pine','oak','cottage'].includes(a.kind)&&a.facility==null)return
 let b=o.body,hidden=false
 for(let c of targets){
 let x=a.x-c.x,z=a.z-c.z,front=x*Math.sin(yaw)+z*Math.cos(yaw),side=Math.abs(x*Math.cos(yaw)-z*Math.sin(yaw))
 if(front>.1&&front<5.5&&side<(a.kind==='cottage'?2:1.42)*(a.size||1)){if(c===targets[0])hidden=true;arrows.set(c,clock)}
 }
 let materials=faded.get(o)
 if(hidden&&!materials){
 let copy=new Map()
 b.traverse(n=>{if(n.isMesh&&n.material&&!Array.isArray(n.material)&&n.material!==shade){
 let m=n.material;if(!copy.has(m)){let c=m.clone();c.userData.veilBase=[m.transparent,m.opacity,m.depthWrite];c.transparent=true;c.depthWrite=false;copy.set(m,c)}
 n.material=copy.get(m)}})
 materials=[...copy.values()];faded.set(o,materials)
 }
  if(materials)for(let m of materials){
  // Many layers of foliage used to accumulate until the player disappeared.
  const [transparent,opacity,depth]=m.userData.veilBase;const target=hidden?(b.leaves ? .014 : .055)*opacity:opacity
  m.opacity+=(target-m.opacity)*min(1,dt*18)
  m.depthWrite=!hidden&&depth
  if(Math.abs(m.opacity-opacity)<.005&&!hidden){m.opacity=opacity;m.transparent=transparent}else m.transparent=true
 }
 }
 function visuals(t,dt){
 clock=t;let open=!Wild.inside()&&!S.r2.belly
 props.visible=open;used.clear();edge.hidden=true;marker.visible=false
 for(let a of S.folk){let o=objects.get(a);if(o)transition(a,o)}
 let q=active,b=conversation?.a||q?.a||by(focusId)
 if(!b){let candidate=S.folk.find(a=>a!==me&&live(a)&&(a.hurt>0||a.scared>0||a.mad>0)&&dist(a,me)>4&&dist(a,me)<18);if(candidate)b=candidate}
 if(open){
 let targets=[follow(),...S.folk.filter(a=>live(a)&&a!==follow()&&dist(a,follow())<8)]
 for(let a of S.land){let o=objects.get(a);if(o&&dist(a,follow())<18)veil(a,o,targets,dt)}
 for(let a of S.folk){
 let o=objects.get(a);if(!o)continue
 level(a,o,dist(a,follow()));silhouette(a,o,live(a)&&arrows.get(a)===clock)
 }
 if(b&&valid(b)&&!watch){
 let v=project(b,1.28),x=v.x-innerWidth*.5,y=v.y-innerHeight*.5
 if(v.z>1||Math.abs(x)>innerWidth*.48||Math.abs(y)>innerHeight*.48){
 if(v.z>1){x=-x;y=-y}
 let f=min((innerWidth*.5-54)/max(1,Math.abs(x)),max(35,innerHeight*.5-119)/max(1,Math.abs(y)))
 edge.hidden=false;edge.style.left=innerWidth*.5+x*f+'px';edge.style.top=innerHeight*.5+y*f+'px'
 edge.textContent=['→','↘','↓','↙','←','↖','↑','↗'][(Math.round(Math.atan2(y,x)*4/PI)+8)%8]+' '+(title(b)||'목적지')
 edge.onclick=()=>enqueue(b,person(b)?'visit':standard(b))
 }else{
 marker.visible=true;marker.position.set(b.x,Canopy.h(b)+(person(b)?span(b)*4.4:b.kind==='ground'?.17:2.6)+.1*Math.cos(t*5),b.z)
 }
 }else if(focusId!=null&&!valid(by(focusId)))focusId=null
 let count=0
 for(let a of S.parcels||[]){let m=fruit[count]??=orbAt(0xdf4438,.22);m.visible=true;m.position.set(a.x,Canopy.h(a)+.31+.05*Math.sin(4*t),a.z);count++}
 for(;count<fruit.length;count++)fruit[count].visible=false
 apple.visible=leaf.visible=false
 if(q?.phase){
 let a=q.a,u=clamp((time()-q.phase)/q.duration,0,1),body=objects.get(me)?.body
 if(body){
 let swing=Math.sin(u*PI)
 if(q.k==='gift'||q.k==='gather'){
 let f=q.k==='gift'?u:1-u
 apple.visible=leaf.visible=true
 apple.position.set(me.x+(a.x-me.x)*f,Canopy.h(me)+.7+f*(q.k==='gift'?.12:1.33)+swing*.53,me.z+(a.z-me.z)*f)
 leaf.position.copy(apple.position);leaf.position.y+=.15;leaf.position.x+=.06
 body.right.rotation.x=-1.8*swing;body.left.rotation.x=-1.5*swing
 }else if(q.k==='enter'||q.k==='sleep'){
 a.open=1.1;let m=objects.get(me);m.position.x+=(a.x-me.x)*u;m.position.z+=(a.z+1.36-me.z)*u;body.right.rotation.x=-1.45*swing
 }else if(q.k==='pet'||q.k==='cut'||q.k==='fight'){body.right.rotation.x=-.65-1.2*Math.abs(Math.sin(2*PI*u));body.rotation.x=.34*swing}
 }
 }
 }
 for(let [a,m] of labelsAt)if(!used.has(a)){m.remove();labelsAt.delete(a)}
 if(!surface()){quiet();dismiss();rail.hidden=true;shown='';edge.hidden=true}
 else {renderQueue();if(ring&&!valid(ring))dismiss()}
 document.body.classList.toggle('talking35',!!conversation||!!ring)
 document.body.classList.toggle('busy35',!!active||!!todo.length)
 bag.hidden=!surface()||!me.bag||!!conversation||!!ring
 if(dt>.066&&dt<.16)poor+=dt;else poor=max(0,poor-dt*.42)
 if(poor>6&&!reduced&&renderer.getPixelRatio()>1.08){reduced=true;renderer.setPixelRatio(1);renderer.setSize(innerWidth,innerHeight,false)}
 }
 function install(){
 idleAt=time();checkAt=0;nextVisit=time()+18
 el.addEventListener('contextmenu',e=>e.preventDefault())
 el.addEventListener('pointercancel',cancelHold)
 el.addEventListener('lostpointercapture',cancelHold)
 window.addEventListener('blur',()=>{cancelHold();dismiss();cancelFruit()})
 window.addEventListener('keydown',e=>{
 if(panel.open)return
 if(e.code==='Escape'&&(conversation||ring||todo.length||active)){e.stopImmediatePropagation();stop();return}
 touch()
 if(/^(Arrow|Key[WASD])/.test(e.code))stop()
 },true)
 document.addEventListener('pointerdown',e=>{
 if(!wheel.contains(e.target)&&e.target!==el)dismiss()
 touch()
 if(e.target.closest('#joy,#hit,#roar,#action'))stop()
 },true)
 function cancelFruit(){dragFruit=null;bag.style.transform='';bag.classList.remove('dragging')}
 bag.onpointerdown=e=>{bag.setPointerCapture(e.pointerId);dragFruit={x:e.clientX,y:e.clientY};bag.classList.add('dragging')}
 bag.onpointermove=e=>{if(dragFruit)bag.style.transform='translate('+(e.clientX-dragFruit.x)+'px,'+(e.clientY-dragFruit.y)+'px)'}
 bag.onpointerup=e=>{
 if(!dragFruit)return
 let a=hit(e.clientX,e.clientY),small=Math.hypot(e.clientX-dragFruit.x,e.clientY-dragFruit.y)<9
 cancelFruit()
 if(small)eat();else if(person(a)&&a.id<100000&&!a.visitor)enqueue(a,'gift');else hint('사과를 주민 위에 놓아 줘.')
 }
 bag.onlostpointercapture=bag.onpointercancel=cancelFruit
 bag.oncontextmenu=e=>e.preventDefault()
 }
 function panelOpening(){quiet();dismiss();cancelHold();visitor=null}
 function interrupt(){
 panelOpening()
 if(active&&active.k!=='fight'){
 if(!active.idle)todo.unshift({a:active.a,k:active.k})
 end();paused=!!todo.length;renderQueue()
 }
 }
 return {enterNpc,interrupt,panelOpening,install,progress,npc,audit,visuals,down,moved,tap,cancelHold,stop,enqueue,talk,hold:heldNPC,bump,detour,standard,hit,clear:surface,running:()=>!!active||!!visitor,inspect:()=>({active:active?.k,count:todo.length+!!active,chat:conversation?.a?.id,paused,stage,reduced})}
})()
