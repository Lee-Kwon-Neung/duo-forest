const names=['권능','나라'],owners=['권능','나라'],local=location.protocol=='file:',stages=['아기','소년·소녀','청소년','성인','부부'],levels=[1,2,4,7,10]
const fresh=()=>({pets:[[70,65,90,0],[65,75,85,0]],time:Date.now(),log:[],wins:0,last:-1,bond:0,battle:null})
let s=fresh(),idx=Number(localStorage.duoWho)||0,ver=-1,busy=false,key=localStorage.duoKey||'',ready=false
const lv=p=>1+Math.floor(p[3]/100),unlocked=p=>levels.filter(n=>lv(p)>=n).length,stage=p=>s.forms?.[s.pets.indexOf(p)]??Math.min(4,unlocked(p)), power=()=>s.pets.reduce((v,p)=>v+lv(p),0)
function clock(){
let n=Math.floor((Date.now()-s.time)/1800000)
if(n>0){s.time+=1800000*n;for(let p of s.pets){p[0]=Math.max(0,p[0]-2*n);p[1]=Math.max(0,p[1]-n);p[2]=Math.min(100,p[2]+4*n)}}
}
function pick(i){idx=i;localStorage.duoWho=i;render();$('notice').textContent=names[i]+' 선택! '+(s.battle?'다음 행동을 골라줘!':['같이 놀자!','오늘도 보고 싶었어!'][i])}
const meter=(n,c)=>'<div class=meter><div style="width:'+n+'%;background:'+c+'"></div></div>'
function render(){
renderLove()
 $('world').classList.toggle('married',!s.battle&&stage(s.pets[0])===5)
 $('hearts').disabled=!!s.battle
 let b=s.battle
$('hud').innerHTML='<span class=tag>'+(b?'⚡ 제 '+(s.wins+1)+' 관문':'☀ 바람꽃 초원')+'</span>'+(b?'<div id=bossbar>밤송이 '+b.hp+' / '+b.max+meter(b.hp*100/b.max,'#fa6673')+'</div>':'<span class=tag><span class=heart>♥</span> 둘의 교감 '+s.bond+' / 3</span>')
$('cards').innerHTML=''
s.pets.forEach((p,i)=>{
let el=$('p'+i);el.style.left=(b?[16,43]:stage(p)===5?[59,41]:[33,67])[i]+'%'
el.innerHTML='<span class=name>'+(i==idx?'▼ ':'')+names[i]+' Lv.'+lv(p)+'</span><canvas width=40 height=40></canvas>'
sprite(el.lastChild,i,stage(p))
$('cards').insertAdjacentHTML('beforeend','<article class="box '+(i?'blue ':'')+(idx==i?'active':'')+'" onclick="pick('+i+')"><div class=line><div class=row><canvas width=40 height=40 id=face'+i+'></canvas><div><h2>'+names[i]+' <small>Lv.'+lv(p)+'</small></h2><small>'+(stage(p)===2?(i?'소녀':'소년'):stages[stage(p)-1])+'</small></div></div><button class=chosen>'+(idx==i?'선택 중':'선택')+'</button></div>'+p.map((v,j)=>'<div class=stat><span>'+['포만감','기분','기력','경험치'][j]+'</span>'+meter(j==3?v%100:v,['#ffa155','#ff789a','#56cdb0','#a98cff'][j])+'<b>'+(j==3?v%100:v)+'</b></div>').join('')+evolutionButton(i)+'</article>')
sprite($('face'+i),i,stage(p))
})
$('enemy').style.display=b?'block':'none'
if(b){$('enemy').style.left='81%';$('enemy').innerHTML='<span class=name>다음 피해 '+damage()+'</span><canvas width=40 height=40></canvas>';sprite($('enemy').lastChild,2)}
$('record').textContent='🏆 '+s.wins+'승  ·  '+(b?'팀 체력 '+b.life+'/100   ♥ '+s.bond+'/3':'함께한 행동 '+(s.count||0)+'회')
$('tools').innerHTML=(b?['공격','방어 +HP','합동기 '+s.bond+'/3','후퇴']:['밥 주기','놀아주기','낮잠','훈련','보스전']).map((t,j)=>'<button onclick="act('+j+')" '+(b&&j==2&&s.bond<3?'disabled':'')+'><canvas id=a'+j+' width=32 height=32></canvas>'+t+'</button>').join('')
;(b?[7,5,4,6]:[3,4,5,6,7]).forEach((a,j)=>sprite($('a'+j),a))
$('notice').textContent=s.log[0]?.msg||'반가워! 우리를 번갈아 돌보면 교감이 쌓여 ♥'
}
function damage(){return [15,19,34][s.battle.turn%3]}
function move(j){
let p=s.pets[idx],name=names[idx],b=s.battle,msg='',old=s.pets.map(unlocked)
s.forms??=old.map(x=>Math.min(4,x))
if(j?.kind==='catch'){
 if(b)return '전투가 진행 중이에요.'
 s.best=Math.max(s.best||0,j.points)
 if(j.points>=8)s.pets.forEach(q=>{q[3]+=30;q[1]=Math.min(100,q[1]+10)})
 msg='하트 '+j.points+'개 잡기! '+(j.points>=8?'둘 다 XP +30 ♥':'다시 도전해 봐!')
}else if(typeof j==='object'){
if(j.kind==='love'){
if(j.i===-1)s.wedding=j.value
else{ s.notes??=['',''];s.notes[j.i]=j.value }
return
}
let i=j.i
if(b)return '보스전이 끝나면 진화할 수 있어요.'
if(stage(s.pets[i])>=unlocked(s.pets[i]))return '아직 진화할 수 없어요.'
if(s.forms[i]===4){
 if(!weddingReady())return '두 사람 모두 성인과 Lv.10을 달성해 주세요.'
 s.forms=[5,5]
}else s.forms[i]++
msg=s.forms[i]===5?'권능 ♥ 나라, 오늘부터 부부!':'★ '+names[i]+' 진화 성공! '+(s.forms[i]===2?(i?'소녀':'소년'):stages[s.forms[i]-1])+' 모습이 됐어요.'
}else if(!b&&j==4){
if(s.pets.some(q=>q[2]<15))return '두 사람 모두 기력이 15 이상 필요해. 낮잠을 자자!'
s.pets.forEach(q=>q[2]-=15)
let hp=95+Math.min(100,s.wins*12)
s.battle={hp,max:hp,life:100,turn:0};msg='밤송이 등장! 번갈아 공격해서 합동기를 채워줘.'
}else if(b&&j==3){s.battle=null;msg='무사히 돌아왔어. 다음에 다시 도전하자!'}
else{
if(!b){
let costs=[[35,3,0,8],[-5,32,-10,14],[-4,0,38,6],[-12,-6,-20,28]][j]
if(p[0]+costs[0]<0)return '배가 고파! 먼저 밥을 줘.'
if(p[2]+costs[2]<0)return '기력이 부족해. 낮잠을 재워줘!'
if(j<3&&p[j]>=100)return ['이미 배불러!','지금도 최고로 행복해!','기력이 가득해!'][j]
costs.forEach((n,k)=>p[k]=Math.max(0,Math.min(k==3?1e9:100,p[k]+n)))
msg=name+' '+['냠냠!','신난다!','푹 잤어!','훈련 완료!'][j]+'  XP +'+costs[3]
}else if(j==2&&s.bond<3)return '번갈아 행동해서 교감을 쌓아줘!'
if(s.last>=0&&s.last!=idx)s.bond=Math.min(3,s.bond+1)
s.last=idx
if(b){
let hit=j==2?48+power()*3:j==1?4:13+2*lv(p)+Math.floor((p[0]+p[1])/25)
if(j==2)s.bond=0
b.hp-=hit
let loss=damage();b.turn++
msg=(j==2?'♥ 별빛 합동기':name+(j?' 방어':' 공격'))+' −'+hit
if(b.hp<=0){s.wins++;s.battle=null;s.pets.forEach(q=>q[3]+=60);msg='승리! 둘 다 XP +60 · '+['서로 10초 안아주기','오늘의 간식 같이 먹기','상대방 칭찬 세 가지','둘이 산책하기','첫 데이트 얘기하기'][s.wins%5]}
else if(j==1){b.life=Math.min(100,b.life+12);msg+=' · 피해 차단! 체력 회복'}
else{b.life-=loss;msg+=' · 팀 체력 −'+loss;if(b.life<=0){msg='아깝다! 큰 공격은 방어로 막아봐.';s.battle=null}}
}
}
s.pets.forEach((q,i)=>{if(unlocked(q)>old[i]&&unlocked(q)<5)msg+=' ★ '+names[i]+' 진화 가능!'})
s.count=(s.count||0)+1;s.log.unshift({msg,idx,date:Date.now()});s.log.length=Math.min(s.log.length,50)
}
async function sync(action,verify){
if(busy){
 if(action===undefined&&verify===undefined)return
 while(busy)await new Promise(r=>setTimeout(r,50))
}
if(!ready&&action!==undefined)return '먼저 설정에서 서버에 연결해 주세요.'

busy=true
let before=JSON.stringify(s)
try{
clock()
if(action!==undefined){let warning=move(action);if(warning){$('notice').textContent=warning;return warning}}
let conflict=false,changed=false
if(local){
if(action!==undefined)localStorage.duoGame=JSON.stringify(s)
if(localStorage.duoGame){s=JSON.parse(localStorage.duoGame);changed=before!=localStorage.duoGame}
}else{
let headers={'X-Duo':'1','X-Key':verify??key};if(verify!==undefined)headers['X-Verify']='1'
if(action!==undefined)headers['X-Version']=String(ver)
let res=await fetch('state.jsp',{method:'POST',headers,body:action===undefined?null:JSON.stringify(s),signal:AbortSignal.timeout(5500)})
if(res.status==403){
if(verify!==undefined)return '코드가 일치하지 않아요. PC 설정의 코드를 다시 확인해 주세요.'
ready=false;$('sync').textContent='초대 코드 필요 · 설정 열기';$('notice').textContent='⚙ 설정에서 초대 코드를 입력해 줘.';if(!$('modal').open)info('help');return}
conflict=res.status==409
if(!res.ok&&!conflict)throw Error()
key=res.headers.get('X-Key');localStorage.duoKey=key
let [v,json]=(await res.text()).trim().split('\n')
if(!/^\d+$/.test(v))throw Error()
changed=ver!=v
if(json)s=JSON.parse(json)
ver=v
}
clock()
if(!ready||changed||action!==undefined||before!=JSON.stringify(s))render()
ready=true
$('sync').textContent=local?'● 이 브라우저에만 저장':'● 두 사람 공유 중 · 자동 저장'
if(conflict)return $('notice').textContent='상대가 먼저 행동했어! 확인 후 다시 눌러줘.'
else if(action!==undefined){let el=$('p'+idx);el.classList.add('jump');setTimeout(()=>el.classList.remove('jump'),650)}
}catch(e){s=JSON.parse(before);if(verify!==undefined)return '서버에 연결할 수 없어요. 주소와 와이파이를 확인해 주세요.';ready=false;render();$('sync').textContent='연결 끊김 · 재시도 중';$('notice').textContent='서버 연결을 확인해 줘. 새 행동은 저장되지 않았어.';return '저장하지 못했어요. 연결을 확인하고 다시 시도하세요.'}
finally{busy=false}
}
function act(j){sync(j)}
function info(type){
if(type==='book')return tree()
let html={
home:'<h2>권능 ♥ 나라의 둘이섬</h2><p>권능이나 나라를 눌러 키울 캐릭터를 골라요. 두 사람이 번갈아 행동하면 교감이 1씩 쌓여요. 교감 3개로 보스전에서 별빛 합동기를 쓸 수 있어요.</p><p>입장 시 각자 기력 15를 써요. 밤송이가 큰 공격을 준비하면 방어로 막고 팀 체력을 회복하세요. 이기면 데이트 미션이 나와요!</p>',

log:'<h2>둘의 기록장</h2><p>최근 50개 행동을 간직해요.</p>',
help:'<h2>둘이섬 이용법</h2><p>30분마다 포만감 −2, 기분 −1, 기력 +4. 자리를 비워도 두 사람은 사라지지 않아요.</p>'+(local?'파일로 열면 각 브라우저에 따로 저장돼요. 함께하려면 톰캣으로 접속하세요.':'<p>두 기기에서 같은 톰캣 주소로 접속하세요. 이 PC에서 발급한 코드를 다른 기기에 입력하면 함께 키울 수 있어요. 코드를 아는 사람은 누구나 플레이할 수 있어요. 신뢰하는 내부망에서만 사용하세요.</p><form id=invite><input id=code placeholder="초대 코드" aria-label="초대 코드" autocomplete=off><button class=yellow id=connect>코드 적용</button><button type=button id=copy>복사</button></form><div id=result role=status></div>')
}[type]
$('details').innerHTML=html
if(type=='book')stages.forEach((_,i)=>{sprite($('m'+i),0,i+1);sprite($('n'+i),1,i+1)})
if(type=='log')s.log.forEach(o=>{let e=document.createElement('p');e.textContent=new Date(o.date).toLocaleString('ko-KR')+' · '+owners[o.idx]+'팀\n'+o.msg;e.style.whiteSpace='pre-line';$('details').append(e)})
if($('code'))bindInvite()
$('modal').showModal()
}
function statusText(el,message,ok=false){
el.className=ok?'ok':''
el.textContent=message
}
function bindInvite(){
const input=$('code'),result=$('result'),submit=$('connect')
input.value=key
statusText(result,ready?'현재 이 섬에 연결되어 있어요.':'PC에서 복사한 코드를 입력해 주세요.',ready)
$('invite').onsubmit=async e=>{
 e.preventDefault()
 let v=input.value.trim().replace(/[\s-]/g,'').toLowerCase()
 if(!/^[0-9a-f]{32}$/.test(v))return statusText(result,'초대 코드 전체를 입력해 주세요. 영문과 숫자 32자리예요.')
 v=v.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/,'$1-$2-$3-$4-$5')
 submit.disabled=input.disabled=true
 statusText(result,'서버에서 코드를 확인하고 있어요…')
 let error=await sync(undefined,v)
 submit.disabled=input.disabled=false
 if(!error){input.value=key;$('notice').textContent='초대 코드 적용 완료! 두 사람의 섬에 연결됐어요 ♥'}
 statusText(result,error||'✓ 적용 완료! 이 기기에 코드를 저장했어요. 닫기를 눌러 놀이방으로 돌아가세요.',!error)
}
$('copy').onclick=async()=>{
 input.select()
 if(!input.value)return statusText(result,'복사할 코드가 없어요.')
 try{if(navigator.clipboard)await navigator.clipboard.writeText(input.value);else if(!document.execCommand('copy'))throw Error()
 statusText(result,'코드를 복사했어요.',true)}
 catch{statusText(result,'선택된 코드를 길게 눌러 복사해 주세요.')}
}
}
function evolutionButton(i){
 const p=s.pets[i],n=stage(p),can=(n===4?weddingReady():n<unlocked(p))&&!s.battle
 if(n===5)return '<button class="evo yellow" onclick="event.stopPropagation();ceremony()">♥ 웨딩 카드 보기</button>'
 const label=n===4&&can?'♥ 함께 결혼하기':n===4&&lv(p)>=10&&!weddingReady()?'상대도 성인 Lv.10 필요':can?'✦ '+(n===1?(i?'소녀':'소년'):stages[n])+' 진화하기':n<unlocked(p)?'전투 후 진화 가능':'진화 · Lv.'+levels[n]+'까지 '+((levels[n]-1)*100-p[3])+' XP'
 return '<button class="evo '+(can?'yellow':'')+'" onclick="event.stopPropagation();evolve('+i+')" '+(can?'':'disabled')+'>'+label+'</button>'
}
async function evolve(i){
 pick(i)
 const error=await sync({kind:'evolve',i})
 if(error){$('notice').textContent=error;return}
 if(stage(s.pets[i])===5)return ceremony()
 $('details').innerHTML='<h2>✦ '+names[i]+' 진화 성공!</h2><canvas width=40 height=40 id=star style="display:block;width:180px;margin:auto"></canvas><p>새로운 모습 · '+(stage(s.pets[i])===2?(i?'소녀':'소년'):stages[stage(s.pets[i])-1])+'</p>'
 sprite($('star'),i,stage(s.pets[i]))
 $('modal').showModal()
 $('star').animate([{transform:'scale(.4)',filter:'brightness(4)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:850})
}
function renderLove(){
 const today=new Date(),days=s.wedding?Math.round((Date.UTC(today.getFullYear(),today.getMonth(),today.getDate())-Date.parse(s.wedding))/86400000):null
 $('ann').innerHTML='권능 <span class=heart>♥</span> 나라 <small>'+(days===null?'결혼일 설정 ＋':days<0?'결혼 D'+days:'결혼 '+(days+1)+'일째')+'</small>'
 $('notes').replaceChildren()
 owners.forEach((who,i)=>{
 const btn=document.createElement('button')
 btn.innerHTML='<b>'+who+' → '+owners[1-i]+'　✎</b><span></span>'
 btn.lastChild.textContent=s.notes?.[i]||'사랑 한마디 남기기'
 btn.onclick=()=>editLove(i)
 $('notes').append(btn)
 })
}
function editLove(i){
 const date=i===-1,prev=date?s.wedding:s.notes?.[i]
 $('details').innerHTML='<h2>'+(date?'우리 결혼일':owners[i]+' ♥ '+owners[1-i]+'에게')+'</h2><p>'+(date?'결혼 당일을 1일로 세어요.':'두 사람에게 보이는 한마디예요. 각자 최신 글 하나씩 남길 수 있어요.')+'</p><form id=love><input id=message '+(date?'type=date required':'maxlength=80 placeholder="오늘도 고마워 ♥"')+'><button class=yellow id=save>저장</button></form><div id=result role=status></div>'
 const input=$('message'),result=$('result')
 input.value=prev||''
 $('love').onsubmit=async e=>{
 e.preventDefault()
 if(prev!==(date?s.wedding:s.notes?.[i]))return statusText(result,'내용이 바뀌었어요. 닫고 다시 확인해 주세요.')
 const btn=$('save');btn.disabled=true
 let error=await sync({kind:'love',i,value:input.value.trim()})
 btn.disabled=false
 if(error)return statusText(result,error)
 $('modal').close()
 $('notice').textContent=date?'우리 결혼일을 저장했어요 ♥':'한마디를 저장했어요 ♥'
 }
 $('modal').showModal()
}


function weddingPhoto(c){
 c.width=1200;c.height=1200
 const g=c.getContext('2d');g.scale(3,3)
 let bg=g.createLinearGradient(0,0,0,400);bg.addColorStop(0,'#fff6ea');bg.addColorStop(1,'#ffdfdc')
 g.fillStyle=bg;g.fillRect(0,0,400,400)
 g.strokeStyle='#e8bd9f';g.lineWidth=2;g.strokeRect(12,12,376,376)
 g.fillStyle='#993f57';g.textAlign='center';g.font='italic 22px Georgia';g.fillText('Our Wedding Day',200,49)
 g.fillStyle='#e69893';g.font='18px serif';g.fillText('♥',191,88)
 g.save();g.translate(148,66);g.rotate(.07);person(g,0,5);g.restore()
 g.save();g.translate(29,102);g.rotate(-.1);person(g,1,5);g.restore()
 for(let i=0;i<28;i++){
 let x=25+i*13,y=316+Math.sin(i*.38)*7
 g.fillStyle='#90ad86';g.beginPath();g.ellipse(x+6,y-6,5,12,.8,0,7);g.fill()
 g.fillStyle=['#fc9b9f','#fffbef','#ffbfc9','#d4b9ef'][i%4]
 for(let j=0;j<5;j++){g.beginPath();g.arc(x+6*Math.cos(j*1.257),y+6*Math.sin(j*1.257),5,0,7);g.fill()}
 g.fillStyle='#eeb15a';g.fillRect(x-2,y-2,5,5)
 }
 g.font='bold 20px Malgun Gothic';g.fillStyle='#622f42';g.fillText('권능  ♥  나라',200,357)
 g.font='13px Georgia';g.fillText(s.wedding?.replaceAll('-',' . ')||'Together, always',200,377)
}
function weddingReady(){return s.pets.every(p=>stage(p)===4&&lv(p)>=10)}
function ceremony(){
 $('details').innerHTML='<h2>우리, 부부가 됐어요 ♥</h2><canvas id=photo></canvas><button class=yellow id=download>웨딩 카드 저장</button>'
 weddingPhoto($('photo'))
 $('download').onclick=()=>{let a=document.createElement('a');a.download='권능과나라.png';a.href=$('photo').toDataURL();a.click()}
 if(!$('modal').open)$('modal').showModal()
 $('photo').animate([{opacity:0,transform:'scale(.7) rotate(-5deg)'},{opacity:1,transform:'scale(1)'}],{duration:850})
}
function tree(){
 const done=stage(s.pets[0])===5
 $('details').innerHTML='<h2>우리의 진화 트리</h2><div class=branches><b>권능</b><span class=heart>♥</span><b>나라</b>'+
 stages.slice(0,4).map((name,j)=>{
 const node=i=>'<div class="twig '+(stage(s.pets[i])>=j+1?'got':'')+'"><canvas id=t'+i+j+'></canvas><small>'+(stage(s.pets[i])===j+1?'지금 모습':stage(s.pets[i])>j+1?'✓ 달성':'미리보기')+'</small></div>'
 return node(0)+'<div><b>'+name+'</b><br><small>Lv.'+levels[j]+'</small></div>'+node(1)
 }).join('')+'</div><div class=join>╰───── ♥ ─────╯</div><div class=finale><canvas id=sample></canvas><div><h3>부부 · Lv.10</h3>두 사람 모두 성인으로 성장하고 레벨 10에 도달하면 결혼해요.<br><button class=yellow id=together>'+(done?'웨딩 카드 보기':weddingReady()&&!s.battle?'함께 결혼하기':'웨딩 카드 미리보기')+'</button></div></div>'
 for(let j=0;j<4;j++)for(let i=0;i<2;i++)portrait($('t'+i+j),i,j+1)
 weddingPhoto($('sample'))
 $('together').onclick=()=>{if(weddingReady()&&!s.battle){$('modal').close();evolve(0)}else ceremonyPreview(done)}
 $('modal').showModal();$('modal').scrollTop=0
}
function ceremonyPreview(done){
 ceremony()
 if(!done)$('details').querySelector('h2').textContent='미리 보는 우리 결혼식'
 $('details').insertAdjacentHTML('beforeend','<button onclick="tree()">트리 보기</button>')
}
let gameTimer
function hearts(){
 if(s.battle||!ready){$('notice').textContent='연결된 상태에서 보스전 밖에서 시작해 주세요.';return}
 const modal=$('modal')
 $('details').innerHTML='<h2>두근두근 하트 잡기</h2><p>12초 안에 하트 8개를 잡으면 둘 다 30 XP! 연보라색 별은 누르면 1점이 줄어요.</p><div id=score>최고 기록 '+(s.best||0)+'개</div><div id=field><button class=yellow id=start>시작하기</button></div>'
 modal.showModal()
 const field=$('field'),score=$('score')
 $('start').onclick=()=>{
 let points=0,end=Date.now()+12000,next=0
 const spawn=()=>{
 field.replaceChildren()
 let spots=Array.from({length:9},(_,i)=>i)
 for(let i=0;i<3;i++){
 let n=spots.splice(Math.floor(Math.random()*spots.length),1)[0]
 let btn=document.createElement('button');btn.textContent=i?'★':'♥';btn.className=i?'trap':'target'
 btn.style.left=(n%3*33+16)+'%';btn.style.top=(Math.floor(n/3)*33+16)+'%'
 btn.onclick=()=>{if(Date.now()>=end)return;points=Math.max(0,points+(i?-1:1));spawn()}
 field.append(btn)
 }
 next=Date.now()+1050
 }
 gameTimer=setInterval(async()=>{
 let ms=end-Date.now()
 score.textContent=Math.max(0,Math.ceil(ms/1000))+'초 남음 · '+points+'개'
 if(ms<=0){
 clearInterval(gameTimer);field.replaceChildren()
 const result=await sync({kind:'catch',points})
 field.textContent=result||(points>=8?'♥ 성공! 둘 다 30 XP를 받았어요.':'한 번 더 도전해 봐요!')
 let again=document.createElement('button');again.textContent='다시 하기';again.onclick=hearts;field.append(again)
 }else if(Date.now()>next)spawn()
 },80)
 }
}
$('modal').addEventListener('close',()=>clearInterval(gameTimer))


render();sync();setInterval(()=>sync(),3500)


