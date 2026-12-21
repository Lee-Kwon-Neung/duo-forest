const Wild=(()=>{
const W=()=>S.wildlife,folk=()=>neighbors().filter(a=>!a.visitor&&!a.raid),now=()=>S.time,nearby=(list,r=3)=>{let a=near(me,list);return a&&dist(me,a)<r?a:null}
let room=null,privateScreen=false,paintMode='',pickGod=false,roomGroup,terrain,moon,zone='햇살 마을',zoomBefore=1,camStart=0,region=0
const cards=(title,lines,buttons=[])=>pickText(title,lines,buttons),toast=s=>hint(s)
function init(){
 if(!S.wildlife){
 let ids=[1,2,3,4,5,6,7]
 for(let i=6;i;i--){let j=Math.floor(rand(0,i+1));[ids[i],ids[j]]=[ids[j],ids[i]]}
 let areas=[{id:0,x:0,z:0},...ids.map((id,j)=>{let a=j*TAU/7+.22;return {id,x:Math.round(36*Math.sin(a)),z:Math.round(36*Math.cos(a)),seed:Math.floor(rand(2,10000))}})]
 S.wildlife={areas,clues:[],traps:[],orders:[],curfew:now()+52,meeting:now()+14,flags:[],nextStory:now()+37,draws:[],cases:[],nextMood:now()+6,role:'여행자',fame:0}
 }
 let w=W()
 if(!w.clans)w.clans=['당근 피난처','식량 상단','물고기 왕국','푸딩 교단'].map((name,j)=>({name,chief:j+1,stash:2,color:[0xf67947,0xe7b843,0x58bdba,0xa879cb][j],power:1,peace:0}))
 for(let a of S.folk)prepare(a)
 makeMap()
 if(w.inside){
 let h=S.land.find(h=>h.uid===w.inside&&h.kind==='cottage')
 if(h&&!S.dead&&!S.r2?.belly&&!S.r2?.end)enter(h,true)
 else{delete w.inside;delete w.down}
 }else delete w.down
 ensureFree()
 $('leaveRoom').onclick=()=>exit()
 $('skills').onclick=actions;$('worldmap').onclick=atlas;$('secret').onclick=god;$('casebtn').onclick=cases
}
function step(dt){
 if(!W())init();ensureFree();if(W().carry!=null&&(!holding()||!alive(holding())))delete W().carry
 if(S.dead){if(room)exit(true);return}
 let w=W()
 if(holding()){let b=holding();b.x=me.x;b.z=me.z;b.wait=.4}
 if(w.tree&&!S.land.some(o=>o.x===w.tree.x&&o.z===w.tree.z))wake()
 if(w.hand!=null){let a=by(w.hand);if(!a||!alive(a)||room)delete w.hand;else if(dist(a,me)>1.25)move(a,me.x-a.x,me.z-a.z,5.8,dt)}
 if(w.hand!=null&&by(w.hand)&&dist(me,by(w.hand))>8){let a=by(w.hand);a.x=me.x+1.1;a.z=me.z}
 if(w.sneak||w.tree||w.fake)me.food=max(0,me.food-.04*dt)
 for(let a of S.folk){
  prepare(a)
  if(a.toss){
   let u=min(1,(now()-a.toss.start)/.55)
   let {x,z,dx,dz}=a.toss
   if(!ForestTech.fly(a,u)&&!blocked(x+dx*u,z+dz*u)){a.x=x+dx*u;a.z=z+dz*u}
   if(u>=1){R2.land(a);delete a.toss;a.stun=1;burst(a,0xffd684)}
  }
 }
 for(let trap of w.traps){
  if(trap.used)continue
  let a=near(trap, S.folk.filter(a=>a!==me&&alive(a)&&!a.inside&&!a.visitor&&a.id!==w.hand))
  if(a&&dist(a,trap)<.85){trap.used=true;a.stun=11;a.trapped=now()+11;trace(me,a,'덫');say(a,'앗, 발이 안 빠져!');log(a.name+'이 덫에 걸렸다.')}
 }
 regionStep();politics();mysteryStep(dt);orders();if(room)roomStep(dt)
}
function control(dt){
 if(room){roomMove(dt);return true}
 if(me.rage>now()&&me.cd<=0&&!watch){let b=nearby(folk(),2);if(b){me.swing=.27;me.cd=2;damage(b,8,me)}}
 if(W().fake||W().tree||W().slip>now()){if(!me.food)damage(me,1,null);return true}
 return false
}
function speed(run){return (W().sneak?1.9:holding()?2.6:run?6.45:4.1)*(me.genes.includes('bun')?1.22:1)}
function hidden(a,b){
 if(!W()||b!==me)return false
 return !!(S.grove?.cover||R2.hidden(a)||room||W().fake||W().tree||W().mask===a.side&&W().mask!=null||W().sneak&&dist(a,me)>1.45)
}
function avoid(a,b){return b&&a===me&&hidden(b,me)}
function wall(x,z){return R2.barrier(x,z)|| W()?.draws.some(b=>b.type==='wall'&&Math.abs(x-b.x)<.67&&Math.abs(z-b.z)<.67)}
function hit(a,b,n){
 if(!W())return n
 if(b&&a!==me&&a.id<100000&&b===me){a.grudge=now()+65;remember(a,'사자에게 맞은 뒤 보복할 기회를 노린다.',-3)}
 if(b?.genes?.includes('crab'))n+=5
 if(a.genes?.includes('lion'))n*=.78
 if(a===me&&W().guard>now())n*=.3
 if(b&&a.hp<=n&&a.id<100000)trace(b,a,'습격')
 return n
}
function key(k){
 if(room&&['KeyV','KeyI','KeyB','KeyF','KeyG','KeyT','KeyM','KeyR'].includes(k)){roomMenu();return true}
 if(room&&k==='Escape'){exit();return true}
 if(k==='KeyR'){actions();return true}
 if(k==='KeyM'){atlas();return true}
 if(k==='KeyC'){crouch();return true}
 if(k==='KeyG'){push();return true}
 if(k==='KeyT'){hold();return true}
 if(k==='Escape'&&paintMode){finishPaint();return true}
 return false
}
function intercept(power){if(room){if(power)exit();else shove();return true}if(W().tree||W().fake){wake();return true}if(holding()&&!power){throwThing();return true}return false}
function wake(){let t=W().tree;if(t)Object.assign(me,{x:t.prevX,z:t.prevZ});delete W().tree;W().fake=false;W().sneak=false;auto=null}
function crouch(){if(room)return;W().sneak=!W().sneak;toast(W().sneak?'발소리를 죽였다. 가까이 가면 들킨다.':'다시 걸을 수 있다.')}
function holding(){return W()?.carry==null?null:by(W().carry)}
function hold(){
 if(room)return roomAction()
 if(holding()){throwThing();return}
 let a=nearby(S.folk.filter(a=>alive(a)&&!a.inside&&a!==me&&!a.boss&&!a.visitor),2.75)
 if(!a)return toast('옆에 있는 주민이나 들토끼를 들어 봐.')
 if(a.trust<10&&a.hp>45&&!a.stun&&a.id<100000)return toast('몸부림이 심해. 먼저 포효로 기절시키거나 친해져야 해.')
 W().carry=a.id;a.wait=1;delete W().hand;toast(a.name+' 업기 · 공격으로 던지기')
}
function throwThing(drop=false){
 let a=holding();if(!a)return
 delete W().carry;a.x=me.x;a.z=me.z
 if(drop){a.hp=min(75,a.hp+15);a.trust+=4;return}
 a.toss={x:me.x,z:me.z,dx:3.8*Math.sin(me.dir),dz:3.8*Math.cos(me.dir),start:now()};a.trust-=5;a.stun=.81;me.swing=.31
}
function push(){
 if(room)return shove()
 let a=nearby(S.folk.filter(a=>a!==me&&alive(a)&&!a.inside))
 if(!a)return toast('밀 대상에게 다가가 봐.')
 let d=max(.1,dist(me,a));a.toss={start:now(),x:a.x,z:a.z,dx:(a.x-me.x)*2.1/d,dz:(a.z-me.z)*2.1/d};a.stun=.7;me.swing=.28;a.trust-=3
}
function link(a){if(a.trust<12)return toast('사과를 나눠 주고 다시 물어보자.');W().hand=a.id;a.party=true;memory(a,'겁이 날 때 손을 잡아 줬다.',6);say(a,'손 놓지 마.')}
function actions(){if(R2.special())return;
 if(room)return roomMenu()
 if(S.dead)return funeral()
 const w=W()
 cards('사자의 행동',[zone+' · '+w.role,'가까운 대상을 향해 행동해. R 행동  /  C 살금살금  /  G 밀기  /  T 들기'],[
 ['숲의 생활',R2.hub],['전투 · 생존',R2.battle],['주민 감정',R2.people],[w.sneak?'일어서기':'살금살금',crouch],['밀치기',push],[holding()?'내려주고 돌보기':'들기 · 업기',()=>holding()?throwThing(true):hold()],
 ...(holding()?[['던지기',()=>throwThing()]]:[]),
 [w.fake?'일어나기':'죽은 척',()=>{wake();w.fake=true;toast('숨을 참았다. 행동 버튼으로 일어나기.')}],
 [w.tree?'내려오기':'나무 타기',()=>{if(w.tree)return wake();let t=nearby(S.land.filter(a=>a.kind==='oak'||a.kind==='pine'),4);if(!t)return hint('나무 옆에서 시도해 봐.');w.tree={x:t.x,z:t.z,prevX:me.x,prevZ:me.z};me.x=t.x;me.z=t.z}],
 [w.hand!=null?'손 놓기':'손잡기',()=>{if(w.hand!=null){if(by(w.hand))by(w.hand).party=false;delete w.hand;return}let a=nearby(folk());a?link(a):hint('친구 곁으로 가 봐.')}],
 ['변장',()=>cards('어느 편인 척할까?',['같은 색의 주민은 공격하지 않아.'],[...w.clans.map((c,i)=>[c.name,()=>w.mask=i]),['벗기',()=>delete w.mask]])],
 ['덫 놓기 · 나무 1',()=>{if(!S.wood)return hint('나무가 필요해.');S.wood--;w.traps=w.traps.filter(q=>!q.used);w.traps.push({x:me.x,z:me.z});hint('이 자리에 덫을 놓았다.')}],
 ['방어 자세',()=>{w.guard=now()+6;me.swing=.45}],['가까운 집 들어가기',()=>{let h=nearby(S.land.filter(o=>o.kind==='cottage'),5);h?enter(h):toast('현관에 가까이 가 줘.')}],
 ['잠깐 자기',sleep],['사건 조사',cases],['세력과 영토',factions],['내 몸의 변화',()=>profile(me)],['탐험 지도',atlas]])
}
function act(){
 if(watch)return false
 if(room){roomAction();return true}
 if(W().tree||W().fake){wake();return true}
 let clue=nearby(W().clues.filter(a=>!a.read),1.92)
 if(clue){inspectClue(clue);return true}
 let target=nearby(W().areas.slice(1),3)
 if(target){discover(target);return true}
 let obj=getTarget()
 if(obj?.kind==='cottage'){enter(obj);return true}
 if(obj?.trapped>now()){obj.stun=0;obj.trapped=0;memory(obj,'덫을 풀어 줬다.',16);say(obj,'살았다!');return true}
 return false
}
function refresh(){}
function status(){
 if(!W())return
 let w=W(),e=$('casebtn'),a=$('action'),label=''
 $('wildnote').textContent=room?(room.down?'비밀 지하실':(room.loft?'별빛 다락방':room.title)):[region?zone:'',w.fake?'숨 참는 중':w.tree?'나무 위':w.sneak?'살금살금':holding()?'업은 친구 · '+holding().name:w.mask!=null?'변장 · '+w.clans[w.mask]?.name:'',paintMode?'그리기 · '+paintMode:''].filter(Boolean).join('  /  ')
 if(room){$('tags').hidden=true;label=roomLabel()}else if(watch)label='다음 주민'
 else if(w.fake||w.tree)label='일어나기'
 else if(nearby(w.clues.filter(a=>!a.read),1.92))label='단서'
 else if(nearby(w.areas.slice(1),3))label='탐험'
 if(label){a.textContent=label;$('hint').textContent=''}
 e.hidden=!!sceneBeat||!!room||(!w.incident&&!paintMode)
 e.textContent=paintMode?'그리기 끝':w.incident?'! '+odd[w.incident.i]+'　›':''
 e.onclick=paintMode?finishPaint:cases
 $('hit').textContent=room?'밀기':holding()?'던지기':'공격';$('roar').textContent=room?'나가기':roarCD>0?Math.ceil(roarCD)+'초':'포효'
 if(room){$('roar').hidden=$('hit').hidden=false;$('hit').onclick=shove;$('roar').onclick=()=>exit()}else{$('hit').onclick=()=>strike(false);$('roar').onclick=()=>strike(true)}
}

const motives=['끝까지 살아서 집으로 돌아가기','사자와 둘도 없는 친구가 되기','식량을 혼자 차지하기','물고기 왕국을 넓히기','사랑받는 척하며 몰래 포식하기','외딴 곳으로 주민을 데려가기','일하지 않고 원조받기']
function prepare(a){
 if(!a.genes)a.genes=[]
 if(a.ambition)return
 a.persona=a.id;a.ambition=motives[a.id]||pick(['세력의 대표 되기','안전한 보금자리 마련','친구를 모아 독립하기'])
 a.drive=0;a.planAt=now()+rand(7,19);a.side=a.id===0?-1:a.id<=4?a.id-1:a.id===5?3:a.id===6?1:a.id%4
}
function remember(a,line,v){memory(a,line,v);a.lastThought=line;a.love=v>0?now()+2:0}
function theft(a,b){Fable.incident(a,"도둑",b);R2.betray(a,b);remember(b,a.name+'에게 사과를 빼앗겼다.',-2);trace(a,b,'절도');a.drive+=2}
function profile(a){if(a!==me&&R2.mind(a))return;
 prepare(a)
 let team=W().clans[a.side]
 cards(a.name+'의 속마음',[a.ambition,'목표 진행 '+a.drive+' / 10　'+(team?.name||'무소속'),a.job+' · '+(a.grudge>now()?'복수를 준비 중':a.work||'산책 중'),'몸의 변화 · '+(a.genes.map(g=>labels[names.indexOf(g)]||g).join(' + ')||'없음'),a.genes.length>=3?'폭주 중 · 포식 본능이 강해졌다.':'',...a.mem],a===me?[['세력 선택',factions]]:[['말 걸기',()=>talk(a)],['근처로 이동',()=>walkTo(a)],['관찰',()=>{watch=true;watchId=a.id}]])
}
function consume(b,a){
 if(!b||b===a||a.visitor||a.raid||b.id>=100000)return
 Grove.absorb(b,a);prepare(b);let g=a.kind
 if(a.caught!=null)R2.caught(a,b);if(!b.genes.includes(g))b.genes.push(g)
 b.drive+=3;b.eating=now()+2
 if(g==='pig')b.bag+=2
 if(g==='dog')b.trust+=3
 if(g==='cat')W().clans[b.side]?.stash!=null&&(W().clans[b.side].stash+=3)
 if(g==='fruit')b.food=min(100,b.food+24)
 if(g==='bun')b.wait=0
 if(b.genes.length>=3){b.job='포식';b.rage=now()+32;b.mad=16;b.food=0}
 log(b.name+'에게 '+a.name+'의 특징이 돋아났다.',false)
}
function think(a,dt){
 if(a.toss||a.id===W().carry)return true
 if(a.id>=100000||a.visitor||a.raid||sceneBeat?.featured)return false
 if(a.jury>now()){move(a,2-a.x,2-a.z,2,dt);return true}
 if(a.id===W().hand){a.dir=me.dir;a.work='손잡기';return true}
 if(W().incident?.i===0&&now()-W().incident.start<8){a.dir=Math.atan2(me.x-a.x,me.z-a.z);a.work='…';return true}
 if(a.outpost&&!a.party&&!a.mad&&!a.secretJob&&a.food>20){
 let c=W().areas.find(q=>q.id===a.outpost)
 if(dist(c,a)>5){move(a,c.x-a.x,c.z-a.z,1.87,dt);return true}
 }
 if(a.secretJob&&now()>=a.secretJob.at){
 let j=a.secretJob;a.secretJob=null
 if(j.k===0&&me.bag){me.bag--;a.bag++;theft(a,me)}
 else if(j.k===1){a.party=true;a.role='경비';a.trust+=24}
 else {a.mad=18;a.party=false;trace(a,me,'밀명')}
 say(a,'내가 한 건… 비밀이야.');return false
 }
 if(a.dig>now()){a.work='무덤 파기';return true}
 if(a.rage>now()){a.mad=max(2,a.mad);a.food=min(a.food,30)}
 if(a.genes.includes('dog')&&a.hurt>0){a.scared=4}
 if(a.genes.includes('bun')&&a.move>0&&a.dest&&!blocked(a.x+Math.sin(a.dir)*dt*.38,a.z+Math.cos(a.dir)*dt*.38)){a.x+=Math.sin(a.dir)*dt*.38;a.z+=Math.cos(a.dir)*dt*.38}
 if(a.grudge>now()&&!a.mad&&a.trust<0&&!hidden(a,me)&&dist(a,me)<5){a.mad=6;a.grudge=0;say(a,'지난번 일, 아직 안 끝났어.')}
 if(a.mad>0||a.food<22||a.party||a.rival!=null||a.playAt>now())return false
 if(a.intent){
  let i=a.intent,b=by(i.id)
  if(!b||!alive(b)||i.until<now()||b.inside||b===me&&hidden(a,b)){delete a.intent;return false}
  a.work=i.label
  if(dist(a,b)>1.71){ForestTech.seek(a,b,1.94,dt);return true}
  switch(a.persona??a.id){
   case 1: if(a.bag&&me.food<60){a.bag--;recover(me)}a.trust+=4;say(a,'오늘은 나랑 걸을래?');break
   case 2: if(b.bag){a.bag++;b.bag--;theft(a,b);say(a,'어? 이거 내 거 아니었나?');if(b!==me)b.rival=a.id}break
   case 3: if(!b.party&&b.id>4){b.side=2;a.ally=b.id;remember(b,'곧은털에게 클럽 가입을 권유받았다.',2);say(a,'첫 달만 무료야.')}else a.bag++;break
   case 4: if(a.drive>2&&b!==me&&!b.party){b.caught=a.id;b.inside=9999;trace(a,b,'포식');a.eating=now()+3;a.genes.includes(b.kind)||consume(a,b);say(a,'여기 아무도 없었는데?')}else {b.bag++;say(a,'간식 줄까?')}break
   case 5: if(b!==me&&!b.party){b.dest={x:-15,z:16};b.until=now()+22;a.dest={...b.dest};a.until=b.until;trace(a,b,'과일 껍질');say(a,'우리만 아는 곳이야.')}break
   case 6: if(b.bag>0){a.bag++;b.bag--;say(a,'앞이 안 보여서… 저 빨간 사과 좀.')}break
   default: a.ally=b.id;remember(a,b.name+'과 함께 순찰했다.',3)
  }
  a.drive++;a.wait=1.4;a.work='';delete a.intent;return true
 }
 if(a.planAt<now()&&(!a.role||a.role==='자율')){
  a.planAt=now()+rand(18,36)
  let b=(a.persona??a.id)===1?me:near(a,residents().filter(b=>a!==b&&alive(b)&&!b.inside&&(a.id!==3||b.id>4)&&(![4,5].includes(a.id)||b!==me)))
  if(b&&dist(a,b)<20)a.intent={id:b.id,until:now()+11,label:['','친구 찾기','비상식량 모으기','회원 모집','간식 나눔','비밀 소풍','원조 요청'][a.id]||'순찰'}
 }
 return false
}
function politics(){
 let w=W();if(now()<w.meeting)return
 w.meeting=now()+24
 for(let [i,c] of w.clans.entries()){
 let members=folk().filter(a=>a.side===i),chief=by(c.chief)
 if(!chief||!alive(chief)||chief.side!==i){chief=members[0];if(!chief)continue;c.chief=chief.id}
 let tax=members.find(a=>a!==chief&&a.bag>1)
 if(tax){tax.bag--;c.stash++;remember(tax,c.name+'에 사과 한 개를 세금으로 냈다.',-1)}
 c.power=members.length+Math.floor(c.stash/2)
 let owns=w.flags.filter(f=>f.side===i)
 if(owns.length<3&&c.stash>=2){
 let u=owns.length,a=i*PI/2+.3,r=10+u*4
 let f={x:r*Math.cos(a),z:r*Math.sin(a),side:i}
 if(!blocked(f.x,f.z)){w.flags.push(f);c.stash-=1;log(c.name+'의 깃발이 섰다.',false)}
 }
 if(w.war?.until>now()&&w.war.sides.includes(i)){
  let enemy=folk().find(a=>a.side!==i&&w.war.sides.includes(a.side))
  if(enemy)for(let a of members){a.rival=enemy.id;a.battle=true;a.wait=0;delete a.intent}
 }
 }
 for(let a of folk()){
 if(a.drive>=10){a.drive=0;let c=w.clans[a.side];if(c){c.stash+=3;c.chief=a.id}a.trust+=12;remember(a,'오랜 소원을 이뤘다. 이제 동료들을 지키고 싶다.',6);a.ambition='동료를 이끌고 마을을 지키기';note(a.name+'의 소원이 이루어졌다.')}
 }
 if(w.war&&now()>=w.war.until)peace()
 else if(!w.war&&date()>1&&Math.random()<.21)war(1,2)
}
function war(x,y){R2.ink(6);
 let w=W();w.war={sides:[x,y],until:now()+44};w.meeting=now();note(w.clans[x].name+'과 '+w.clans[y].name+'의 영토 전쟁!')
}
function peace(){
 let w=W(),battle=w.war;if(!battle)return
 let [win,lose]=battle.sides.sort((x,y)=>w.clans[y].power-w.clans[x].power)
 let f=w.flags.find(q=>q.side===lose);if(f)f.side=win
 for(let a of S.folk)if(a.battle){delete a.rival;delete a.battle}
 note(w.clans[win].name+'이 우세한 가운데 휴전했다.');w.war=null
}
function factions(old){if(typeof old!=='function')old=null;
 let w=W()
 cards('세력과 영토',[w.role+' · '+(w.clans[me.side]?.name||'무소속'),...w.clans.map((c,i)=>c.name+' · 대표 '+(by(c.chief)?.name||'공석')+'\n영토 '+w.flags.filter(q=>q.side===i).length+'　창고 '+c.stash+'　세력 '+c.power),w.war?'전쟁 중':'휴전 중'],[
 ...w.clans.map((c,i)=>[c.name+' 가입',()=>{me.side=i;w.role='용병';note(c.name+'의 용병이 됐다.')}]),
 ['대표 도전',()=>{if(me.side<0||S.town.nuts<5)return hint('세력 가입과 도토리 다섯 알이 필요해.');S.town.nuts-=5;w.role='왕';w.clans[me.side].chief=0;note('왕관을 썼다.')}],
 ...(old?[['마을 선거와 집회',old]]:[]),['탈퇴 · 무법자',()=>{me.side=-1;w.role='무법자'}],
 [w.war?'휴전 중재':'전쟁 선포',()=>w.war?peace():war(max(0,me.side),(max(0,me.side)+1)%4)]])
}

const areas=['햇살 마을','속삭이는 숲','푸딩 늪지','물고기 왕국','버려진 놀이터','지하 동굴','지워진 마을','수첩 바깥']
const colors=[0x99ce63,0x52a586,0xe99972,0x47bcca,0xe6b773,0x737598,0xb2b1a4,0xf1e3cb]
const rewards=['','나뭇가지 네 개','호박 푸딩 · 체력 회복','은빛 물고기 세 마리','그네 밑 도토리 네 알','수정 방패 45초','포식 변이 정화','수첩에서 새 주민 소환']
const cube=new T.BoxGeometry(),ball=new T.SphereGeometry(1,12,8),cone=new T.ConeGeometry(1,1,8),disk=new T.CylinderGeometry(1,1,1,32),mats=new Map()
function group(g,x=0,y=0,z=0){let a=new T.Group();g.add(a);a.position.set(x,y,z);return a}
function tile(g,c,x,y,z,w,h,d,k=cube){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.89}))
 let a=new T.Mesh(k,mats.get(c));g.add(a);a.position.set(x,y,z);a.scale.set(w,h,d);return a
}
function makeMap(){
 if(terrain)scene.remove(terrain)
 terrain=group(scene);terrain.pads=[]
 tile(terrain,0x9ec06e,0,-.17,0,112,.26,112)
 for(let a of W().areas.slice(1)){
 let g=group(terrain,a.x,Canopy.h(a),a.z),i=a.id,c=colors[i]
 terrain.pads.push([g,a])
 tile(g,c,0,-.04,0,12,.09,12,disk)
 tile(g,i===7?0xffffff:0xe6c98c,0,.011,0,3,.02,3,disk)
 for(let j=0;j<17;j++){
 let r=6+Math.sin(a.seed+j)*2.2,x=r*Math.sin(2.4*j),z=r*Math.cos(2.4*j)
 let b=group(g,x,0,z),h=1.4+.68*Math.cos(j+a.seed)
 if(j%3===0||z>2&&Math.abs(x)<2){tile(b,0xffefcf,0,.1,0,.33,.22,.34,ball);continue}
 if(i===1){tile(b,0x68402f,0,.8,0,.24,1.6,.24);tile(b,0x246859,0,1.6,0,1,h,1,ball);tile(b,0xffdf98,0,1.6,.93,.26,.1,.1,ball)}
 if(i===2){tile(b,0xffd57c,0,h/2,0,.85,h,.85,disk);tile(b,0xac482b,0,h,0,.88,.16,.88,disk);tile(b,0xee4547,0,h+.24,0,.2,.24,.2,ball)}
 if(i===3){tile(b,0x26628c,0,.55,0,.15,1,.15);tile(b,0xffca70,0,1,0,.68,.39,.3,ball);tile(b,0xd45745,-.64,1,0,.35,.51,.32,cone).rotation.z=-1.57;tile(b,0x352827,.36,1.1,.22,.07,.07,.07,ball)}
 if(i===4){for(let x of [-1,1])tile(b,0xb34e36,x,h/2,0,.13,h,.14);tile(b,0x653e3d,0,h,0,2.2,.15,.17);for(let x of [-.42,.42])tile(b,0x493638,x,h*.65,0,.05,h*.7,.05);b.swing=tile(b,0x579692,0,h*.3,0,1,.11,.49)}
 if(i===5){tile(b,0x474162,0,h*.66,0,1,h*2.5,1,cone);tile(b,0x94eeee,.6,.47,.4,.32,1.35,.34,cone)}
 if(i===6){tile(b,0xd6d4bc,0,.7,0,1.9,1.4,1.5);tile(b,0x777883,0,1.8,0,1.56,1,1.4,cone);tile(b,0x39323e,0,.6,.76,.57,1.23,.11)}
 if(i===7){tile(b,j%2?0xea5779:0x528ba4,0,h,0,.29,h*2,.29,disk);tile(b,0xe8b777,0,h*2+.31,0,.29,.66,.29,cone);tile(b,0x2e253c,0,h*2+.66,0,.12,.25,.12,cone)}
 }
 let beacon=group(g);g.beacon=beacon
 tile(beacon,0xfff4c3,0,0,0,.38,.38,.38).rotation.z=PI/4
 }
}
function regionStep(){
 let a=near(me,W().areas)
 let n=dist(a,me)<12?a.id:0
 if(region!==n){if(region===5)S.weather='sun';region=n;zone=areas[n];if(!room)toast(zone)}
 if(!n||room)return
 if(n===2&&!(W().guard>now()))me.food=max(0,me.food-.002)
 if(n===5)S.weather='fog'
 if(!a.met||a.met<now()){
 a.met=now()+day
 if([1,3,4,6].includes(n)&&!folk().some(q=>q.outpost===n)){
 let q=spawn(({1:7,3:3,4:1,6:9})[n],{name:({1:'속삭임지기',3:'비늘 상인',4:'그네지기',6:'지워진 이웃'})[n]})
 q.x=a.x+2;q.z=a.z-1;q.outpost=n
 say(q,({1:'발밑의 흔적도 따라가 봐.',3:'비늘 하나면 우리 왕국의 손님이지.',4:'누가 방금 그네 밀었어?',6:'나도 이름이 있었는데.'})[n])
 }
 }
}
function discover(a){
 if(a.ready>now())return hint('내일 다시 오자.')
 a.ready=now()+day
 switch(a.id){case 1:S.wood+=4;break;case 2:me.hp=100;me.food=100;break;case 3:S.fish+=3;break;case 4:S.town.nuts+=4;break;case 5:W().guard=now()+45;break;case 6:me.genes=[];me.rage=me.mad=0;me.job='';break;case 7:spawn(pick([1,2,3,4,5,6,7]));break}
 burst(me,colors[a.id]);note(rewards[a.id])
}
function atlas(old){if(typeof old!=='function')old=null;
 if(room)return roomMenu()
 cards('탐험 지도',[zone+'　·　이동할 곳을 골라 봐. 중심의 보석에 다가가면 하루마다 보상을 얻어.',...W().areas.slice(1).map(a=>areas[a.id]+' · '+rewards[a.id])],W().areas.map(a=>[areas[a.id]+(a.ready>now()?' ✓':''),()=>{
 wake();watch=false;let x=a.x,z=a.z+2
 if(blocked(x,z)){let p=vacant()||{x:0,z:1};if(!a.id){x=p.x;z=p.z}else return hint('길이 막혔어.')}
 me.x=x;me.z=z;auto=null;regionStep();burst(me,colors[a.id])
 }]).concat([['세력과 영토',factions],...(old?[['마을 상세 지도',old]]:[])]))
}
function enter(h,restored=false){
 if(room){buildRoom();return}
 if(!h||h.kind!=='cottage'||!S.land.includes(h)||S.dead||S.r2?.belly||S.r2?.end)return
 if(!restored&&dist(h,me)>5){walkTo(h);return hint('현관에 도착하면 다시 들어가 줘.')}
 if(holding())throwThing(true)
 wake();reset();watch=false;if(placing!=null)stopPlace()
 if(S.r2)delete S.r2.roll
 h.open=1;h.uid??='home'+h.owner+'_'+h.x+'_'+h.z
 const defaults=[{n:'침대',x:-2.45,z:-1.65},{n:'냉장고',x:2.6,z:-2.2},{n:'지하실',x:0,z:-2.75},{n:'탁자',x:1.65,z:.55},{n:'현관',x:0,z:3.15}]
 if(!Array.isArray(h.layout)||h.layout.length!==defaults.length||defaults.some((q,i)=>h.layout[i]?.n!==q.n||!Number.isFinite(h.layout[i].x+h.layout[i].z)))h.layout=defaults
 else if(!layoutOK(h.layout)){
 for(let i=0;i<h.layout.length;i++)if(furnishings.has(h.layout[i].n)&&Math.abs(h.layout[i].x)<1.48&&h.layout[i].z>-.2)h.layout[i]=defaults[i]
 if(!layoutOK(h.layout)||h.layout.some((q,i)=>h.layout.some((b,j)=>j!==i&&dist(q,b)<1.55)))h.layout=defaults
 }
 room={h,x:0,z:1.1,title:(by(h.owner)?.name||'빈집')+'의 집',down:!!W().down};W().inside=h.uid
 $('event').textContent='';$('tags').hidden=true;document.body.classList.add('indoors');buildRoom();placeIndoor(1.1);if(!restored)save()
}
function exit(silent=false){
 if(!room)return
 let h=room.h;h.open=1;if(roomGroup)scene.remove(roomGroup);room=null;roomGroup=null;delete W().inside;delete W().down;reset()
 watch=false;me.inside=0;me.caught=null
 if(S.r2)delete S.r2.roll
 landOutside(h);focus.set(me.x,.83,me.z)
 $('tags').hidden=false;document.body.classList.remove('indoors')
 if(!silent){hud();save()}
}
function buildRoom(){
 if(roomGroup)scene.remove(roomGroup)
 let g=roomGroup=group(scene,0,60,0),dark=room.down,h=room.h
 tile(g,0x493537,0,-.32,0,8.75,.53,7.88)
 for(let x of [-3.9,-1.4,1.4,3.9])tile(g,0x754739,x,1.6,-3.6,.19,3.34,.24)
 for(let y of [.3,3.1])tile(g,0x774338,0,y,-3.61,8.64,.17,.22)
 for(let x of [-1.21,1.21]){tile(g,0xb84240,x,1.94,-3.4,.35,1.94,.18,ball);tile(g,0xffb451,x,1.73,-3.26,.37,.13,.07)}
 g.watcher=group(g,0,1.95,-3.29)
 tile(g.watcher,0x39293b,0,0,0,.55,.58,.26,ball)
 for(let x of [-.21,.21])tile(g.watcher,0xffedb0,x,0,.24,.088,.127,.037,ball)
 tile(g,0x8a513a,0,1.03,-3.44,2.8,.12,.43)
 for(let j=0;j<16;j++)tile(g,0xffde97,1.76*Math.cos(j*PI/8),.028,1.38*Math.sin(j*PI/8),.094,.018,.1,ball)

 if(!dark){tile(g,0x794329,-2.66,1.96,-3.49,1.8,.13,.48)
 for(let j=0;j<6;j++)tile(g,[0x528888,0xd56b52,0xe7ac3d][j%3],-3.23+j*.23,2.29,-3.4,.2,.46+j%3*.08,.32)
 tile(g,0x9a563a,3,.34,2,.38,.64,.38,disk)
 for(let j=0;j<6;j++){let r=j*1.05;tile(g,0x528652,3+.27*Math.cos(r),.97,2+.27*Math.sin(r),.23,.5,.22,ball).rotation.z=-Math.cos(r)*.64}
 }
 room.list=room.loft?[{n:'현관',x:0,z:3},{n:'상자',x:-2.4,z:-1.7},{n:'침대',x:2.4,z:-1.7}]:dark?[{n:'위층',x:0,z:3},{n:'상자',x:-1.4,z:-1.6}]:h.layout
 for(let j=-4;j<=4;j++)tile(g,dark?0x514659:j%2?0xe7bc89:0xd9a16d,0,-.07,j*.85,8.45,.14,.83)
 tile(g,dark?0x372e42:0x98c8ba,0,1.54,-3.81,8.64,3.1,.19)
 for(let x of [-4.17,4.17])tile(g,0x9f5e45,x,.52,0,.18,1.04,7.68)
 tile(g,dark?0x623c65:0xd3624d,0,.01,0,2,.018,1.58,disk)
 tile(g,dark?0x261d2e:0xffe59d,0,1.92,-3.67,2.12,1.44,.14)
 for(let x of [-1,0,1])tile(g,0x774537,x,1.92,-3.54,.11,1.56,.12)
 for(let p of room.list){
 let b=group(g,p.x,0,p.z);b.rotation.y=(p.turn||0)*PI/2
 if(p.n==='침대'){tile(b,0x723831,0,.27,0,1.8,.54,2.65);tile(b,h.items?.includes(0)?0xf2939c:0x5fa4ab,0,.59,0,1.83,.26,2.52);tile(b,0xfff4dc,0,.81,-.77,.72,.2,.44,ball)}
 else if(p.n==='냉장고'){tile(b,0xffefcd,0,1,0,1.2,2,1);tile(b,0x96614e,0,1.38,.51,1.2,.06,.06);g.door=group(b,.56,0,.52);tile(g.door,0xffebbb,-.56,1,0,1.16,1.95,.08);tile(g.door,0xa46644,-.99,1,.08,.09,.48,.08)}
 else if(p.n==='탁자'||p.n==='상자'){tile(b,0x814735,0,.39,0,1.25,.78,1);tile(b,0xe6ac67,0,.81,0,1.48,.13,1.18);if(h.items?.includes(1)){tile(b,0x50a89a,0,1,0,.18,.27,.18,ball);tile(b,0xff9ead,0,1.31,0,.24,.2,.24,ball)}}
 else {tile(b,0x58372f,0,.04,0,1.46,.07,1.1);for(let j=-1;j<=1;j++)tile(b,0xe7ae63,0,.09,j*.32,1.2,.04,.12)}
 }
 Canopy.furnish(g,room)
 if(room.guest&&by(room.guest)&&!room.down){g.guest=rig(by(room.guest).kind);g.guest.scale.setScalar(.77);g.add(g.guest)}
 if(!room.loft&&h.items?.includes(3)){let p=h.layout[3];tile(g,0xffe7c8,p.x,.895,p.z,.54,.04,.33,disk);for(let j=-1;j<2;j++)tile(g,0xc6382a,p.x+j*.22,1.04,p.z,.134,.15,.133,ball)}
 if(h.items?.includes(2))tile(g,0xffdf80,2,2.46,-3.45,.44,.45,.32,ball)
 if(h.items?.includes(4))tile(g,0xd37053,-2,2,-3.45,1,1,.19)
}
function closest(){return nearbyRoom(1.86)}
function nearbyRoom(r){let p=near(room,room.list);return p&&dist(room,p)<r?p:null}
function roomLabel(){return room.loft&&closest()?.n==='현관'?'1층':closest()?.n||'실내'}
// Keep indoor movement independent from the avatar's outdoor position.
const furnishings=new Set(['침대','냉장고','탁자','상자'])
function allowed(list,x,z){
 if(!Number.isFinite(x+z)||Math.abs(x)>3.6||z< -3.2||z>3.27)return false
 return !list.some(q=>furnishings.has(q.n)&&Math.hypot(x-q.x,z-q.z)<(q.n==='침대'?1.18:.91))
}
function layoutOK(list){
 if(!allowed(list,0,1.1)||!allowed(list,0,1.4))return false
 for(let z=1;z<3.26;z+=.15)for(let x of [-.29,0,.29])if(!allowed(list,x,z))return false
 return true
}
function landOutside(h,manual=false){
 let origin=h&&Number.isFinite(h.x+h.z)?h:me
 if(!Number.isFinite(origin.x+origin.z))origin={x:0,z:1}
 function hasPath(x,z){
 if(blocked(x,z))return false
 // Require space for the next few steps, not just the player's centre.
 for(let [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[.707,.707],[-.707,.707],[.707,-.707],[-.707,-.707]]){
 let i=1;for(;i<=7;i++)if(blocked(x+i*.28*dx,z+i*.28*dz))break
 if(i===8)return true
 }
 return false
 }
 function settle(x,z){
 if(!hasPath(x,z))return false
 me.x=x;me.z=z;me.move=0;me.dir=0;auto=null
 return true
 }
 if(h&&settle(origin.x,origin.z+2.45))return true
 for(let len=h?2.25:manual?2:.45;len<=9;len+=.45){
 for(let i=0;i<24;i++){
 let th=(i%2?1:-1)*Math.ceil(i/2)*TAU/24
 if(settle(origin.x+len*Math.sin(th),origin.z+len*Math.cos(th)))return true
 }
 }
 for(let radius=0;radius<48;radius+=1.5)for(let j=0;j<32;j++){
 if(settle(radius*Math.sin(TAU*j/32),1+radius*Math.cos(TAU*j/32)))return true
 }
 return false
}
function recoverPosition(){
 if(S.dead||S.r2?.belly||S.r2?.end)return
 if(room)return exit()
 reset();watch=false;wake();delete W().slip;delete S.r2.roll;delete S.r2.coverUntil
 me.inside=0;me.caught=null;me.gone=false
 if(landOutside(null,true)){focus.set(me.x,.83,me.z);hint('가까운 빈 곳으로 이동했어.');save()}
 else hint('빈 곳을 찾지 못했어. 지도에서 다른 지역을 골라 줘.')
}
function ensureFree(){
 if(!W()||room||W().tree||S.dead||S.r2?.belly||S.r2?.end)return
 if(me.caught||me.inside||me.gone){me.inside=0;me.caught=null;me.gone=false}
 if(!Number.isFinite(me.x+me.z)||blocked(me.x,me.z)){if(landOutside(null)){reset();focus.set(me.x,.83,me.z)}}
}
function placeIndoor(z){
 room.x=0;room.z=z;room.dest=null;room.route=null;me.move=0
 if(allowed(room.list,0,z))return
 for(let j=0;j<=32;j++)for(let i=0;i<=36;i++){
 let x=.2*(i-18),v=(16-j)*.2;if(allowed(room.list,x,v)){room.x=x;room.z=v;return}
 }
}
// Small four-way navigation grid. Choose the nearest reachable point to a tap.
function pathInRoom(dest){
 const step=.22, start={x:room.x,z:room.z,i:0,j:0},queue=[start],seen=new Set([0])
 let best=start
 for(let k=0;k<queue.length;k++){
 let a=queue[k]
 if(dist(a,dest)<dist(best,dest))best=a
 if(dist(best,dest)<.14)break
 for(let [dx,dz] of [[0,1],[1,0],[0,-1],[-1,0]]){
 let i=a.i+dx,j=a.j+dz,key=i*100+j
 if(seen.has(key))continue
 seen.add(key)
 let x=start.x+i*step,z=start.z+j*step
 if(allowed(room.list,x,z)&&allowed(room.list,(x+a.x)/2,(z+a.z)/2))queue.push({i,j,x,z,prev:a})
 }
 }
 let path=[]
 while(best.prev){path.push({x:best.x,z:best.z});best=best.prev}
 return path.reverse()
}
function roomMove(dt){if(keys.size||stickX||stickY||room.dest)room.sit=0;
 let x=stickX+keys.has('KeyD')-keys.has('KeyA'),z=stickY+keys.has('KeyS')-keys.has('KeyW')
 if(!allowed(room.list,room.x,room.z))placeIndoor(1.1)
 let manual=Math.hypot(x,z)>.09
 if(manual){room.dest=null;room.route=null}
 else{
 if(room.dest){room.route=pathInRoom(room.dest);room.dest=null}
 let target=room.route?.[0];if(!target)return
 x=target.x-room.x;z=target.z-room.z
 }
 let l=Math.hypot(x,z);if(!manual&&l<=3.3*dt+.001)room.route.shift()
 if(l<.0001)return
 me.dir=Math.atan2(x,z)
 let step=manual?dt*3.3:min(dt*3.3,l),dx=x/l*step,dz=z/l*step
 for(let [u,v] of [[dx,dz],[dx,0],[0,dz]]){
 if(Math.abs(u)+Math.abs(v)>.00001&&allowed(room.list,room.x+u,room.z+v)){room.x+=u;room.z+=v;me.move=.1;return}
 }
 room.route=null
}


