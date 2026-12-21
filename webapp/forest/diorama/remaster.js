const R2=(()=>{
const state=()=>S.r2,now=()=>S.time,folk=()=>neighbors().filter(q=>!q.visitor&&!q.raid),awake=a=>a&&alive(a)&&!a.inside,txt=(title,rows,buttons=[])=>pickText(title,rows,buttons),closeBy=(r=3)=>{let a=near(me,folk().filter(awake));return a&&dist(a,me)<r?a:null}
const feelings=['행복','외로움','스트레스','질투','공포','식욕','소유욕','죄책감','애착','야망']
const talents=['숲의 왕','달리기','비축','물고기 교섭','집게','과일 향','멀리 보기','꿈','도약','그림자']
let threat=0,focusChat=null,acting=0,lastDisplay='',animBirth=null,rewind=0,slow=0
function init(){
 S.r2??={ink:0,history:[],notes:[],clock:now(),daily:0,era:-1,stock:0,bank:4,peace:0,policy:0,sales:0,swallows:0,loss:0,kind:0,genes:0,poems:[],director:false,stamina:100,news:0,chatter:now()+9}
 let r=state()
 for(let a of residents())mindOf(a)
 $('v2').onclick=hub;$('dodge').onclick=roll;$('block').onclick=guard
 $('closeLine').onclick=()=>{r.chat=null;$('aside').hidden=true}
 $('flip').onclick=()=>r.chat?nextLine():hub()
 $('act2').onclick=battle
 panel.addEventListener('cancel',e=>{if(r.end||r.belly){e.preventDefault();queueMicrotask(()=>r.end?ending():bellyMenu())}})
 if(!r.end&&!S.dead){if(r.daily!==date())civilize();if(r.belly)bellyMenu()}
}
function mindOf(a){
 if(!a.feel)a.feel=[55,12,10,0,6,32,a.id===2?80:25,0,clamp(a.trust+25,0,100),a.id===3?82:26]
 a.cash??=a.id===3?7:3;a.kin??={};a.lastVisit??=now()
 return a.feel
}
function bump(a,k,v){let f=mindOf(a);f[k]=clamp(f[k]+v,0,100)}
function record(s){
 let r=state();if(!r||r.end||!s)return
 let item={day:date(),line:s,who:S.folk.find(a=>s.includes(a.name)&&a!==me&&a.id<100000)?.kind||'lion'}
 r.history.unshift(item);if(r.history.length>120)r.history.pop()
 if(!r.poems[date()]||/구출|등장|사건|탄생|왕국|고백|몰래|먹혔|평화|죽|집에|혁명|소원|마을|재판|편지/.test(s))r.poems[date()]=item
}
function ink(n){
 let r=state();if(!r)return
 let old=Math.floor(r.ink/20);r.ink=clamp(r.ink+n,0,100)
 if(old!==Math.floor(r.ink/20)){
 let stage=Math.floor(r.ink/20)
 log(['다시 풀이 돋았다.','나무가 눈을 떴다.','그림자가 먼저 걸었다.','집이 숨 쉬고 길이 접혔다.','주민들의 몸에 검은 꽃이 피었다.','수첩이 새 종이를 펼친다.'][stage])
 if(stage>=1)for(let a of S.land)if(a.kind==='oak'&&!a.eye){a.eye=true;a.inkEye=true;remove(a)}
 if(stage===0)for(let a of S.land)if(a.inkEye){a.eye=false;delete a.inkEye;remove(a)}
 if(r.ink===100){r.rewrite=now()+5;reel('지워지는 숲',me);ForestTech.pulse()}
 }
}
function rewrite(){
 let r=state();delete r.rewrite;r.erasures=(r.erasures||0)+1
 let list=S.wildlife.areas.slice(1),coords=list.map(q=>[q.x,q.z]);coords.push(coords.shift())
 list.forEach((a,j)=>{[a.x,a.z]=coords[j];a.ready=0})
 S.wildlife.draws=[];S.wildlife.flags=[];S.wildlife.traps=[]
 for(let a of folk()){let p=vacant();if(p&&!a.inside)Object.assign(a,p);a.intent=null}
 Wild.init();ink(24-r.ink);say(me,'여보, 집은 남겨 줬네.');log('바깥 지역과 주민들의 위치가 바뀌었다.')
}
function barrier(x,z){
 let r=state();if(!r||r.ink<60||r.belly)return false
 let flip=Math.floor(now()/24)%2
 return Math.abs(x-(flip?4:-4))<.38&&Math.abs(z-6)<1.75
}
function betray(a,b){if(!state())return;ink(1);bump(a,7,15);bump(b,2,18);bump(b,6,9);b.kin[a.id]=(b.kin[a.id]||0)-15}
function caught(a,b){if(!state())return;state().swallows++;ink(5);reel(b.name+'의 수상한 간식',b)}
function loss(a,b){
 if(!state()||a.id>=100000||a.raid)return
 if(a.id<=6)a.returnAt=now()+rand(110,210);state().loss++;ink(a.id<=6?5:2);reel(a.name+'의 마지막 한입',b)
 for(let q of folk())if(dist(q,a)<6){bump(q,4,29);bump(q,1,12);q.kin[b.id]=(q.kin[b.id]||0)-20}
 if(b?.kind==='crab')state().swallows++
}
function event(i){if(!state())return;reel(['조용해진 숲','토끼의 무덤','냉장고가 말을 했다','낯익은 눈','둘이 된 친구','도망간 그림자','나무 속의 집','푸게의 비밀','한밤의 재판','사라진 이름','눈알 수색','생선과 결혼','유령 출근','달이 눈을 떴다','아내의 지우개'][i],me);state().news=now()+7}
function paused(){return !!(state()?.end||state()?.belly)}
function freeze(dt){
 let r=state();if(!r)return false
 if(r.end)return true
 if(r.belly){bellyStep(dt);return true}
 if(!S.dead&&S.time>=30*day){finish();return true}
 return false
}
function rate(){return performance.now()<slow?.54:1}
function step(dt){
 let r=state();if(!r||S.dead)return
 if(now()>=day*30){finish();return}
 if(r.daily!==date()){ink(-6);civilize()}
 if(r.rewrite&&now()>r.rewrite)rewrite()
 if(now()>=r.clock){r.clock=now()+3;emotion();economy();ambientChat()}
 if(r.chat&&r.chat.next<=now())nextLine()
 r.stamina=min(100,r.stamina+dt*14)
 if(r.bait&&r.bait.until<=now())delete r.bait
 if(r.birth&&now()>r.birth.start+5)delete r.birth; if(r.queueShot&&!Wild.privateMode()){let q=r.queueShot;delete r.queueShot;reel(q.title,by(q.id)||me)}
 if(r.escapeAt&&now()>r.escapeAt){r.escapeAt=0;finish('수첩 탈출')}
 for(let a of S.folk)if(a.bleed>now()&&a.hp>8)a.hp-=dt*.46
}
function hub(){
 if(special())return
 let r=state()
 txt('괴물의 숲  2.0',[date()+'일 / 30일　·　'+eras[r.era]+'　·　침식 '+r.ink+'%','침식은 포식과 배신, 신의 개입으로 올라가. 우물에 사과를 바치면 내려가.','30일을 마치면 살아온 이야기가 만화로 남아.'],[
 ['주민과 관계',people],['이웃 가게',market],['마을의 역사',civic],['유전자 조합',genes],['전투와 구조',battle],['침식과 정화',cleanse],['일기와 만화',()=>journal()],['그림으로 탄생',Wild.god],['릴스 감독',reels],['음악과 화면',settings],['다음 아침까지',rest],['몸짓 연습',gestures],['마을 관리',commons]])
}
function cleanse(){
 let r=state()
 txt('수첩의 얼룩',['침식 '+r.ink+'%','20% 나무의 눈 · 40% 독립하는 그림자','60% 움직이는 집과 길 · 80% 몸의 변형','100% 바깥 지도가 다시 그려져.','우물에서 사과 두 개를 바치거나, 친구를 치료해 봐.'],[['사과 바치기',()=>{
 if(!S.land.some(q=>q.facility===11&&dist(q,me)<3))return hint('공동 우물 곁으로 가 줘.')
 if(me.bag<2)return hint('사과 두 개가 필요해.')
 me.bag-=2;ink(-22);burst(me,0xffefbf)
 }],['우물 짓기',()=>plan(11)],['수첩 밖에 문 그리기',()=>{if(dist(me,S.wildlife.areas.find(q=>q.id===7))>10)return hint('지도에서 수첩 바깥으로 가 줘.');if(S.wood<2)return hint('연필로 쓸 나무 두 개가 필요해.');S.wood-=2;r.door=true;log('수첩의 마지막 장에 출구를 그렸다. 30일에 열린다.')}]])
}
function rest(){
 if(Wild.inside()||watch)return hint('밖으로 나와 사자로 돌아가 줘.')
 if(danger())return hint('위험이 가라앉은 뒤에 쉬자.')
 if(!me.bag)return hint('아침으로 먹을 사과 한 개가 필요해.')
 if(skipJob||paused()||S.dead)return
 let end=date()*day
 me.bag--;recover();me.hp=min(100,me.hp+20);me.sleep=end
 S.wildlife.sleep=true
 beginRest(1900,.085,()=>now()>=end||me.hurt>0||me.food<5,()=>{})
}
function key(k){if(Wild.inside()||watch)return false;if(k==='KeyX'){roll();return true}if(k==='KeyZ'){guard();return true}if(k==='KeyV'){hub();return true}return false}
function status(){
 let r=state();if(!r)return
 let busy=Wild.inside()||watch||S.dead||r.end||Wild.privateMode()
 document.body.classList.toggle('rBusy',!!busy);document.body.classList.toggle('rBelly',!!r.belly)
 $('v2').textContent=r.belly?'탈출 방법':'숲 2.0  ·  '+r.ink+'%'
 $('v2').style.setProperty('--ink',r.ink+'%')
 $('dodge').textContent=r.belly?'피하기':'구르기';$('block').textContent=r.belly?'친구 찾기':'방어'
 $('energy').style.width=r.stamina+'%'
 if(r.belly){$('action').textContent='조사';$('hint').textContent='푸게의 배 속 · 매듭 '+r.belly.knots.length+' / 3'}
 let chat=r.chat,show=chat&&!busy&&!r.belly&&!sceneBeat&&!r.birth
 $('aside').hidden=!show
 if(show){let a=by(chat.who)||me;$('flip').textContent=a.name+'   '+chat.text+'   ›'}
 $('director').hidden=!r.director||!!movie
}

const eras=['모닥불 시대','개척 시대','시장 시대','상단 시대','의회 시대','신앙과 혁명','마지막 계절']
const stores=['','토끼의 작은 꽃집','피기의 무한리필','곧은털의 물고기 거래소','푸게의 하룻밤','푸치의 과일 농장','보이개의 복지 상담소']
const trades=['','꽃 한 송이 · 우정','뷔페 · 배와 체력 회복','생선 한 마리','숙박 · 체력 회복, 포식 위험','사과 세 개','도토리 지원 신청']
function civilize(){
 let r=state(),d=date(),n=[4,8,13,18,23,28].filter(v=>d>=v).length
 r.daily=d
 if(n!==r.era){r.era=n;if(n>0)log(eras[n]+'이 열렸다.');r.notes.unshift(d+'일 · '+eras[n]);r.plan=[[],[1,11],[13,17],[18,6],[16,3],[15,8],[5,19]][n].slice()}
 for(let a of folk()){
 mindOf(a)
 if(n&&a.id<7&&!home(a)){let p=vacant();if(p){house(a,p);let h=home(a);h.color=a.id%Models.roofs.length;h.items=[a.id%5];h.shop=a.id}}
 let h=home(a)
 if(h){h.items??=[];if(h.items.length<n&&!h.items.includes(n%5))h.items.push(n%5);if(n>=2&&a.id<7)h.shop=a.id}
 if(n>=3){let tax=a.cash>5?2:0;a.cash+=1-tax;r.bank+=tax}
 }
 if(n>=4){
 let rep=folk().sort((a,b)=>(b.cash+b.trust)-(a.cash+a.trust))[0]
 if(rep&&S.wildlife.role!=='왕')S.town.leader=rep.id
 if(n>=5&&rep){let poor=folk().filter(a=>a.cash<4);r.faith=rep.kind==='cat'?'물고기 교단':'연필 교단'
 if(poor.length>=2||d===23){for(let q of poor){q.rival=rep.id;q.cash+=3;rep.cash=max(0,rep.cash-2)}r.revolt=true;log('광장에서 혁명이 일어났다. '+rep.name+'의 곳간이 열렸다.');reel('저녁 식탁의 반란',rep)}}
 }
 if(n>=6){r.prosper=r.bank+r.sales>17&&folk().length>2;log(r.prosper?'마지막 시장에 불이 켜졌다.':'빈 가게에 폐업 안내가 붙었다.');if(!r.prosper)ink(9)}
}
function economy(){
 let r=state(),list=folk().filter(awake)
 if(!list.length)return
 if(r.plan?.length){let p=vacant(),a=pick(list);if(p){let k=r.plan.shift(),lot=install(k,p);lot.owner=a.id;a.dest=p;a.until=now()+15;say(a,places[k]+' 하나 지어 볼까?')}}
 if(r.era>=2&&hour()>7&&hour()<19){
 let a=pick(list),b=pick(list.filter(q=>q!==a&&q.bag>1))
 if(b&&a.cash&&a.food<65){a.cash--;b.cash++;b.bag--;a.bag++;r.sales++;a.kin[b.id]=(a.kin[b.id]||0)+2}
 }
 if(r.era>=2&&hour()>8&&hour()<16){
 let merchant=list.find(q=>q.id<7&&q.shopDay!==date()&&home(q)&&!q.party&&q.mad<=0)
 if(merchant){let h=home(merchant);merchant.shopDay=date();merchant.stall={x:h.x,z:h.z+2.2,until:now()+rand(10,24)}}
 }
 if(r.policy===1&&r.bank>0){let q=list.find(a=>a.cash<2);if(q){r.bank--;q.cash++;bump(q,0,8)}}
 if(r.policy===2&&r.era>2&&Math.random()<.15){S.town.nuts++;for(let q of list)bump(q,2,4)}
}
function civic(){
 let r=state()
 txt(eras[r.era],[date()+'일 · 대표 '+(by(S.town.leader)?.name||'미정'),'공동 기금 '+r.bank+' · 거래 '+r.sales+'건',r.faith||'아직 믿는 신이 없어.',r.revolt?'혁명 이후':'',...r.notes],[
 ['이웃 가게',market],['세력',Wild.factions],['공동 기금 나누기',()=>{r.policy=1;log('기금으로 어려운 이웃을 돕기로 했다.')}],['수익 징수',()=>{r.policy=2;log('거래 수익을 사자가 관리한다.')}],['정책 해제',()=>r.policy=0]])
}
function market(){
 let list=folk().filter(a=>a.id<7&&home(a))
 txt('마을 장터',['8일째에 가게들이 문을 열어.','도토리 '+S.town.nuts+'알 · 가게 주인과도 거래할 수 있어.'],list.map(a=>[stores[a.id],()=>shop(a)]))
}
function shop(a){
 if(!a||!alive(a))return hint('가게가 비었다.')
 let h=home(a),cost=a.id===6?0:a.trust>32?1:2
 let nearShop=h&&dist(h,me)<4||dist(a,me)<3
 txt(stores[a.id],[trades[a.id],a.name+'의 지갑 · '+a.cash+'알',date()<8?'아직 개업 전이야.':nearShop?'가격 '+cost+'알':'가게나 주인에게 다가가 줘.'],[
 ['찾아가기',()=>walkTo(h||a)],['거래하기',()=>{
 if(!nearShop||date()<8)return hint('개업 후 가게 가까이에서 거래해 줘.')
 if(S.town.nuts<cost||a.sold===date())return hint('잔돈이 모자라거나 오늘 물건이 다 팔렸어.')
 S.town.nuts-=cost;a.cash+=cost;a.sold=date();state().sales++
 if(a.id===1){memory(a,'내가 기른 꽃을 골라 줬다.',15);a.love=now()+4}
 if(a.id===2){me.food=100;me.hp=min(100,me.hp+25)}
 if(a.id===3)S.fish++
 if(a.id===4){if(Math.random()<.35)return swallow(a);me.hp=100}
 if(a.id===5)me.bag+=3
 if(a.id===6){if(a.trust<0&&me.bag){me.bag--;say(a,'수수료는 사과로 받을게요.')}else S.town.nuts+=2}
 log(stores[a.id]+'에서 거래했다.')
 }]])
}
function emotion(){
 let r=state(),list=folk().filter(awake)
 for(let a of list){
 let f=mindOf(a),q=near(a,list.filter(b=>a!==b)),solo=!q||dist(q,a)>5,d=dist(me,a)
 bump(a,1,solo&&d>5?4:-6);bump(a,2,(a.food<15||a.hurt>0?6:-2));bump(a,4,a.scared>0?8:-3)
 f[5]=Math.round(100-a.food);bump(a,7,-1);bump(a,8,d<3?1:-.3);bump(a,9,a.drive>4?1:-.12)
 bump(a,0,(f[1]>60||f[2]>48?-4:d<4?3:0))
 if(q&&!solo)a.kin[q.id]=clamp((a.kin[q.id]||0)+1,-90,90)
 if(a.id===5&&Math.random()<.21&&S.land.some(t=>t.kind==='oak'&&dist(a,t)<2.5))a.hang=now()+2.6
 if(a.id===2&&a.bag>4&&a.food>40){a.bag--;a.pantry=(a.pantry||0)+1;a.perform=17;a.untilPose=now()+2}
 if(a.id===2&&a.food<24&&a.pantry>0){a.pantry--;recover(a)}
 if(a.kind==='dog'&&a.bag>=4&&d<4){a.retreat=now()+3.2;a.perform=21;a.untilPose=a.retreat}
 if(q&&!solo&&(a.kin[q.id]||0)>50&&q.trust>5&&!a.rival){a.ally=q.id;if(q.hp<24&&a.bag&&dist(a,q)<2.7){a.bag--;recover(q);q.bleed=0;say(a,'아픈 데 어디야?')}}
 if(a.id===3&&a.cash>=7&&Math.random()<.22){a.perform=4;a.untilPose=now()+2.1;say(a,'회비가 모자라서 잠이 안 와…')}
 if(f[7]>40&&a.bag&&d<3){a.bag--;me.bag++;f[7]=0;say(a,'이거 돌려줄게. 미안해.')}
 if(f[1]>68&&q){a.dest={x:q.x,z:q.z};a.until=now()+9;a.ally=q.id}
 if(f[6]>70&&a.bag<2)a.planAt=now()
 if(f[9]>75&&a.cash>4&&a.side>=0){let c=S.wildlife.clans[a.side];if(c){c.chief=a.id;a.cash-=2;f[9]=28}}
 if(a.id===1){
 let outsider=closeBy(4),leftOut=outsider&&outsider!==a&&d<10||r.lastFriend>0&&r.lastFriend!==1&&r.visitUntil>now()
 bump(a,3,leftOut?8:d<3?-6:-.6)
 if(f[3]>25&&!a.jealous){a.jealous=1;say(a,'나도 여기 있는데.');a.wait=3}
 if(f[3]>44&&a.jealous===1){a.jealous=2;if(home(a)){a.dest={x:home(a).x,z:home(a).z};a.until=now()+12}a.party=false;memory(a,'오늘은 둘이서만 놀더라.',-9)}
 if(f[3]>66&&a.jealous===2){a.jealous=3;let p=by(2);if(awake(p)&&p.bag){a.grab=p.id;a.grabEnd=now()+30;log('토끼가 피기의 가방을 노린다.')}}
 if(f[3]>88&&a.jealous===3){a.jealous=4;a.side=0;if(q)q.side=0;a.rival=2;log('토끼가 피기에게 결투를 신청했다.');reel('단짝의 질투',a)}
 if(f[3]<12)a.jealous=0
 }
 }
}
function brain(a,dt){
 if(!state()||a.stun>0||a.inside||a.caught||a.toss||a.raid||a.visitor||sceneBeat?.featured)return false
 let r=state()
 if(a.id===S.wildlife.carry||a.id===S.wildlife.hand)return false
 if(a.name==='푸기'&&a.food<33&&a.cd<=0){
 let q=near(a,folk().filter(q=>q!==a&&awake(q)))
 if(q&&dist(a,q)<4){move(q,a.x-q.x,a.z-q.z,3,dt);a.eating=now()+.53;if(dist(q,a)<1.23){q.caught=a.id;q.inside=9999;a.food=89;a.cd=45;caught(q,a);Wild.trace(a,q,'포식')}return true}
 }
 if(a.name==='사자털'&&dist(a,pond)<4.5&&a.food<66){a.wet=now()+2;a.food=76;a.bag++;a.perform=9;a.untilPose=now()+2}
 if(a.name==='보이끼'&&a.mad>0){a.mad=0;a.retreat=now()+5;say(a,'나 아무것도 못 봤어!')}
 if(a.kind==='fruit'&&a.hang>now()){a.perform=18;a.untilPose=a.hang;return true}
 if(a.poseForFamily>now()&&!a.mad){a.dir=yaw;return true}
 if(r.birth&&now()-r.birth.start<4.7&&dist(a,r.birth)<8){if(dist(a,r.birth)<2.48){move(a,a.x-r.birth.x,a.z-r.birth.z,2.44,dt);return true}if(dist(a,r.birth)>3.1&&a.id<100000)move(a,r.birth.x-a.x,r.birth.z-a.z,2.6,dt);else a.dir=Math.atan2(r.birth.x-a.x,r.birth.z-a.z);return true}
 if(a.dna?.[0]===3&&a.cash>=6&&a.side>=0){S.wildlife.clans[a.side].stash+=2;a.cash-=5;a.drive++}
 if(a.stall?.until>now()&&!a.party&&!a.mad&&!a.battle&&a.food>20&&a.id!==S.wildlife.carry&&a.id!==S.wildlife.hand){
 a.work=stores[a.id];if(dist(a,a.stall)>1.17)ForestTech.seek(a,a.stall,1.7,dt)
 else if(!a.stall.open){a.stall.open=true;a.perform=2;a.untilPose=now()+2;say(a,['','꽃 한 송이 놓고 갈래?','오늘은 나도 한 그릇만 먹을게.','회원은 지느러미 하나가 공짜!','체크아웃이요? 그건 없는데.','제일 단 건 머리 위에 있어.','신청서 글씨가… 어휴, 안 보이네.'][a.id])}
 return true}
 if(a.grab!=null){let b=by(a.grab);if(now()>a.grabEnd||!awake(b)||!b.bag){delete a.grab;return false}
 if(dist(a,b)<1.7){a.bag++;b.bag--;betray(a,b);delete a.grab;log('피기가 숨겨 둔 사과를 토끼가 가져갔다.')}else ForestTech.seek(a,b,2.4,dt);return true}
 if(a.dna&&a.dna[4]===3&&dist(a,pond)<6&&a.food<35){a.food=65;a.bag++;say(a,'꼬리에 물고기가 걸렸어!')}
 if(a.retreat>now()){move(a,a.x-me.x,a.z-me.z,3,dt);return true}
 if(a.returnAngry&&a.retreat<=now()){a.returnAngry=false;a.mad=12;say(a,'아까 일, 안 잊었어.')}
 if(a.mad>0&&a.hp<18&&!a.fled){a.fled=true;a.retreat=now()+7;a.returnAngry=true;return true}
 if(a.feel?.[4]>75&&dist(a,me)<4){move(a,a.x-me.x,a.z-me.z,2.2,dt);return true}
 if(r.bait&&dist(a,r.bait)<7&&!a.party&&a.food<75){if(dist(a,r.bait)<.8){a.food+=20;delete r.bait;a.wait=2}else move(a,r.bait.x-a.x,r.bait.z-a.z,2,dt);return true}
 if(a.dna&&a.dna[1]===6&&a.food<25&&a.cd===0){a.bag++;a.cd=22;say(a,'저 멀리 간식이 보여!')}
 return false
}
function people(){txt('마음과 관계',['마음은 배고픔과 사건, 함께 보낸 시간에 따라 달라져.'],folk().map(a=>[a.name,()=>mind(a)]))}
function mind(a){
 let f=mindOf(a),links=Object.entries(a.kin).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,3)
 txt(a.name+'의 마음',[a.ambition+' · '+a.drive+'/10',feelings.map((s,k)=>s+' '+Math.round(f[k])).join('  '),...links.map(([k,v])=>(by(+k)?.name||'떠난 친구')+' · '+(v>0?'호감 ':'앙금 ')+v),...a.mem],[['찾아가기',()=>walkTo(a)],['관찰하기',()=>{watch=true;watchId=a.id}],['관계와 역할',()=>social(a)],['유전자',()=>dnaPage(a)],...(a.id<7?[['가게',()=>shop(a)]]:[])])
 return true
}
const parts=['머리','눈','입','다리','꼬리','피부','성격']
function dna(a){return a.dna||Array(7).fill(max(0,names.indexOf(a.kind)))}
function inherit(c,a,b){Fable.inherit(c,a,b);
 let x=dna(a),y=dna(b)
 c.dna=parts.map((_,i)=>i===0?x[i]:i===1?y[i]:pick([x[i],y[i]]))
 if(c.name==='사자털'){c.dna[4]=3;S.wildlife.clans[2].chief=c.id}
 c.parents=[a.name,b.name];c.job=jobs[c.dna[6]]||'친구';c.side=c.name==='사자털'?2:a.side;c.ambition=c.dna[0]===3?'교역으로 왕국 세우기':'가족에게 보금자리 마련하기'
 c.size=.84;c.genes=[...new Set([names[c.dna[4]],names[c.dna[1]]])];c.persona=c.dna[6];c.planAt=now()+10;c.drive=0
 mindOf(c);if(state()){state().genes++;ink(3)}
}
function dnaPage(a){txt(a.name+'의 유전자',[a.parents?.join(' × '),...dna(a).map((g,i)=>parts[i]+' · '+labels[g]+' / '+talents[g])],[['다른 조합',genes]])}
function genes(){
 let all=residents().filter(awake)
 txt('꼬마 연구소',['별씨 2개로 서로 다른 두 주민의 특징을 물려줄 수 있어.','보유 별씨 '+S.town.star],all.map(a=>[a.name,()=>txt('두 번째 부모',[a.name+'와 함께할 이웃'],all.filter(b=>b!==a).map(b=>[b.name,()=>combine(a,b)]))]))
}
function combine(a,b){
 if(S.town.star<2)return hint('별씨 두 알이 필요해.')
 S.town.star-=2;let key=[a.id,b.id].sort().join(','),n=({'1,6':'보이끼','2,4':'푸기','0,3':'사자털'})[key]||a.name.slice(0,2)+b.name.slice(-1)
 let c=spawn(names.indexOf(a.kind),{name:n,born:now()});inherit(c,a,b);birth(c);log(n+' 탄생! '+a.name+'와 '+b.name+'의 아이야.')
}

const chats=[
 [1,'저기, 하나만 물어봐도 돼?',0,'응. 뭔데?',1,'나… 수첩 덮으면 어디로 가?',0,'책갈피 끼워 둘게. 금방 다시 찾게.'],
 [2,'사과 한 개가 모자라.',3,'입 안에 있는 건?',2,'…반 개.'],
 [3,'그랬구나. 많이 속상했겠네.',1,'아직 얘기 안 했는데?',3,'그럼 얘기하면서 회비도 좀.'],
 [4,'잠깐 내 안에 들어와서 비 피할래?',2,'너 왜 침 삼켜?',4,'비야.'],
 [5,'머리 위에 하나 따 가.',1,'왜 자꾸 뒤로 걸어?',5,'두 걸음만 더 오면 되는데.'],
 [6,'저 빨간 거 좀 주실래요?',3,'색깔은 보이나 봐요?',6,'…빨간 소리가 나서.'],
 [1,'피기야. 저기 우리 집에 불 켜졌어.',2,'근데 넌 여기 있잖아.',1,'그러니까 같이 가 달라고.'],
 [2,'나 오늘 빈손이야.',1,'응. 주머니에서 사과 굴러다니는 소리만 들려.'],
 [0,'별이 하나도 없네.',1,'아직 안 그렸나 봐.',0,'내가 부탁해 볼까?',1,'응. 우리 집 위에 딱 하나만.'],
 [4,'내가 그렇게 무서워?',3,'저번에 맡긴 손님부터 돌려줘.',4,'지금 안에서 자.'],
 [5,'저기까지만 같이 가자.',6,'저기 낭떠러지잖아.',5,'어? 보여?'],
 [3,'비린내 좋아해?',2,'음. 구우면 더 좋아해.',3,'우리 회원들 앞에서 그런 말 하지 마.']
]
const greet=[
 ['안녕.','같이 걷자.'],['어제 네 발소리인 줄 알고 문 열어 봤어.','나 오늘은 네 옆에 좀 있어도 돼?'],['쉿. 방금 내 배에서 꼬르륵했지?','오늘은 안 훔쳤어. 사과가 굴러왔지.'],['상담은 공짜야. 고개 끄덕이는 건 한 마리.','나만 믿어. 생선은 저 바구니에.'],['문 좀 닫아 줄래? 내 배 말이야.','한입도 안 먹었어. 아직은.'],['요 앞에 과일이 잔뜩 열렸어. 둘만 가자.','좀 더 가까이 와. 나뭇잎에 가려서 안 보여.'],['어휴, 어둡다. 저 사과는 멀쩡하네.','오늘은 반값으로 도와주실래요?']]
function ambientChat(){
 let r=state()
 if(sceneBeat||r.chat||r.birth||r.chatter>now()||Wild.inside()||movie)return
 let valid=chats.filter((v,j)=>j!==r.prev&&v.every((n,i)=>i%2||awake(by(n))&&dist(by(n),me)<8))
 if(!valid.length)return
 let seq=pick(valid);r.prev=chats.indexOf(seq);r.chatter=now()+rand(18,31)
 r.chat={seq,idx:0};nextLine()
}
function nextLine(){
 let r=state(),c=r.chat;if(!c)return
 if(c.idx>=c.seq.length){delete r.chat;return}
 let a=by(c.seq[c.idx++])
 if(!awake(a)){delete r.chat;return}
 c.text=c.seq[c.idx++];c.who=a.id;c.next=now()+3.25
 let b=by(c.seq[c.idx]??c.seq[c.idx-4])
 if(b&&a!==me&&!a.move)a.dir=Math.atan2(b.x-a.x,b.z-a.z)
 if(c.text.startsWith('쉿')||hour()<6)a.hush=now()+3
 if(c.text.endsWith('!'))a.loud=now()+3
 say(a,c.text)
}
let previewScene,previewCam,offscreen,livePixels
function dialog(a){
 if(!awake(a)||a.visitor||a.raid||a.id>=100000||S.wildlife.incident?.i===9)return false
 let f=mindOf(a),r=state()
 r.lastFriend=a.id;r.visitUntil=now()+18
 let yesterday=a.promise&&a.promise<date(),remember=a.lastChoice
 let line=a.gossip|| (yesterday?'어제 온다고 했잖아. 나 해 질 때까지 기다렸어.':a.grudge>now()?'발은 좀 나았어. 근데 네가 밀던 건 자꾸 생각나.':f[3]>40?'피기한테 가. 너희끼리 재밌던데.':a.food<18?'잠깐. 너 사과 있어? 나 어제부터 아무것도 못 먹었어.':remember===1?'지난번에 준 거, 반은 네 몫으로 남겼어.':remember===2?'이번에도 내 뒤에 뭐 있다고 할 거지?':remember===3?'있잖아. 나 거짓말하는 얼굴 이제 알아.':remember===4?'또 소리 지르려고 온 건 아니지?':a.trust>44?'왜 이렇게 늦었어. 네 자리 비워 놨는데.':pick(greet[a.persona??a.id]||['여기 와 봐. 이상한 소리 들리지?']));delete a.gossip
 let q=near(a,folk().filter(b=>b!==a&&awake(b)))
 let side=q&&dist(q,a)<4?q:null
 function page(speaker,s,actions){
 focusChat={a:speaker,start:performance.now(),o:sprite(speaker)}
 box(speaker.name+'  ·  '+(speaker.trust>=30?'단짝':speaker.trust<0?'경계':'이웃'),'<div class="dialogue"><canvas id="actorFace" width="224" height="224"></canvas><div>'+safe(s)+'</div></div>',actions)
 say(speaker,s);preview(0)
 }
 function respond(k){
 let text=['','고마워. 잠깐만, 맛있는 쪽은 네가 먹어.','내 뒤에 뭐가 있다고? …아, 또 속았어!','거기 금화가 묻혀 있다고? 난 믿는다?','네가 그런 말을 할 줄은 몰랐어.','…나중에라도 먼저 말 걸어 줘.'][k]
 if(k===1){if(!me.bag)return hint('사과를 하나 구해 오자.');me.bag--;recover(a);bump(a,3,-25);r.kind++;ink(-2);a.love=now()+4}
 if(k===2){a.dance=now()+2;a.loud=now()+3}
 if(k===3){me.nose=min(7,(me.nose||0)+1);me.lie=now()+4;a.dest={x:15,z:15};a.until=now()+11;a.lie=now()+9;a.promise=date();ink(3)}
 if(k===4){a.scared=6;a.retreat=now()+8;ink(4);a.loud=now()+3}
 if(k===5)a.hush=now()+3
 a.lastChoice=k;a.lastVisit=now();memory(a,['','사과를 나누던 날','뒤를 보라고 놀렸다.','보물 얘기를 들었다.','겁을 줬다.','내 말을 못 들은 척했다.'][k],[0,10,4,-5,-17,-2][k])
 page(a,text,[[side?'옆에서 듣던 '+side.name:'한마디 더',()=>page(side||a,side?(k===1?'내 거는? 나도 여기 있었는데.':k===3?'거기 어제 내가 파 봤어. 돌밖에 없더라.':k===4?'그만해. 얘 떨잖아.':'둘이 무슨 얘기야?'):'내일도 들를 거지?',[['내일 보자',()=>{a.promise=date();a.wait=2}]])],['같이 할 일',()=>originalTalk(a)]])
 }
 if(yesterday){delete a.promise;bump(a,1,12)}
 page(a,line,[['사과 나누기',()=>respond(1)],['장난치기',()=>respond(2)],['거짓말하기',()=>respond(3)],['협박하기',()=>respond(4)],['모른 척하기',()=>respond(5)],['함께 할 일 · 구출',()=>originalTalk(a)],['속마음',()=>mind(a)],...(a.id<=6&&date()>=8?[['가게',()=>shop(a)]]:[])])
 return true
}
function preview(dt){
 let c=$('actorFace');if(!c||!focusChat)return
 if(focusChat.last&&performance.now()-focusChat.last<48)return;focusChat.last=performance.now();let {a,o,start}=focusChat,t=(performance.now()-start)*.001,b=o.body
 if(!previewScene){
 offscreen=new T.WebGLRenderTarget(224,224);offscreen.texture.colorSpace=T.SRGBColorSpace;livePixels=new Uint8Array(224*224*4);previewScene=new T.Scene();previewScene.background=new T.Color(0xffebbe)
 previewCam=new T.OrthographicCamera(-1.04,1.04,1.04,-1.04,.01,12);previewCam.position.set(.42,1.54,5);previewCam.lookAt(0,1.33,0)
 let light=new T.DirectionalLight(0xfff2ca,2.4);light.position.set(3,4,4);previewScene.add(new T.HemisphereLight(0xfff9ee,0xc6a290,2),light)
 }
 let y=b.rotation.y,prev=b.parent,visible=o.visible
 try{o.visible=true;previewScene.add(b);b.rotation.y=a.lie>now()?-.59:Math.sin(t)*.13
 if(o.extra)o.extra.umbrella.visible=false;let fake={...a,dir:0,speech:t<2?1:0,move:0};Wild.pose(o,fake,t,dt);pose(o,fake,t,dt)
 renderer.setRenderTarget(offscreen)
 renderer.render(previewScene,previewCam)
 renderer.readRenderTargetPixels(offscreen,0,0,224,224,livePixels);renderer.setRenderTarget(null);let g=c.getContext('2d'),buf=g.createImageData(224,224);for(let j=0;j<224;j++)buf.data.set(livePixels.subarray(j*896,(j+1)*896),(223-j)*896);g.putImageData(buf,0,0);}finally{renderer.setRenderTarget(null);prev.add(b);b.rotation.y=y;o.visible=visible}
}
function birth(a,draft){
 if(!state())return
 let x=me.x+2.18*Math.sin(yaw)+.53*Math.cos(yaw),z=me.z+2.18*Math.cos(yaw)-.53*Math.sin(yaw)
 for(let i=0;i<14&&blocked(x,z);i++){x=me.x+2*Math.cos(i);z=me.z+2*Math.sin(i)}
 if(blocked(x,z)){x=me.x;z=me.z}
 a.x=x;a.z=z;a.wait=7;a.poseForFamily=now()+7;a.dir=yaw;me.dir=Math.atan2(x-me.x,z-me.z);for(let q of folk())q.speech=0
 state().birth={x,z,id:a.id,start:now()};state().chat=null
 Fable.direct("아내가 그린 "+a.name,a);ForestTech.pulse();sfx('pen',a)
 say(me,'여보. 잠깐만.');log(a.name+'이 종이에서 걸어 나왔다.')
}

function special(){
 if(state()?.belly){bellyMenu();return true}
 if(state()?.end){ending();return true}
 return false
}
function danger(){return !!state()&&(state().news>now()||!!state().belly||S.folk.some(a=>a!==me&&awake(a)&&dist(a,me)<5&&(a.mad>0||a.raid||a.job==='포식'&&a.food<38)))}
function roll(){
 if(state().belly){state().belly.hit=state().belly.t+1;state().belly.z=clamp(state().belly.z+.91,-3,3);return}if(special()||Wild.inside()||watch||S.dead)return
 let r=state()
 if(r.stamina<25||r.roll>now())return hint('잠깐 숨을 돌려.')
 r.stamina-=25;r.roll=now()+.44;r.rollDir=me.dir;auto=null;sfx('swish',me)
}
function rollStep(dt){
 let r=state()
 if(!(r.roll>now()))return false
 let x=me.x+Math.sin(r.rollDir)*7*dt,z=me.z+Math.cos(r.rollDir)*7*dt
 if(!blocked(x,z)){me.x=x;me.z=z}
 return true
}
function guard(){
 if(state().belly)return findFriend()
 if(Wild.inside()||S.dead||watch)return
 if(state().stamina<12)return hint('잠깐 숨을 돌려.')
 state().stamina-=12;state().parry=now()+.35;S.wildlife.guard=now()+1.2;me.swing=.14;sfx('tap',me)
}
function parry(a,b){
 if(!state())return false;if(state().birth?.id===a.id)return true;if(a!==me||!b)return false
 let r=state()
 if(r.roll>now())return true
 if(r.parry>now()&&b.id!=null){
 b.stun=2.6;b.swing=0;b.wait=0;b.hp=max(1,b.hp-6);r.stamina=min(100,r.stamina+18)
 burst(b,0x76fff5);reel('딱 맞게 받아쳤다!',b);sfx('bell',b);hint('받아치기 성공!');return true
 }
 return false
}
function damage(a,b,n){
 if(b){sfx('hit',a);if(b.dna?.[2]===4)n+=5;if(a.dna?.[5]===0)n*=.72
 if(a.hp-n<28&&a.hp-n>0){a.bleed=now()+10;a.feel&&bump(a,4,14)}}
 return n
}
function weapon(){let r=state();if(!r.tool)return 0;r.tool--;sfx('swish',me);return 10}
function team(a){
 if(!alive(a))return
 let buddy=folk().find(q=>q!==a&&q.party&&awake(q)&&dist(q,a)<3)
 if(buddy){buddy.swing=.38;buddy.rival=a.id;a.hp=max(1,a.hp-5);say(buddy,'지금이야!')}
}
function battle(){
 if(special())return
 let r=state(),a=closeBy()
 txt('전투와 구조',['X 구르기 · Z 방어 · V 숲의 생활','맞기 직전 0.35초에 방어하면 상대가 기절해.','포효 후 업어서 던져 봐. 연못과 지도의 가장자리를 이용할 수 있어.',a?'가까운 이웃 · '+a.name:'주변에 이웃이 없어.',r.tool?'나뭇가지 '+r.tool+'회':''],[
 ['구르기',roll],['방어 · 받아치기',guard],['나뭇가지 무기',()=>{if(!S.wood)return hint('나무가 필요해.');S.wood--;r.tool=7;me.swing=.32}],
 ['미끼 놓기',()=>{if(!me.bag)return hint('사과가 필요해.');me.bag--;r.bait={x:me.x,z:me.z,until:now()+21};hint('냄새를 맡은 주민들이 찾아온다.')}],
 ['나무에 숨기',()=>{let q=near(me,S.land.filter(q=>['pine','oak'].includes(q.kind)));if(!q||dist(q,me)>3)return hint('나무 옆으로 가 줘.');r.cover=q;r.coverUntil=now()+12;S.wildlife.sneak=true;hint('나무가 시야를 가려 줘.')}],
 ['업기 · 던지기',()=>Wild.key('KeyT')],['밀치기',()=>Wild.key('KeyG')],
 ['치료하기',()=>{if(!a||!me.bag||a.hp>=65&&!a.bleed)return hint('아픈 친구와 사과가 필요해.');me.bag--;a.bleed=0;a.hp=min(75,a.hp+30);memory(a,'상처를 싸매 줬다.',18);a.mad=0;a.love=now()+4;ink(-5);r.kind++;log(a.name+'을 치료했다.')}],
 ['사과로 협상',()=>{if(!a||me.bag<2)return hint('이웃 옆에서 사과 두 개를 준비해.');me.bag-=2;a.bag+=2;a.mad=0;delete a.rival;a.trust+=12;a.grudge=0;a.returnAngry=false;log('사과 두 개로 싸움을 끝냈다.')}],
 ['항복',()=>{me.bag=Math.floor(me.bag/2);for(let q of folk())if(dist(me,q)<6){q.mad=0;q.wait=4;q.retreat=now()+5}r.roll=now()+.9;log('가방을 내려놓고 싸움을 피했다.')}],
 ['푸게 속으로 구조 출동',()=>{if(!awake(by(4))||dist(me,by(4))>3)return hint('푸게에게 다가가 줘.');swallow(by(4))}],['행동 더 보기',Wild.actions]])
}
function hidden(a){
 let r=state(),q=r?.cover
 if(!q||!a||!(r.coverUntil>now())||dist(me,q)>3)return false
 let l=dist(a,me)
 return l>1.4&&dist(a,q)+dist(q,me)<l+.35
}
function land(a){
 let t=a.toss,p={x:t.x+t.dx,z:t.z+t.dz}
 if(dist(p,pond)<3.65){a.stun=3;a.wet=now()+6;a.hp=max(2,a.hp-9);sfx('water',a);say(a,'푸하!');a.food+=3}
 if(Math.abs(p.x)>49||Math.abs(p.z)>49){a.inside=14;a.x=0;a.z=-2;a.hp=max(1,a.hp-18);a.returnAngry=true;a.retreat=now()+15;log(a.name+'이 절벽 아래로 굴러갔다.')}
}
function swallow(a){
 if(!a||a.kind!=='crab'&&!Fable.trait(a,3)||!state())return false
 Wild.exit(true);reset();watch=false;me.hp=max(20,me.hp)
 state().belly={x:0,z:2,knots:[],rescued:false,t:0,hit:0,who:a.id};state().swallows++
 reel('푸게의 배 속',me);sfx('swallow',me);save();bellyMenu();return true
}
const knots=[[-2.3,-1.55],[0,-2.62],[2.4,.56]]
function bellyMenu(){let p=state().belly;if(!p)return
 txt('여기가… 푸게 속이라고?',['“불 꺼! 아니, 그건 내 목젖이야!”','움직이는 위액을 피하면서 반짝이는 매듭 세 곳 옆에서 조사해.','왼쪽 아래에서 갇힌 친구를 찾을 수 있어.',p.rescued?'갇힌 친구와 함께 탈출 준비 중':'매듭 '+p.knots.length+' / 3'],[['안으로',()=>{}],['안쪽 마을 둘러보기',Fable.bellyMenu],['친구 찾기',findFriend],['사과 먹기',eat],['비상 탈출 · 사과 전부 잃기',()=>leaveBelly(false)]])}
function findFriend(){
 let p=state().belly;if(!p)return
 if(Math.hypot(p.x+2.4,p.z-1.7)>1.45)return hint('왼쪽 아래 반짝이는 눈을 찾아!')
 p.rescued=true;hint('손 놓지 마. 같이 나가자.');sfx('bell',me)
}
function bellyStep(dt){
 let p=state().belly;p.t+=dt;Fable.bellyStep(p,dt);if(!state().belly)return;if(notice>0)notice-=dt;else $('event').textContent=''
 let x=stickX+keys.has('KeyD')-keys.has('KeyA'),z=stickY+keys.has('KeyS')-keys.has('KeyW')
 let l=Math.hypot(x,z);if(l>.1){p.x=clamp(p.x+3.7*dt*x/l,-3,3);p.z=clamp(p.z+3.7*dt*z/l,-3.18,3.18);me.dir=Math.atan2(x,z);me.move=.12}else me.move=0
 p.acid=2.6*Math.sin(p.t*1.4)
 if(!p.houses&&!p.pilot&&p.hit<p.t&&Math.hypot(p.x-p.acid,p.z)<.71){p.hit=p.t+1.3;me.hp-=4;flash=.23;sfx('hit',me);if(me.hp<=3)leaveBelly(false)}
}
function act(){
 let p=state().belly
 if(p){
 for(let j=0;j<3;j++)if(!p.knots.includes(j)&&Math.hypot(knots[j][0]-p.x,knots[j][1]-p.z)<1.42){p.knots.push(j);sfx('bell',me);if(p.knots.length===3)leaveBelly(true);return true}
 findFriend();return true
 }
 if(state().end){ending();return true}
 return false
}
function intercept(power){return state().belly?(power?findFriend():act(),true):false}
function leaveBelly(success){
 let p=state().belly,a=by(p.who);delete state().belly;reset();me.move=0
 if(a&&success&&p.rescued){state().swallows=max(0,state().swallows-1-S.folk.filter(q=>q.caught===a.id).length);if(!S.folk.some(q=>q.caught===a.id))spawn(7,{name:'뱃속 친구',party:true});free(a);state().kind++;ink(-12);S.town.star+=2}
 if(!success)me.bag=0
 if(a){a.stun=6;a.mad=0}me.hp=max(26,me.hp);me.hurt=3;log(success?'푸게의 배 속에서 탈출했다!':'푸게가 가방만 삼키고 사자를 뱉었다.');save()
}

const poses=['기지개','하품','인사','포옹','울음','폭소','춤','넘어지기','일어나기','수영','낚시','나무 베기','열매 따기','식사','다친 발','경계','무서워','숨기','특기','공격','잠자기','전력 질주']
function gestures(){txt('몸짓 연습',['관찰 중에는 지켜보는 이웃이 몸짓을 보여 줘.'],poses.map((n,i)=>[n,()=>{let q=follow();q.perform=i;q.untilPose=now()+3.8;q.wait=3.8}]))}
const shared=new Map(),geos={sphere:new T.SphereGeometry(1,12,9),box:new T.BoxGeometry(),cone:new T.ConeGeometry(1,1,12),disk:new T.CylinderGeometry(1,1,1,32)}
function group(g,x=0,y=0,z=0){let q=new T.Group();q.position.set(x,y,z);g.add(q);return q}
function piece(g,c,x,y,z,w,h=w,d=w,k='sphere',glow=false){
 let key=c+':'+glow
 if(!shared.has(key))shared.set(key,glow?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.91}))
 let m=new T.Mesh(geos[k],shared.get(key));m.position.set(x,y,z);m.scale.set(w,h,d);g.add(m);return m
}
function extra(o,a){
 let b=o.body,p=group(b),z=o.rig2={p,motion:0,arms:[0,0],rot:0}
 for(let k of Object.keys(PIVOTS[a.kind]||{}))if(!['left','right','head','base','armL','armR'].includes(k)&&b[k]&&k!=='ears'&&k!=='earR'){
 if(k!=='fish')b.head.attach(b[k])
 }
 if(b.earR&&a.kind==='dog'&&o.extra?.eyes?.[1])b.earR.add(o.extra.eyes[1])
 z.stick=piece(b.armR||p,0x643729,0,-.25,.19,.043,.79,.04)
 z.stick.rotation.x=-.5
 z.bait=piece(b.armL||p,0xf45435,0,-.36,.16,.145)
 z.tear=piece(b.head,0x7ee5ff,-.21,.21,.49,.045,.112,.052)
 z.flower=group(b.head);for(let j=0;j<6;j++)piece(z.flower,0x433453,.22*Math.sin(j*1.047),1+.22*Math.cos(j*1.047),0,.132)
 piece(z.flower,0xff782b,0,1,.08,.152)
 if(a.name==='푸기'){z.bagDoor=piece(p,0x792c39,0,.51,.365,.25,.17,.064);for(let i of [-1,1])piece(z.bagDoor,0xffbd53,i*.76,0,0,.35,1,.8)}
 if(a.name==='사자털'){for(let i of [-1,1]){piece(h,0x5ac6bf,i*.56,.68,.191,.166,.087,.079);piece(h,0x2e2331,i*.51,.69,.255,.02)}}
 if(a.dna){
 let [mind,eye,mouth,leg,tail,skin]=a.dna,swatches=[0xef9030,0xffeecd,0xff878a,0x59b198,0xffb054,0x9d633b,0xfdfaff,0x85dbe4,0xc99052,0x635284]
 for(let d of [-1,1]){
 let ey=group(b.head,.37*d,.61,0)
 piece(ey,swatches[eye],0,.23,0,.061,.28,.06);piece(ey,0xffefdd,0,.52,0,.136);piece(ey,0x29213d,0,.52,.107,.073)
 piece(d<0?b.left:b.right,swatches[leg],0,-.24,.1,.15,.11,.2)
 }
 piece(p,swatches[skin],0,.51,.01,.369,.349,.34)
 piece(p,swatches[tail],0,.48,-.57,.126,.166,.31)
 piece(b.head,swatches[mouth],0,.15,.48,.165,.068,.051)
 }
 if(a.kind==='crab')z.victim=piece(b.head,0xffda8f,0,.12,.575,.118)
 return z
}
function pose(o,a,t,dt){
 if(!o.visible||a.id==null||a.raid||a.visitor||!o.body.head||!state())return
 let b=o.body,h=b.head,z=o.rig2||extra(o,a),r=state(),s=Math.sin(t*6+a.id),run=a.move>0,player=a.id===0,phase=t*(a.kind==='bun'?13:10)+a.id
 let action=a.untilPose>now()?a.perform:a.eating>now()?13:a.sleep>now()?20:a.swing>0?19:a.dance>now()?6:a.wet>now()?9:a.bleed>now()?14:a.scared>0?16:a.love>now()?3:a.mad>0?15:a.work==='공사 중'?11:a.work==='채집'?12:a.trust<0&&a.speech>0?4:!run&&!a.speech&&((t+a.id*1.75)%10<2.5)?18:-1
 let u=run||action===21?Math.sin(phase):0,l=-u*.84,v=u*.84,tilt=0,lean=0,bob=0,k=min(1,dt*11),special=action===18
 if(b.earR){b.earR.rotation.x=(b.ears.rotation.x||0)+.13*Math.sin(phase+.7);b.earR.rotation.z=-b.ears.rotation.z+.18*s}
 if(b.glasses){b.glasses.position.y=.46+(special?.29*(.65+.35*s):0);b.glasses.rotation.x=special?-.18:0}
 if(b.snout)b.snout.scale.setScalar(1+(special?.135:.025)*s)
 for(let j=0;j<13&&b['curl'+j];j++){let m=b['curl'+j];m.scale.y=1+.037*Math.sin(phase*.67+j)+(special?.047:0);m.rotation.z=.042*Math.sin(phase+j)}
 if(b.fish){b.fish.rotation.z=.41*s;b.fish.position.y=.54}
 if(b.clawL){b.clawL.rotation.z=.39*s;b.clawR.rotation.z=-.39*s}
 if(a.kind==='dog'&&b.earR)b.earR.scale.y=1-.13*s
 if(a.kind==='dog'&&o.extra?.eyes?.[1])o.extra.eyes[1].rotation.z+=s*.15
 if(z.bagDoor)z.bagDoor.scale.y=a.eating>now()?.2:.065
 if(z.victim)z.victim.visible=S.folk.some(q=>q.caught===a.id)&&s>0
 if(special){
 if(a.kind==='lion'){v=-2.37;tilt=.1*s;h.rotation.z+=.1*s}
 if(a.kind==='bun'){b.ears.rotation.z=.59*s;b.earR.rotation.z=-.39*s;bob=.145*Math.abs(s);b.left.rotation.x=s*.96}
 if(a.kind==='pig'){l=-1.19+s*.46;lean=.22+.15*s}
 if(a.kind==='cat'){h.rotation.x=.43+.18*s;l=v=-1.3;if(b.fish)b.fish.position.y=.23+.08*s}
 if(a.kind==='fruit'){b.ears.rotation.z=.53*s;l=-2.6;v=-2.4;bob=.28*Math.abs(s);if(a.hang>now()){tilt=PI;bob=3.1}}
 if(a.kind==='crab'){tilt=s*.21;l=-s;v=s}
 if(a.kind==='dog'){v=-.6;h.rotation.y+=.36*s}
 }
 switch(action){
 case 0:l=v=-2.8;lean=-.19;break
 case 1:l=-1.81;lean=-.24;break
 case 2:v=-2.45+.55*s;break
 case 3:l=v=-1.56;lean=.1;break
 case 4:lean=.37;tilt=.068*s;break
 case 5:lean=-.32;bob=.26*Math.abs(s);break
 case 6:l=-1.6+s;v=-1.6-s;tilt=.24*s;break
 case 7:tilt=1.31;bob=.34;break
 case 8:tilt=max(0,a.untilPose-now()-2.45);break
 case 9:l=s*2;v=-l;lean=1.18;bob=.16*s;break
 case 10:v=-1.5+s*.21;break
 case 11:v=-1.24+s*1.16;lean=.26;break
 case 12:l=-2.43+s*.3;bob=.24*Math.abs(s);break
 case 13:l=-1.92+.39*s;break
 case 14:tilt=.23;b.right.rotation.x=.73;break
 case 15:l=v=-1.16;lean=.22;break
 case 16:l=v=-2;tilt=.14*Math.sin(t*29);break
 case 17:lean=.64;break
 case 19:v=-1.86;lean=.18;break
 case 20:if(!a.sleep)tilt=1.25;break
 case 21:b.left.rotation.x=u;b.right.rotation.x=-u;lean=.21;bob=.19*Math.abs(u);break
 }
 if(player&&r.roll>now()){lean=TAU*(1-(r.roll-now())/.44);bob=.9*Math.sin(lean*.5);z.motion=lean}
 if(player&&S.wildlife.guard>now())l=v=-1.76
 if(S.wildlife.hand===a.id||player&&S.wildlife.hand!=null)l=-1.35
 if(player&&S.wildlife.carry!=null)l=v=-2.8
 z.stick.visible=action===10||action===11||player&&r.tool>0||a.kind==='dog'
 z.bait.visible=action===13||action===12||special&&a.kind==='pig'
 z.tear.visible=action===4||special&&a.kind==='cat';z.tear.position.y=.2+s*.09
 z.flower.visible=r.ink>=80;z.flower.rotation.z=t*.9
 if(o.extra?.mouth&&(action===1||action===5))o.extra.mouth.visible=true
 if(b.armL){
 if(player&&S.wildlife.carry==null&&a.pocket>now())l=.9+s*.31
 b.armL.rotation.x+=(l-b.armL.rotation.x)*k;b.armR.rotation.x+=(v-b.armR.rotation.x)*k}
 if(z.motion>4&&lean<1)z.motion-=TAU
 z.motion+=(lean-z.motion)*k;z.rot+=(tilt-z.rot)*k
 b.rotation.x+=z.motion;b.rotation.z+=z.rot;b.position.y+=bob
 if(a.lie>now())h.rotation.y=.64
 if(r.ink>=80)h.scale.y*=1.19+.13*s
 if(r.birth?.id===a.id){b.rotation.z=0;
 let age=now()-r.birth.start,scale=clamp((age-2.25)/1.24,0,1)
 o.scale.multiplyScalar(scale*(1+.165*Math.sin(PI*scale)))
 o.scale.y*=scale
 }
}

