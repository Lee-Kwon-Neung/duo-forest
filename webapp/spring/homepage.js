const prettyDate=d=>new Intl.DateTimeFormat('ko-KR',{month:'long',day:'numeric',weekday:'short'}).format(new Date(d+'T12:00:00'))
const signalArt='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 17V5l11-2v12M9 9l11-2"/><ellipse cx="6" cy="18" rx="3" ry="2.5"/><ellipse cx="17" cy="16" rx="3" ry="2.5"/></svg>'
const soundHome=new Audio();soundHome.loop=true;soundHome.volume=.3
let musicWanted=false
function homeSound(){
 const b=$('listen')
 if(!b)return
 const active=musicWanted&&!['game','two','piggy','forest'].includes(route)&&!document.hidden
 b.innerHTML=signalArt+'<span>'+(musicWanted?'음악 끄기':'음악 켜기')+'</span>';b.setAttribute('aria-pressed',String(musicWanted));b.setAttribute('aria-label',musicWanted?'음악 끄기':'음악 켜기')
 if(!active){soundHome.pause();return}
 if(!soundHome.src)soundHome.src='spring/sunday.wav'
 if(soundHome.paused)soundHome.play().catch(e=>{if(e.name==='AbortError')return;musicWanted=false;homeSound();toast('음악을 다시 눌러 주세요.')})
}
$('listen').onclick=()=>{musicWanted=!musicWanted;homeSound()}
document.addEventListener('visibilitychange',homeSound)
const motif='<svg viewBox="0 0 72 66" fill="none" aria-hidden="true"><path d="M35 58C23 47 1 31 6 16S28 4 35 22C44 2 60 2 65 14S52 43 35 58Z" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/><path d="M11 19Q16 5 26 16" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>'
function scenery(){
 return '<section class="panorama"><div id="floaters" aria-hidden="true"></div><div class="dedication"><div class="folioDate">'+new Date().getFullYear()+'년 '+prettyDate(today())+'</div><h1>권능 '+motif+' 나라</h1><button class="date" onclick="settings()">'+anniversary()+'</button><div class="inkBtns"><button class="primary" onclick="compose(\'diary\')">✎　일기 쓰기</button><button class="soft" onclick="compose(\'letters\')">✉　편지 쓰기</button></div></div><button class="instant" aria-label="결혼사진 크게 보기" onclick="light(\'heroPhoto\')"><img id="heroPhoto" alt="권능과 나라의 결혼사진"><span>우리의 첫 페이지 '+motif+'</span></button></section>'
}
let springToken=0,particles=null
function stopPetals(){springToken++;if(particles){particles.destroy(true);particles=null}}
async function petals(){
 const host=$('floaters'),ticket=springToken
 if(!host||matchMedia('(prefers-reduced-motion:reduce)').matches||navigator.connection?.saveData)return
 try{
 if(!window.Phaser)await (petals.ready??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='vendor/phaser-3.90.0.min.js';s.onload=ok;s.onerror=no;document.head.append(s)}))
 if(!host.isConnected||ticket!==springToken)return
 const mobile=innerWidth<650
 particles=new Phaser.Game({type:Phaser.CANVAS,parent:host,width:1100,height:400,transparent:true,banner:false,audio:{noAudio:true},input:{keyboard:false,mouse:false,touch:false,gamepad:false},fps:{target:24,forceSetTimeOut:true},scene:{
 create(){
 const g=this.make.graphics({add:false})
 g.fillStyle(0xf6989e,.9);g.fillEllipse(8,6,15,8);g.fillStyle(0xffd7ca,1);g.fillEllipse(6,5,10,5);g.generateTexture('petal',17,13);g.destroy()
 this.leaves=Array.from({length:mobile?12:24},(_,i)=>this.add.image(Math.random()*1100,Math.random()*400,'petal').setAlpha(.42+Math.random()*.48).setScale(.36+Math.random()*.63))
 },update(t,delta){
 if(document.hidden||!host.isConnected||host.getBoundingClientRect().bottom<0||box.open)return
 this.leaves.forEach((s,i)=>{s.y+=delta*(.009+i%5*.004);s.x-=delta*(.017+Math.sin(i+t*.001)*.017);s.rotation+=delta*(.0007+i%4*.0005);if(s.x<0)s.x=1100;if(s.y>410){s.y=-9;s.x=Math.random()*1200}})
 }}})
 }catch{}
}
function extrasForMonth(ym){
 const year=Number(ym.slice(0,4)),out=[]
 const add=(mmdd,title)=>{
 if(!mmdd||mmdd.slice(0,2)!==ym.slice(5))return
 let d=year+'-'+mmdd;if(mmdd==='02-29'&&new Date(d+'T12:00:00').getMonth()!==1)d=ym+'-28'
 if(/^\d{4}-\d\d-\d\d$/.test(d))out.push({title,date:d,auto:true})
 }
 if(game.wedding&&year>=Number(game.wedding.slice(0,4)))add(game.wedding.slice(5),'♥ 결혼기념일')
 for(let i=0;i<2;i++)add(profile(i)[2],pairNames[i]+' 생일')
 return out
}
function goDate(d){chosen=d;month=d.slice(0,7);location.hash='calendar';if(route==='calendar')calendar()}
function createDate(d=today(),title=''){compose('calendar');$('when').value=d;$('subject').value=title}
function plans(){
 if(!$('agenda'))return
 const list=records.filter(r=>r.kind==='calendar'&&r.date>=today())
 const now=new Date()
 for(let i=0;i<13;i++)list.push(...extrasForMonth(day(new Date(now.getFullYear(),now.getMonth()+i,1)).slice(0,7)).filter(r=>r.date>=today()))
 const signature=today()+JSON.stringify(list.map(r=>[r.title,r.date]));if($('agenda').dataset.rows===signature)return;$('agenda').dataset.rows=signature
 const rows=list.sort((a,b)=>a.date.localeCompare(b.date)).slice(0,2)
 $('agenda').innerHTML=rows.map(r=>{
 const diff=Math.round((Date.parse(r.date)-Date.parse(today()))/86400000)
 return '<button class="meet" data-date="'+esc(r.date)+'"><span><b>'+esc(r.title)+'</b><small>'+prettyDate(r.date)+'</small></span><em>'+(diff?'D−'+diff:'오늘')+'</em></button>'
 }).join('')||'<p>둘이서 하고 싶은 일, 하나 정해 볼까요?</p>'
 $('agenda').querySelectorAll('button').forEach(b=>b.onclick=()=>goDate(b.dataset.date))
}
function quickMenu(){
 return '<section class="quick">'+Object.keys(verbs).map(k=>{
 const list=records.filter(r=>r.kind===k)
 return '<a href="#'+k+'">'+icon(k)+'<div><b>'+menus[k]+' <span>›</span></b><small>'+esc(list[0]?.title||hints[k])+'</small></div></a>'
 }).join('')+'</section>'
}
function dashboard(){
 const full=route==='house'
 if(route!=='home'&&!full)return
 if(!full){
 const nest=$('nest')
 nest.classList.add('wide','inGarden')
 nest.querySelector('.portrait').remove()
 view.querySelector('.links')?.remove()
 nest.querySelector('.skybar a').remove()
 nest.insertAdjacentHTML('beforebegin',scenery()+'<section class="todayRow"><article class="daily"><div class="cardTop"><h2>오늘의 질문</h2><button class="more" onclick="answerHistory()">지난 답변 ›</button></div><div id="daily"></div></article><article class="plan"><div class="cardTop"><h2>다가오는 날</h2><a class="more" href="#calendar">달력 ›</a></div><div id="agenda"></div><div class="planBtns"><button onclick="createDate()">＋ 약속 잡기</button><button onclick="dateIdea()">데이트 뽑기</button></div></article></section><div id="shortcuts"></div>')
 document.querySelector('.todayRow').append($('together'))
 if(cover)$('heroPhoto').src=cover
 nest.querySelector('.duet').insertAdjacentHTML('beforebegin','<div class="title"><h2>우리집</h2><a class="more" href="#house">크게 보기 ›</a></div>')
 $('shortcuts').innerHTML=quickMenu();plans();loadDaily();petals()
 }
 syncHome()
}
async function syncHome(){
 const n=seq
 try{await refresh();if(n!==seq||!$('shortcuts'))return
 $('shortcuts').innerHTML=quickMenu();plans()
 }catch(e){toast(e.message)}
}
function dateIdea(){
 const ideas=[['동네 산책 사진전','각자 마음에 드는 장면을 세 장씩 찍고, 서로의 베스트 컷을 골라 사진첩에 남겨요.'],['둘만의 심야 영화관','한 사람은 영화, 한 사람은 간식을 맡아요. 끝나면 서로 한 줄 감상평을 들려줘요.'],['추억의 식탁','처음 같이 먹었던 음식을 다시 맛보며 그날의 기억을 맞춰 봐요.'],['우리 동네 여행자','가 본 적 없는 골목으로 걸어가서 처음 만나는 카페에 들어가 봐요.'],['오천 원 선물 교환','같은 가게에서 서로가 좋아할 물건을 몰래 골라 교환해요.'],['나란히 그림 그리기','서로의 얼굴을 1분 안에 그리고 두 작품에 제목을 붙여 봐요.']]
 dateIdea.index=((dateIdea.index??Math.floor(Math.random()*ideas.length))+1)%ideas.length
 const [name,txt]=ideas[dateIdea.index]
 show('<h2>'+name+'</h2><p>'+txt+'</p><div class="actions"><button class="soft" onclick="dateIdea()">다른 제안</button><button class="primary" id="planIt">일정에 담기</button></div>')
 $('planIt').onclick=()=>{createDate(today(),name);$('body').value=txt}
}
addEventListener('focus',()=>{if(connected&&!box.open&&route==='home'){syncHome();loadDaily()}})

