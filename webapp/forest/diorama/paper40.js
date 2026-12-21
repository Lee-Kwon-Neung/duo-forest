'use strict'
const Paper=(()=>{
const songs='오늘도 그려 주세요|선글라스 낀 아침|당근 두 개짜리 우정|아이스크림이 녹기 전에|물고기 클럽|무료 시식입니다|누가 나를 보고 있다|도망쳐, 사자야|종이 너머의 목소리|마지막 한 장|다시 그려 줄게|아무도 없는 아침'.split('|')
const chapters=[
['첫 식탁','토끼가 사과를 네 조각으로 쪼갰다.','둘이 먹는데 왜 네 조각이야?','누가 더 올 수도 있잖아.'],
['젖은 발자국','밤새 비가 왔다. 발자국 하나가 하늘로 이어졌다.','내 발보다 한참 크네.','저거… 손가락 다섯 개 아니야?'],
['여백','토끼의 귀 끝에 연필 가루가 묻었다.','간지러워. 누가 내 귀를 늘려.','가만있어 봐. 내가 잡아 줄게.'],
['지우개가 지나간 자리','어제 그늘에서 잔 나무가 밑동까지 하얗다.','우리 집도 지워지면 어떡해?','문에다 우리 이름을 써 놓자.'],
['접히는 마을','물고기 클럽이 종이를 반으로 접으려 한다.','저쪽엔 우리 밭이 있잖아.','여기 남으려면 누구 편인지 고르래.'],
['마지막 모서리','하늘 귀퉁이가 들렸다. 밖에서 누가 웃는다.','갈래? 저 너머로.','잠깐만. 다들 신발 신었나 보고.'],
['한 장 더','마지막 줄에 연필이 멈췄다.','내일은 어디서 만나?','네가 그려 주는 곳에서.']]
const chapter=()=>date()>=30?6:Math.floor((date()-1)/5)
const data=()=>S.paper??={days:{},seen:{},mind:{},choices:{},edits:0,day:0,next:7}
const cast=()=>S.folk.filter(a=>a!==me&&alive(a)&&!a.inside&&!a.visitor&&a.id<100000)
const name=a=>a?.name||'사자', person=a=>({name:name(a),kind:names.includes(a?.kind)?a.kind:'ghost',id:a?.id??0})
let queue=[],last=null,again=0,lens=false,preview=-1,film=null,prankEnd=0,mouse=[0,0],nextVoice=new WeakMap(),sounds=new WeakMap()
function where(a){return dist(a,pond)<6?'연못가':S.land.some(b=>b.kind==='cottage'&&dist(a,b)<4)?'집 앞':dist(a,{x:0,z:0})<7?'광장':'숲길'}
function logEvent(a,b,what,line='',rank=2){
 if(!a||!S.folk||!S.intro)return
 let d=data(),list=d.days[date()]??=[],w=cast().filter(q=>q!==a&&q!==b&&dist(q,a)<7).slice(0,4)
 let e={day:date(),at:Math.floor(hour()),loc:where(a),rain:S.weather==='rain',a:person(a),b:person(b),what,line,rank,w:w.map(q=>q.id)}
 if(list.some(l=>l.at===e.at&&l.what===what&&l.a.id===e.a.id&&l.b.id===e.b.id))return
 list.push(e);if(list.length>9)list.splice(list.findIndex(l=>l.rank===min(...list.map(q=>q.rank))),1)
 if(rank<2)return
 for(let p of [a,b,...w])if(p&&p!==me&&p.id!=null){let entries=d.seen[p.id]??=[];entries.unshift(e);entries.length=min(4,entries.length)}
 if(Object.keys(d.seen).length>40)delete d.seen[Object.keys(d.seen).find(k=>k>6)]
}
function recall(a){
 let e=data().seen[a.id]?.find(x=>!x.used?.includes(a.id)&&(!x.rain||S.weather==='rain'||date()>x.day))
 if(!e)return
 ;(e.used??=[]).push(a.id)
 let start=(date()===e.day?(e.rain?'아까 비 올 때':'아까'):date()===e.day+1?(e.rain?'어제 비 올 때':'어제'):e.day+'일째 되던 날')+' '+e.loc
 if(e.what==='너머를 본 눈')return '아까도 느꼈어. 종이 저편에서 우리를 보는 눈.'
 if(e.what==='반쪽 사과'&&a.id===e.b.id)return start+'에서 준 사과 있지? 씨는 안 먹고 심어 놨어.'
 if(e.what==='앞발을 휘두른 날'&&a.id===e.b.id)return '그날 '+e.loc+'에서 맞은 데가 아직도 욱신거려.'
 return (e.w.includes(a.id)?'나도 봤어. ':e.heard?'들었어. ':'기억나? ')+start+'에서 '+(e.line||e.what)
}
function speak(a,s){
 if(!a||!alive(a))return
 say(a,s);last={a,s,until:S.time+3.2}
}
function sceneLines(pairs){
 queue=pairs.filter(([a])=>a&&alive(a)).map(([a,s,act],i)=>({a,s,act,time:S.time+2.85*i}))
}
function witness(a,b,line){logEvent(a,by(b)||me,'퍼지는 소문',line,3)}
function harmed(a,b,dead){
 if(!b||a.id>=100000)return
 logEvent(b,a,dead?'사라진 식구':'앞발을 휘두른 날',name(b)+(dead?'한테 '+name(a)+'까지 먹혔어.':' 때문에 '+name(a)+' 얼굴에 상처가 났어.'),dead?8:3)
 if(dead)data().lost=(data().lost||0)+1
}
function gift(a){logEvent(me,a,'반쪽 사과',name(a)+'한테 사과를 줬잖아.',4);awaken(a,5)}
function awaken(a,n){
 if(!a||a===me)return
 let d=data(),v=d.mind[a.id]||0,q=d.mind[a.id]=min(100,v+n)
 let k=[100,90,60,30].findIndex(x=>q>=x&&v<x)
 if(k<0)return
 let s=['여보…? 저 소리, 너도 들었지?','톡, 톡. 이 유리 너머에 누구 있어요?','우리가 움직이면 저 눈도 따라와.','이상해. 그림자는 있는데 해가 없어.'][k]
 a.knock40=S.time+5;logEvent(a,me,'너머를 본 눈',s,5)
 if(!queue.length)sceneLines([[a,s],[me,k<2?'대답이 올 때까지 같이 있어 줄게.':'나도 가끔 그래.']])
 if(k===1)knock(a)
}
function meet(){
 let list=cast().filter(a=>dist(me,a)<10).sort((a,b)=>dist(me,a)-dist(me,b))
 if(!list.length||Wild.inside())return
 let a=list[0],b=list[1]||me,c=list[2]||me,d=data()
 let echo=d.seen[a.id]?.find(e=>e.rank>2&&!e.shared&&e.a.id!==b.id&&e.b.id!==b.id)
 if(echo&&b!==me){echo.shared=true;let arr=d.seen[b.id]??=[];arr.unshift({...echo,heard:true,shared:true});arr.length=min(4,arr.length);sceneLines([[a,echo.line||echo.what],[b,'잠깐, 직접 본 거야?'],[a,echo.heard?'…아니. 나도 전해 들었어.':'응. '+echo.loc+'에 있었거든.']]);return}
 const lines={
 dog:[['앞이 캄캄해. 나 먼저 먹어도 돼?','그럼 빨간 사과는 내가 먹는다?','그건 덜 익었…','봤네.'],['벚꽃이 참 예쁘네.','너 보이지?','향기가 분홍색이잖아.','쟤 또 뛴다!']],
 crab:[['푸딩 한 입? 공짜야.','왜 안에 신발이 있어?','…토핑.','야, 입 닫힌다!']],
 cat:[['속상했겠다. 생선은 내가 맡을게.','그거 내 저녁인데.','그러니까 내가 대신 고민해 준다고.','접시까지 핥았어.']],
 fruit:[['내 머리 위에 뭐 있게?','사과!','따 보게? 숲 안쪽에 더 큰 게 있는데.','거긴 같이 가.']],
 pig:[['네 것도 녹길래 먹어 놨어.','나 숟가락도 가져왔는데.','그럼 뿔 한 번 만질래?','두 번.']],
 bun:[['너 잘 때 이 갈더라.','무서웠어?','아니. 박자 맞춰서 노래했어.','그래서 잠이 안 왔구나.'],['잠깐, 발 떼 봐.','왜?','내 그림자 밟았어.','미안. 어쩐지 따뜻하더라.']]}
 let l=pick(lines[a.kind]||[['너도 들었어?','무슨 소리?','종이 넘기는 소리.','쉿, 또 난다.']])
 sceneLines([[a,l[0]],[b,l[1]],[a,l[2]],[c,l[3],()=>{if(a.kind==='dog'){a.trust-=2;a.x40=me.x;a.z40=me.z;a.flee40=S.time+2}else if(a.kind==='crab'&&!(a.bind40>S.time))a.mad=3;else if(b!==me){b.love=S.time+4;a.dance=S.time+3}}]])
 logEvent(a,b,'끼어든 한마디',l[0],2)
}
function tick(dt){
 let d=data()
 if(!S.intro||S.dead||S.r2?.end)return
 if(d.day!==date()){
 let ch=chapter(),[title,s,x,y]=chapters[ch],a=cast().find(q=>q.kind==='bun')||cast()[0]||me
 if(d.day)hint(d.day+'일의 장면이 남았어. 깃펜에서 다시 볼 수 있어.')
 d.day=date();for(let q of cast())awaken(q,3)
 if(ch!==d.ch){d.ch=ch;sceneLines([[me,x],[a,y]]);logEvent(me,a,title,s,5);log(s,false)}
 else logEvent(me,a,'아침 인사',name(a)+' 곁에서 새 아침이 왔다.',1)
 }
 if(queue.length&&queue[0].time<=S.time){let q=queue.shift();if(alive(q.a)){speak(q.a,q.s);q.act?.()}}
 if(S.time>d.next&&!queue.length){d.next=S.time+rand(15,27);meet();if(Math.random()<.47)prank()}
 for(let a of S.folk){
 if(a.flee40>S.time&&alive(a))move(a,a.x-a.x40,a.z-a.z40,4,dt)
 if(a.fly40&&a.fly40<=S.time){delete a.fly40;if(blocked(a.x,a.z)){a.x=a.safe40.x;a.z=a.safe40.z;if(a===me)Wild.ensureFree()}}
 }
 if(lens&&S.time>(d.nextEye||0)){d.nextEye=S.time+6;for(let a of cast())if(dist(a,me)<8)awaken(a,3)}
}

const decisions=[
['네 번째 접시','한 조각을 남긴다','다 같이 먹는다'],
['빗속의 자국','발자국을 따라간다','비를 모아 밭에 뿌린다'],
['연필 끝','하늘에 답장을 쓴다','토끼의 귀를 붙잡는다'],
['하얀 줄','내 이름으로 틈을 막는다','지우개를 푸게에게 준다'],
['종이의 경계','물고기 클럽에 왕관을 준다','식탁을 경계에 놓는다'],
['열린 틈','밖으로 간다','같은 날을 다시 산다','새 수첩을 청한다','아내에게 손을 내민다']]
function choose(i,k){
 let d=data();if(d.choices[i]!=null||i!==chapter())return
 let q=by(1),cat=by(3),crab=by(4),who=([q,me,q,k?crab:me,cat,q][i])||me
 d.choices[i]=k
 if(i===0){if(k)for(let a of cast())a.food=min(100,a.food+20);else me.bag++}
 if(i===1){if(!k)toggle(true);else rain()}
 if(i===2&&k&&q&&alive(q)){q.party=true;q.trust+=18;q.jealous=(q.jealous||0)+2}
 if(i===3){if(!k){me.hp=max(1,me.hp-15);for(let a of cast())a.hp=min(a.hp+20,70)}else if(crab&&alive(crab)){crab.food=3;crab.mad=12}}
 if(i===4){if(k){for(let a of cast()){a.mad=0;a.food=90;a.trust+=8}}else if(cat&&alive(cat)){cat.bag+=12;cat.trust+=30}}
 if(i===5&&k===3)toggle(true)
 awaken(who,16);let l=[['사과 한 조각이 남았다.','마지막 조각까지 나눠 먹었다.'],['맨발 자국이 빛났다.','빗물이 고랑을 채웠다.'],['연필이 멈췄다. 답장을 읽는 걸까?','토끼가 소매를 꼭 잡았다.'],['내 이름이 반쯤 지워졌다.','푸게의 배에서 종이 냄새가 났다.'],['곧은털이 생선값부터 올렸다.','밥 먹는 동안은 싸우지 말자.'],['바람이 종이 밖으로 샌다.','시곗바늘이 뒷걸음질 쳤다.','빈 공책이 한 권 더 놓였다.','손끝이 따뜻했다.']][i][k]
 logEvent(me,who,decisions[i][k+1],l,7);speak(me,l);hint(l)
}
const finals=[
['새 수첩','새집을 그리기도 전에 토끼가 식탁을 들고 왔다. 이번에도 접시는 네 개였다.'],
['책상 위의 발자국','사자가 종이 밖으로 뛰어내렸다. 잉크 묻은 발자국을 따라 친구들이 하나씩 건너왔다.'],
['갈기 모양의 해','사자가 마지막 빈칸을 막아 섰다. 그날부터 숲에는 갈기를 두른 해가 떴다.'],
['생선 왕관','곧은털이 왕이 됐다. 첫 법은 생선을 반씩 나누기. 큰 쪽은 언제나 왕의 몫이었다.'],
['푸게의 안쪽','커튼이 닫혔다. 어둠 속에서 누가 불을 켰다. 먼저 삼켜진 친구들이 집을 짓고 있었다.'],
['둘만의 식탁','문고리가 사라졌다. 토끼가 접시 두 개를 꺼냈다. “이젠 아무도 안 오겠지?”'],
['한 번 더, 첫날','사과는 다시 온전했다. 토끼만은 어제 네가 남긴 말을 기억했다.'],
['그리는 사람','종이가 하얘졌다. 거기에 처음 그려 준 너의 얼굴이 남았다. 여보, 오늘은 뭐 그려 줄까?']]
function ending(e){
 let d=data(),k=d.choices,f=k[5],has=id=>by(id)&&alive(by(id))
 let n=f===3&&d.edits>=2&&Object.values(d.mind).some(v=>v>=100)?7:f===1?6:f===0?1:f===2?0:k[3]===0?2:k[3]===1&&has(4)?4:k[4]===0&&has(3)?3:k[2]===1&&has(1)?5:-1
 if(n>=0){e.base=e.id;e.id=n+9;[e.title,e.line]=finals[n]}
 S.time=min(S.time,day*30-.001);logEvent(me,by(1),e.title,e.line,10);return e
}
function legacy(){return S.r2?.end?.id===15?{seen:data().seen,mind:data().mind,loops:(data().loops||0)+1}:null}
function inherit(l){if(l){Object.assign(data(),l);by(1).echo='또 첫날이네. 이번에도 사과 네 조각으로 자를까?'}}
function story(){
 let i=chapter(),c=chapters[i],d=data(),act=decisions[i],v=d.choices[i]
 box('제'+(i+1)+'장　'+c[0],'<p>'+c[1]+'</p><p>“'+c[2]+'”<br>“'+c[3]+'”</p>'+(act?'<p>'+act[0]+' · '+(v==null?'한 가지를 고를 수 있어.':act[v+1])+'</p>':'')+(i===5?'<small>그리는 사람에게 닿으려면 주민 한 명의 눈이 완전히 뜨이고 그림을 두 번 고쳐야 해.</small>':''),[...(act&&v==null?act.slice(1).map((s,k)=>[s,()=>choose(i,k)]):[]),['지난 장면',diary]])
}
function rain(){S.weather='rain';for(let a of S.land)if(a.kind==='plot')a.ready=0}
const tools=['날개','집게 묶기','세 번째 눈','연못 다리','비구름','하트','동그라미 감옥','집 단면']
function drawMenu(){
 if(Wild.inside())return hint('집 밖에서 그려 줘.')
 box('그림 고치기','<p>그릴 모양을 고르고 선을 그려 줘. 고친 흔적은 이 숲에 남아.</p>',tools.map((s,i)=>[s,()=>{if([3,4,7].includes(i))return pad(i,me);let l=i===1?cast().filter(a=>a.kind==='crab'):i===0?[me,...cast()]:cast();box(s,l.length?'대상을 고르면 도화지가 열려.':'지금 밖에 있는 대상이 없어.',l.map(a=>[name(a),()=>pad(i,a)]).concat([['다시 고르기',drawMenu]]))}]))
}
function pad(i,a){
 let paths=[],c,g,cur
 box(tools[i],'<p>'+(['양쪽 날개 · 35초 동안 숲을 날아','매듭 · 1분 동안 공격 봉인','눈 · 너머를 보는 힘 +35','긴 가로선 · 연못 한가운데','구름 · 비를 내려 밭을 적셔','하트 · 우정과 허기 회복','닫힌 원 · 25초 동안 멈춰','지붕 · 가까운 집 안 들여다보기'][i])+'</p><canvas id="pad40" width="480" height="300" style="touch-action:none;background:#fff6dc;width:100%;border-radius:16px"></canvas>',[['그림 적용',()=>{let p=paths.flat(),l=paths.reduce((n,v)=>n+v.reduce((m,u,j)=>m+(j?Math.hypot(u[0]-v[j-1][0],u[1]-v[j-1][1]):0),0),0)
 if(l<50||i===6&&(l<130||Math.hypot(p[0][0]-p.at(-1)[0],p[0][1]-p.at(-1)[1])>68)){pad(i,a);panel.querySelector('p').textContent=i===6?'끝을 이어 원을 닫아 줘.':'선을 조금 더 길게 그려 줘.';return}
 apply(i,a,c.toDataURL('image/webp',.65))}],['다시 그리기',()=>pad(i,a)],['다른 그림',drawMenu]])
 c=$('pad40');g=c.getContext('2d');g.lineWidth=8;g.lineCap='round';g.strokeStyle='#9f4353'
 function ink(e){if(!cur)return;let b=c.getBoundingClientRect(),x=(e.clientX-b.left)*480/b.width,y=(e.clientY-b.top)*300/b.height;cur.push([x,y]);g.lineTo(x,y);g.stroke()}
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);paths.push(cur=[]);g.beginPath();ink(e)}
 c.onpointermove=ink;c.onpointerup=c.onpointercancel=()=>cur=null
}
function apply(i,a,art){
 let d=data();d.edits++;if(art&&!d.firstArt&&art.length<48000)d.firstArt=art;if(art&&art.length<48000)d.art=art
 if(i===0){if(!(a.fly40>S.time))a.safe40={x:a.x,z:a.z};a.fly40=S.time+35}
 if(i===1){a.bind40=S.time+60;a.mad=0}
 if(i===2){a.eye40=true;awaken(a,35);toggle(true)}
 if(i===3)d.bridge=true
 if(i===4)rain()
 if(i===5){a.trust+=18;a.food=min(100,a.food+25);a.love=S.time+12;awaken(a,9)}
 if(i===6)a.jail40=S.time+25
 if(i===7){d.cut=!d.cut;let h=near(me,S.land.filter(b=>b.kind==='cottage'));if(h&&d.cut)box('지붕 밑 풍경','<p>'+safe(name(by(h.owner)))+'의 집 · '+safe(S.folk.filter(b=>b.inside&&dist(b,h)<4).map(name).join(', ')||'지금은 조용해.')+'</p>',[['안으로 들어가기',()=>{if(dist(h,me)<4)Wild.enter(h);else hint('현관으로 더 가까이 와 줘.')} ]])}
 logEvent(me,a,tools[i]+' 그림','사자가 '+tools[i]+' 그림을 그렸어.',6);burst(a,0xffb66f);hint(tools[i]+' · 종이가 바뀌었어.');R2.sfx('pen')
}