let fx,grass,trees,glow,puddle,beam,fold,belly,reflection,sketch,cliff,grassData=[],houseSet=new Map(),targetRing
const tmp=new T.Object3D()
function scenery(){
 fx=group(scene)
 mat.onBeforeCompile=shader=>{
 shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat felt=fract(sin(dot(floor(vViewPosition.xy*185.0),vec2(12.9898,78.233)))*43758.545);diffuseColor.rgb*=.94+.11*felt;')
 };mat.needsUpdate=true
 let n=mobile?460:820
 grass=new T.InstancedMesh(new T.ConeGeometry(.047,.34,4),new T.MeshStandardMaterial({roughness:1}),n)
 grass.frustumCulled=false;fx.add(grass)
 for(let i=0;i<n;i++){let a=Math.random()*TAU,r=12*Math.sqrt(Math.random());grassData.push([r*Math.cos(a),r*Math.sin(a),rand(.6,1.62)]);grass.setColorAt(i,new T.Color(pick([0x578d51,0x7cab4d,0xb1c95a,0x92b84e])))}
 glow=new T.InstancedMesh(geos.sphere,new T.MeshBasicMaterial({color:0xffef90}),48);glow.frustumCulled=false;fx.add(glow)
 let glass=new T.MeshStandardMaterial({color:0x93d9da,roughness:.2,transparent:true,opacity:.7})
 puddle=group(fx)
 for(let j=0;j<34;j++){let m=new T.Mesh(geos.disk,glass);m.scale.set(.52+j%3*.23,.009,.39);m.position.set(12*Math.sin(j*3.1),.026,13*Math.sin(j*.87));puddle.add(m)}
 let rayMap=texture(128,(g,n)=>{let a=g.createLinearGradient(0,0,n,0);a.addColorStop(0,'#fff9c900');a.addColorStop(.5,'#fff5bd33');a.addColorStop(1,'#fff9c900');g.fillStyle=a;g.fillRect(0,0,n,n)})
 beam=group(fx)
 let rayMat=new T.MeshBasicMaterial({map:rayMap,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending})
 for(let i=0;i<5;i++){let q=new T.Mesh(new T.PlaneGeometry(1.2+i*.25,14),rayMat);q.position.set(i*3-7,4,-2+i%3*2);q.rotation.z=-.46;beam.add(q)}
 fold=group(fx)
 for(let j=-2;j<=2;j++){let b=piece(fold,0x674459,0,.19,j*.69,.73,.37,.63,'box');b.rotation.z=j*.16;piece(fold,0xb57d74,.03,.4,j*.69,.8,.13,.68,'box')}
 cliff=group(fx)
 for(let j=0;j<4;j++){let q=group(cliff);q.rotation.y=j*PI/2;piece(q,0x503945,0,-.025,52,105,.06,6,'box');piece(q,0x91553b,0,.038,48.87,98,.15,.28,'box')}
 targetRing=group(fx);piece(targetRing,0xff654b,0,.23,0,.26,.21,.27);piece(targetRing,0x53823b,0,.5,0,.06,.115,.037)
 let ink=texture(512,(g,N)=>{g.strokeStyle='#fff4d7';g.lineWidth=7;g.beginPath();g.arc(256,256,240,0,TAU);g.stroke()})
 let lake=group(fx,7,.13,-4)
 for(let j=0;j<3;j++){let q=plane(1,1,new T.MeshBasicMaterial({map:ink,transparent:true,opacity:.55,depthWrite:false}),0,j*.001,0,lake);q.onBeforeRender=()=>{let u=(clockT*.34+j*.33)%1;q.scale.setScalar(.8+5*u);q.material.opacity=.42*(1-u)}}
 reflection=group(lake)
 let mirror=rig('lion'),mirrorMat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.35,depthWrite:false})
 mirror.traverse(q=>{if(q.isMesh){q.material=mirrorMat;q.castShadow=false}})
 mirror.scale.set(.7,.06,.7);mirror.rotation.x=PI/2;reflection.add(mirror)
 sketch=group(fx)
 sketch.sheet=piece(sketch,0xfff4ca,0,-.021,0,3.61,.012,3.43,'box')
 sketch.sheet.rotation.y=.13
 let ring=group(sketch);sketch.ring=ring
 for(let j=0;j<16;j++){let a=j*TAU/16;piece(ring,0xffe163,1.76*Math.cos(a),0,1.76*Math.sin(a),.047,.094,.047,'sphere',true)}
 let pencil=group(sketch);sketch.pen=pencil;pencil.rotation.z=-.41
 piece(pencil,0x262031,0,0,0,.09,.29,.09,'cone').rotation.z=PI
 piece(pencil,0xffde99,0,.34,0,.215,.71,.215,'cone').rotation.z=PI
 piece(pencil,0xf9b02f,0,2.4,0,.21,3.58,.21,'disk')
 piece(pencil,0xff8c8b,0,4.36,0,.227,.39,.227,'disk')
 let line=new T.LineSegments(new T.BufferGeometry(),new T.LineBasicMaterial({color:0x291829,linewidth:2}))
 sketch.line=line;sketch.add(line)
 belly=group(scene,0,45,0);piece(belly,0x3f2033,0,-1,0,70,.15,70,'box');piece(belly,0x964559,0,-.08,0,5,.15,5,'disk')
 for(let i=0;i<28;i++){let a=i*TAU/28;piece(belly,i%2?0x72314d:0xb04d60,4.75*Math.sin(a),.39,4.75*Math.cos(a),.79,.86,.8)}
 belly.knots=knots.map(([x,z])=>piece(belly,0xffd875,x,.36,z,.34,.58,.34,'sphere',true))
 belly.acid=piece(belly,0xa5eb72,0,.35,0,.46,.43,.46)
 belly.friend=rig('moth');belly.add(belly.friend);belly.friend.scale.setScalar(.67)
}
function laundry(o,a,t){
 let b=o.body
 if(!o.trim){
 let g=o.trim=group(b)
 for(let j of [-1,1]){piece(g,0x78412d,j*1.59,1.4,.5,.09,2.64,.094,'box');piece(g,0xffdf94,j*1.18,1.1,1.26,.41,.56,.06,'box',true)}
 piece(g,0x563931,0,1.92,1.58,3.42,.031,.035,'box')
 g.flags=[]
 for(let i=0;i<6;i++){let m=piece(g,[0xf45145,0xffffcc,0x5bc6ac,0xffb93a][(a.owner+i)%4]||0xf4c864,i*.52-1.33,1.73,1.6,.36,.37,.045,'box');g.flags.push(m)}
 let sign=group(g,1,1.22,1.59);g.sign=sign;piece(sign,0x85412d,0,0,0,.71,.48,.12,'box')
 piece(sign,0xffd882,0,0,.08,.165,.16,.06)
 }
 o.trim.sign.rotation.z=.105*Math.sin(2*t+a.x)
 o.trim.flags.forEach((m,i)=>m.rotation.x=.28+.26*Math.sin(3*t+i))
 if(state().ink>59)b.scale.y*=1+.009*Math.sin(t*2+a.x)
}
function world(dt,t){
 if(!state())return
 if(!fx){scenery();dress()}else detail(t)
 let r=state(),p=follow(),night=hour()<6||hour()>18,season=Math.floor((date()-1)/5)%4
 fx.visible=!Wild.inside()&&!r.belly;belly.visible=!!r.belly
 if(r.belly){
 let q=r.belly;fog.color.set(0x402132);fog.density=.008
 let m=objects.get(me);m.position.set(q.x,45,q.z);m.visible=true;belly.acid.position.x=q.acid||0
 belly.knots.forEach((b,j)=>{b.visible=!q.knots.includes(j);b.position.y=.39+.17*Math.sin(4*t+j)})
 belly.friend.position.set(q.rescued?q.x-.57:-2.4,0,q.rescued?q.z+.43:1.7)
 let v=max(14,14/cam.aspect);cam.position.set(0,45+v*.81,v*.59);cam.lookAt(0,45,0);return
 }
 if(!fx.visible)return
 if(r.ink>39)fog.color.lerp(new T.Color(0x815b86),r.ink*.003)
 glow.visible=night||hour()<8
 if(glow.visible){for(let i=0;i<48;i++){tmp.position.set(p.x+8*Math.cos(i*.83)+Math.sin(t+i),1+.71*Math.sin(t*1.4+i),p.z+7*Math.sin(i*2.83));tmp.scale.setScalar(.031+.02*Math.sin(t*3+i));tmp.updateMatrix();glow.setMatrixAt(i,tmp.matrix)}glow.instanceMatrix.needsUpdate=true}
 puddle.visible=S.weather==='rain';beam.visible=!night&&S.weather==='sun';beam.position.set(p.x,0,p.z);beam.rotation.y=yaw+.06*Math.sin(.37*t)
 fold.visible=r.ink>=60;fold.position.set(Math.floor(now()/24)%2?4:-4,0,6)
 targetRing.visible=!!r.bait;if(r.bait)targetRing.position.set(r.bait.x,0,r.bait.z)
 grass.material.color.set([0xffffff,0xabe5c1,0xffbb72,0xd6eeff][season])
 let color=[0xffffff,0xb5e9be,0xffb770,0xd3eaff][season]
 for(let i=0;i<grassData.length;i++){
 let [x,z,k]=grassData[i];x+=Math.round((p.x-x)/24)*24;z+=Math.round((p.z-z)/24)*24
 let dx=x-p.x,dz=z-p.z,d=Math.hypot(dx,dz)
 let hide=Math.abs(z+x*.19-1)<1.7||Math.hypot(x-7,z+4)<3.8||Math.abs(x)<1.85||d>13
 tmp.position.set(x,.083*k,z);tmp.scale.setScalar(hide?0:k)
 tmp.rotation.set(d<.85?dz*1.5:.07,0,.19*Math.sin(t*2+x)+(d<.85?-dx*1.7:0));tmp.updateMatrix();grass.setMatrixAt(i,tmp.matrix)
 }
 grass.instanceMatrix.needsUpdate=true
 let d=dist(me,pond);reflection.visible=d<6.5
 if(reflection.visible){reflection.position.set((me.x-7)*.39,.05,(me.z+4)*.39);reflection.rotation.y+=Math.sin(me.dir-reflection.rotation.y)*.12;reflection.scale.x=.94+.08*Math.sin(5*t)}
 for(let [a,o] of objects)if(o.visible){
 if(a.kind==='cottage')laundry(o,a,t)
 if(a.id!=null){let sh=o.children.find(c=>c.material===shade);if(sh){sh.position.x=r.ink>=40?Math.sin(t+a.id)*.82:0;sh.scale.y=1+.23*Math.cos(hour()*PI/12)}}
 }
 sketch.visible=!!r.birth
 if(r.birth){
 let a=r.birth,u=now()-a.start;sketch.position.set(a.x,.44,a.z)
 sketch.sheet.scale.y=.012
 let shrink=clamp((4.44-u)/1.55,0,1);sketch.sheet.scale.x=3.61*shrink;sketch.sheet.scale.z=3.43*shrink;sketch.line.visible=u<3.34
 sketch.ring.position.y=Math.max(0,u-2.5)*.67;sketch.ring.rotation.y=u;sketch.ring.scale.setScalar(shrink)
 let childTag=tagMap.get(by(a.id));if(childTag&&u<3.1)childTag.hidden=true
 if(dist(a,me)<6){
 let mix=clamp(min(u*1.8,(5-u)*1.5),0,1),eye=new V(a.x+Math.sin(yaw)*8.8,10.44,a.z+Math.cos(yaw)*8.8)
 cam.position.lerp(eye,mix);cam.lookAt(focus.clone().lerp(new V(a.x,.4,a.z),mix));cam.updateMatrixWorld()
 for(let [q,tag] of tagMap)if(!tag.hidden){let v=new V(q.x,2.39,q.z).project(cam);tag.style.left=clamp((v.x+1)*innerWidth*.5,99,innerWidth-99)+'px';tag.style.top=clamp((1-v.y)*innerHeight*.5,227,innerHeight-184)+'px';if(!q.speech||q!==me&&u<2.3||q===me&&u>=2.3)tag.hidden=true}
 }
 if(sketch.serial!==a.start){
 sketch.serial=a.start;let pts=[],stroke=by(a.id)?.strokes,prev
 if(stroke?.length>3)for(let pair of stroke){
 if(!pair){prev=null;continue}
 let q=new V((pair[0]-96)/61,.03,(pair[1]-96)/61)
 if(prev)pts.push(prev,q);prev=q
 }
 if(pts.length<2)for(let j=0;j<=160;j++){let angle=j/160*TAU,rad=1.23+.094*Math.cos(angle*11),q=new V(Math.sin(angle)*rad,0,Math.cos(angle)*rad);if(j)pts.push(prev,q);prev=q}
 sketch.line.geometry.dispose();sketch.line.geometry=new T.BufferGeometry().setFromPoints(pts)
 }
 let j=Math.floor(clamp(u/2.3,0,1)*(sketch.line.geometry.attributes.position.count-1))
 sketch.line.geometry.setDrawRange(0,2*Math.floor((j+1)/2));sketch.pen.position.fromBufferAttribute(sketch.line.geometry.attributes.position,j);sketch.pen.position.y+=.13+max(0,u-2.3)*5
 if(u>1.2&&!a.seen){a.seen=true;let q=near(me,folk().filter(b=>awake(b)&&b.id!==a.id));if(q&&dist(q,me)<6)say(q,q.id===2?'먹을 수 있는 거야?':'또 뭐 그리는 거야?')}
 if(u>3.3&&!a.spoken){a.spoken=true;let child=by(a.id);if(child){say(child,'어… 저, 여기 살아도 돼요?');burst(child,0xffd993)}}
 }
 if(r.rewrite){fog.color.lerp(new T.Color(0xffefdb),.65);fog.density=.115}
}

