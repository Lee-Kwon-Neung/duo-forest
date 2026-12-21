'use strict'
const Canopy=(()=>{
 const now=()=>S.time,people=()=>S.folk.filter(a=>a!==me&&a.id<100000&&!a.raid&&!a.visitor&&alive(a)),awake=a=>alive(a)&&!a.inside&&!a.raid&&!a.visitor
 const p=a=>({x:a.x,z:a.z}),nearest=(a,q)=>near(a,people().filter(b=>a!==b&&awake(b)&&q(b)))
 const data=()=>S.canopy??={rules:[],next:0,day:0,story:[],stock:[],government:0,sites:{},cash:0,signs:[],n:0}
 const rules=['지나친 사랑','한 입에 두 배','거짓말쟁이의 코','자정의 몸 바꾸기','두 번 돌아온다','따라오는 나무','사자가 멈추면','토끼의 목줄','목소리 도둑','하루 한 얼굴']
 const on=i=>data().rules.includes(i)
 const sayAt=(a,text)=>{if(awake(a))say(a,text)}
 function news(line,a,film=false){
 let d=data();d.story.unshift(date()+'일　'+line);d.story.length=min(20,d.story.length);log(line,false)
 if(a&&dist(a,me)<8&&!Wild.inside())hint(line)
 if(film&&a&&!movie&&S.r2.director)R2.reel(line,a)
 }
 function curse(i){
 let d=data()
 if(on(i))d.rules=d.rules.filter(n=>n!==i);else d.rules.push(i)
 if(i===3)swap(on(3))
 if(i===0)for(let a of people()){if(on(0)){a.beforeLove=a.trust;a.trust=96}else if(a.beforeLove!=null){a.trust=a.beforeLove;delete a.beforeLove}}
 if(i===1)for(let a of S.folk)a.swollen=1
 if(i===9){for(let a of S.folk)delete a.blank;if(on(i))me.blank=true}
 if(i===7)d.far=0
 news('그리는 자의 손길 · '+rules[i]+(on(i)?' 시작':' 해제'),me,true)
 }
 function swap(start){
 let d=data(),q=d.pair?.map(by)
 if(q?.every(Boolean)){let [a,b]=q;[a.kind,b.kind]=[b.kind,a.kind];remove(a);remove(b)}
 d.pair=null
 if(!start)return
 let list=people().filter(a=>!a.art&&a.id<7)
 if(list.length<2)return
 let a=pick(list),b=pick(list.filter(x=>x!==a));d.pair=[a.id,b.id]
 ;[a.kind,b.kind]=[b.kind,a.kind];remove(a);remove(b);news(a.name+'와 '+b.name+'의 몸이 바뀌었다.',a)
 }
 function lawMenu(page=0){
 let lines=['이웃들이 사자 뒤를 졸졸 따라다녀.','먹을 때마다 몸집이 커져. 세 배까지만!','거짓말을 들킬 때마다 코가 자라.','지금, 그리고 밤마다 두 이웃의 몸이 뒤바뀌어.','떠난 주민은 다음 아침에 둘로 돌아와.','나무가 사자를 쫓아와.','걸음을 멈추면 숲의 시간도 멈춰.','토끼와 멀어지면 5초 뒤부터 아파.','이웃들이 서로의 목소리를 빌려 써.','매일 한 명의 얼굴이 종이처럼 하얘져.']
 box('아내의 저주','<p>'+safe(data().rules.map(i=>rules[i]).join(' · ')||'한꺼번에 여러 개를 걸어도 돼.')+'</p><small>한 번 더 누르면 풀려. 이미 일어난 사건은 남아.</small>',rules.map((n,i)=>[(on(i)?'● ':'○ ')+n,()=>box(n,'<p>'+lines[i]+'</p>',[[on(i)?'풀기':'걸기',()=>{curse(i);lawMenu(page)}],['이전',()=>lawMenu(page)]])]).slice(page*5,page*5+5).concat([['다른 저주',()=>lawMenu(1-page)],['전부 풀기',()=>{for(let i of [...data().rules])curse(i)}]]))
 }
 function stopTime(){
 return on(6)&&!Flow.running()&&!watch&&!Wild.inside()&&!panel.open&&!S.dead&&!R2.paused()&&!S.r2.birth&&!sceneBeat&&!Wild.privateMode()&&!skipJob&&!auto&&!stickX&&!stickY&&!keys.size&&performance.now()>grace
 }
 let grace=0
 for(let k of ['keydown','pointerdown'])window.addEventListener(k,()=>grace=performance.now()+670,true)
 function eaten(a){if(on(1))a.swollen=min(3,(a.swollen||1)*2)}
 function death(a,b){
 if(!a||a===me||a.id>=100000||a.visitor||a.raid)return
 let d=data()
 let heir=people().find(f=>f.parents?.includes(a.name))||by(a.mate)
 if(awake(heir)){heir.cash=(heir.cash||0)+(a.cash||0);a.cash=0;let h=home(a);if(h&&!home(heir)&&!Wild.inside())h.owner=heir.id;heir.lossAt=now()+20;news(heir.name+'에게 '+a.name+'의 유산이 남았다.',heir)}
 if(on(4)&&d.signs.length<5)d.signs.push({name:a.name,kind:a.kind})
 if(b&&b!==me){b.remorse=85;b.crime=(b.crime||0)+1}
 if(!people().some(f=>f.kind===a.kind))news('마지막 '+a.name+'의 발자국이 끊겼다.',a)
 }
 function child(a,b,force=false){
 let d=data();if(S.folk.length>=45||(!force&&(a.born||b.born)))return
 let ia=max(0,names.indexOf(a.kind)),ib=max(0,names.indexOf(b.kind))
 let pair=[pick(a.alleles||[ia]),pick(b.alleles||[ib])],mutation=Math.random()<.15
 if(mutation)pair[1]=Math.floor(rand(1,9))
 let dom=[4,5,3,1,6,2,7,8,0,9],kind=pair.slice().sort((x,y)=>dom.indexOf(x)-dom.indexOf(y))[0]
 let c=spawn(kind);c.name=a.name.slice(0,1)+b.name.slice(-1)+'·'+(++d.n)
 R2.inherit(c,a,b);c.alleles=pair;c.generation=1+max(a.generation||1,b.generation||1);c.birthday=date();c.size=.53;c.guardian=a.id;c.ally=b.id;c.mutant=mutation;c.horn=mutation;c.parentsIds=[a.id,b.id];a.born=b.born=true
 if(!blocked(a.x+1.1,a.z)){c.x=a.x+1.1;c.z=a.z}
 c.special=pair.slice().sort().join('-')
 news(a.name+'와 '+b.name+' 사이에 '+c.name+' 탄생'+(mutation?' · 돌연변이':''),c,true);return c
 }
 function pairUp(a,b){
 if(!a||!b||a===b||a.mate!=null||b.mate!=null||a.birthday||b.birthday||a.parentsIds?.includes(b.id)||b.parentsIds?.includes(a.id)||a.parentsIds?.some(id=>b.parentsIds?.includes(id)))return
 a.mate=b.id;b.mate=a.id;a.ally=b.id;b.ally=a.id;b.host=a.id;a.since=b.since=date()
 news(a.name+'와 '+b.name+'이 같은 현관에 두 이름을 걸었다.',a,true)
 }
 function dawn(){
 let d=data(),list=people();d.day=date()
 if(on(9)&&list.length)pick(list).blank=true
 if(on(4))for(let q of d.signs.splice(0))for(let i=1;i<=2&&S.folk.length<45;i++){let f=spawn(max(0,names.indexOf(q.kind)));f.name=q.name.slice(0,8)+'·'+i;f.echo='분명 어제 여기서 끝났는데.'}
 for(let a of list){
 if(a.guardian!=null&&!alive(by(a.guardian)))delete a.guardian
 if(a.birthday){a.size=min(.9,a.size+.095);if(date()-a.birthday>=4){delete a.birthday;delete a.guardian}}
 if(S.weather==='rain'||dist(a,pond)<7)a.aquatic=(a.aquatic||0)+1
 let b=by(a.mate)
 if(b&&alive(b)&&b.mate===a.id){
 if(a.rival===b.id||a.kin?.[b.id]<-10){delete a.mate;delete b.mate;delete a.host;delete b.host;news(a.name+'와 '+b.name+'이 짐을 나눠 쌌다.',a)}
 else if(date()-a.since>=2&&a.bag+b.bag>=2)child(a,b)
 }else if(!b||!alive(b)){delete a.mate;let friend=nearest(a,q=>q.mate==null&&(a.kin?.[q.id]>22||a.ally===q.id));if(friend&&dist(a,friend)<9)pairUp(a,friend)}
 }
 if(list.length&&date()%3===2){
 let score=a=>(a.trust||0)+(a.cash||0)+list.filter(b=>b.ally===a.id).length*12+(a.fishCount||0)*4-(a.crime||0)*12
 let next=list.sort((a,b)=>score(b)-score(a))[0];d.government=next.id;news('투표함이 열렸다. 새 시장은 '+next.name+'.',next,true)
 let guilty=list.find(a=>a.crime>=2&&a!==next)
 if(guilty){guilty.exile=now()+46;guilty.crime=0;guilty.party=false;news('광장 재판에서 '+guilty.name+'에게 숲 바깥 추방형이 내려졌다.',guilty)}
 }
 if(d.legacy&&date()===1&&by(1))sayAt(by(1),'이번엔… 그 집에 들어가지 마.')
 }
 function mind(a){
 let f=a.feel||[],ls=people(),d=data()
 let drives=[100-a.food,f[1]||0,f[3]||0,max(f[4]||0,a.scared?92:0),max(f[2]||0,a.mad?96:0),f[8]||0,f[6]||0,a.remorse||0,a.curious??46,f[9]||0]
 a.mood=drives.indexOf(max(...drives));a.curious=min(100,(a.curious??46)+3);a.remorse=max(0,(a.remorse||0)-2)
 if(!awake(a)||a.party||a.toss||a.stun||a.id===S.wildlife.carry||a.battle||a.intent||a.exile>now())return
 let q=nearest(a,b=>!b.party),target=near(a,S.land.filter(o=>o.kind==='oak'||o.kind==='plot'))
 function seek(b,verb){if(b)a.intent={...p(b),who:b.id,verb,end:now()+9}}
 switch(a.mood){
 case 0:if(a.bag){a.bag--;recover(a)}else seek(target,'채집');break
 case 1:seek(q,'나눔');break
 case 2:{let b=by(S.r2.lastFriend);if(b&&b!==a&&awake(b)&&!b.party){a.rival=b.id;a.kin??={};a.kin[b.id]=(a.kin[b.id]||0)-8;if(a.mood===2&&a.feel[3]>65){Grove.rumor(a,b.name+'가 내 사과를 숨겼어.',b.id);S.wildlife.traps.push(p(b));a.feel[3]=24}}break}
 case 3:a.scared=5;seek(home(a)||{x:0,z:0},'귀가');break
 case 4:if(q&&q.id===a.rival&&dist(a,q)<2)damage(q,4,a);break
 case 5:if(a.trust>26&&dist(a,me)<8&&!Wild.inside())seek(me,'선물');break
 case 6:if(a.kind==='dog'||a.job==='도둑')seek(near(a,S.land.filter(o=>o.kind==='cache'&&o.count)),'절도');else seek(target,'채집');break
 case 7:if(q){a.remorse=0;seek(q,'나눔');sayAt(a,'나 때문이야. 이건 받아 줘.')}break
 case 8:seek(pick(S.wildlife.areas),'원정');a.curious=12;break
 case 9:a.rage=now()+7;a.perform=8;a.untilPose=now()+3;sayAt(a,'나랑 같은 목소리가 땅속에서 나.');break
 }
 if(a.special==='4-6'){a.scout=now()+9;if(q)seek(q,'포식')}
 if(a.special==='2-5'){a.bag++;a.fishCount=6}
 if(a.special==='1-3'&&q){q.ally=a.id;q.trust+=4}
 if(a.special==='1-6')a.scout=now()+12
 if(a.special==='0-4'&&q)seek(q,'포식')
 }
 function specialAI(a,dt){
 if(!awake(a)||a.stun||a.toss||a.id===S.wildlife.carry||a.id===S.wildlife.hand||S.r2.birth||sceneBeat?.featured||a.battle)return false
 let target=a.exile>now()?{x:37,z:8}:a.guardian!=null?by(a.guardian):on(0)&&!Wild.inside()?me:null
 if(target&&dist(target,a)>2.6){move(a,target.x-a.x,target.z-a.z,2.95,dt);return true}
 if(a.kind==='dog'&&dist(a,me)>6&&a.intent&&!nearestSeen(a)){let b=a.intent.id!=null?by(a.intent.id):a.intent;if(b&&Number.isFinite(b.x+b.z)&&dist(a,b)>.7){move(a,b.x-a.x,b.z-a.z,2.15,dt);return true}}
 return false
 }
 function nearestSeen(a){let q=nearest(a,()=>true);return q&&dist(a,q)<4}
 function monster(a){
 if(!awake(a))return
 let d=data(),q=nearest(a,b=>!b.party)
 if(a.kind==='cat'){
 let n=people().filter(b=>b.ally===a.id).length
 if(n>=2||a.fishCount>=3){if(d.government!==a.id){d.government=a.id;news('물고기 클럽이 투표함을 통째로 삼켰다. '+a.name+'의 시대다.',a,true)}a.crown=true;if(q&&q.bag){q.bag--;a.bag++;a.cash=(a.cash||0)+1}}
 }
 if(a.kind==='dog'){a.scout=now()+9;if(!nearestSeen(a)&&dist(me,a)>5)a.intent={x:-2.2,z:-3,verb:'절도',end:now()+8}}
 if(a.kind==='fruit'){
 let prisoner=S.folk.find(b=>b.caught===a.id)
 if(prisoner&&!d.orchard){d.orchard=prisoner.id;prisoner.orchard=true;prisoner.caught=null;prisoner.inside=0;prisoner.x=-32;prisoner.z=-30;news('나뭇가지에 '+prisoner.name+'의 신발이 걸렸다.',a)}
 }
 if(a.kind==='pig'&&(a.horn||a.pantry||a.bag>2)){a.wingStage=((a.wingStage||0)+1)%4;a.horn=true;burst(a,0xff92c1);sayAt(a,'날개 맞지? 근데 왜 손금이 있지?')}
 if(a.kind==='bun'&&a.trust>40&&home(me)&&dist(home(me),a)<4&&a.bag&&!a.cleaned){a.cleaned=true;a.bag--;me.bag++;news('창가에 토끼가 닦아 둔 사과 한 알이 놓여 있다.',a)}
 if(a.kind==='bun'&&a.feel?.[3]>30&&dist(a,me)<3&&!Wild.inside()){d.snare=now()+3;sayAt(a,'조금만 더 있다 가.');a.feel[3]=10}
 if(a.kind==='crab'){let h=home(a);if(h){h.shop=true;h.open=3;h.size=min(1.22,1+(a.customers||0)*.045);if(hour()>18||hour()<6)h.hungry=now()+15}else if(q&&dist(a,q)<3){q.food=min(100,q.food+15);a.customers=(a.customers||0)+1}}
 }
 function social(){
 const emotions=['허기','외로움','질투','두려움','분노','애착','욕심','죄책감','호기심','광기']
 box('마을의 얼굴들','<small>시장　'+safe(by(data().government)?.name||'공석')+'</small><p>'+safe(people().map(a=>a.name+' · '+(emotions[a.mood]||'평온')+' · '+(a.generation||1)+'세대'+(a.mate?'　♥ '+by(a.mate)?.name:'')+(a.parents?'\n부모　'+a.parents.join(' · '):'')+(a.mutant?'　변이':'')+(a.exile>now()?'　추방 중':'')).join('\n'))+'</p>',[['가까운 둘 소개하기',()=>{let a=nearest(me,f=>!f.mate&&!f.birthday),b=a&&nearest(a,f=>!f.mate&&!f.birthday);if(!b||dist(a,me)>7||dist(a,b)>7)return hint('가까운 이웃 두 명이 있어야 해.');a.kin??={};a.kin[b.id]=(a.kin[b.id]||0)+15;if(a.kin[b.id]>=25)pairUp(a,b);else sayAt(a,'같이 밥부터 먹어 볼까?')}],['주민과 관계',R2.people]])
 }


 const orchard={x:-32,z:-30,name:'금지된 과수원'},lake={x:31,z:29,name:'눈알 호수'}
 const height=(x,z)=>{let edge=clamp((Math.hypot(x-31,z-29)-4)/3,0,1);let k=clamp((Math.max(Math.abs(x),Math.abs(z))-23)/10,0,1);return (1-edge)*.94+edge*k*k*(3-2*k)*(1.32+.54*Math.sin(x*.29)*Math.cos(z*.28)+.39*Math.cos((x+z)*.38))}
 const h=a=>height(a.x,a.z)
 const outside=new T.Group();scene.add(outside)
 const palette=new Map(),cube=new T.BoxGeometry(1,1,1),cone=new T.ConeGeometry(1,1,9)
 function bit(g,c,x,y,z,w,r=w,d=w,geo=orb){
 if(!palette.has(c))palette.set(c,new T.MeshStandardMaterial({color:c,roughness:.81}))
 let o=new T.Mesh(geo,palette.get(c));g.add(o);o.position.set(x,y,z);o.scale.set(w,r,d);return o
 }
 function group(parent,x=0,y=0,z=0){let g=new T.Group();parent.add(g);g.position.set(x,y,z);return g}
 let hill,iris,old,season=-1,soil,clock={value:0},tracks=[],tread=0
 function landscape(){
 let g=new T.PlaneGeometry(112,112,112,112);g.rotateX(-PI/2)
 let attr=g.attributes.position,cols=[]
 for(let i=0;i<attr.count;i++){let x=attr.getX(i),z=attr.getZ(i),y=height(x,z);attr.setY(i,y-.019)
 let c=new T.Color(dist({x,z},orchard)<9?0xb47774:dist({x,z},lake)<9?0x66969a:y>1.64?0xb3b65b:0x96bb66);c.multiplyScalar(.87+.17*Math.sin(x*14+z*7));cols.push(c.r,c.g,c.b)}
 g.setAttribute('color',new T.Float32BufferAttribute(cols,3));g.computeVertexNormals()
 hill=new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true}));hill.receiveShadow=true;outside.add(hill)
 for(let i=0;i<155;i++){
 let t=i*2.4,x=Math.sin(t)*(51+Math.abs(Math.sin(i))*4),z=Math.cos(t)*(51+Math.abs(Math.cos(i))*4)
 if(Math.max(Math.abs(x),Math.abs(z))<48)continue
 bit(outside,i%3?0x597573:0x426466,x,height(x,z),z,2,4+2*Math.sin(i),2,cone)
 }
 for(let i=0;i<12;i++){
 let x=orchard.x+Math.sin(i*2.4)*6,z=orchard.z+Math.cos(i*2.4)*6,y=height(x,z)
 bit(outside,0x664753,x,y+1.5,z,.24,1.75,.24);bit(outside,i%2?0xf48991:0xbc4f72,x,y+3,z,1.5,1.32,1.5)
 for(let k of [-1,1])bit(outside,0xfce49c,x+k*.66,y+2.27,z+.93,.26)
 }
 let eye=group(outside,lake.x,h(lake)+.22,lake.z)
 bit(eye,0xfde7ce,0,0,0,4,.56,3.5);iris=bit(eye,0x239987,0,.49,0,1.86,.26,1.69);bit(iris,0x231b35,0,.7,0,.57,.65,.57);bit(iris,0xfffcde,.23,1.22,.2,.16,.16,.16)
 for(let i=0;i<52;i++){
 let a=i*2.4,l=4.5+Math.cos(i*7)*.9,x=lake.x+l*Math.cos(a),z=lake.z+l*Math.sin(a),y=height(x,z)
 bit(outside,i%3?0x539885:0xffde98,x,y+.12,z,.16,.32,.19,cone).rotation.z=.28*Math.sin(a)
 if(i%4===0)bit(outside,0xfba1ad,x,y+.28,z,.13)
 }
 let water=new T.Mesh(new T.CircleGeometry(3.29,64),new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{u:clock},vertexShader:'varying vec2 v; void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 v;uniform float u;void main(){float w=sin(58.*length(v-.5)-u*3.+sin(12.*v.x+u)*1.1);float r=sin(62.*v.y+sin(v.x*36.+u)*1.8+u);gl_FragColor=vec4(.55,.91,1.,.05+.26*smoothstep(.68,1.,w*r));}'}))
 let film=water.clone();film.scale.setScalar(1.23);film.rotation.x=-PI/2;film.position.set(lake.x,1.73,lake.z);outside.add(film);water.rotation.x=-PI/2;water.position.set(7,.124,-4);outside.add(water)
 soil=scene.children.find(m=>m.material?.map===ground)
 for(let m of [soil,hill])if(m){m.material.onBeforeCompile=s=>{s.uniforms.cTime=clock;s.vertexShader='varying vec3 cPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n cPos=(modelMatrix*vec4(position,1.)).xyz;');s.fragmentShader='varying vec3 cPos; uniform float cTime;\n'+s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\n diffuseColor.rgb*=1.-.14*smoothstep(.25,1.,sin(cPos.x*.34+cTime*.25)*sin(cPos.z*.27+cTime*.13)+.19*sin(cPos.x*1.3+cPos.z*.4));')};m.material.needsUpdate=true}
 for(let i=0;i<22;i++){let m=bit(outside,0x8da4ba,0,0,0,.12,.012,.2);m.visible=false;tracks.push(m)}
 if(data().legacy){old=group(outside,4,0,5);bit(old,0x81747a,0,.55,0,.55,.75,.27);bit(old,0xfbf3ce,0,.78,.25,.23,.2,.05);for(let k of [-1,1])bit(old,0xffb4bb,k*.48,.26,.1,.16)}
 }
 function site(){
 if(Wild.inside()||watch||S.dead||R2.paused())return
 let d=data(),a=getTarget()
 if(d.legacy&&dist(me,{x:4,z:5})<2)return ['옛 일기',()=>box('다른 세계의 '+d.legacy.day+'일째','<p>'+safe(d.legacy.line)+'</p><p>'+safe(d.legacy.friend)+'의 글씨다. “'+safe(d.legacy.name)+', 다음에도 이 자리야.”</p>')]
 if(dist(me,orchard)<6)return ['과수원',()=>{let b=by(d.orchard);box(orchard.name,'<p>'+safe(b?.orchard?b.name+' “여기선 아무도 날 잡아먹지 않아. 돌아가기 싫어.”':'과일을 하나 따자, 다른 가지에서 누가 웃었다.')+'</p>',[['열매 먹기',()=>{recover();let f=nearest(me,()=>true);if(f?.mem.length)f.mem.pop();d.lost=now()+22;hint('이웃의 이름이 잠시 떠오르지 않는다.')}],...(b?.orchard?[['사과 둘로 설득',()=>{if(me.bag<2)return hint('사과 두 알이 필요해.');me.bag-=2;b.orchard=false;b.party=true;b.ally=0;b.intent=null;delete d.orchard;memory(b,'과수원에서 함께 돌아왔다.',15)}]]:[])])}]
 if(dist(me,lake)<5)return ['눈 맞추기',()=>{let a=nearest(me,()=>true);if(a){a.scout=now()+16;hint('물에 비친 '+a.name+'의 속마음이 보인다.');social()}}]
 if(a?.kind==='cottage'&&by(a.owner)?.kind==='crab'){let b=by(a.owner);return ['푸딩 가게',()=>box('오늘의 푸딩','<p>메뉴 맨 아래 내 이름이 적혀 있다.</p>',[['시식',()=>{if(hour()>=18||hour()<6){if(alive(b))R2.swallow(b)}else{b.customers=(b.customers||0)+1;b.size=min(1.65,b.size+.09);recover()}}],['집에 들어가기',()=>Wild.enter(a)]])]}
 if(a?.kind==='cottage'&&by(a.owner)?.kind==='bun'&&by(a.owner)?.feel?.[3]>45)return ['집 들여다보기',()=>{Wild.enter(a);a.sleepover=now()+12;sayAt(me,'밖에서 걸쇠 소리가 났어.')}]
 if(d.snare>now())return ['매듭 풀기',()=>{d.snare=0;sayAt(by(1),'한 번만 더 같이 놀자.')}]
 }
 function navigator(){
 let list=S.wildlife.areas.map(a=>({...a,name:['마을','속삭이는 숲','푸딩 늪지','물고기 왕국','버려진 놀이터','지하 동굴','지워진 마을','수첩 바깥'][a.id]})).concat([orchard,lake])
 box('열 갈래 길','<div class="map3"><canvas width="720" height="650"></canvas></div><small>목적지를 누르면 발밑에 금빛 화살표가 생겨.</small>',[['표시 끄기',()=>delete data().way],['탐험 지도',Wild.atlas]])
 const pad=panel.querySelector('.map3'),cv=pad.querySelector('canvas'),g=cv.getContext('2d')
 let xy=a=>[360+a.x*6.4,325+a.z*5.8]
 g.fillStyle='#b9d493';g.fillRect(0,0,720,650)
 for(let a of list){
 let [x,z]=xy(a)
 g.strokeStyle='#efd595';g.lineWidth=16;g.beginPath();g.moveTo(360,325);g.quadraticCurveTo(x,325,x,z);g.stroke()
 g.fillStyle=['#8ab478','#5fa492','#b59fc0','#e49e99','#8bb0a6'][list.indexOf(a)%5];g.beginPath();g.arc(x,z,66,0,TAU);g.fill()
 }
 for(let a of S.land){let [x,z]=xy(a);g.fillStyle=a.kind==='cottage'?'#ed8046':'#357f57';g.beginPath();g.arc(x,z,a.kind==='cottage'?9:3,0,TAU);g.fill()}
 for(let a of list){
 let [x,z]=xy(a),b=document.createElement('button');b.textContent=a.name
 b.style.left=clamp(x/7.2,13,87)+'%';b.style.top=clamp(z/6.5,8,92)+'%'
 if(a===orchard)b.style.top='9%'
 if(a===lake)b.style.top='91%'
 b.onclick=()=>{data().way=a;close();hint(a.name+' · '+Math.ceil(dist(a,me))+'m')}
 pad.append(b)
 }
 let [x,z]=xy(me);g.fillStyle='#ffca46';g.strokeStyle='#32211c';g.lineWidth=5;g.beginPath();g.arc(x,z,13,0,TAU);g.fill();g.stroke()
 }
 let world,colliders=new Map(),refresh=0,active=[],link=null,acc=0,geom=new T.BufferGeometry().setFromPoints([new V(),new V()]),rope=new T.Line(geom,new T.LineBasicMaterial({color:0x8c532b}))
 outside.add(rope);rope.visible=false
 function initPhysics(){
 if(world)return true
 if(!ForestTech.stats.ready)return false
 let R=ForestTech.R;world=new R.World({x:0,y:-16,z:0});world.timestep=1/60
 world.createCollider(R.ColliderDesc.cuboid(52,.2,52).setTranslation(0,-.2,0))
 for(let a of S.land)if(radius(a)>0)colliders.set(a,world.createCollider(R.ColliderDesc.cylinder(1,radius(a)).setTranslation(a.x,1,a.z)))
 return true
 }
 function addBody(type,restore){
 if(!initPhysics())return hint('물리 엔진을 준비 중이야.')
 if(active.length>=12)return hint('먼저 짐을 회수해 줘.')
 let ball=type===1,x=restore?.x??me.x+Math.sin(me.dir)*1.45,z=restore?.z??me.z+Math.cos(me.dir)*1.45
 if(!restore&&blocked(x,z))return hint('앞쪽을 비워 줘.')
 let R=ForestTech.R,b=world.createRigidBody(R.RigidBodyDesc.dynamic().setTranslation(x,restore?.y??1.7,z).setLinearDamping(.48).setCcdEnabled(true))
 world.createCollider((ball?R.ColliderDesc.ball(.51):R.ColliderDesc.cuboid(.51,.51,.51)).setDensity(ball?2:1).setRestitution(.19).setFriction(.73),b)
 let m=group(outside);bit(m,ball?0x817a7c:0xbe7a46,0,0,0,ball?.51:1,ball?.51:1,ball?.51:1,ball?orb:cube)
 if(!ball)for(let k of [-1,1])bit(m,0x663d30,k*.36,0,0,.086,1.02,1.02,cube)
 if(!restore&&ball)b.setLinvel({x:Math.sin(me.dir)*6,y:1,z:Math.cos(me.dir)*6},true)
 let o={x,z,type,b,m};active.push(o);return o
 }
 function physics(dt){
 if(!world&&(!data().stock.length||!initPhysics()))return
 if(!active.length&&data().stock.length)for(let q of data().stock.slice(0,12))addBody(q.type,q)
 if(!active.length)return
 if(refresh<now()){
 refresh=now()+.7
 for(let [a,c] of colliders)if(!S.land.includes(a)){world.removeCollider(c,true);colliders.delete(a)}
 for(let a of S.land)if(radius(a)>0){let c=colliders.get(a);if(c)c.setTranslation({x:a.x,y:1,z:a.z});else colliders.set(a,world.createCollider(ForestTech.R.ColliderDesc.cylinder(1,radius(a)).setTranslation(a.x,1,a.z)))}
 }
 acc=min(.15,acc+dt)
 while(acc>=1/60){
 for(let a of active){
 let {x,y,z}=a.b.translation(),dx=me.x-x,dz=me.z-z,l=Math.hypot(dx,dz)||1,v=a.b.linvel(),drag=link===a&&l>1.8&&l<9
 let f=drag?min(8,2*l):l<1.06&&me.move>0?-3:0
 if(link===a&&l>=9)link=null
 let pondDist=dist(a,pond),float=pondDist<3.6
 let sx=(height(x-.18,z)-height(x+.18,z))*40,sz=(height(x,z-.18)-height(x,z+.18))*40
 if(data().helpers&&link===a)f*=1.6
 if(Math.abs(x)>48||Math.abs(z)>48||y< -3){a.b.setTranslation({x:clamp(x,-46,46),y:1,z:clamp(z,-46,46)},true);a.b.setLinvel({x:0,y:0,z:0},true)}
 else if(f||float||Math.abs(sx)+Math.abs(sz)>.01)a.b.applyImpulse({x:(sx+f*dx/l*8+(float?2:0))/60,y:float?max(0,1-y)*.74:0,z:(sz+f*dz/l*8)/60},true)
 if(a.type&&Math.hypot(v.x,v.z)>2.6&&!(a.hit>now())){
 let b=nearest(a,()=>true),h=near(a,S.land.filter(o=>o.kind==='cottage'))
 if(b&&dist(a,b)<1.2){b.stun=1.5;damage(b,5,me);a.hit=now()+2}
 if(h&&dist(a,h)<2.35){h.broken=true;h.shake=.9;h.open=3;a.hit=now()+2;burst(h,0xc0eaff)}
 }
 }
 world.step();acc-=1/60
 }
 data().stock=active.map(a=>{let v=a.b.translation();a.x=v.x;a.z=v.z;a.y=v.y;a.m.position.set(v.x,v.y+h(a),v.z);a.m.quaternion.copy(a.b.rotation());return {...p(a),y:a.y,type:a.type}})
 if(link){let v=geom.attributes.position;v.setXYZ(0,me.x,h(me)+.76,me.z);v.setXYZ(1,link.x,h(link)+link.y,link.z);v.needsUpdate=true;rope.frustumCulled=false}
 rope.visible=!!link
 }
 function cargo(){
 let q=near(me,active)
 box('숲의 짐꾼','<p>상자는 나무 한 토막. 걸어서 밀거나 밧줄을 걸어 끌어 봐. 가까운 동료가 함께 당겨 줘.</p>',[
 ['상자 만들기',()=>{if(!S.wood)return hint('나무가 필요해.');if(addBody(0))S.wood--}],
 ['바위 굴리기',()=>addBody(1)],
 [link?'밧줄 풀기':'밧줄 걸기',()=>{if(link){link=null;return}if(!q||dist(q,me)>4)return hint('물체 곁으로 가 줘.');link=q;data().helpers=people().some(a=>a.party&&dist(me,a)<5)}],
 ['상자 위에 쌓기',()=>{if(q&&!q.type&&dist(q,me)<4&&S.wood&&addBody(0,{...p(q),y:q.y+1.17}))S.wood--;else hint('가까운 상자와 나무가 필요해.')}],
 ['가까운 짐 회수',()=>{if(!q||dist(q,me)>5)return hint('짐 옆으로 가 줘.');if(!q.type)S.wood++;if(link===q)link=null;outside.remove(q.m);world.removeRigidBody(q.b);active.splice(active.indexOf(q),1);data().stock=active.map(a=>({...p(a),type:a.type,y:a.y}));rope.visible=false}]])
 }


 function tick(dt){
 let d=data(),t=now()
 if(d.day!==date())dawn()
 if(!Wild.inside())physics(dt)
 if(on(7)&&awake(by(1))&&!Wild.inside()&&!watch){d.far=dist(me,by(1))>7?(d.far||0)+dt:0;if(d.far>5){damage(me,3,null);d.far=3.5;if(S.dead)return;hint('토끼에게서 너무 멀어졌어!')}}
 if(t<d.next)return
 d.next=t+2
 let list=people()
 if(!list.length)return
 let a=list[(d.turn=(d.turn||0)+1)%list.length]
 mind(a);monster(a)
 let night=hour()>=19||hour()<5
 if(on(3)&&night&&!d.night)swap(true)
 d.night=night
 if(on(5)&&!Wild.inside()&&!S.wildlife.tree)for(let tree of S.land.filter(o=>o.kind==='oak'||o.kind==='pine')){
 let l=dist(tree,me);if(l<3||l>20)continue
 let q={x:tree.x+(me.x-tree.x)*.46/l,z:tree.z+(me.z-tree.z)*.46/l}
 if(!blocked(q.x,q.z,tree)&&!S.land.some(o=>o!==tree&&dist(o,q)<radius(o)+1.22)&&!list.some(o=>dist(o,q)<1.42)){tree.walk={...p(tree),at:t};Object.assign(tree,q);tree.shake=.4}
 }
 for(let f of list)if(f.orchard&&awake(f)&&dist(f,orchard)>4)f.intent={...p(orchard),verb:'과수원',end:t+5}
 for(let b of S.land)if(b.kind==='cottage'&&b.flower&&b.flower<date()&&!b.harvest){b.harvest=true;news('창가의 화분에 붉은 열매가 열렸다.',b)}
 if(d.way&&dist(me,d.way)<4){hint(d.way.name+'에 도착했어.');delete d.way}
 if(dist(me,orchard)<5.6)d.memory=(d.memory||0)+2;else d.memory=0
 if(d.memory>14){d.lost=t+14;d.memory=0}
 }
 const arrow=bit(outside,0xffc933,0,0,0,.22,.64,.22,cone)
 function draw(t,dt){
 let d=data();outside.visible=!Wild.inside()&&!S.r2.belly
 if(!outside.visible)return
 if(!hill)landscape()
 clock.value=t;iris.position.x=Math.sin(t)*.48;iris.position.z=Math.cos(t*.72)*.36
 let s=Math.floor((date()-1)/5)%4
 if(s!==season){season=s;hill.material.color.setHex([0xfff4de,0xf5ffdf,0xffb583,0xe9fbff][s]);if(soil){soil.material.color.setHex([0xfff7fa,0xf4fffb,0xffcba0,0xfbfaff][s]);if(s===3)soil.material.emissive.setHex(0x696f85);else soil.material.emissive.setHex(0)}}
 if(s===3&&me.move>0&&t>tread){
 let m=tracks.shift();m.position.set(me.x+.13*Math.sin(t*20),h(me)+.04,me.z);m.rotation.y=me.dir;m.at=t;tracks.push(m);tread=t+.17
 }
 for(let m of tracks)m.visible=s===3&&t-m.at<6
 arrow.visible=!!d.way
 if(d.way){let u=Math.atan2(d.way.x-me.x,d.way.z-me.z);arrow.position.set(me.x+1.22*Math.sin(u),h(me)+.31+.09*Math.sin(t*4),me.z+1.22*Math.cos(u));arrow.rotation.set(PI/2,u,0,'YXZ')}
 }
 const shells=new Map()
 function fur(b,a){
 let head=b.head,mesh=head?.children.find(m=>m.isMesh&&m.geometry.attributes.color)
 if(!mesh||!['lion','cat','bun','dog','pig'].includes(a.kind))return
 let count=mobile?2:4
 for(let i=1;i<=count;i++){
 let key=i+'-'+count
 if(!shells.has(key))shells.set(key,new T.ShaderMaterial({vertexColors:true,transparent:true,depthWrite:false,uniforms:{time:clock,layer:{value:i/count}},vertexShader:'varying vec3 hue;varying vec3 pos;uniform float time;uniform float layer;void main(){pos=position;hue=color;vec3 p=position+normal*.041*layer;p.x+=.011*sin(time*3.+position.y*4.)*layer;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}',fragmentShader:'varying vec3 hue;varying vec3 pos;uniform float layer;void main(){vec3 cell=floor(pos*127.);float f=fract(sin(dot(cell,vec3(13.9,47.2,21.3)))*4198.17);if(f<.7+.23*layer||hue.r<.12)discard;gl_FragColor=vec4(sqrt(hue)*(.82+layer*.17),.23);}' }))
 let q=new T.Mesh(mesh.geometry,shells.get(key));q.position.copy(mesh.position);q.scale.copy(mesh.scale);q.rotation.copy(mesh.rotation);head.add(q);(b.fuzz??=[]).push(q)
 }
 }
 function pose(o,a,t,dt){
 if(!o.visible||Wild.inside()||S.r2.belly)return
 let d=data(),b=o.body
 o.position.y+=h(a)
 if(a.walk&&t){let k=clamp((now()-a.walk.at)/.46,0,1);o.position.x+=(a.walk.x-a.x)*(1-k);o.position.z+=(a.walk.z-a.z)*(1-k);o.position.y+=Math.sin(k*PI)*.13}
 if(a.id==null){
 if(a.kind==='cottage'&&by(a.owner)?.kind==='crab'){
 if(!o.shop){o.shop=group(b,0,2.36,1.31);for(let k=-2;k<=2;k++)bit(o.shop,k%2?0xff8899:0xffeebf,k*.52,0,0,.51,.31,.46,cube);for(let k=-1;k<=1;k++)bit(o.shop,0xfff6d6,k*.36,-.33,0,.14,.44,.15,cone).rotation.z=PI}
 o.shop.scale.y=hour()>18||hour()<6?1.45+Math.sin(t*4)*.23:.59
 }return
 }
 let close=dist(a,follow())<(mobile?5.8:9)
 if(close&&!o.coat){o.coat=true;fur(b,a)}
 if(b.fuzz)for(let m of b.fuzz)m.visible=close&&S.weather!=='rain'&&hour()>6&&hour()<19
 if(!close){if(o.bits){o.bits.visible=false;o.bits.eye.visible=false}return}
 let tag=tagMap.get(a);if(d.lost>now()&&tag&&!a.speech)tag.textContent='…'
 let u=t*3+a.id
 if(!o.bits){
 let q=o.bits=group(b);q.mask=bit(q,0xf5eee0,0,1.47,.52,.67,.58,.21)
 q.nose=bit(q,0xc47c47,0,1.3,.71,.08,.08,.25)
 q.crown=group(q,0,2.11,0);for(let i=-1;i<=1;i++)bit(q.crown,0xffca51,i*.21,.09,0,.17,.46,.17,cone)
 q.eye=group(o);bit(q.eye,0xfff5dd,0,0,0,.18);bit(q.eye,0x241c35,0,0,.15,.094)
 q.wing=group(q,0,.91,-.23);for(let k of [-1,1]){bit(q.wing,0xffddd0,k*.69,0,0,.34,.25,.15);for(let j=-1;j<=1;j++)bit(q.wing,0xffdbcd,k*.96,.17*j,0,.18,.079,.095)}
 q.scar=bit(q,0xa6404d,.36,1.23,.56,.035,.15,.03);q.scar.rotation.z=-.7
 q.sack=bit(q,0xaf7446,0,.79,-.39,.44,.4,.26)
 q.held=bit(q,0xf36846,.37,.81,.56,.21);q.drop=bit(q,0x65b7ce,-.4,1.63,.58,.048,.09,.043)
 }
 let q=o.bits;q.visible=true;q.mask.visible=!!a.blank;q.nose.visible=on(2)&&a.nose>0;q.nose.scale.z=.18+(a.nose||0)*.13
 q.crown.visible=!!a.crown||d.government===a.id&&a!==me;q.eye.visible=a.scout>now()
 if(q.eye.visible)q.eye.position.set(Math.sin(u)*1.72,1.8+.3*Math.cos(t*2),Math.cos(u)*1.72)
 q.wing.visible=!!a.wingStage;q.wing.rotation.z=.33*Math.sin(t*9);q.wing.scale.setScalar(.7+(a.wingStage||0)*.2)
 q.scar.visible=a.hp<30;q.sack.visible=a.bag>=5;q.held.visible=a.eating>now();q.drop.visible=S.weather==='rain'||a.wet>now()
 if(q.wing.visible)o.position.y+=.15*Math.abs(Math.sin(u*2))
 if(a.stun>0)b.rotation.z+=min(.91,a.stun)*.74
 if(a.move>0&&b.ears)b.ears.rotation.z+=.06*Math.sin(u*3)
 if(a.aquatic>=2&&dist(a,pond)<6)a.wet=now()+3
 o.scale.multiplyScalar(a.swollen||1)
 if(a===me)for(let b of active)if(!b.type&&dist(b,a)<.64)o.position.y=max(o.position.y,h(a)+(b.y||.5)+.5)
 }
 function furnish(g,r){
 if(r.down)return
 let h=r.h
 if(r.loft){
 bit(g,0x8e5862,0,.04,0,3.6,.06,2.1)
 for(let i=-2;i<=2;i++)bit(g,0xffda87,i,.9+.4*Math.cos(i),-3,.16,.16,.16)
 }
 if(h.flower){let pot=group(g,2.98,1.05,2);bit(pot,0xf5974b,0,h.harvest?.68:.23,0,h.harvest?.37:.19)}
 if(h.picture&&/^data:image\/png;base64,/.test(h.picture)){let picture=new T.Mesh(new T.PlaneGeometry(1.36,1.36),new T.MeshBasicMaterial({map:new T.TextureLoader().load(h.picture)}));picture.position.set(2.64,2,-3.43);g.add(picture)}
 g.seat=group(g,-2,0,1.4);bit(g.seat,0xa06242,0,.38,0,.83,.18,.84,cube);bit(g.seat,0x995331,0,.83,-.33,.83,1,.17,cube)
 for(let k of [-1,1])bit(g.seat,0x5b3d35,k*.29,.18,0,.12,.37,.53,cube)
 let window=group(g,0,1.92,-3.57);g.glass=window
 bit(window,0x96cc96,0,-.45,0,2,.46,.02,cube)
 g.passers=people().slice(0,4).map(a=>{let b=rig(a.kind);b.scale.setScalar(.24);window.add(b);return [b,a]})
 g.smoke=[];for(let i=0;i<4;i++)g.smoke.push(bit(g,0xffefd6,0,0,0,.13))
 }
 function indoors(r,g,o,t){
 if(!g||!o||r.down)return
 let x=r.h
 if(x.sleepover>now())$('wildnote').textContent='토끼가 걸쇠를 걸었다 · 집 밖으로 눌러 탈출'
 for(let [m,a] of g.passers||[]){m.visible=awake(a)&&dist(a,x)<8;m.position.set(clamp((a.x-x.x)*.17,-.78,.78),-.53,.09);m.rotation.y=a.dir}
 if(g.door)g.door.rotation.y+=( (x.cool>now()?1.24:0)-g.door.rotation.y)*.14
 for(let [j,m] of (g.smoke||[]).entries()){m.visible=x.cook>now();let v=(t*.8+j*.25)%1;m.position.set(x.layout[3].x+.23*Math.sin(j+t),1+v,x.layout[3].z);m.scale.setScalar(.03+.15*v)}
 if(skipJob){let a=r.list.find(b=>b.n==='침대')||x.layout[0];o.position.set(a.x,60.92,a.z+.7);o.body.rotation.x=-PI/2}
 else if(r.sit>now()){o.position.set(-2,60.44,1.4);o.body.rotation.y=0}
 if(r.guest&&g.guest){g.guest.visible=alive(by(r.guest));g.guest.position.set(2,.04,-.7);g.guest.rotation.y=-.7+.1*Math.sin(t)}
 }
 function roomTools(r,rebuild,place){
 let x=r.h
 const cost=(n,fn)=>()=>{if(S.wood<n)return hint('나무 '+n+'개가 필요해.');S.wood-=n;fn();rebuild()}
 box('집에서 보내는 하루','<p>나무 '+S.wood+'개　사과 '+me.bag+'개</p>',[
 ['의자에 앉기',()=>r.sit=now()+5],
 ['사과 수프 끓이기',()=>{if(!me.bag)return hint('사과 한 알이 필요해.');me.bag--;recover();x.cook=now()+6;for(let a of people())if(dist(a,x)<6)a.food=min(100,a.food+12)}],
 [x.harvest?'화분 수확':'화분 가꾸기',()=>{if(x.harvest){me.bag+=2;x.harvest=false}x.flower=date();rebuild()}],
 ['친구 초대',()=>box('누구와 놀까?','',people().map(a=>[a.name,()=>{r.guest=a.id;memory(a,'집에 초대받아 같이 놀았다.',9);rebuild()}]))],
 ['그림 걸기',()=>{let a=S.folk.find(a=>typeof a.art==='string'&&a.art.startsWith('data:image/'));if(!a)return hint('수첩에서 괴물 얼굴을 먼저 그려 줘.');x.picture=a.art;rebuild()}],
 ['가구 돌리기',()=>box('돌릴 가구','',x.layout.filter(q=>['침대','탁자','냉장고'].includes(q.n)).map(q=>[q.n,()=>{q.turn=((q.turn||0)+1)%4;rebuild()}]))],
 [x.loft?(r.loft?'1층으로':'2층으로'):'다락 증축 · 나무 3',cost(x.loft?0:3,()=>{x.loft=true;r.loft=!r.loft;r.down=false;place(1.1);hint(r.loft?'별빛 다락방':'1층 거실')})]])
 }


 let instruments,beat=0,step=0,foot=0,failed=false
 function score(bus,tone){
 if(failed||!sound||!audio||document.hidden)return
 try{
 let F=ForestTech,t=audio.currentTime
 if(!instruments){
 F.setContext(new F.Context({context:audio,lookAhead:.04}))
 instruments=[new F.Synth({oscillator:{type:'triangle'},envelope:{attack:.004,decay:.26,sustain:.05,release:.56}}),new F.FMSynth({harmonicity:3,modulationIndex:1.2}),new F.Synth({oscillator:{type:'triangle'}}),new F.FMSynth({harmonicity:2,modulationIndex:.55}),new F.Synth({oscillator:{type:'sawtooth'},envelope:{attack:.22,decay:.32,sustain:.24,release:.45}}),new F.FMSynth({harmonicity:5.1,modulationIndex:3}),new F.Synth({oscillator:{type:'square'}})]
 for(let m of instruments){m.volume.value=-26;m.connect(bus)}
 }
 if(me.move>0&&t>foot){tone(Wild.inside()?165:111,49,.08,.044*S.town.fx,me);foot=t+.23}
 if(t<beat)return
 let a=nearest(me,b=>dist(b,me)<6)||me,i=clamp(names.indexOf(a.kind),0,6)
 if(on(8))i=(i+1+date()%5)%7
 let melody=[[294,370,440,494,554,440,370,330],[880,740,988,831,740,659,587,740],[147,165,196,147,220,196,185,165],[330,392,494,554,523,494,440,392],[98,104,98,147,139,131,110,104],[587,622,831,784,622,554,659,587],[294,392,330,440,349,330,294,247]][i]
 let n=melody[step++%8]
 if(S.town.vol>0){instruments[i].volume.value=-39+20*Math.log10(S.town.vol);instruments[i].triggerAttackRelease(n,.29,t+.08,.74)}
 if(S.r2.birth)tone(1550,450,.095,.033*S.town.fx,me)
 if(Wild.inside())tone(n,n,.32,.014*S.town.vol,me,.18)
 beat=t+(R2.danger()?.29:.54)
 }catch(e){failed=true;console.warn('Instrument fallback',String(e))}
 }
 const clips=[]
 function storeClip(blob,title){clips.unshift({blob,title});clips.length=min(4,clips.length)}
 function cuts(){
 box('하이라이트','<p>최근 네 편은 이 탭에만 남아. 새로고침 전에 내려받아 줘.</p>',[['15초 촬영',()=>{startFilm('숲에서의 하루');if(movie)movie.until=movie.start+15000}],['30초 촬영',()=>startFilm('그림 너머의 세계')],...clips.map((m,i)=>[(i+1)+' · '+m.title,()=>download('숲-'+Date.now()+(m.blob.type.includes('mp4')?'.mp4':'.webm'),m.blob)])])
 }
 function frame(g,m,t){
 if(!m.auto||t-m.start>3100||t-m.start<1550)return
 g.save();g.strokeStyle='#fff8dfa0';g.lineWidth=3;g.translate(360,640)
 for(let i=0;i<27;i++){g.rotate(TAU/27);g.beginPath();g.moveTo(295+48*Math.sin(t*.01+i),0);g.lineTo(760,0);g.stroke()}g.restore()
 }
 return {data,death,child,pairUp,lawMenu,curse,on,specialAI,tick,stopTime,eaten,site,navigator,draw,pose,h,height,roomTools,indoors,furnish,score,storeClip,cuts,frame,cargo,social,addBody,stats:()=>[active.length,!!world,!!instruments,failed],clips}
})()