const velvet=new Map(),cube=new T.BoxGeometry(),cone=new T.ConeGeometry(1,1,8)
function gem(o,c,x,y,z,w,h=w,d=w,geo=orb){
 if(!velvet.has(c))velvet.set(c,new T.MeshStandardMaterial({color:c,roughness:.79}))
 let r=new T.Mesh(geo,velvet.get(c));o.add(r);r.position.set(x,y,z);r.scale.set(w,h,d);return r
}
function group(o){let g=new T.Group();o.add(g);return g}
function eye(o,x,y,z,r){
 let e=group(o);e.position.set(x,y,z);e.scale.setScalar(r);gem(e,0xffebc1,0,0,0,1,.75,.5);e.p=gem(e,0x431838,0,0,.4,.43,.59,.18);gem(e.p,0xfff7da,-.3,.4,.8,.3,.22,.3);return e
}
function make(o,a){
 let b=o.body,h=b.head,r=o.paper40={},j=a.kind
 let [x,y,z]=({lion:[.24,1.45,.6],bun:[.17,1.32,.416],pig:[.236,1.34,.45],cat:[.22,1.45,.41],fruit:[.14,1.495,.46],dog:[.18,1.2,.5],crab:[.2,1.25,.44]})[j]||[.18,1.32,.43]
 let g=group(h);g.position.set(-h.position.x,y-h.position.y,z-h.position.z)
 r.brows=[];r.pink=[];r.wings=[];r.alt=group(b)
 for(let k of [-1,1]){
 r.brows.push(gem(g,0x512937,x*k,.139,.014,.072,.018,.022))
 r.pink.push(gem(g,0xff9482,(x+.035)*k,-.108,-.016,.082,.043,.025))
 let w=group(b);w.position.set(k*.29,.85,-.28);w.scale.x=k
 for(let i=0;i<3;i++)gem(w,0xfff1d7,.32,.1-i*.14,0,.48-i*.062,.105,.08).rotation.z=.56-i*.23
 r.wings.push(w)
 for(let i=0;i<3;i++)gem(r.alt,0x402541,k*(.25+i*.16),1.93-i*.07,-.12,.11,.42-i*.06,.11,cone).rotation.z=-k*(.2+i*.26)
 }
 r.third=eye(g,0,.24,0,.108);r.tear=gem(g,0x83d9fa,x,-.12,.06,.036,.064,.034)
 r.mouth=gem(g,0x541f31,0,-.217,j==='lion'?.074:.057,.063,.05,.032)
 r.jail=group(o);for(let i=0;i<9;i++)gem(r.jail,0xbf7040,.79*Math.cos(i*TAU/9),.5,.79*Math.sin(i*TAU/9),.033,.99,.033,cube)
 if(j==='lion')for(let i=0;i<22;i++){let v=i*TAU/22;gem(g,i%2?0xe88a33:0xffb73e,.76*Math.sin(v),.77*Math.cos(v),-.76,.048,.17,.058,cone).rotation.z=-v-.38}
 if(j==='crab'){r.jelly=gem(b,0xffbb71,0,.96,0,.69,.67,.54);r.jelly.material=new T.MeshPhysicalMaterial({color:0xffbd66,transparent:true,opacity:.25,depthWrite:false,clearcoat:1,roughness:.16});r.knot=gem(b,0xc63738,0,.86,.53,.64,.06,.06)}
 if(j==='pig')r.belly=gem(b,0xffc5b3,0,.62,.3,.316,.32,.175)
 if(j==='fruit')r.apple=gem(b,0xcd3839,.25,2.15,.02,.14)
 let count=[3,2,1,5,4,6,7][a.id]||1
 for(let k=0;k<count;k++)eye(r.alt,(k-(count-1)/2)*.19,1.98+.06*Math.cos(k*2),.15,.097)
 return r
}
function pose(o,a,t,dt){
 if(!o.visible)return
 let b=o.body,s=Math.sin(t*3+a.x)
 if(a.id==null){
 if(b.door){b.scale.y=data().cut?.26:lens?1+.05*s:1}
 if(b.leaves&&dist(me,a)<14){
 if(lens&&!o.fingers){o.fingers=group(b);for(let i=-2;i<=2;i++)gem(o.fingers,0x582e4b,i*.42,3.9,0,.185,1.2-.21*Math.abs(i),.18).rotation.z=-i*.31}
 if(o.fingers){o.fingers.visible=lens;o.fingers.rotation.z=.12*s}}
 return
 }
 if(!b.head||a.visitor||a.raid||a.id>=100000||dist(a,me)>22)return
 let r=o.paper40||make(o,a),f=a.feel||[],v=a.fly40>S.time,lie=a.lie>S.time,look=a.knock40>S.time
 let feel=a.mad>0?9:a.food<21?5:a.scared>0?4:a.love>S.time?8:lie?6:f.reduce((j,n,i)=>n>(f[j]||0)?i:j,0)
 let joy=feel===0||feel===8,shy=feel===7||feel===1,fear=feel===4||feel===2,glare=feel===3||feel===9
 let mouth=(sounds.get(a)||0)>performance.now(),mad=a.rage>0||a.mad>5
 r.alt.visible=lens;r.alt.rotation.y=.18*s;r.jail.visible=a.jail40>S.time;r.third.visible=lens||!!a.eye40;r.third.p.position.x=clamp(mouse[0]*.45,-.45,.45)
 for(let i=0;i<2;i++){
 r.brows[i].rotation.z=(i?-1:1)*(glare?-.52:shy?.45:fear?.29:lie&&i?.55:.08)
 r.brows[i].position.y=(fear?.205:glare?.105:.15)+(mad?.04*Math.sin(t*27):s*.012)
 r.pink[i].visible=joy||shy||glare;r.wings[i].visible=v;r.wings[i].scale.x=(i?1:-1)*1.52;r.wings[i].rotation.z=(i?1:-1)*Math.sin(t*12)*.56
 }
 if(v)b.position.y+=.92+.16*s
 r.tear.visible=shy||fear;r.tear.position.y=-.07-(t%1)*.21
 r.mouth.visible=mouth||fear||feel===5;r.mouth.scale.y=mouth?.02+.071*Math.abs(Math.sin(t*24)):.046
 if(o.extra?.mouth&&mouth)o.extra.mouth.visible=true
 b.head.rotation.x+=shy?.18:fear?-.14:mouth?.077*Math.sin(t*20):0
 if(look){let d=Math.atan2(cam.position.x-a.x,cam.position.z-a.z);b.rotation.y=d;b.head.rotation.x=-.31;if(b.armL)b.armL.rotation.x=-1.6+.45*Math.sin(17*t)}
 if(a.kind==='bun'&&b.ears){r.lag=(r.lag||0)+((a.move>0?.5:shy?.7:0)-(r.lag||0))*min(1,dt*6);b.ears.rotation.x+=r.lag;b.earR&&(b.earR.rotation.x+=r.lag*.69)}
 if(r.belly)r.belly.scale.z=.18+.022*Math.sin(t*(a.move>0?13:4))
 if(r.jelly){r.jelly.scale.y=.67+.073*s;r.knot.visible=a.bind40>S.time}
 if(b.fish)b.fish.rotation.z=.3*Math.sin(t*6)
 if(a.kind==='dog')for(let e of o.extra?.eyes||[])e.rotation.x=.22*Math.sin(t*4)+mouse[1]*.23
 if(r.apple){let p=(t%11)/11;r.apple.position.y=2.15-1.96*Math.pow(max(0,(p-.81)/.19),2);r.apple.position.x=.25+p*.49;r.apple.scale.setScalar(.06+p*.12)}
}
const eerie=group(scene),bridge=group(scene),pupil=eye(eerie,7,.21,-4,1.87),moon=group(eerie),mauve=new T.Color(0x573955)
function environment(){
 mat.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 paperPos;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npaperPos=position;')
 shader.fragmentShader='varying vec3 paperPos;\n'+shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nvec3 pn=fract(floor(paperPos*143.)*vec3(.1031,.1030,.0973)); pn+=dot(pn,pn.yxz+33.33); float fleck=fract((pn.x+pn.y)*pn.z); diffuseColor.rgb*=.938+.123*fleck+.03*sin(paperPos.y*175.+sin(paperPos.x*62.));')
 };mat.needsUpdate=true
 pupil.rotation.x=-PI/2
 gem(moon,0xffdc92,0,0,0,1.45,1.45,.27);for(let k of [-1,1])for(let j of [-1,1])gem(moon,0x673042,.43*k,.43*j,.26,.16,.16,.052)
 for(let i=-9;i<=9;i++){gem(bridge,i%2?0xc98254:0xe9aa6a,7+i*.42,.28-.0015*i*i,-4,.395,.19,1.72,cube)}
 const items=[],paint=(x,y,z,w,h,d,c)=>items.push([x,y,z,w,h,d,c])
 for(let i=0;i<100;i++){
 let x=-18+(i%50)*.74,z=1-x*.2+(i<50?-1:1)*1.83
 if(dist({x,z},pond)<4||Math.abs(x)<1.5)continue
 let y=Canopy.h({x,z})+.054
 paint(x,y,z,.182,.039,.041,0xffe0ad)
 if(i%4)continue
 for(let j=0;j<5;j++)paint(x+.12*Math.sin(j*1.257),y+.19,z+.12*Math.cos(j*1.257),.093,.078,.093,i%8?0xffb48c:0xfff5dd)
 paint(x,y+.23,z,.098,.087,.098,0xf4ae34);paint(x,y+.05,z,.033,.16,.033,0x659254)
 eye(eerie,x,y+.33,z,.151)
 }
 let m=new T.InstancedMesh(orb,new T.MeshStandardMaterial(),items.length),tmp=new T.Object3D()
 items.forEach(([x,y,z,w,h,d,c],i)=>{tmp.position.set(x,y,z);tmp.scale.set(w,h,d);tmp.updateMatrix();m.setMatrixAt(i,tmp.matrix);m.setColorAt(i,new T.Color(c))});scene.add(m)
}
function world(t){life(t);arrange()
 eerie.visible=lens&&!Wild.inside();bridge.visible=!!data().bridge&&!Wild.inside()
 if(eerie.visible){fog.color.lerp(mauve,.63);sky.color.set(0xe5addd);sun.color.set(0xf1a687);pupil.p.position.x=.41*Math.sin(t);moon.position.set(me.x-4*Math.cos(yaw)-5*Math.sin(yaw),4+.25*Math.sin(t),me.z-5*Math.cos(yaw)+4*Math.sin(yaw));moon.quaternion.copy(cam.quaternion);moon.rotation.z+=t*.15}
 let text=last&&(tagMap.get(last.a)?.hidden!==false||last.a.line!==last.s)&&last.until>S.time&&!film&&!Wild.inside()&&!panel.open&&$('liveTalk')?.hidden!==false?name(last.a)+'　'+last.s:''
 $('say40').textContent=text;$('say40').hidden=!text
 if(performance.now()>prankEnd)$('prank40').hidden=true
}