let butterfly=[],stem,flowers,stones,groundMat,seasonLast=-1
function dress(){
 let bloom=[],petals=[],leaf=[],pavers=[],flat=new T.Object3D(),randSeed=23799
 function pr(){randSeed=(randSeed*16807)%2147483647;return randSeed/2147483647}
 function scatter(list,k){
 let m=new T.InstancedMesh(k==='disk'?new T.CylinderGeometry(1,1,1,7):new T.ConeGeometry(1,1,5),new T.MeshStandardMaterial({roughness:.95}),list.length)
 list.forEach(([x,y,z,w,h,d,c,a],i)=>{flat.position.set(x,y,z);flat.scale.set(w,h,d);flat.rotation.set(.02,a||0,.03);flat.updateMatrix();m.setMatrixAt(i,flat.matrix);m.setColorAt(i,new T.Color(c))})
 m.castShadow=false;m.receiveShadow=true;fx.add(m);return m
 }
 for(let i=0;i<(mobile?790:1300);i++){
 let x=pr()*54-27,z=pr()*54-27
 if((x-7)**2+(z+4)**2<18||Math.abs(z+.19*x-1)<1.64||Math.abs(x)<1.41)continue
 let size=.65+pr()*.7
 if(i%4===0){
 let col=[0xffd5c8,0xe7c0fe,0xffeca3,0xfffef8][i%7%4]
 for(let j=0;j<5;j++){let a=j*TAU/5
 petals.push([x+.079*Math.cos(a)*size,.16*size,z+.079*Math.sin(a)*size,.078*size,.056*size,.073*size,col,a])}
 bloom.push([x,.202*size,z,.063*size,.058*size,.063*size,0xfeb338,0])
 }
 for(let j=0;j<2;j++)leaf.push([x+j*.094,.078*size,z,.087*size,.08*size,.18*size,pr()>.5?0x38886b:0x71a04d,j?1.1:-.84])
 }
 for(let j=0;j<105;j++){
 let z=pr()*32-16,x=pr()*2.45-1.225+Math.sin(z*.27)*.48
 pavers.push([x,.013,z,.096+pr()*.13,.018,.068+pr()*.11,[0xe8c88f,0xeac39b,0xc89667,0xf0cd99][j%4],pr()*3])
 }
 scatter(bloom,'cone');flowers=scatter(petals,'cone');stem=scatter(leaf,'cone');stones=scatter(pavers,'disk')
 groundMat=scene.children.find(q=>q.material?.map===ground)?.material
 for(let j=0;j<6;j++){
 let b=group(fx);butterfly.push(b);for(let side of [-1,1]){
 let wing=group(b);piece(wing,[0xffba36,0x628cd5,0xfe8a96][j%3],side*.09,0,0,.124,.031,.149)
 piece(wing,0xffec99,side*.13,.021,0,.036,.018,.062)
 }
 }
}
function detail(t){
 let s=Math.floor((date()-1)/5)%4
 if(seasonLast!==s){
 seasonLast=s
 if(groundMat)groundMat.color.set([0xfffafa,0xd0fff1,0xfac488,0xd8eaff][s])
 stem.material.color.set([0xfff7cf,0xe4fffa,0xffbc77,0xf3ffff][s])
 flowers.material.color.set([0xffeeee,0xffffee,0xffba92,0xddefff][s])
 }
 for(let [j,m] of butterfly.entries()){
 m.visible=hour()<18&&hour()>6&&S.weather!=='rain'
 let a=t*.29+j*1.05;m.position.set(6*Math.sin(a),1.3+.36*Math.sin(t*2+j),4.9*Math.cos(a)+.33*Math.sin(a*7))
 m.rotation.y=a
 for(let [i,w] of m.children.entries())w.rotation.z=(i?1:-1)*(.63+.61*Math.sin(t*18+j))
 }
}

