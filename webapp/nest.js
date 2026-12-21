let lastBirthdays=""
const pairNames=['권능','나라'],pets=['사자','토끼'],moods=['😊 행복해','🥰 설레','😴 졸려','🥹 보고 싶어','😌 편안해','😵 피곤해'],acts=['쉬는 중','일하는 중','이동 중','게임 중','밥 먹는 중','공부 중','자러 가는 중'],signals=['하트 보내기','안아주기','뽀뽀','놀아줘'],hearts=['♥','🤗','💋','🎈']
const tabId=Math.random().toString(36).slice(2)+Date.now().toString(36)
let who=['0','1'].includes(localStorage.nestWho)?localStorage.nestWho:'x',live={},seen=false,busyPing=false,changing=false,layoutEdit=null,layoutRev=0,shownLayout='',bubbleTimer,actionTimer,follow=-1,until=0,lastTime='',greeted=false
const decor=['🪴','🧸','🛋️','🪑','🪞','🌵','🐟','🛏️','🎹','💐'],paints=['노을','라벤더','살구','민트']
const defaults='0;1,147,245;0,657,248;9,539,343'
function profile(i){return (live['p'+i]||'0,0,').split(',')}
function linked(){return who!=='x'}
function nestUrl(op,v){return 'nest.jsp?'+new URLSearchParams({tab:tabId,me:who,op,v,rev:layoutRev})}
async function talk(op='ping',v=''){
 if(!connected||op==='ping'&&(busyPing||changing||document.hidden))return
 if(op==='ping')busyPing=true;else changing=true
 const mine=who,order=++talk.ticket
 try{
 let res=await request(nestUrl(op,v))
 let data=await res.json()
 if(order<talk.last||mine!==who)return
 talk.last=order;live=data;seen=true
 const event=live['e'+who]
 if(event){
 const [id,type,at]=event.split(','),store='nestRead'+who
 if(Number(id)>Number(localStorage[store]||0)){localStorage[store]=id;if(Date.now()-Number(at)<86400000)respond(+type,false)}
 }
 paintStatus();redrawDecor();plans();if(route==='calendar'&&$('events')&&lastBirthdays!==[profile(0)[2],profile(1)[2]].join()){calendar()}
 }catch(e){if(op==='ping'){seen=false;paintStatus()}else throw e}
 finally{if(op==='ping')busyPing=false;else changing=false}
}
talk.ticket=0;talk.last=0
function bye(){
 if(connected&&linked())fetch(nestUrl('bye',''),{method:'POST',headers:{'X-Key':key},keepalive:true}).catch(()=>{})
}
addEventListener('pagehide',bye)
document.addEventListener('visibilitychange',()=>{if(document.hidden)bye();else talk()})
setInterval(()=>talk(),2600)
function nestHome(full=false){
 stopPetals()
 follow=-1;
 const rooms=[['침실','일기','#diary',18,33],['서재','사진첩','#album',72,33],['거실','오락실','#',18,63],['주방','메뉴 뽑기','#',72,63]]
 view.innerHTML=`<div id="nest" class="${full?'wide':''}">
 <section class="duet">
 ${full?'':`<div class="portrait"><img id="heroPhoto" alt="권능과 나라의 결혼사진"><div class="vows"><div class="script">Our love story</div><h1>권능 <em>&</em> 나라</h1><button class="date" onclick="settings()"><span>♥</span>${anniversary()}</button></div></div>`}
 <div class="garden">
 <div id="house">${cottage()}<div id="party"></div>
 <div class="skybar"><a href="${full?'#home':'#house'}">${full?'← 홈':'우리집 ↗'}</a><button onclick="shop()">집 꾸미기</button></div>
 ${rooms.map(([n,h,url,x,y],i)=>'<button class="room" style="left:'+x+'%;top:'+y+'%" onclick="enterRoom('+i+')" title="'+h+'">'+n+' <span>›</span></button>').join('')}
 <div id="things"></div><a class="mailbox" href="#letters" aria-label="편지함" title="편지함"><svg viewBox="0 0 60 78"><path d="M27 35H34V75H27Z" fill="#8c4838"/><rect x="3" y="16" width="53" height="32" rx="11" fill="#ac4046"/><path d="M3 46V30A13 13 0 0 1 29 30V46Z" fill="#ed8071"/><path d="M8 30H24" stroke="#602e34" stroke-width="4"/><path d="M40 32V3H57V16H42" fill="#ffdc83" stroke="#ab4c3c" stroke-width="3"/></svg></a>
 ${[0,1].map(i=>'<button class="resident" id="human'+i+'" aria-label="'+pairNames[i]+'" onclick="resident('+i+')"><canvas></canvas></button><button class="petwalk" id="buddy'+i+'" onclick="petTap('+i+')" aria-label="'+pets[i]+'"><canvas width="180" height="180"></canvas></button>').join('')}
 <div id="speech" hidden></div><button class="gameTV" title="오락실" aria-label="오락실" onclick="enterRoom(2)">▶</button>
 </div></div></section>
 <div id="design"></div>
 <section id="together"><div class="now"><h2>지금, 우리</h2><button onclick="identity()">${linked()?pairNames[who]+'로 접속 중　⌄':'내 이름 선택하기　›'}</button></div>
 ${linked()?'':'<p class="welcome">기기마다 권능 또는 나라를 선택하면 집에 캐릭터가 나타나요.</p>'}<div class="people"><div id="mate0"></div><div id="mate1"></div>
 <div class="affection">${signals.map((n,i)=>'<button onclick="sendLove('+i+')"><b>'+hearts[i]+'</b>'+n+'</button>').join('')}</div></div></section>
 <div class="companions"><button onclick="wardrobe()">사자와 토끼 옷장　›</button><span id="tip"></span></div></div>
 ${full?`<section class="links">${Object.keys(hints).map(k=>'<a class="tile" href="#'+k+'">'+icon(k)+'<div><b>'+menus[k]+'</b><small>'+hints[k]+'</small></div></a>').join('')}</section>`:''}`
 if(cover&&$('heroPhoto'))$('heroPhoto').src=cover
 layoutEdit=null;shownLayout='';lastTime=''
 for(let i=0;i<2;i++){portrait($('human'+i).firstChild,i,4)}
 $('house').addEventListener('pointermove',wander)
 $('house').addEventListener('pointerleave',()=>follow=-1)
 paintStatus();redrawDecor();timeOfDay()
 if(!greeted&&['home','house'].includes(route)){greeted=true;wake=Date.now()+4200;until=Date.now()+2200;speak(linked()?pairNames[who]+', 어서 와! ♥':'반가워! 우리를 눌러 봐.',3500)}
 talk();dashboard()
}
function timeOfDay(){
 if(!$('house'))return
 const d=new Date(),h=d.getHours(),mm=today().slice(5),night=h>=19||h<6
 const season=night?'night':h>=16?'dusk':'day'
 let special=[]
 if(mm==='12-25')special.push('🎄 메리 크리스마스')
 if(game.wedding?.slice(5)===mm)special.push('💍 결혼기념일')
 for(let i=0;i<2;i++)if(profile(i)[2]===mm)special.push('🎂 '+pairNames[i]+' 생일')
 let k=season+special.join()+String(h)
 if(lastTime===k)return
 lastTime=k;$('house').dataset.time=season
 $('party').textContent=special.join(' · ');$('house').classList.toggle('festival',!!special.length)
 $('tip').textContent=night?'밤이 되면 이불을 덮어요. 살짝 눌러 보세요.':'사자와 토끼를 눌러 대화해 보세요.'
}
function paintStatus(){
 if(!$('mate0'))return
 for(let i=0;i<2;i++){
 const on=seen&&live['on'+i],p=profile(i),self=String(i)===who
 let html=`<button class="profile" onclick="resident(${i})"><canvas></canvas><div><b>${pairNames[i]}${self?' · 나':''}</b><small class="${on?'online':''}">${!seen?'연결 확인 중':on?'● 접속 중':'오프라인'}</small><div>${live['p'+i]?moods[p[0]]+'　'+acts[p[1]]:self?'내 상태 설정하기':'아직 상태가 없어요'}</div></div></button>`
 let el=$('mate'+i)
 if(el.dataset.body!==html){el.dataset.body=html;el.innerHTML=html;portrait(el.querySelector('canvas'),i,4)}
 $('human'+i).hidden=!on
 }
 timeOfDay()
}
function identity(){
 show('<h2>누구로 접속할까요?</h2><p>이 브라우저에서 사용할 이름을 골라 주세요. 기기마다 하나씩 선택하면 두 사람이 집에 나타나요.</p><div class="identify">'+pairNames.map((n,i)=>'<button class="soft" onclick="setWho('+i+')"><canvas id="select'+i+'"></canvas>'+n+'</button>').join('')+'</div>'+(linked()?'<button class="soft" onclick="setWho(\'x\')">접속 표시 끄기</button>':''))
 for(let i=0;i<2;i++)portrait($('select'+i),i,4)
}
async function setWho(i){
 who=String(i);localStorage.nestWho=who
 if(linked())localStorage.duoWho=who
 box.close();nestHome(route==='house');await talk()
 if(linked())profileEditor()
}
function profileEditor(){
 const p=profile(who)
 function select(id,items,n){return '<select id="'+id+'">'+items.map((x,i)=>'<option value="'+i+'" '+(i==n?'selected':'')+'>'+x+'</option>').join('')+'</select>'}
 show('<h2>'+pairNames[who]+'의 상태</h2><form id="profileForm"><label for="mood">지금 기분</label>'+select('mood',moods,p[0])+'<label for="doing">무엇을 하고 있나요?</label>'+select('doing',acts,p[1])+'<label for="birthday">생일 (선택 · 월과 일만 저장)</label><input type="date" id="birthday" value="'+(p[2]?'2000-'+esc(p[2]):'')+'"><div class="actions"><button class="primary">저장하기</button></div><p id="err" class="error"></p></form>')
 $('profileForm').onsubmit=async e=>{e.preventDefault();try{await talk('profile',[$('mood').value,$('doing').value,$('birthday').value.slice(5)].join(','));box.close();toast('상태를 공유했어요.')}catch(e){error(e)}}
}
function resident(i){
 if(!linked())return setWho(i)
 if(+who===i)return profileEditor()
 show('<h2>'+pairNames[i]+'에게</h2><div class="actions">'+signals.map((n,k)=>'<button class="soft" onclick="box.close();sendLove('+k+')">'+hearts[k]+' '+n+'</button>').join('')+'</div>')
}
async function sendLove(i){
 if(!linked())return identity()
 if(changing)return
 try{await talk('send',String(i));respond(i,true)}catch(e){error(e)}
}
function respond(i,sent){
 const n=pairNames[1-Number(who)]
 let msg=sent?n+'에게 '+['하트를 보냈어요','포옹을 보냈어요','뽀뽀를 보냈어요','같이 놀자고 했어요'][i]:n+['의 하트가 도착했어요','의 따뜻한 포옹!','의 뽀뽀가 도착했어요','가 같이 놀자고 해요'][i]
 if(sent&&!live['on'+(1-Number(who))])msg+=' · 24시간 내 접속 시 마지막 한 건이 보여요'
 const target=box.open?box:document.body
 const fx=document.createElement('div');fx.className='shower'
 const banner=document.createElement('div');banner.textContent=msg;fx.append(banner)
 for(let k=0;k<28;k++){
 let el=document.createElement('i');el.textContent=k%3?'♥':hearts[i];el.style.cssText='left:'+Math.random()*94+'%;font-size:'+(15+Math.random()*32)+'px;animation-delay:'+Math.random()+'s';fx.append(el)
 }
 target.append(fx);setTimeout(()=>fx.remove(),4100)
 if($('house')){$('house').dataset.action=String(i);clearTimeout(actionTimer);actionTimer=setTimeout(()=>{if($('house'))delete $('house').dataset.action},3000);speak(['두근두근 ♥','꼬옥 안아주기','쪽! ♥','거실 TV로 놀러 가자!'][i])}
}
function enterRoom(i){
 if(i<2){location.hash=i?'album':'diary';return}
 if(i===2)return openArcade()
 if(i===3)return chooseDish()

}