function roomStep(){if(!S.land.includes(room.h)||!Number.isFinite(room.x+room.z)||!W().inside)exit();else if(me.food===0&&!watch)damage(me,1,null)}
function shove(){
 let p=closest()
 if(room.loft)return toast('다락 가구는 벽에 고정되어 있어.')
 if(!p||!['침대','탁자','냉장고'].includes(p.n))return toast('가구 옆에 서 봐.')
 let x=p.x+Math.sin(me.dir)*.65,z=p.z+Math.cos(me.dir)*.65
 if(Math.abs(x)>3.1||Math.abs(z)>2.62||room.list.some(q=>p!==q&&dist(q,{x,z})<1.7))return toast('이쪽은 막혔다.')
 let proposed=room.list.map(q=>q===p?{...q,x,z}:q)
 if(!allowed(proposed,room.x,room.z)||!layoutOK(proposed))return toast('사자와 출입구 쪽은 비워 둬야 해.')
 room.route=null;room.dest=null;Object.assign(p,{x,z});buildRoom();save()
}
function roomAction(){
 let p=closest(),h=room.h,b=by(h.owner)
 if(!p)return roomMenu()
 if(p.n==='현관'){if(room.loft){room.loft=false;buildRoom();placeIndoor(1.1);return}return exit()}
 if(p.n==='위층'||p.n==='지하실'){room.loft=false;W().down=room.down=!room.down;buildRoom();placeIndoor(1.4);reset();return}
 if(p.n==='침대'){sleep();return}
 if(p.n==='탁자')return homePanel(h)
 if(p.n==='상자'){if(h.opened)return cases();h.opened=true;S.town.nuts+=3;note('낡은 수사 수첩과 도토리 세 알을 발견했다.');cases();return}
 if(p.n==='냉장고')cards('냉장고',[h.voice?'“여기야. 문 좀 열어 줘!”':'차가운 사과 냄새가 난다.'],[['열기',()=>{
 h.cool=now()+3;if(h.voice){h.voice=false;let a=spawn(7);a.x=h.x;a.z=h.z+2;return note('꿈나방이 냉장고에서 빠져나왔다!')}
 if(!b?.bag)return hint('텅 비었다.')
 b.bag--;me.bag++;if(b!==me){theft(me,b);Grove.rumor(b,'사자가 우리 냉장고를 털었어.');h.watched=now()+12;b.mad=10;remember(b,'냉장고에 손을 댔다.',-15);note('창문 밖에서 누군가 보고 있었다.')}
 }],['사과 두기',()=>{if(me.bag&&b){me.bag--;b.bag++;memory(b,'사과를 두고 갔다.',5)}}]])
}
function sleep(){
 if(S.dead||R2.paused()||skipJob)return
 W().sleep=false
 beginRest(260,.05,()=>false,()=>{
 W().sleep=true
 try{orders()}finally{W().sleep=false}
 if(!S.dead){me.hp=min(100,me.hp+24);toast('잠깐 눈을 붙였다.');if(Math.random()<.48)Fable.sleep()}
 })
}
function roomMenu(){if(!room)return;cards(room.title,['침대 · 왼쪽 위　냉장고 · 오른쪽 위','지하실 · 창문 아래　현관 · 아래쪽','걸어가서 오른쪽 버튼으로 살펴봐.'],[['집에서 놀기',()=>Canopy.roomTools(room,buildRoom,placeIndoor)],['현관 앞으로',()=>{placeIndoor(1.1);reset()}],['가구 꾸미기',()=>homePanel(room.h)],['잠깐 자기',sleep],['사건 수첩',cases],['밖으로',()=>exit()]])}