let keep=0
function song(urgent){
 if(Fable.dream())return 8;if(preview>=0)return preview
 if(film)return film.end?film.end.id===16?0:10:9
 if(S.dead||!cast().length)return 11
 if(urgent){keep=S.time+4;return 7}
 if(keep>S.time)return 7
 if(lens)return 8
 if(date()>=29)return 9
 if(S.weather==='fog'||hour()>19||hour()<5)return 6
 if(S.weather==='rain')return 10
 let a=near(me,cast()),id=a&&dist(a,me)<4?a.id:-1
 if(track>=0&&track<6&&S.time<again)return track
 again=S.time+17
 return id>=1&&id<=4?id+1:date()%2
}
function voice(a,s){
 let now=performance.now();sounds.set(a,now+min(2200,160+String(s).length*94))
 if(!sound||!audio||dist(a,me)>12||(nextVoice.get(a)||0)>now)return
 nextVoice.set(a,now+440);R2.initBus()
 let root=([145,338,229,172,107,290,254,404,266,100][names.indexOf(a.kind)]||190)*(a.food<19?.86:a.mad>0?1.28:1),n=min(11,Math.ceil(String(s).length*.72))
 for(let i=0;i<n;i++){
 let f=root*(.9+(String(s).charCodeAt(i)%8)*.046),end=i===n-1?/\?/.test(s)?1.48:.73:1.09
 R2.tone(f,f*end,.104,S.town.fx*(a.hush>S.time?.058:.19),a,i*.097,a.kind==='cat'||a.kind==='crab'?'triangle':'sine')
 R2.tone(f*2.017,f*end*1.96,.07,S.town.fx*.046,a,i*.097+.012)
 }
}
function knock(a){if(sound&&audio){R2.initBus();for(let n of [0,.12,.45])R2.tone(370,94,.14,.42*S.town.fx,me,n,'triangle')}
 trick(name(a)+'　톡, 톡. 거기 있어요?')}
