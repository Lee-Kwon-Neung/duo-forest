// 두 겹의 달빛 마을. 기존 진행 키는 그대로 두고 확장 기록만 분리한다.
const echoKey='piggy.echo.1', originPos=village.map(v=>[v.x,v.y])
const places=['인형 수선소','그림자 숨바꼭질','저주받은 회전목마','안개 낚시','거울 미로','사라진 얼굴','무궁화꽃','거울 연못','다락방 잡화점','비밀 지하실','두 사람의 작업실']
const sites=[[530,360],[1040,689],[1200,346],[185,625],[521,739],[905,397],[1175,811],[208,412],[782,548],[965,885],[1370,286]]
const prizes=['실타래','고추','별사탕','얼음','거울 조각','촛불','버섯']
const clues=['인형의 등에는 실로 꿰맨 날개 자국이 있다.','그림자는 점주보다 한 발 늦게 멈췄다.','회전목마의 빈자리에 작은 발굽이 찍혀 있다.','물속에서 건진 표에 「두 명」이라고 쓰여 있다.','거울 속 계단은 지하로 이어진다.','점주의 얼굴 밑에서 단추 눈이 보였다.','인형은 우리를 잡으려던 게 아니었다.']
const recipes=[['깃털','실타래','임시 날개','점프 높이 증가'],['똥','고추','불똥','두 겹을 한 번에'],['똥','얼음','냉동 똥','다음 공격 지연'],['똥','별사탕','무지개 똥','빗나가도 추적'],['똥','버섯','분열 똥','세 갈래로 발사'],['사과','꿀','꿀사과','시작 체력 +2'],['거울 조각','촛불','거울 등불','지하실 길 열기'],['아이스크림','날개','유니콘','하늘로!']]
let run={},portrait,tab=0,prints=[],bookRoom='',lastWeather=-1
function restoreRun(cont){
 let old={}
 try{old=JSON.parse(localStorage.getItem(echoKey))||{}}catch{}
 run={items:[],made:[],wins:[],heard:[],clock:0,dark:false,ammo:0,won:false,...(cont?old:{}),ends:old.ends||[]}
 if(step===5){step=4;run.won=true;give('아이스크림');if(!run.made.includes(7))run.made.push(7);if(!run.ends.length)run.ends.push('구름 소풍')}
 for(let i=1;i<step;i++)rewardMain(i)
 prints=[];lastWeather=-1;routine()
}
function persist(){localStorage.setItem(echoKey,JSON.stringify(run))}
function give(v){if(!run.items.includes(v))run.items.push(v)}
function rewardMain(i){give(['','깃털','날개','똥'][i])}
const made=i=>run.made.includes(i), has=i=>run.wins.includes(i)
const sky=()=>Math.floor(run.clock/36)%4
const skyText=()=>['아침 · 햇살','오후 · 비','황혼 · 안개','한밤 · 천둥'][sky()]
const unlocked=()=>run.basement&&run.wins.length===7&&step>=4&&run.heard.length===5
function visible(i){return i===7||i===8||i===9&&made(6)||i===10&&unlocked()&&!run.dark||i<7&&(i>=4)===run.dark}
function route(i){
 if(!visible(i))return
 if(mode!=='walk')walk()
 const [x,y]=sites[i];target={x,y,site:i};chirp(1.26)
}
function villageUI(){
 let goal=run.dark?'거울 연못으로 돌아가기':run.won?(unlocked()?'두 사람의 작업실':'남은 단서 찾기'):objectives[step]
 let act=run.dark?'route(7)':run.won?(unlocked()?'route(10)':'book(0)'):'go('+step+')'
 ui.innerHTML=topUI()+btn(goal+'<small>'+(run.dark?'뒤집힌 마을':skyText())+'　↗</small>',act,'hint')+
 '<div class="center tools">'+btn('수첩 · '+(Math.min(step,4)>0?Math.min(step,4)-1+run.wins.length:0)+'/10','book(0)')+btn('조합','book(2)')+btn(run.dark?'돌아가기':'거울 연못','route(7)')+'</div>'+
 (near>=0?btn(village[near].name+' · 대화　E','meet('+near+')','center primary interact'):'')
}
const tell=(a,b,done=walk)=>talk([['삐요',a],['피기',b]],done)
const whispers=['지붕에서 다 봤어. 인형은 아직 널 기다려.','물에 하늘이 없지? 인형이 하늘을 접어 버렸어.','그 애 등도 꿰매 줬는데… 날개가 안 돋더라.','거울 등불을 들고 남동쪽 계단을 찾아.','내가 버린 건 인형 하나뿐인데… 왜 둘이 우는 거야?']
function echoMeet(i){
 if(run.dark){
 if(!run.heard.includes(i))run.heard.push(i)
 persist();return talk([[village[i].name,whispers[i]],['피기',['그럼 이번엔 내가 찾으러 갈게.','다시 펼쳐 주고 싶어.','날개가 없어도 데려갈 수 있어.','발밑이 따뜻해졌어.','…아저씨도 울고 있잖아요.'][i]]],walk)
 }
 talk([[village[i].name,['우리 아직 못 들은 얘기가 있어. 거울 연못으로 가자.','소풍에 그 애도 부를까?','돗자리는 내가 꿰맬게!','땅속에서 누가 종을 울려.','문 닫았어. 오늘은 나도 소풍 갈 거야.'][i]]],walk)
}
function enterSite(i){
 walking=false;target=null
 if(i<7)return beginTrial(i)
 if(i===7){
 if(step<2)return tell('연못이 잠들었어. 개굴이의 노래가 필요해.','왼쪽 위 길 안내를 따라갈게.')
 run.dark=!run.dark;persist();prints=[]
 return tell(run.dark?'쉿. 물에 하늘이 안 비쳐.':'바람이 다시 따뜻해졌네.',run.dark?'저 트럭… 숨 쉬잖아. 다들 만나 볼까?':'깃털도 이제 제대로 떨어져.')
 }
 if(i===8)return room('다락방 잡화점')
 if(i===9){run.basement=true;persist();return room('비밀 지하실')}
 if(i===10){
 if(!run.won)return tell('작업실 안에서 연필 소리가 들려.','아이스크림을 찾아서 같이 오자.')
 markEnding('빈자리의 주인');talk([['삐요','피기야, 우리가 어디서 태어났는지 알아?'],['피기','엄마 뱃속?'],['삐요','아니. 어느 부부가 같이 웃던 밤이야.'],['피기','그럼 난 처음부터 행복했던 거네.']],()=>{markEnding('둘이 웃던 밤');setMode('origin',btn('수첩에 간직하기','walk()','primary center interact'))})
 }
}
function room(name){
 bookRoom=name
 let s=name==='비밀 지하실'?'낡은 상자 안, 한 줄짜리 편지.<p>“내 날개는 안 자라나 봐. 그래도 옆자리는 비워 둘래?”</p>자리표 두 장을 수첩에 끼웠다.':
 skyText()+'<p>“비가 오면 사과를 씻어 오고, 맑으면 벌통을 열지. 실 한 가닥이나 깃털 하나만 빌려주겠니?”</p>'+
 btn('한때 쉬기','rest()')+btn(sky()===1||sky()===3?'사과 교환':'꿀 교환','trade()')+'<p>'+(run.items.join(' · ')||'빈 가방')+'</p>'
 setMode('book','<section class="folio room"><h2>'+name+'</h2>'+s+btn('나가기','walk()')+'</section>')
}
function rest(){run.clock=(Math.floor(run.clock/36)+1)*36;routine();persist();room(bookRoom)}
function trade(){
 if(!run.items.some(v=>v==='실타래'||v==='깃털'))return tell('수선소에서 실을 얻거나 개굴이를 만나 봐.','잠시 빌려주면 되는 거지?',()=>room(bookRoom))
 give(sky()%2?'사과':'꿀');persist();chirp(1.36);room(bookRoom)
}
function flip(){
 if(!sound)return
 try{
 const c=flip.ctx??=new AudioContext(),a=c.createBuffer(1,Math.floor(c.sampleRate*.19),c.sampleRate),d=a.getChannelData(0)
 let x=0;for(let i=0;i<d.length;i++){x=.74*x+.26*(Math.random()-.5);d[i]=x*.32*Math.sin(pi*i/d.length)}
 let n=c.createBufferSource();n.buffer=a;n.connect(c.destination);n.start()
 }catch{}
}
function book(i=0){
 tab=i;bookRoom='';flip()
 let body=''
 if(!i){
 body='<svg viewBox="0 0 320 135"><path d="M32 72 Q12 13 126 14 T300 38 Q326 120 188 125 T32 72Z M53 61 Q160 100 190 24 M147 52 L146 102 Q191 47 267 74" fill="none" stroke="#7a593c" stroke-dasharray="4 3"/>'+village.map(n=>'<text x="'+n.x/4.8+'" y="'+n.y/8.5+'">✦ '+n.name+'</text>').join('')+'</svg><p>'+(run.dark?'뒤집힌 마을 · 다섯 친구의 비밀을 듣자':'달빛 마을 · 개굴이의 노래로 연못을 열자')+'</p>'
 body+=village.map((n,j)=>btn((run.dark?run.heard.includes(j):j<step||run.won)?'✓ '+n.name:n.name,'walk();go('+j+')')).join('')+'<hr>'
 body+=places.map((v,j)=>visible(j)?btn((has(j)?'✓ ':'')+v,'route('+j+')'):'').join('')
 body+='<p>다른 세계로 가려면 거울 연못을 눌러 봐.</p>'
 }else if(i===1){
 body='<h3>마을의 목소리 · '+run.heard.length+'/5</h3>'+village.map((n,j)=>'<p><b>'+n.name+'</b>　'+(run.heard.includes(j)?whispers[j]:other[j].split('|')[1])+'</p>').join('')+'<hr>'+places.slice(0,7).map((v,j)=>'<p>'+v+'　'+(has(j)?clues[j]:(j>=4?'뒷면':'앞면')+' · '+prizes[j])+'</p>').join('')
 }else if(i===2){
 body='<p>재료는 계속 쓸 수 있어. 특수 똥은 하나만 장착해.</p><p>가방　'+(run.items.join(' · ')||'비었어')+'</p>'+recipes.map(([a,b,c,d],j)=>'<div class="recipe"><span>'+a+' + '+b+'<br><b>'+c+'</b> · '+d+'</span>'+btn(made(j)?j>0&&j<5?run.ammo===j?'장착 중':'장착':'완성':run.items.includes(a)&&run.items.includes(b)?'조합':'위치','craft('+j+')')+'</div>').join('')+btn('기본 똥으로 변경','run.ammo=0;persist();book(2)')
 }else body='<h3>찾은 결말</h3>'+(run.ends.join(' · ')||'빈 페이지')+'<h3>두 사람의 작업실</h3><p>미니게임 '+(Math.max(0,step-1)+run.wins.length)+'/10　거울 속 대화 '+run.heard.length+'/5</p><p>거울 등불로 지하실 찾기 '+(run.basement?'✓':'…')+'<br>점주와의 약속 '+(run.won?'✓':'…')+'</p>모두 마치고 원래 마을 북동쪽으로 가 봐.'
 setMode('book','<section class="folio"><header>'+['지도','단서','조합','결말'].map((n,j)=>btn(n,'book('+j+')',j===i?'sel':'')).join('')+btn('닫기','walk()')+'</header>'+body+'</section>')
}
function craft(j){
 let [a,b,c]=recipes[j]
 if(!run.items.includes(a)||!run.items.includes(b))return tell(['개굴이와 수선소에서 하나씩 찾아.','텃밭과 그림자 숨바꼭질이야.','텃밭과 안개 낚시를 찾아 봐.','텃밭과 회전목마를 찾아 봐.','텃밭과 뒤집힌 마을 무궁화꽃이야.','잡화점에서 날씨를 바꿔 가며 교환해.','뒤집힌 마을의 미로와 사라진 얼굴을 찾아.','사과밭 날개와 점주의 아이스크림이 필요해.'][j],'수첩 지도를 보면 되겠네!',()=>book(2))
 if(!made(j))run.made.push(j)
 if(j>=1&&j<=4)run.ammo=j
 persist();chirp(1.6);if(j===7)return transform();book(2)
}
// Each row is a set of replacement faces for one stop-motion puppet.
const castNames=['피기','삐요','개굴','양털','두더지','악덕점주']
const eyeLines=[[310,130,18,17],[707,139,18,17],[1141,131,18,17],[324,518,18,16],[675,436,14,12],[1016,381,16,10],[203,813,11,11]]
const farEyes=[[360,125,6,9],[758,133,6,9],[1192,126,6,9],[374,510,6,9],null,[1074,373,10,6],[248,792,5,7]]
function rig(c,i){
 // The miner's lenses and the vendor's squint stay untouched.
 if(i>6)return
 let phase=i<4?0:i,period=3.85+phase*.13
 const elapsed=(T+phase*.57+1.92)%period
 const hurt=mode==='battle'&&i<4&&battle.inv>1.19
 if(!hurt&&elapsed>.158)return
 const lid=hurt?1:Math.min(1,elapsed/.053,(.158-elapsed)/.082)
 const palette=i===4?['#272024','#52423c','#1a1214']:i===5?['#78643d','#baa064','#483017']:i===6?['#956647','#d2ab79','#63412c']:['#9a5140','#ce856c','#6b372a']
 for(let eye of [eyeLines[i],farEyes[i]]){
 if(!eye)continue
 const [x,y,rx,ry]=eye
 c.save();c.translate(x,y);c.rotate(i===5?-.32:.12)
 c.beginPath();c.ellipse(0,0,rx,ry,0,0,TAU);c.clip()
 let h=-ry+2.12*ry*lid,z=c.createLinearGradient(0,-ry,0,h)
 palette.forEach((color,k)=>z.addColorStop(k/2,color))
 c.fillStyle=z;c.fillRect(-rx,-ry,rx*2,h+ry)
 c.strokeStyle='#341e1ba1';c.lineWidth=1.6;c.beginPath();c.moveTo(-rx,h-3);c.quadraticCurveTo(0,h+2,rx,h-3);c.stroke()
 c.restore()
 }
}
function lineAct(who,msg){
 let actor=castNames.indexOf(who)
 const sad=/잃|울고|버린|가져갔|없어|안 돋|못 들|아무리|따라오지|이상하|떨어져|무서워|놓쳤|미안|뜨지|잠들|비밀|쉿|쉬잇|발밑|기다려|자꾸 아래|나도 모르게/.test(msg)
 const happy=/행복|맛있|간질|소풍 가자|웃던|꼭 빨간|같이 가자|고소|파닥|다시 따뜻|비워 뒀|그래!|맞아|첫 손님|좋아|얼른 먹|찾았|해냈|줄게!|만 원/.test(msg)
 let syllables=[],duration=.12
 for(const ch of msg){
 if(/[.,!?…]/.test(ch))duration+=.16
 else if(ch===' ')duration+=.04
 else{syllables.push([duration,/[아야하가다와까나해태래어어먹]/.test(ch)?1:.74]);duration+=.103}
 }
 return {actor:Math.max(0,actor),i:actor?actor+3:0,msg,t:T,rest:sad?3:happy?2:0,syllables,duration}
}
function animatePortrait(){
 const node=ui.querySelector('.cameo');if(!node)return
 const c=node.getContext('2d'),{actor,rest,t,syllables,duration,msg}=portrait
 const dt=Math.max(0,T-t),atlas=actor<3?sheets.dawn:sheets.dusk
 const size=atlas.width/4,row=actor%3,s=Math.floor(dt*12)/12
 const syllable=syllables.find(([start])=>s>=start&&s<start+.103)
 const open=syllable&&s<duration&&Math.floor(s*8)%3!==2
 // Hold the final reaction. No rapid switching between whole heads.
 let expression=dt>duration+.07?rest:0
 if(rest===3&&duration>1&&dt>duration-.26)expression=3
 const lean=(msg.includes('?')?-.034:.016)*Math.min(1,dt*2)
 const nod=dt<duration?Math.sin(s*7)*1.5:0
 c.save();c.translate(180,180+nod+1.6*Math.sin(s*2.3));c.scale(actor===0?1.075:-1.075,1.075);c.rotate(lean)
 function tile(j){c.drawImage(atlas,size*j+3,size*row+3,size-6,size-6,-180,-180,360,360)}
 tile(expression)
 if(open&&!expression){
 // Keep eyes, glasses, snout and brow still while only the jaw moves.
 const [x,y,w,h]=[[.73,.69,.235,.138],[.75,.602,.233,.096],[.61,.535,.36,.149],[.706,.535,.156,.102],[.705,.604,.21,.107],[.597,.645,.19,.093]][actor]
 c.beginPath();c.ellipse((x-.5)*360,(y-.5)*360,w*360,h*360,0,0,TAU);c.clip()
 c.globalAlpha=syllable[1];tile(1)
 }
 c.restore()
}
function dialogueLight(){
 let v=g.createLinearGradient(0,H*.37,0,H)
 v.addColorStop(0,'#04091600');v.addColorStop(.65,'#060c1866');v.addColorStop(1,'#020712e6')
 g.fillStyle=v;g.fillRect(0,H*.37,W,H*.63)
}