let feed,mediaSource,bus,air,ambLoop,ambVol,lastBeat=0,beat=0,nextBird=0,silenced=false,prior=0
function recorder(stream,mime){
 initBus()
 let voice=sound&&feed?.stream.getAudioTracks()[0]?.clone()
 if(voice){
 let format=['video/mp4;codecs=avc1.42E01E,mp4a.40.2','video/webm;codecs=vp8,opus'].find(x=>MediaRecorder.isTypeSupported(x))
 if(format){stream.addTrack(voice);try{return new MediaRecorder(stream,{mimeType:format,videoBitsPerSecond:4600000})}catch{stream.removeTrack(voice)}}
 voice.stop()
 }
 return new MediaRecorder(stream,mime?{mimeType:mime,videoBitsPerSecond:4600000}:{})
}
function music(on){
 if(!on){if(bus)bus.gain.value=0;if(ambVol)ambVol.gain.value=0}
 else if(bus)bus.gain.value=.52
}
function initBus(){
 if(bus||!audio)return
 bus=audio.createGain();bus.gain.value=.52;bus.connect(audio.destination)
 try{feed=audio.createMediaStreamDestination();mediaSource=audio.createMediaElementSource(bg);mediaSource.connect(audio.destination);mediaSource.connect(feed);bus.connect(feed)}catch{feed=null}
 let noise=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate),arr=noise.getChannelData(0)
 for(let i=0;i<arr.length;i++)arr[i]=Math.random()*2-1
 air=audio.createBufferSource();air.buffer=noise;air.loop=true
 ambLoop=audio.createBiquadFilter();ambLoop.type='lowpass';ambVol=audio.createGain();ambVol.gain.value=0
 air.connect(ambLoop).connect(ambVol).connect(bus);air.start()
}
function tone(h,l,d,g,a=me,delay=0,type='sine'){
 if(!Number.isFinite(h+l+d+g+delay)||h<=0||l<=0||!audio||!sound||!bus||!g||silenced||document.hidden)return
 let time=audio.currentTime+delay,osc=audio.createOscillator(),amp=audio.createGain(),pan=audio.createStereoPanner?.(),x=a.x-me.x,z=a.z-me.z
 osc.type=type;osc.frequency.setValueAtTime(h,time);osc.frequency.exponentialRampToValueAtTime(l,time+d)
 amp.gain.setValueAtTime(.00001,time);amp.gain.exponentialRampToValueAtTime(max(.0001,g/(1+dist(me,a)*.39)),time+.013);amp.gain.exponentialRampToValueAtTime(.00001,time+d)
 osc.connect(amp)
 if(pan){pan.pan.value=clamp((x*Math.cos(yaw)-z*Math.sin(yaw))*.21,-1,1);amp.connect(pan).connect(bus)}else amp.connect(bus)
 osc.start(time);osc.stop(time+d+.02)
}
function sfx(k,a=me){
 if(!sound||!audio)return;initBus()
 let v=S.town.fx
 if(k==='bell'){tone(830,820,.46,v*.19,a);tone(1244,1244,.65,v*.14,a,.09)}
 if(k==='swish'||k==='pen')tone(640,101,.19,v*.09,a,0,'triangle')
 if(k==='hit'||k==='tap'){tone(175,43,.27,v*.36,a,0,'triangle');tone(86,58,.17,v*.42,a,.035)}
 if(k==='water'||k==='swallow')for(let j=0;j<4;j++)tone(100+j*32,310+j*47,.2,v*.18,a,j*.079)
}
const motifs=[[0,4,7,9],[7,11,12,4],[0,2,5,4],[0,3,7,10],[0,1,3,-5],[12,7,11,6],[0,6,0,7],[0,7,12,16]]
function soundscape(){
 if(!audio||!sound||!state()||document.hidden)return
 initBus()
 let r=state(),t=audio.currentTime,rain=S.weather==='rain',inside=Wild.inside(),dangerous=danger(),fear=r.incident||S.wildlife.incident
 let hush=Fable.muted()||S.grove?.odd?.i===1||fear&&[0,13].includes(fear.i)&&now()-fear.start<2.32
 if(!!hush!==silenced){silenced=!!hush;bus.gain.setTargetAtTime(hush?0:.52,t,.055)}
 Fable.musicLayer(tone,hush);if(!hush){Canopy.score(bus,tone);if(dangerous)Grove.audioLayer(tone)}let vol=S.town.vol,fx=S.town.fx
 bg.volume=clamp(hush?0:vol*(inside?.56:dangerous?.58:.86),0,1)
 let beast=near(me,neighbors().filter(a=>a.job==='포식'||a.raid))
 ambLoop.frequency.setTargetAtTime(rain?inside?570:2400:310,t,.26)
 ambVol.gain.setTargetAtTime(hush?0:(rain?.087:.019)*(inside?.54:1)*fx,t,.15)
 if(t>=nextBird){nextBird=t+rand(2.6,5.1)
 if(!inside&&hour()>5&&hour()<18&&!dangerous){
 let bird={x:me.x+rand(-5,5),z:me.z+1};for(let j=0;j<3;j++)tone(1670+j*83,2300,.124,.045*fx,bird,j*.145)
 }}
 if(t<lastBeat||hush)return
 lastBeat=t+(dangerous?.28:.43);beat++
 let q=closeBy(5)||me,v=motifs[q.id%8],h=196*2**((v[beat%4]+(hour()>18?-3:0))/12)
 if(dangerous&&beat%2===0)tone(h,h*.998,.68,vol*.13,q,0,'triangle')
 if(dangerous&&beat%4===0){tone(h/2,h/2,1.34,vol*.13,me);if(r.ink>40)tone(h*.707,h*.705,1.7,vol*.084)}
 if(dangerous){tone(111,43,.23,.32*fx);tone(85,39,.15,.25*fx,me,.125);tone(197,194,.48,vol*.084,me,.1,'triangle')}
 if(beast&&dist(me,beast)<7)tone(73+beat%3*6,47,.48,.19*fx,beast,0,'triangle')
 for(let a of [me,...neighbors()])if(awake(a)&&dist(a,me)<8){
 if(a.move>0)tone(113+(a.id%7)*29,48,.11,.106*fx,a,0,'triangle')
 if(a.swing>0)tone(230,58,.26,.19*fx,a,0,'triangle')
 if(a.scared>0&&beat%6===0)tone(620,850,.22,.11*fx,a)
 }
}