function trick(s){let n=$('prank40');n.hidden=false;n.textContent=s;n.getAnimations().forEach(x=>x.cancel());n.animate([{transform:'translate(-30vw,-24vh) rotate(-12deg)'},{transform:'translate(0,0)'},{transform:'translate(0,0)'},{transform:'translate(24vw,12vh) rotate(17deg)',opacity:0}],{duration:3000,offset:0});prankEnd=performance.now()+2880}
function prank(){let a=near(me,cast());if(!a||dist(me,a)>7)return
 let v={pig:'♥　피기가 체력을 한 입 베어 물었다',cat:'₩　곧은털이 메뉴에 값표를 붙였다',dog:'◉　보이개가 손끝을 따라본다',crab:'【 닫기 】　푸게가 버튼을 삼켰다',bun:'✂　토끼가 시간을 한 장 잘랐다',fruit:'●　터치하면 딸 수 있을까?'}[a.kind]
 if(v){trick(v);a.knock40=S.time+3}}
function jukebox(){
 box('숲의 음반장','<p id="song40">♪ '+songs[track>=0?track:0]+'</p>',[['장면에 맞춰 재생',()=>{preview=-1;again=0;score()}],...songs.map((s,i)=>[s,()=>{preview=i;if(!sound)music();else score();jukebox()}])]);panel.querySelectorAll('button').forEach(b=>{if(b.textContent===songs[preview])b.style.background='#fac47c'})
}
function toggle(on=!lens){lens=on;$('pen40').classList.toggle('on',lens);hint(lens?'안경 너머 · 눈이 마주치면 기억해.':'안경을 벗었어.');R2.sfx('bell')}
function hub(){
 let d=data()
 box('종이 너머　·　'+date()+'일','<p>'+chapters[chapter()][0]+'　·　'+chapters[chapter()][1]+'</p>',[[lens?'아내의 안경 벗기':'아내의 안경 쓰기',()=>toggle()],['살아 있는 마을',Fable.hub],['그림 고치기',drawMenu],['이번 장의 선택',story],['주민의 기억',memories],['하루 극장',diary],['숲의 음반장',jukebox],['마지막 한마디',voiceFile]])
}
function memories(){
 let d=data()
 box('너머를 알아챈 주민',cast().map(a=>'<p><b>'+safe(name(a))+'　'+(d.mind[a.id]||0)+'%</b><br>'+safe((d.seen[a.id]||[]).slice(0,2).map(e=>e.day+'일 '+e.loc+' · '+(e.heard?'소문':e.w.includes(a.id)?'목격':'기억')+' · '+e.what).join(' / ')||'아직 종이 밖을 몰라.')+'</p>').join('')||'바깥이 조용해.',[['종이 너머',hub]])
}
function diary(){
 let d=data(),days=Object.keys(d.days).reverse()
 box('하루 극장','<p>그날의 기억을 세 장면으로 다시 그려. 세로 영상은 12초야.</p>',days.map(n=>{let e=[...d.days[n]].sort((a,b)=>b.rank-a.rank)[0];return [n+'일 · '+e.what,()=>box(e.what,d.days[n].map(q=>'<p>'+q.at+'시 · '+q.loc+' · '+safe(q.line||q.what)+'</p>').join(''),[['다시 보기',()=>play(n)],['세로 영상 녹화',()=>play(n,true)],['목록',diary]])]}))
}
function play(n,record=false,end=null){
 if(movie)return hint('지금 촬영을 먼저 마쳐 줘.')
 let items=[...(data().days[n]||[])].sort((a,b)=>b.rank-a.rank).slice(0,3).sort((a,b)=>data().days[n].indexOf(a)-data().days[n].indexOf(b))
 if(!items.length&&!end)return
 let title=n+'일　'+(end?.title||[...items].sort((a,b)=>b.rank-a.rank)[0].what)
 let stage=new T.Scene(),camera=new T.PerspectiveCamera(35,cam.aspect,.1,60),light=new T.DirectionalLight(0xffe2ab,2.5)
 light.position.set(3,6,4);stage.add(light,new T.HemisphereLight(0xfff6ed,0xc79886,2))
 let cuts=Array.from({length:3},(_,i)=>{
 let e=items[Math.round(i*(items.length-1)/2)]||{a:person(me),b:person(by(1)),loc:'숲',at:8},g=group(stage)
 let line=end?[end.title,end.line,end.id===16?'여보, 오늘은 뭐 그려 줄까?':'그리고, 또 한 장.'][i]:items.length===1?[e.at+'시 · '+e.loc,e.line||e.what,e.what][i]:e.loc+'　'+(e.line||e.what)
 let players=(e.a.id===e.b.id?[e.a]:[e.a,e.b]).map((p,j)=>{
 let b=rig(p.kind);g.add(b);b.position.x=e.a.id===e.b.id?0:j?.61:-.52;b.rotation.y=j?-.54:.39
 let v=({bun:[.17,1.32,.416],pig:[.236,1.34,.45],cat:[.22,1.45,.41],fruit:[.14,1.495,.46]})[p.kind]
 if(v)for(let k of [-1,1])gem(b,0x361d24,k*v[0],v[1],v[2],.056)
 return b})
 gem(g,e.rain?0x719096:0x99bd70,0,-.18,0,7,.19,7)
 for(let x of [-3,1.9,3.5]){let h=rig(e.loc==='집 앞'?'cottage':'oak');h.position.set(x,0,-3);g.add(h)}
 return {g,line,players,e}})
 let art=null,src=S.folk.find(q=>typeof q.art==='string'&&q.art.startsWith('data:image'))?.art||data().firstArt||data().art
 if(end?.id===16&&src){let tex=new T.TextureLoader().load(src);tex.colorSpace=T.SRGBColorSpace;art=new T.Mesh(new T.PlaneGeometry(2.2,1.55),new T.MeshBasicMaterial({map:tex,transparent:true}));stage.add(art);art.position.y=1.18}
 film={stage,camera,cuts,start:performance.now(),title,end,art,idx:-1,n,record};document.body.classList.add('screen40');$('exit40').hidden=false;reset();score()
 if(record){startFilm(title);if(movie)movie.until=movie.start+12000}
}
function stop(){
 if(!film)return
 let {end,art,record}=film;if(record&&movie)stopFilm()
 if(art){art.material.map.dispose();art.material.dispose();art.geometry.dispose()}
 secretAudio?.pause();film=null;document.body.classList.remove('screen40');$('exit40').hidden=$('sub40').hidden=true;last=undefined;score();if(end)R2.ending()
}
function replay(){
 let f=film,t=(performance.now()-f.start)*.001;if(t>=12)return stop()
 let i=Math.floor(t/4),u=t%4,a=f.cuts[i],white=f.end?.id===16&&i===2
 if(f.idx!==i){f.idx=i;f.line=a.line;$('sub40').textContent=f.title+'\n'+a.line;$('sub40').hidden=false
 if(sound&&a.e.a&&!(white&&listen()))voice(by(a.e.a.id)||me,a.line)}
 f.cuts.forEach((c,k)=>c.g.visible=k===i&&!white);if(f.art)f.art.visible=white
 f.stage.background=new T.Color(white?0xffffff:a.e.rain?0xbacbda:i===2?0xffc28e:0xffe7be)
 a.players.forEach((p,k)=>{p.position.y=.04*Math.abs(Math.sin(t*4+k));if(p.head)p.head.rotation.z=.11*Math.sin(t*3+k);if(p.left)p.left.rotation.x=.4*Math.sin(t*6)})
 let c=f.camera;c.aspect=cam.aspect;c.updateProjectionMatrix();c.position.set(white?0:[-1.2,.65,1.7][i]+u*.18,i===0?2.5:1.55,white?7.1:[8.1,5.5,8.4][i]-.25*u);c.lookAt(white?0:i===1&&a.players.length>1?-.52:0,1.05,0);renderer.render(f.stage,c);filmFrame()
}
let banner,windmills=[],inkMark='',scraps,secretAudio,strokes=[],pencil,nightLights
function craft(){
 let g=group(scene)
 for(let [x,z] of [[-3.37,-2.03],[3.85,2.64],[-7,2.5],[5.35,-7.7]]){
 let y=Canopy.h({x,z}),w=group(g);w.position.set(x,y+1.17,z)
 gem(g,0xab603b,x,y+.59,z,.038,1.24,.04,cube)
 gem(w,0xffd86c,0,0,.058,.086)
 for(let k=0;k<4;k++){
 let wing=group(w);wing.rotation.z=k*PI/2
 gem(wing,[0xef7960,0xffeac9,0x73b4b1,0xfbb84a][k],.071,.219,0,.13,.42,.054,cone).rotation.z=.34
 }
 windmills.push(w)
 }
 let h=group(g);h.position.set(-2.94,Canopy.h({x:-2.94,z:1.12}),1.12)
 gem(h,0x724439,0,.65,0,.064,1.3,.083,cube)
 gem(h,0xffd77a,0,1,.01,.89,.62,.12,cube)
 banner=new T.Mesh(new T.PlaneGeometry(.84,.54),new T.MeshBasicMaterial({transparent:true}));banner.position.set(0,1,.08);banner.visible=false;h.add(banner)
 for(let k=0;k<14;k++)gem(h,0x975438,-.38+k%7*.126,.75+Math.floor(k/7)*.5,.075,.04,.014,.014)
 nightLights=new T.PointLight(0xff9c3c,0,5);nightLights.position.set(-2.94,1.48,1.18);g.add(nightLights)
 scraps=group(eerie)
 for(let i=0;i<34;i++)gem(scraps,i%3?0xfff3d3:0xe59799,Math.sin(i*37)*6,0,Math.cos(i*9)*4,.091,.034,.06,cube)
 pencil=group(eerie);gem(pencil,0xe49828,0,0,0,.12,2.75,.12,cube);gem(pencil,0xffdb95,0,-1.49,0,.095,.28,.095,cone).rotation.x=PI;gem(pencil,0x372639,0,-1.65,0,.033,.12,.033,cone).rotation.x=PI;gem(pencil,0xd67986,0,1.49,0,.14,.28,.14,cube);pencil.rotation.z=-.52
 for(let i=0;i<9;i++){let p=gem(g,0x674f58,0,0,0,.128,.017,.22);p.position.set(i%2?.39:.13,.066,-i*.47);p.rotation.y=.3*Math.sin(i);strokes.push(p)}
}
function life(t){
 for(let w of windmills)w.rotation.z=t*(S.weather==='rain'?3.4:1.1)+.34*Math.sin(t*2+w.position.x)
 nightLights.intensity=hour()<6||hour()>18?2.8+.27*Math.cos(t*5):0
 if(inkMark!==data().art){
 inkMark=data().art;banner.visible=false
 if(inkMark&&/^data:image\/(webp|png);base64,/.test(inkMark)){let src=inkMark;new T.TextureLoader().load(src,tex=>{if(src!==inkMark)return tex.dispose();tex.colorSpace=T.SRGBColorSpace;banner.material.map?.dispose();banner.material.map=tex;banner.material.needsUpdate=true;banner.visible=true})}
 }
 strokes.forEach((p,i)=>{p.visible=chapter()>=1&&(lens||chapter()===1);p.position.y=.066+(lens?Math.pow(i/8,3)*2.2:0)})
 if(lens){
 scraps.position.set(me.x,0,me.z);scraps.children.forEach((p,i)=>{p.position.y=5-((.85*t+i*.47)%5);p.rotation.set(t+i,t*2,i+t)})
 pencil.position.set(me.x+1.65*Math.cos(t*.72),3.54+.83*Math.sin(t*2),me.z-2+Math.sin(t*.72))
 }
}
function arrange(){
 if(Wild.inside())return
 let order=[...tagMap].filter(([a,b])=>!b.hidden&&a.speech>0).sort(([a],[b])=>(b===last?.a)-(a===last?.a)||b.speech-a.speech)
 let y=innerHeight<530?132:216
 for(let i=0;i<order.length;i++){let [a,b]=order[i];if(i>1||i&&innerHeight<550){b.hidden=true;continue}
 b.style.top=(y+i*84)+'px';b.style.left=clamp(parseFloat(b.style.left),min(innerWidth*.38,134),innerWidth-min(innerWidth*.38,134))+'px'
 if(b.dataset.speaker!==a.name||b.textContent!==a.line){b.dataset.speaker=a.name}
 }
}
function voiceFile(){
 box('마지막 한마디','<p>“여보, 오늘은 뭐 그려 줄까?”</p><p>숨은 결말의 마지막 장면에 넣을 짧은 음성 파일을 골라 줘. 이 브라우저에만 저장돼. 최대 350KB.</p><input id="clip40" type="file" accept="audio/*" style="width:100%"><p id="result40"></p>',[['직접 듣기',()=>{listen();voiceFile()}],['음성 지우기',()=>{localStorage.removeItem('forest.ending40');secretAudio?.pause();hint('이 기기에 저장된 마지막 음성을 지웠어.')}],['종이 너머',hub]])
 let input=$('clip40'),result=$('result40')
 input.onchange=()=>{let f=input.files[0];if(!f)return;if(f.size>350*1024||!f.type.startsWith('audio/'))return result.textContent='350KB 이하의 오디오 파일을 골라 줘.'
 let reader=new FileReader();reader.onload=()=>{try{localStorage.setItem('forest.ending40',reader.result);result.textContent='이 기기에 저장했어.'}catch{result.textContent='저장 공간을 확인해 줘.'}};reader.readAsDataURL(f)}
}
function listen(){try{let url=localStorage.getItem('forest.ending40');if(!url?.startsWith('data:audio/'))return false;secretAudio?.pause();secretAudio=new Audio(url);secretAudio.play().catch(()=>hint('오디오 형식을 확인해 줘.'));return true}catch{return false}}


function install(){
 document.body.insertAdjacentHTML('beforeend','<button id="pen40" aria-label="종이 너머">✎ 그림</button><div id="say40" hidden></div><div id="prank40" hidden></div><div id="sub40" hidden></div><button id="exit40" hidden>극장 나가기</button>')
 $('pen40').onclick=hub;$('exit40').onclick=stop
 addEventListener('pointermove',e=>{mouse=[e.clientX/innerWidth*2-1,e.clientY/innerHeight*2-1]})
 addEventListener('keydown',e=>{if(film){e.stopImmediatePropagation();if(e.key==='Escape')stop()}},true)
 environment();craft()
}
return {logEvent,install,voice,song,pose,world,tick,recall,gift,witness,harmed,ending,legacy,inherit,play,replay,showing:()=>!!film,caption:()=>film?.line,filmDay:()=>film?.n,hub,apply,toggle,awaken,choose,meet,diary}
})()