function routine(){
 const t=run.clock
 for(let i=1;i<4;i++){let n=village[i];n.x=originPos[i][0]+Math.sin(t*.22+i)*29;n.y=originPos[i][1]+Math.cos(t*.13+i)*15+(sky()%2?28:0)}
}
function tickVillage(dt){
 run.clock+=dt;routine()
 if(lastWeather!==sky()){lastWeather=sky();persist();villageUI()}
 if(walking&&(!prints.length||dist(hero,prints.at(-1))>27)){prints.push({...hero,t:T});if(prints.length>12)prints.shift()}
}
let mirrorHill
function terrain(){
 if(run.dark&&!mirrorHill){
 mirrorHill=document.createElement('canvas');mirrorHill.width=1536;mirrorHill.height=1088
 let c=mirrorHill.getContext('2d');c.filter='hue-rotate(155deg) saturate(140%) brightness(70%)';c.drawImage(sheets.hill,0,0,1536,1088)
 }
 g.drawImage(run.dark?mirrorHill:sheets.hill,0,0,1536,1088)
 if(run.dark){
 for(let [x,y] of [[375,678],[865,333],[670,385],[356,437],[1115,516],[873,865]]){glow(x,y,82,'#fa142eaa');oval(x,y,10,4,'#e94939');oval(x+4*Math.sin(T),y,2,4,ink)}
 oval(244,460,84,29,'#080414','#da7363');for(let j=0;j<3;j++)oval(244,460,28+j*19+5*Math.sin(T+j),10+6*j,null,'#d8596166')
 at(1280,603,1+.022*Math.sin(4*T),()=>g.drawImage(sheets.beasts,0,0,887,887,-111,-209,222,222))
 }else{g.fillStyle=['#ffcf7932','#5a748833','#c6644220','#01051c55'][sky()];g.fillRect(0,0,1536,1088)}
 for(let q of prints)if(T-q.t<2)oval(q.x,q.y,5,3,run.dark?'#a3434a':'#26172599',null)
 if(sky()%2){g.save();g.globalAlpha=.23;at(hero.x,hero.y,-.65,()=>pig(0,0,1,1,0,walking),0,-face);g.restore()}
 sites.forEach(([x,y],j)=>{if(visible(j)){
 const tint=has(j)?'#9fbbaf':run.dark?'#f4a390':'#efd293'
 glow(x,y,48,'#eca15442');box(x-56,y-14,112,28,12,'#111321ec',tint,1);label(x,y,(has(j)?'✓ ':'')+places[j],12,tint)
 }})
}
function weatherFX(){
 if(sky()%2){
 for(let j=0;j<80;j++){let x=(j*73+W-T*95%W)%W,y=(j*163+T*566)%H;line(x,y,x-4,y+13,'#a5c6da66',1)}
 if(sky()===3&&run.clock%11<.23){g.fillStyle='#f8efff44';g.fillRect(0,0,W,H)}
 }else if(sky()===2||run.dark)for(let j=0;j<6;j++)glow((T*22+j*311)%(W+400)-200,H*(.16+j*.15),248,'#c6c0d137')
}
function bookScene(){
 if(!bookRoom)return world()
 nightScene(.58)
 for(let j=0;j<9;j++){timber(0,j*H/8,W,14);glow((j*743)%W,H*.75,92,'#ffa84b29')}
 for(let x of [W*.1,W*.9]){box(x-11,H*.57,22,80,4,'#ddb17b');glow(x,H*.57,92,'#ef941da9');oval(x,H*.57-9,6,13+2*Math.sin(T*9),sun)}
}
function markEnding(v){if(!run.ends.includes(v))run.ends.push(v);persist()}
function finishRun(){
 markEnding('구름 소풍');if(unlocked())markEnding('빈자리의 주인')
 save();setMode('finish','<div class="center start">'+btn('마을 더 둘러보기','finished=false;walk()','primary')+btn('처음으로','title()')+'<small>'+(unlocked()?'빈자리의 주인 · 작업실이 열렸어':'구름 소풍 · 수첩에 남은 비밀이 있어')+'</small></div>')
}
function originScene(){
 nightScene(.6);let im=sheets.sketch,k=Math.min(W*.92/im.width,H*.76/im.height),h=im.height*k,w=im.width*k,x=(W-w)/2,y=H*.44-h/2,u=clamp(sceneTime/3,0,1)
 g.drawImage(im,x,y,w,h)
 at(x+w*(.49+.25*u),y+h*(.32+.26*u)-10*Math.abs(Math.sin(T*5)),.5+u,()=>{
 oval(0,0,37,27,'#eee4ce');oval(-15,-4,20,21,'#eee4ce');oval(-19,1,10,5,milk);for(let j of [-1,1]){oval(-19+j*4,1,1,1,ink);oval(-18+j*8,-9,1.5,2,ink);oval(j*15,26,3,5,milk)}
 path('M-29 -20 Q-34 -32 -19 -25 M35 1 q12 5 7 -6 q-7 -2 -3 4',null)
 },Math.sin(T*6)*.08,-1)
 label(W/2,H*.85,'권능과 나라가 웃던 밤',18,milk,'serif',4)
}