let buffer=[],lastFrame=0,camZoom=1
function direct(){
 if(!window.MediaRecorder||!HTMLCanvasElement.prototype.captureStream)return hint('이 브라우저는 촬영을 지원하지 않아.')
 state().director=!state().director;buffer=[];lastFrame=0
 hint(state().director?'자동 감독 켜짐 · 최근 네 편을 이 탭에 보관해.':'자동 감독을 껐어.')
}
function capture(){
 soundscape()
 if(!state()?.director||movie||Wild.privateMode()||document.hidden)return
 let t=performance.now();if(t-lastFrame<125)return
 lastFrame=t
 let c=buffer.length>=16?buffer.shift().c:document.createElement('canvas')
 if(c.width!==288){c.width=288;c.height=512}
 let w=min(el.width,el.height*.5625),h=w/.5625
 c.getContext('2d').drawImage(el,(el.width-w)/2,(el.height-h)/2,w,h,0,0,288,512)
 buffer.push({t,c})
}
function reel(title,a){
 let r=state()
 if(r?.director&&Wild.privateMode()){r.queueShot={title,id:a?.id};return}
 if(!r?.director||movie||Wild.privateMode()||S.dead||r.end||document.hidden||panel.open)return
 let t=performance.now()
 if(t-rewind<13000&&rewind)return
 startFilm(title)
 if(!movie)return
 rewind=t;movie.auto=true;movie.before=buffer.slice(-16);buffer=[];movie.actor=a?.id;movie.until=t+15000;movie.initial=folk().length;movie.initialInk=r.ink
 slow=t+2750
}
function shot(g,m,t,w,h){
 let u=t-m.start
 if(m.auto&&u<1600&&m.before.length){let b=m.before[Math.min(m.before.length-1,Math.floor(m.before.length*u/1600))];g.drawImage(b.c,0,0,720,1280);return}
 let x=.5,y=.5
 if(m.auto){
 let a=by(m.actor)||me;if(u>5500&&u<8200)a=near(a,folk().filter(b=>awake(b)&&b!==a))||a;let q=objects.get(a)
 if(q?.visible){
 let v=q.position.clone();v.y+=1.2;v.project(cam)
 if(Math.abs(v.x)<1&&Math.abs(v.y)<1){x=(1+v.x)/2;y=(1-v.y)/2}
 }
 let z=u<5700?1+.42*Math.sin(clamp((u-1600)/4100,0,1)*PI):u>8200?1.17:1
 w/=z;h/=z
 }
 g.drawImage(el,clamp(el.width*x-w/2,0,el.width-w),clamp(el.height*y-h/2,0,el.height-h),w,h,0,0,720,1280)
 if(m.auto&&u>8200&&m.before.length){g.fillStyle='#fff6dc';g.fillRect(31,646,170,296);g.drawImage(m.before[0].c,36,651,160,286)}
}
function caption(m,t){
 if(!m.auto)return ''
 if(t-m.start<1600&&m.before.length)return '조금 전…'
 if(t-m.start>8200)return '이웃 '+m.initial+' → '+folk().length+'명    ·    침식 '+m.initialInk+' → '+state().ink+'%'
 let b=by(m.actor)
 return b?.speech?b.name+'  “'+b.line+'”':''
}