const eyes={bun:[.169,.32,.409,.066],hare:[.169,.32,.409,.066],cat:[.224,.453,.41,.047],pig:[.236,.34,.45,.066],fruit:[.137,.495,.46,.076],moth:[.17,.22,.393,.111],ghost:[.17,.22,.393,.111],dog:[.261,.528,.321,.101]}
function face(o,a){
 let b=o.body,h=b.head,eye=eyes[a.kind],r=o.extra={eyes:[],cheek:[],parts:group(h),curtains:[]}
 for(let d of [-1,1]){
 if(eye){
 let [x,y,z,s]=eye,g=group(a.kind==='dog'?b.ears:h,d*x,y,z)
 tile(g,0x251b2b,0,0,0,s,s*1.25,s*.75,ball);tile(g,0xfffee8,-s*.2,s*.38,s*.72,s*.29,s*.29,s*.29,ball);r.eyes.push(g)
 }
 r.cheek.push(tile(h,0xfe7775,d*.29,.23,.427,.109,.045,.042,ball))
 if(a.kind==='crab')r.curtains.push(tile(h,0xe3754e,d*.19,.115,.56,.38,.38,.046,ball))
 }
 let [y,z]=({lion:[.176,.609],bun:[.147,.442],cat:[.257,.485],pig:[.09,.526],fruit:[.234,.5],dog:[.157,.475],crab:[.118,.536]})[a.kind]||[.105,.433]
 r.mouth=tile(h,0x491e2d,0,y,z,.075,.045,.029,ball)
 r.umbrella=group(b,0,2.78,0)
 tile(r.umbrella,0x703828,.45,-.8,0,.043,1.6,.043)
 for(let j=0;j<8;j++)tile(r.umbrella,j%2?0xffc049:0xe46545,Math.sin(j*PI/4)*.57,0,Math.cos(j*PI/4)*.57,.57,.24,.57,ball)
 tile(r.umbrella,0xf59541,0,.17,0,.79,.29,.79,ball)
 if(a.shade)b.traverse(m=>{if(m.isMesh&&m.material===mat){m.material=shadowInk}})
 return r
}
const shadowInk=new T.MeshStandardMaterial({color:0x433652})
function pose(o,a,t,dt){
 if(a.id==null||!o.visible||a.visitor||a.raid||!o.body.head)return
 let b=o.body,h=b.head,w=W(),r=o.extra||face(o,a),player=a===me,f=6*t+a.id,s=Math.sin(f),talk=a.speech>0,eat=a.eating>now(),mad=a.mad>0||a.rage>now(),asleep=a.sleep>now()||player&&w.fake,scared=a.scared>0,run=a.move>0
 let look=player?.1*Math.sin(f*.21):clamp(Math.sin(Math.atan2(me.x-a.x,me.z-a.z)-b.rotation.y),-.85,.85)
 h.rotation.y+=(look*(run?.12:.42)-h.rotation.y)*min(1,dt*8)
 for(let [j,e] of r.eyes.entries()){
 e.visible=!(j&&a.oneEye>now())
 e.scale.y=asleep||Math.cos(t*2.2+a.id*7)>.993?.09:mad?.65:scared?1.28:1
 e.rotation.z=mad?(j?.42:-.42):0;e.position.x=(j?1:-1)*eyes[a.kind][0]+look*.027
 }
 for(let m of r.cheek)m.visible=a.love>now()||mad
 r.mouth.visible=!!(talk||eat||scared||mad)
 r.mouth.scale.y=.057+.042*Math.sin(t*(eat?22:16))
 if(a.kind==='crab'){r.mouth.visible=true;r.mouth.scale.x=.34;r.mouth.scale.y=.181;for(let [j,m] of r.curtains.entries())m.position.x=(j?1:-1)*(eat||mad||talk?.341+s*.07:.183)}
 if(b.ears){b.ears.rotation.z=.11*Math.sin(f*.63)+(scared?.22:0);if(asleep)b.ears.rotation.x=1.4;if(a.kind==='dog')b.ears.scale.y=.9+.15*s}
 if(eat||a.dig>now()){h.rotation.x+=.25+.26*Math.sin(14*t);b.left.rotation.x=1.2+s*.4}
 if(scared||a.stun>0)b.rotation.z+=.075*Math.sin(38*t)
 if(a.stun>0)b.rotation.x=.54
 if(a.kind==='pig'&&run)b.rotation.z+=s*.134
 if(a.kind==='cat'&&run)b.position.y+=.12*Math.abs(s)
 if(a.kind==='lion'&&o.tail)o.tail.rotation.y*=run?1.6:.76
 if(mad)b.position.y+=.056*Math.abs(Math.sin(f*1.6))
 if(player&&w.fake){b.rotation.z=1.51;b.position.y=.42}
 if(player&&w.sneak){b.rotation.x=.48;b.position.y-=.12}
 if(player&&w.tree)o.position.y=3.38
 if(player&&w.guard>now())b.left.rotation.x=b.right.rotation.x=-1.43
 if(a.toss){let u=(now()-a.toss.start)/.55;o.position.y+=a.toss.height??(2*Math.sin(u*PI));b.rotation.x=u*TAU}
 if(w.hand===a.id||player&&w.hand!=null)b.left.rotation.x=-1.4
 if(w.carry===a.id){o.position.set(me.x,2.1,me.z);b.rotation.z=1.36}
 if(player&&holding())b.left.rotation.x=b.right.rotation.x=-2.45
 r.umbrella.visible=S.weather==='rain'&&!room&&!asleep
 let key=(a.genes||[]).join()+':'+a.side+':'+(player?w.mask+' '+w.role:'')
 if(key!==r.key){
 r.key=key;r.parts.clear()
 for(let [j,k] of (a.genes||[]).entries()){
 let c=({lion:0xff9534,bun:0xffedda,hare:0xffedda,pig:0xff8b92,crab:0xf55437,cat:0x53cbd2,dog:0xfffdec,fruit:0xc14b86})[k]||0x7d77d1
 let x=.59*Math.sin(j*2.4),z=-.35*Math.cos(j*2.4),g=group(r.parts,x,.62,z)
 if(k==='dog'){tile(g,c,0,.36,0,.04,.68,.04);tile(g,0x282138,0,.7,0,.15,.16,.14,ball)}
 else if(k==='bun'||k==='hare')for(let d of [-1,1])tile(g,c,d*.16,.47,0,.124,.48,.117,ball)
 else if(k==='crab')for(let d of [-1,1])tile(g,c,d*.12,.2,0,.112,.32,.14,ball).rotation.z=-d*.46
 else tile(g,c,0,.18,0,.26,.29,.26,k==='pig'?cone:ball)
 }
 if(player&&w.mask!=null)tile(r.parts,w.clans[w.mask].color,0,.78,0,.68,.19,.64,disk)
 if(player&&w.role==='왕')for(let j=-1;j<=1;j++)tile(r.parts,0xffd448,j*.26,.97,0,.19,.45,.18,cone)
 }
}
let fx=new Map(),live=new Set()
function prop(q,kind){
 live.add(q)
 let old=fx.get(q);if(old&&old.k===kind)return old
 if(old)scene.remove(old)
 let g=group(scene,q.x||0,0,q.z||0);fx.set(q,g);g.k=kind
 if(kind==='flag'){tile(g,0x834c33,0,.86,0,.085,1.73,.085);g.flag=tile(g,W().clans[q.side].color,.4,1.38,0,.77,.52,.08);for(let j of [-1,1]){tile(g,0x915f3c,j,.36,0,.16,.83,.16);tile(g,0xb08253,j*.5,.47,0,1,.19,.13)}}
 if(kind==='wall'||kind==='road')tile(g,kind==='wall'?0x985744:0xfcd481,0,kind==='wall'?.61:.024,0,1.08,kind==='wall'?1.24:.03,1.08)
 if(kind==='clue'&&q.label==='잃어버린 눈'){tile(g,0xfff4df,0,.21,0,.23,.23,.23,ball);tile(g,0x221833,0,.25,.165,.124,.136,.125,ball)}
 if(kind==='clue')for(let j=0;j<4;j++)tile(g,0x774127,j%2*.26,.046,j*.25,.105,.028,.144,ball)
 if(kind==='trap')for(let j=0;j<9;j++)tile(g,0xb36042,.58*Math.cos(j*.7),.15,.58*Math.sin(j*.7),.15,.36,.15,cone)
 if(kind==='moon'){tile(g,0xffde9b,0,0,0,1,1,.92,ball);g.eye=tile(g,0x32223a,0,0,.87,.29,.51,.15,ball)}
 if(kind==='eraser'){tile(g,0xe85c76,0,0,0,2.8,2,1.4);tile(g,0xffeacc,1.56,0,0,1.2,2,1.4);g.rotation.z=-.3}
}
function paint(dt,t){
 if(!terrain)return
 let w=W(),e=w.incident;live.clear()
 for(let [g,a] of terrain.pads){g.visible=!room&&dist(follow(),a)<28;g.beacon.visible=!(a.ready>now());g.beacon.position.y=1+.17*Math.sin(t*3);g.beacon.rotation.y=t*1.7;for(let b of g.children)if(b.swing)b.swing.position.z=.38*Math.sin(t*2)}
 for(let q of w.clues)if(!q.read)prop(q,'clue')
 for(let q of w.traps)if(!q.used)prop(q,'trap')
 for(let q of w.draws)prop(q,q.type)
 for(let q of w.flags){prop(q,'flag');let g=fx.get(q);g.flag.rotation.y=.22*Math.sin(4*t);g.flag.material=mats.get(w.clans[q.side].color)||g.flag.material}
 if(e?.i===13){prop(e,'moon');let g=fx.get(e);g.position.set(me.x-3*Math.sin(yaw),3,me.z-3*Math.cos(yaw));g.rotation.y=yaw;g.scale.setScalar(1+min(1,(now()-e.start)*.12));g.eye.scale.y=clamp((now()-e.start-6)*.1,.01,.6)}
 if(e?.i===14&&!e.used){prop(e,'eraser');fx.get(e).position.y=9-(now()-e.start)*2}
 for(let [q,g] of fx)if(!live.has(q)){scene.remove(g);fx.delete(q)}
 if(room){
 fog.density=.003;fog.color.set(room.down?0x231f34:0x294242)
 if(roomGroup.watcher){roomGroup.watcher.visible=room.h.watched>now()||!!room.h.voice;roomGroup.watcher.position.x=.46*Math.sin(2*t)}
 let o=objects.get(me);if(o){o.visible=true;o.position.set(room.x,60,room.z);Canopy.indoors(room,roomGroup,o,t)}
 let d=max(14,15.8/cam.aspect);cam.position.set(0,60+d*.74,d*.72);cam.lookAt(0,60,0)
 sun.position.set(-4,72,4);sun.target.position.set(0,60,0)
 }
}