function speak(text,ms=2600){
 if(!$('speech'))return
 $('speech').hidden=false;$('speech').textContent=text;clearTimeout(bubbleTimer)
 bubbleTimer=setTimeout(()=>{if($('speech'))$('speech').hidden=true},ms)
}
function wander(e){
 if(e.pointerType!=='mouse'||layoutEdit||Date.now()<until)return
 const box=$('house').getBoundingClientRect(),x=(e.clientX-box.left)/box.width*100
 follow=x<50?0:1;destination=Math.max(8,Math.min(92,x));wake=Date.now()+3500
}
const petX=[22,78]
let wake=0,destination=50,pairPlay=0,lastFrame=0
function petTap(i){
 if(layoutEdit)return
 wake=Date.now()+6500;until=Date.now()+3100;follow=-1;pairPlay=Date.now()
 const lines=i?['사자야, 내 지팡이 돌려줘!','나라야, 오늘 간식은 뭐야?','권능이랑 나라랑 같이 놀자!','거실 TV를 누르면 게임이 나와!']:['내 선글라스 어디 갔지?','토끼야, 딱 한 판만 더!','권능아, 설거지했어?','나라가 제일 좋아하는 꽃은?']
 speak(lines[Math.floor(Math.random()*lines.length)],3100)
}
function wardrobe(){
 let stats=[]
 try{stats=JSON.parse(localStorage.doodleBest||'[]')}catch{}
 show('<h2>사자와 토끼 옷장</h2><p>미니게임 TWO에서 이 기기로 달성한 진화 모습으로 갈아입어요. 선택한 모습은 함께 보여요.</p>'+pets.map((name,i)=>'<h3>'+name+'</h3><div class="costumes">'+[1,3,6,10].map((n,k)=>'<button class="'+(+live['skin'+i]===k?'wear':'')+'" onclick="wear('+i+','+k+')" '+((stats?.[i]?.lv||1)<n?'disabled':'')+'><canvas width=140 height=140 id="cost'+i+k+'"></canvas><small>Lv.'+n+'</small></button>').join('')+'</div>').join(''))
 for(let i=0;i<2;i++)for(let k=0;k<4;k++)$('cost'+i+k).getContext('2d').drawImage(drawings[i][k][0],0,0,140,140)
}
async function wear(i,k){try{await talk('look',i+','+k);box.close();wake=Date.now()+4000;speak('새 모습 어때?')}catch(e){error(e)}}
function walk(t){
 requestAnimationFrame(walk)
 if(t-lastFrame<90||!$('house')||document.hidden||box.open)return
 const elapsed=Math.min(180,t-lastFrame);lastFrame=t
 const now=Date.now(),night=$('house').dataset.time==='night'&&now>wake,play=now<until||(!night&&t%31500>27300)
 if(now>wake)follow=-1
 for(let i=0;i<2;i++){
 const el=$('buddy'+i),ctx=el.firstChild.getContext('2d')
 let dest=play?50+(i?1:-1)*(5+Math.sin(t*.009)*2):night?(i?77:23):follow===i?destination:(i?71:29)+Math.sin(t*.00068+i)*16
 let dx=Math.max(-1,Math.min(1,(dest-petX[i])/3))*elapsed*.024
 petX[i]+=dx
 el.style.left=petX[i]+'%'
 el.style.transform='translate(-50%,'+(play?-Math.abs(Math.sin(t*.009+i))*34:night?0:Math.sin(t*.013+i)*4)+'%) rotate('+(play?Math.sin(t*.02)*14:0)+'deg)'
 let frame=night?4:play?5:Math.floor(t/165)%31===0?4:Math.floor(t/160)%4
 ctx.clearRect(0,0,180,180);ctx.drawImage(drawings[i][Number(live['skin'+i])||0][frame],0,0,180,180)
 if(night){
 ctx.fillStyle=i?'#f8b0aa':'#a7cde5';ctx.strokeStyle='#60434a';ctx.lineWidth=4;ctx.beginPath();ctx.roundRect(26,110,130,59,14);ctx.fill();ctx.stroke()
 ctx.fillStyle='#fff';ctx.font='bold 25px Georgia';ctx.fillText('♥   ♥   ♥',43,149)
 ctx.strokeStyle='#4d4964';ctx.strokeText('zZ',138,37+Math.sin(t*.003)*5);ctx.fillText('zZ',138,37+Math.sin(t*.003)*5)
 }
 }
}
requestAnimationFrame(walk)
function redrawDecor(){
 if(!$('things'))return
 let value=layoutEdit?layoutEdit.map(x=>String(x)).join(';'):live.layout||defaults
 if(shownLayout===value)return
 shownLayout=value
 let [theme,...items]=value.split(';')
 $('house').dataset.paint=theme
 $('things').innerHTML=items.map((v,i)=>{const [k,x,y]=v.split(',').map(Number);return '<button class="furniture" aria-label="가구 '+(i+1)+'" style="left:'+x/8+'%;top:'+y/5.2+'%" data-item="'+i+'">'+decor[k]+'</button>'}).join('')
}
function shop(){
 if(!seen)return toast('연결 상태를 확인해 주세요.')
 if(layoutEdit)return
 layoutEdit=(live.layout||defaults).split(';').map((x,i)=>i?x.split(',').map(Number):Number(x))
 layoutRev=Number(live.rev||0);$('house').classList.add('editing')
 $('design').innerHTML='<div class="workshop"><div class="row"><b>집 꾸미기</b><select aria-label="집 색상" id="tint">'+paints.map((t,i)=>'<option value="'+i+'">'+t+'</option>').join('')+'</select><button class="soft" onclick="endShop()">취소</button><button class="primary" id="saveLayout">저장</button></div><p>소품을 눌러 놓고 원하는 곳으로 끌어요. 놓은 소품을 톡 누르면 치워요. 최대 14개까지 무료예요.</p><div class="catalog">'+decor.map((d,i)=>'<button onclick="place('+i+')">'+d+'</button>').join('')+'</div><div class="error" id="layoutMsg"></div></div>'
 $('tint').value=layoutEdit[0];$('tint').onchange=e=>{layoutEdit[0]=Number(e.target.value);redrawDecor()}
 $('things').onpointerdown=dragItem
 $('saveLayout').onclick=async e=>{
 const btn=e.target;btn.disabled=true
 try{await talk('layout',layoutEdit.join(';'));endShop();toast('두 사람의 집에 저장했어요.')}catch(err){btn.disabled=false;if($('layoutMsg'))$('layoutMsg').textContent='저장을 못 했어요. 취소 후 최신 배치를 확인해 주세요.'}
 }
 $('house').scrollIntoView({block:'start',behavior:'smooth'})
}
function place(k){
 if(layoutEdit.length>14)return toast('소품은 14개까지 놓을 수 있어요.')
 layoutEdit.push([k,305+(layoutEdit.length*38)%200,395]);redrawDecor()
}
function dragItem(e){
 const node=e.target.closest('.furniture');if(!layoutEdit||!node)return
 e.preventDefault();const id=Number(node.dataset.item)+1,startX=e.clientX,startY=e.clientY,rect=$('house').getBoundingClientRect()
 let moved=false
 node.setPointerCapture(e.pointerId)
 node.onpointermove=ev=>{
 if(Math.hypot(ev.clientX-startX,ev.clientY-startY)<5&&!moved)return
 moved=true
 let x=Math.max(34,Math.min(766,Math.round((ev.clientX-rect.left)/rect.width*800))),y=Math.max(103,Math.min(488,Math.round((ev.clientY-rect.top)/rect.height*520)))
 node.style.left=x/8+'%';node.style.top=y/5.2+'%';node.dataset.xy=x+','+y
 }
 node.onpointerup=()=>{
 if(!moved)layoutEdit.splice(id,1)
 else layoutEdit[id]=[layoutEdit[id][0],...node.dataset.xy.split(',').map(Number)]
 shownLayout='';redrawDecor()
 }
 node.onpointercancel=()=>{shownLayout='';redrawDecor()}
}
function endShop(){
 layoutEdit=null;$('house').classList.remove('editing');$('design').innerHTML='';redrawDecor()
}