const endings=['평화로운 마을','사자 독재','토끼의 집착','괴물 전멸','푸게의 몸속 문명','물고기 왕국','아내의 지우개','수첩 탈출','마지막 괴물']
const ends=['토끼가 의자를 하나 더 내놨다. “내일 누가 오든 앉을 자리는 있어야지.”','내가 왕이 됐다. 그날부터 아무도 내 앞에서 농담을 하지 않았다.','수첩 구석에 집 하나가 남았다. 문에는 우리 둘의 이름만 적혀 있었다.','포효가 메아리로 돌아왔다. 따라 하며 웃던 녀석들이 하나도 없었다.','푸게가 딸꾹질을 할 때마다 뱃속 마을의 창문이 반짝였다.','왕관을 쓴 곧은털이 외쳤다. “대관식 끝나면 다들 연못으로!”','그림은 지워졌는데 종이를 만져 보니 작은 발자국이 오돌토돌 남아 있었다.','“여보, 나 왔어.” 내 주머니에서 긴 귀가 쏙 올라왔다.','선글라스가 더는 맞지 않았다. 숲에서 제일 무서운 괴물은 나였다.']
function verdict(){
 let r=state(),q=by(1),w=S.wildlife
 if(!folk().length)return 3
 if(r.door)return 7
 if(r.ink>89||r.rewrite)return 6
 if(me.genes?.length>=3)return 8
 let prisoners=S.folk.filter(a=>a.caught===4&&!a.gone).length
 if(w.role==='왕'&&r.policy===2)return 1
 if(awake(q)&&((q.feel?.[3]||0)>67||q.jealous>2))return 2
 if(prisoners>=2||prisoners===1&&r.swallows>=2&&alive(by(4)))return 4
 if(w.flags.filter(f=>f.side===2).length>=3&&w.clans[2].power>=max(...w.clans.map(c=>c.power)))return 5
 return 0
}
function finish(which){
 let r=state();if(r.end)return
 if(movie)stopFilm()
 let n=which?endings.indexOf(which):verdict()
 r.end=Paper.ending({id:n,title:endings[n],line:ends[n]});S.time=min(day*30-.001,S.time)
 save();archive();ending()
}
const archiveKey='duo.r2.lastBook'
function archive(){
 if(!state()?.end)return
 try{localStorage.setItem(archiveKey,JSON.stringify({end:state().end,poems:state().poems,history:state().history.slice(0,10)}))}catch{}
}
function panels(r){
 let rows=r.poems.filter(Boolean),cuts=[]
 for(let j=0;j<rows.length;j+=max(1,Math.ceil(rows.length/6)))cuts.push(rows[j])
 if(!cuts.length)cuts=[{day:1,who:'lion',line:'사각사각. 아내의 연필 소리에 눈을 떴다.'}]
 return cuts.concat(r.end?[{day:30,who:['bun','lion','bun','ghost','crab','cat','ghost','lion','lion'][r.end.id],line:r.end.line}]:[]).map((c,i)=>'<article class="cut"><b>'+c.day+'일</b><img src="'+portraits[max(0,names.indexOf(c.who))]+'"><p>'+safe(c.line)+'</p></article>').join('')
}
function journal(old=false){
 let r=state(),last
 try{last=JSON.parse(localStorage.getItem(archiveKey))}catch{}
 if(old&&last)r=last
 box(old?'지난 숲의 결말 · '+r.end.title:'사자의 그림일기','<div class="comicGrid">'+panels(r)+'</div>',[['만화 저장',()=>saveBook(r)],['자세한 기록',()=>txt('지난 일',r.history.map(c=>c.day+'일　'+c.line))],...(last&&!old?[['지난 결말',()=>journal(true)]]:[])])
}
function saveBook(r){
 let h='<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>괴물의 숲</title><style>body{max-width:600px;margin:auto;background:#f5e6cb;color:#382223;font:18px sans-serif}article{border:3px solid;margin:12px;padding:16px;background:#fff9ed;break-inside:avoid}img{width:120px;vertical-align:middle}p{font-weight:bold}</style><h1>괴물의 숲 · '+safe(r.end?.title||'그림일기')+'</h1>'+panels(r)
 download('괴물의숲-그림일기.html',new Blob([h],{type:'text/html;charset=utf-8'}))
}
function ending(){
 let r=state()
 box('제30일  ·  '+r.end.title,'<div class="comicGrid">'+panels(r)+'</div><p>새 숲을 열면 첫날로 돌아가. 이번 결말은 그림일기에 남아.</p>',[['만화 저장',()=>{saveBook(r);ending()}],['마지막 장면',()=>Paper.play(30,false,r.end)],['다음 숲 · 첫날부터',restart]],false)
}
return {leaveBelly,reel,tone,sfx,initBus,init,recorder,caught,step,record,ink,event,loss,brain,parry,damage,swallow,freeze,paused,pose,world,act,intercept,team,weapon,rate,rollStep,mind,hidden,dialog,preview,hub,battle,people,capture,caption,shot,reel,direct,status,archive,ending,genes,inherit,birth,land,settings:()=>settings(),music,danger,barrier,special,key,betray,verdict}
})()