const odd=['일제히 멈춘 마을','토끼의 묘비','냉장고의 목소리','내 이름을 아는 아기','비 그친 뒤 둘이 된 주민','도망간 그림자','나무 속의 집','푸게 배 속의 탈출자','한밤의 비밀 재판','처음 보는 사자','사라진 눈알','물고기 결혼식','출근한 유령','눈 뜨는 달','하늘에서 내려온 지우개']
function trace(a,b,label){
 if(!W()||!a||!b)return
 let witness=near(b,folk().filter(q=>q!==a&&q!==b&&!q.inside))
 let clue={x:b.x,z:b.z,who:a.id,victim:b.id,v:b.name,name:a.name,label,at:now(),day:date(),hour:Math.floor(hour()),witness:witness&&dist(witness,b)<6?witness.id:null}
 W().clues.unshift(clue);W().clues.length=min(24,W().clues.length)
 if(clue.witness!=null)remember(witness,b.name+' 곁에 '+a.name+'이 있던 걸 봤다.',0)
}
function inspectClue(c){
 let a=by(c.who),b=by(c.victim),eye=by(c.witness),w=W()
 c.read=true
 let names=[...new Set([a,...folk().filter(q=>q!==a).slice(0,2)])].filter(Boolean).sort((a,b)=>a.id-b.id)
 let hintText=({lion:'주황색 갈기',pig:'분홍색 발자국',bun:'긴 귀가 끌린 자국',cat:'생선 비늘',dog:'흰 곱슬털',crab:'푸딩 부스러기',fruit:'과일 씨앗'})[a?.kind]||'검은 잉크'
 cards(c.v+'의 흔적',[c.day+'일 '+c.hour+'시 · '+c.label,'바닥에 남은 '+hintText,eye?eye.name+'의 증언 “'+c.name+'이 여기서 나오는 걸 봤어.”':'주변에 목격자가 없었다.',c.done?'사건의 주인공은 '+c.name:'누구의 흔적일까?'],c.done?[]:names.map(q=>[q.name,()=>{
 if(q!==a){memory(q,'억울하게 의심받았다.',-2);return toast('발자국의 주인이 아니었다.')}
 c.done=true;S.town.nuts+=2
 if(b&&b.caught===a.id)free(a)
 if(c.label==='절도'&&a.bag&&b){a.bag--;b.bag++}
 if(b)memory(b,'사건의 진상을 밝혀냈다.',6)
 note('사건 해결 · 도토리 두 알')
 }]))
}
function cases(){
 let w=W()
 cards('밤의 사건 수첩',[w.incident?.line||'새로운 사건을 기다리는 중',...w.cases.slice(0,4),w.clues.length?'현장에 가서 단서를 살펴봐.':'아직 발견된 흔적이 없어.'],[
 ...w.clues.slice(0,10).map(c=>[(c.done?'✓ ':'')+c.v+' · '+c.label,()=>{if(room)exit();watch=false;wake();if(dist(me,c)<2||c.read)inspectClue(c);else{auto={x:c.x,z:c.z,until:now()+16};toast('현장으로 이동 중')}}]),['세력과 영토',factions]])
}
function trigger(i){R2.event(i);
 let w=W(),a=by(1),p=by(2),f=by(4),r=pick(folk())||me,line='',h,b
 if((i===2&&!p)||(i===7&&!f)||(i===10&&!by(6))||(i===11&&!by(3)))i=13
 let ev={i,start:now(),end:now()+22}
 w.incident=ev;ForestTech.pulse()
 function newcomer(k,n){let q=spawn(k,{name:n});q.x=me.x+1.8;q.z=me.z+1;prepare(q);return q}
 switch(i){
 case 0:line='숲의 발소리가 뚝 끊겼다.';for(let q of folk()){q.wait=0;q.stun=0;q.dir=Math.atan2(me.x-q.x,me.z-q.z)}break
 case 1:line='토끼가 자기 이름을 돌에 새겼다.';S.land.push({kind:'grave',x:a.x+1,z:a.z});a.dig=now()+10;say(a,'나 여기 묻어 줘. 연습만 해 볼게.');trace(a,a,'새 흙');break
 case 2:h=home(p);if(!h){house(p,vacant()||{x:28,z:0});h=home(p)}if(h){h.voice=true;trace(p,h.owner===2?p:me,'냉장고');let c=w.clues[0];c.x=h.x;c.z=h.z+2}line='피기의 집에서 누가 얼음통을 두드린다.';break
 case 3:b=newcomer(7,'잉크 아기');b.size=.55;b.party=true;line='“사자야. 왜 이번엔 날 두고 갔어?”';say(b,line);break
 case 4:S.weather='sun';b=newcomer(max(0,names.indexOf(r.kind)),r.name+'?');b.echo=true;b.job=r.job;b.side=r.side;line=r.name+'의 발자국이 두 갈래로 나뉘었다.';trace(b,r,'물자국');break
 case 5:b=newcomer(0,'그림자');b.shade=true;b.job='도둑';b.size=.86;line='선글라스까지 똑같은 녀석이 달아났다.';break
 case 6:{let t=near(me,S.land.filter(q=>q.kind==='oak'&&clearForHouse(q)));if(t){erase(t);house(r,t);burst(t,0xeac576);line='나이테 안에 현관이 있었다.'}else{house(r,vacant()||{x:28,z:5});line='새집에서 송진 냄새가 났다.'}break}
 case 7:if(!S.folk.some(q=>q.caught===f.id)){b=newcomer(7,'푸게의 간식');b.caught=f.id}free(f);f.sleep=now()+12;f.wait=12;trace(f,f,'찢어진 커튼');line='푸게가 코를 골자 배 속에서 누군가 기어 나왔다.';break
 case 8:for(let q of folk()){q.dest={x:2,z:2};q.until=now()+11;q.wait=0;q.jury=now()+12}line='모닥불 옆에서 내 이름이 세 번 들렸다.';ev.judge=true;break
 case 9:for(let q of folk()){q.oldTrust=q.trust;q.trust=0;q.party=false;say(q,'저기… 누구세요?')}line='토끼가 내 손을 피했다.';delete w.hand;break
 case 10:b=by(6);b.oneEye=now()+27;trace(b,b,'잃어버린 눈');line='보이개의 눈 하나가 바닥을 굴러다닌다.';break
 case 11:b=by(3);b.dance=now()+18;for(let q of folk()){q.dest={x:b.x,z:b.z};q.until=now()+15;q.wait=0;q.love=now()+10}line='“신부가 물 밖에 오래 못 있어서요!”';say(b,line);S.fish+=1;break
 case 12:b=S.folk.find(q=>q.gone&&q.id<100000&&!q.raid)||newcomer(7,'어제 죽은 우체부');b.gone=false;b.hp=42;b.role='채집';b.shade=true;b.x=me.x+2;b.z=me.z;line='“오늘도 지각이네. 나 어제 죽었잖아.”';say(b,line);break
 case 13:line='달이 눈을 뜨자 가로등이 모두 떨렸다.';S.weather='fog';break
 case 14:h=near(me,S.land.filter(q=>q.kind==='oak'||q.kind==='cap'));if(h){ev.x=h.x;ev.z=h.z;h.marked=true}line='아내가 수첩을 고치고 있다. 지우개 밑을 피해!';break
 }
 ev.line=line;w.cases.unshift(date()+'일 · '+odd[i]+'　'+line);w.cases.length=min(10,w.cases.length);log(line);beep(176)
}
function clearForHouse(t){return !S.land.some(q=>q!==t&&radius(q)&&dist(q,t)<2.6)&&dist(t,pond)>5}
function mysteryStep(dt){
 let w=W(),e=w.incident
 if(w.curfew<now()&&(hour()>=19||hour()<5)&&!sceneBeat){
 w.curfew=now()+110
 let a=pick(folk().filter(q=>q.bag<6&&!q.inside)),b=a&&near(a,folk().filter(q=>q!==a&&q.bag>0&&!q.inside))
 if(b){a.dest={x:b.x,z:b.z};a.until=now()+12;a.burglary=b.id}
 }
 for(let q of S.folk){
 if(q.oldTrust!=null&&e?.i!==9){q.trust+=q.oldTrust;delete q.oldTrust}
 if(q.burglary!=null){let b=by(q.burglary);if(q.until<now()||!b?.bag||!alive(b)||!alive(q))delete q.burglary
 else if(dist(q,b)<2.4){b.bag--;q.bag++;theft(q,b);delete q.burglary}}
 }
 if(e){
 if(e.judge&&now()-e.start>11){e.judge=false;let votes=folk().filter(a=>a.trust<0).length;if(votes>=2){me.bag=max(0,me.bag-2);log('유죄. 사과 두 개를 압수당했다.')}else log('무죄! 토끼가 알리바이를 증언했다.')}
 if(e.i===14&&now()-e.start>4&&!e.used){e.used=true;let t=S.land.find(q=>q.marked);if(t)erase(t);if(dist(e,me)<1.8)me.hp=max(1,me.hp-12)}
 if(e.end<now())w.incident=null
 }
 if(now()>w.nextStory&&!sceneBeat&&!movie&&!room&&!w.incident){
 if(!w.deck?.length)w.deck=odd.map((_,i)=>i)
 let i=w.deck.splice(Math.floor(rand(0,w.deck.length)),1)[0]
 if(i===4&&S.weather!=='rain'){S.weather='rain';w.deck.unshift(i);w.nextStory=now()+7;w.deck=[4,...w.deck.filter(j=>j!==4)];w.rainNext=true;return}
 if(w.rainNext){if(i!==4){w.deck.push(i);w.deck=w.deck.filter(j=>j!==4)}i=4;w.rainNext=false}
 trigger(i);w.nextStory=now()+rand(47,78)
 }
}


function tap(v){
 if(room){room.dest={x:clamp(v.x,-3.6,3.6),z:clamp(v.z,-3.2,3.27)};return true}
 if(!paintMode)return false
 let w=W(),x=Math.round(v.x),z=Math.round(v.z),p={x,z}
 if(paintMode==='건물 지우기'){
 let a=near(p,S.land.filter(q=>q.kind==='cottage'||q.facility!=null))
 if(a&&dist(p,a)<2.1)cards('건물을 지울까?',[a.name||'집'],[['지우기',()=>{erase(a);burst(a,0xefe5be)}],['그대로 두기',()=>{}]])
 return true
 }
 w.draws=w.draws.filter(q=>dist(p,q)>.35)
 if(paintMode==='지우기')return true
 if(w.draws.length>=180||Math.abs(x)>49||Math.abs(z)>49)return true
 if(paintMode==='벽'&&(blocked(x,z)||residents().some(q=>dist(p,q)<1.2))){toast('주민이나 장애물이 있어. 빈 땅을 눌러 줘.');return true}
 w.draws.push({x,z,type:paintMode==='벽'?'wall':'road'});toast(paintMode+' 그리기 · '+w.draws.length+'/180');return true
}
function finishPaint(){paintMode='';document.body.classList.remove('painting');privateScreen=false;pickGod=false;reset();save();hud()}
function design(obj){if(!pickGod){S.queue.push(obj);return false}pickGod=false;schedule({kind:'spawn',obj});return true}
function schedule(cmd){
 function add(when){
 if(when===0){apply(cmd);finishPaint();return}
 W().orders.push({...cmd,at:now()+(when===1?16:0),sleep:when===2});save()
 cards('수첩을 덮었어',['이제 화면을 돌려줘.'],[['플레이로 돌아가기',finishPaint]])
 }
 cards('언제 바꿀까?',['다음 잠은 행동 메뉴나 집 안의 침대에서 잘 수 있어.'],[['바로',()=>add(0)],['16초 뒤',()=>add(1)],['잠들 때',()=>add(2)],['취소',god]])
}
function orders(){
 let w=W()
 for(let c of [...w.orders])if(c.sleep?w.sleep:now()>=c.at){w.orders.splice(w.orders.indexOf(c),1);apply(c)}
}
function apply(c){R2.ink(4);
 let a=by(c.id),b=by(c.b)
 if(c.kind==='spawn'){let n=spawn(c.obj.i,c.obj);prepare(n);burst(n,0xffcf74)}
 if(c.kind==='event')trigger(c.i)
 if(!a)return
 if(c.kind==='size'){a.normalSize??=a.size;a.size=a.normalSize*c.size}
 if(c.kind==='swap'&&b){for(let k of ['job','persona','ambition','drive','side','role','trust']){let v=a[k];a[k]=b[k];b[k]=v}delete a.intent;delete b.intent}
 if(c.kind==='job'){a.secretJob={k:c.k,at:now()+2};a.wait=0}
 burst(a,0xf07588)
}
function god(){
 if(room)return roomMenu()
 watch=false;privateScreen=true;pickGod=false
 function choose(fn,skip){cards('누구를 고를까?',[],[...folk().filter(q=>q!==skip).map(a=>[a.name,()=>fn(a)]),['이전',god]])}
 cards('아내의 신 모드',['같은 기기에서 몰래 한 가지 골라 봐.','예약 '+W().orders.length+'건 · 편집 중에는 시간이 멈춰.'],[
 ['괴물 그리기',()=>{pickGod=true;draft()}],
 ['기묘한 사건',()=>cards('어떤 일이 벌어질까?',[],[...odd.map((n,i)=>[n,()=>schedule({kind:'event',i})]),['이전',god]])],
 ['크기 바꾸기',()=>choose(a=>cards(a.name,[],[.5,1,2,5,10].map(size=>[size+'배',()=>schedule({kind:'size',id:a.id,size})]).concat([['취소',god]])))],
 ['성격 맞바꾸기',()=>choose(a=>choose(b=>schedule({kind:'swap',id:a.id,b:b.id}),a))],
 ['비밀 임무',()=>choose(a=>cards(a.name,[],['사자 사과 훔치기','몰래 경호하기','사자 습격하기'].map((n,k)=>[n,()=>schedule({kind:'job',id:a.id,k})]).concat([['취소',god]])))],
 ...['길','벽','지우기','건물 지우기'].map(n=>[n,()=>{paintMode=n;document.body.classList.add('painting');toast('바닥을 눌러 편집 · 끝 버튼으로 복귀');hud()}]),
 ['예약 취소',()=>{W().orders=[];god()}],['플레이로 돌아가기',finishPaint]])
}
panel.addEventListener('cancel',()=>{if(privateScreen)finishPaint()})
return {init,ensureFree,recoverPosition,wall,avoid,hit,consume,think,hidden,theft,trace,step,control,speed,act,intercept,key,tap,design,refresh,status,privateMode:()=>privateScreen,cancelPrivate:()=>{privateScreen=false;paintMode='';pickGod=false;document.body.classList.remove('painting')},inside:()=>!!room,actions,atlas,god,factions,cases,enter,exit,roomMenu,profile,link,paint,pose,trigger,sleep}
})()

