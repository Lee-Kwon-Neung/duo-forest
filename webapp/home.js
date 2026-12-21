const $=i=>document.getElementById(i), box=$('box'), view=$('view'), inside=$('inside')
const menus={home:'홈',house:'우리집',album:'사진첩',calendar:'일정',diary:'일기',letters:'편지함',game:'미니게임',two:'미니게임 TWO',piggy:'미니게임 3',forest:'괴물의 숲'}
const gamesMenu=[
 ['game','둘이섬','둘이 함께 키우는 성장 게임'],
 ['two','하찮은 생존기','사자와 토끼의 생존 모험'],
 ['piggy','Let’s go Piggy','달빛 아래 사라진 날개'],
 ['forest','괴물의 숲','그림책 편 · 사자와 토끼의 마을 만들기']
]
function openArcade(){
 if(!connected)return login()
 const rows=gamesMenu.map(([key,title,sub])=>'<a href="#'+key+'"><span class="gameArt '+key+'">'+(art[key]?icon(key):'')+'</span><span><b>'+title+'</b><small>'+sub+'</small></span><span aria-hidden="true">›</span></a>').join('')
 show('<h2>오락실</h2><div class="arcadeList">'+rows+'</div>','arcade')
}
const verbs={album:'사진 추가',calendar:'일정 추가',diary:'일기 쓰기',letters:'편지 쓰기'}
const hints={album:'우리의 순간들',calendar:'함께할 약속',diary:'오늘의 이야기',letters:'서로에게 남긴 말',game:'둘이섬 놀러 가기',two:'하찮은 생존기'}
const art={
two:'<g stroke="#32263a" stroke-width="2.5"><path d="M10 43Q2 33 15 24Q12 14 26 16Q37 6 44 20Q55 20 53 35Q62 46 49 51Q48 64 34 59Q18 64 17 54Q5 57 10 43Z" fill="#ffe284"/><ellipse cx="31" cy="38" rx="17" ry="16" fill="#fffdf6"/><path d="M24 47l7-6 7 6M31 41v-3M26 33h9"/><ellipse cx="25" cy="33" rx="4" ry="5"/><ellipse cx="37" cy="33" rx="4" ry="5"/><path d="M43 63L42 28H49L50 43L61 41L64 24H71L70 62Z" fill="#fffdf6"/><path d="M45 31l1 10M67 27l-1 12" stroke="#f5959c"/><path d="M51 49h1M60 49h1M55 54v3l-4 4m4-4 5 4"/></g>',
album:'<g transform="rotate(-12 40 40)"><rect x="12" y="13" width="48" height="54" rx="4" fill="#f8d6cc"/></g><g transform="rotate(9 40 40)"><rect x="20" y="12" width="49" height="56" rx="3" fill="#fffaf1"/><path fill="#c0dfe5" d="M25 18h39v38H25z"/><circle cx="53" cy="28" r="5" fill="#ffdc82" stroke="none"/><path fill="#8eafa0" d="M25 50l12-16 13 13 6-6 8 10v5H25Z"/></g>',
calendar:'<g transform="rotate(-6 40 40)"><rect x="12" y="17" width="56" height="49" rx="7" fill="#fff8ea"/><path fill="#e89085" d="M12 31v-7q0-7 7-7h42q7 0 7 7v7z"/><path d="M25 11v11M55 11v11" stroke-width="4"/><path d="M22 40h5m9 0h5m9 0h5M22 49h5m-5 8h5m9 0h5" stroke="#b29b84" stroke-width="3"/><path fill="#e77877" d="M52 59Q34 43 52 48Q68 43 52 59Z"/></g>',
diary:'<g transform="rotate(-9 40 40)"><rect x="15" y="10" width="45" height="58" rx="5" fill="#a9bfaa"/><path d="M23 11v56M16 62h43" fill="none"/><rect x="30" y="21" width="22" height="16" rx="2" fill="#fff9dc"/><path d="M35 28h12M35 32h8"/><path fill="#d98178" d="M38 62v10l4-3 4 3V62Z"/></g><path d="M46 58l2-10 19-28 7 5-20 28Z" fill="#ffd08c"/><path d="M48 48l6 5M63 26l7 5"/>',
letters:'<g transform="rotate(6 40 40)"><path d="M9 31L40 9l31 22v31H9Z" fill="#ebadab"/><rect x="17" y="17" width="46" height="37" rx="3" fill="#fff9ed"/><path d="M26 25h26M26 31h20" stroke="#ceaa96"/><path d="M9 30l31 19 31-19v33H9Z" fill="#ffdbcd"/><path d="M9 63l31-24 31 24Z" fill="#ffc5b8"/><path fill="#c65d66" d="M40 53C20 39 35 34 40 40C45 34 60 39 40 53Z"/></g>',
game:'<g transform="rotate(-9 40 40)"><path d="M40 26C20 9 11 25 7 55Q6 73 28 51H52Q74 73 73 55C69 25 60 9 40 26Z" fill="#d8c6e6"/><path d="M25 31v15M18 38h14" stroke-width="5"/><circle cx="52" cy="40" r="4" fill="#ffd492"/><circle cx="61" cy="33" r="4" fill="#ed9090"/><path d="M36 13l4 5 4-5" fill="#ed9090"/></g>'}
function icon(k){return '<svg viewBox="0 0 80 80" aria-hidden="true" stroke="#79554b" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+art[k]+'</svg>'}
const sprig='<svg class="sprig" viewBox="0 0 150 215" fill="none" stroke="#839174" stroke-width="1.3"><path d="M5 215Q50 175 71 62M20 196Q51 155 114 145M34 169Q32 137 9 96"/><path fill="#b2ba9c" d="M48 145Q40 105 23 108Q26 128 48 145M58 111Q88 96 91 76Q68 86 58 111M79 156Q100 121 113 124Q105 142 79 156M44 174Q83 164 93 178Q60 187 44 174"/>'+[[70,52,1],[114,145,.65],[12,96,.58]].map(([x,y,s])=>'<g transform="translate('+x+' '+y+') scale('+s+')" stroke="#bf797a" fill="#ecc0bc">'+[0,72,144,216,288].map(d=>'<ellipse rx="11" ry="17" cy="-13" transform="rotate('+d+')"/>').join('')+'<circle r="6" fill="#e9b56a"/></g>').join('')+'</svg>'
let key=localStorage.duoKey||'',cover='',records=[],game={},version,connected=false,route='home',timer,chosen='',month='',seq=0
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const day=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
const today=()=>day(new Date()),dateText=d=>d.replaceAll('-',' . ')
function toast(msg){$('toast').hidden=false;$('toast').textContent=msg;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,3200)}
function show(html,cls=''){box.className=cls;inside.innerHTML=html;if(!box.open)box.showModal();box.scrollTop=0}
$('close').onclick=()=>box.close()
box.onclose=()=>{if(box.open)return;inside.replaceChildren();if(!connected)login();else if((['game','two','piggy','forest'].includes(route)))location.hash='home'}
function error(err){if($('err'))$('err').textContent=err.message;else toast(err.message)}
async function request(path,body,extra={}){
 let r=await fetch(path,{method:'POST',headers:{'X-Key':key,'X-Duo':'1',...extra},body,signal:AbortSignal.timeout(30000)})
 if(!r.ok)throw Error(({403:'초대 코드를 확인해 주세요.',409:'다른 기기에서 변경했어요. 다시 저장해 주세요.',413:'파일이 너무 커요. 8MB 이하 사진을 선택해 주세요.'})[r.status]||'저장소에 연결하지 못했어요. 다시 시도해 주세요.')
 return r
}
async function journal(op,body,id=''){return (await (await request('journal.jsp?op='+op+'&id='+encodeURIComponent(id),body)).text()).trim()}
async function state(candidate,save){
 let res=await request('state.jsp',save?JSON.stringify(save):undefined,candidate?{'X-Verify':'1','X-Key':candidate}:save?{'X-Version':version}:{})
 let [v,j]=(await res.text()).trim().split('\n')
 if(!/^\d+$/.test(v))throw Error('서버 응답을 확인해 주세요.')
 game=j?JSON.parse(j):{pets:[[70,65,90,0],[65,75,85,0]],time:Date.now(),log:[],wins:0,last:-1,bond:0,battle:null}
 version=v;key=res.headers.get('X-Key');localStorage.duoKey=key
}
async function refresh(){
 let lines=await journal('list')
 records=lines.split('\n').flatMap(line=>{try{let [id,...rest]=line.split(' ');let r=JSON.parse(rest.join(' '));return /^[a-f0-9-]{36}$/.test(id)&&typeof r.date==='string'?[{...r,id}]:[]}catch{return []}}).sort((a,b)=>b.date.localeCompare(a.date)||b.at-a.at)
}
function login(){
 show('<h2>둘이서</h2><p>이 PC의 우리 설정에서 복사한 초대 코드를 입력해 주세요.</p><form id="login"><input aria-label="초대 코드" placeholder="초대 코드" required><p id="err" class="error"></p><button class="primary">우리 집 들어가기</button></form>')
 $('login').onsubmit=e=>{e.preventDefault();let k=e.target.elements[0].value.replace(/[\s-]/g,'').toLowerCase();if(!/^[a-f0-9]{32}$/.test(k))return error(Error('영문과 숫자 32자리를 모두 입력해 주세요.'));start(k.replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/,'$1-$2-$3-$4-$5'))}
}
async function start(candidate){
 try{await state(candidate);connected=true;if(box.open)box.close();draw();cover=await journal('cover');if($('heroPhoto'))$('heroPhoto').src=cover;if($('cover'))$('cover').src=cover}
 catch(e){if(!connected)login();error(e)}
}
function anniversary(){
 if(!game.wedding)return '우리 결혼일 설정하기'
 const d=1+Math.round((Date.parse(today())-Date.parse(game.wedding))/86400000)
 return d>0?'결혼한 지 '+d.toLocaleString()+'일째':'결혼까지 '+(1-d)+'일'
}
function home(){nestHome(route==='house')}
function settings(){
 if(!connected)return login()
 show('<h2>우리 설정</h2><form id="prefs"><label for="wed">결혼일</label><input type="date" id="wed" required value="'+esc(game.wedding)+'"><p class="muted">결혼 당일을 1일로 계산해요. 둘이섬에도 함께 적용돼요.</p><button class="primary">결혼일 저장</button></form><label for="invite">우리 초대 코드</label><input id="invite" readonly><p class="muted">같은 와이파이에서 두 분만 공유해 주세요.</p><button class="soft" id="copy">코드 복사</button><p id="err" class="error"></p>')
 $('invite').value=key
 $('copy').onclick=async()=>{try{$('invite').select();if(navigator.clipboard)await navigator.clipboard.writeText(key);else if(!document.execCommand('copy'))throw Error();$('copy').textContent='복사 완료'}catch{$('copy').textContent='선택한 코드를 복사해 주세요'}}
 $('prefs').onsubmit=async e=>{e.preventDefault();const date=$('wed').value;try{await state();await state(null,{...game,wedding:date});box.close();if(route==='home'||route==='house')home();toast('결혼일을 저장했어요.')}catch(e){error(e)}}
}
$('settings').onclick=settings

function compose(kind){
 const photo=kind==='album',event=kind==='calendar',letter=kind==='letters'
 show('<h2>'+verbs[kind]+'</h2><form id="write">'+(photo?'<label for="file">사진 · JPG, PNG, WebP (8MB 이하)</label><input type="file" accept="image/jpeg,image/png,image/webp" id="file" required>':'')+
 (event||photo?'':'<label for="author">작성자</label><select id="author"><option>권능</option><option>나라</option></select>')+
 '<label for="when">날짜</label><input type="date" id="when" required value="'+(event&&chosen?chosen:today())+'"><label for="subject">'+(photo?'사진 설명':event?'약속 이름':'제목')+'</label><input id="subject" maxlength="70" required>'+
 (photo?'':'<label for="body">'+(letter?'상대에게 전할 말':event?'메모 (선택)':'오늘의 이야기')+'</label><textarea id="body" maxlength="2500" '+(event?'':'required')+'></textarea>')+'<p id="err" class="error"></p><div class="actions"><button class="primary" id="submit">저장하기</button></div></form>')
 if(photo){$('file').insertAdjacentHTML('afterend','<img id=samplePhoto alt="선택한 사진 미리보기" hidden>');$('file').onchange=photoPreview}
 if($('author'))$('author').selectedIndex=localStorage.duoWho==='1'?1:0
 $('write').onsubmit=async e=>{
 e.preventDefault()
 const btn=$('submit'),r={kind,date:$('when').value,title:$('subject').value.trim(),text:$('body')?.value.trim(),author:$('author')?.value,at:Date.now()}
 if(!r.title||(!event&&!photo&&!r.text))return error(Error('내용을 입력해 주세요.'))
 btn.disabled=true;btn.textContent='저장 중…'
 try{
 let data=JSON.stringify(r)
 if(photo){
 let f=$('file').files[0]
 if(!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>8388608)throw Error('8MB 이하의 JPG, PNG, WebP 사진을 선택해 주세요.')
 let img=await new Promise((ok,no)=>{let reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=()=>no(Error('사진을 읽지 못했어요.'));reader.readAsDataURL(f)})
 let test=new Image();test.src=img;await test.decode()
 data+='\n'+img
 }
 await journal('add',data)
 if(event||route==='calendar'){chosen=r.date;month=chosen.slice(0,7)}
 if(btn.isConnected)box.close()
 toast('저장했어요.');draw()
 }catch(e){error(e);btn.disabled=false;btn.textContent='저장하기'}
 }
}
function removeItem(id){
 show('<h2>이 기록을 삭제할까요?</h2><p>두 사람의 화면에서 모두 삭제돼요.</p><p id="err" class="error"></p><div class="actions"><button class="soft" onclick="box.close()">취소</button><button class="primary" id="confirm">삭제</button></div>')
 $('confirm').onclick=async()=>{try{await journal('remove',null,id);box.close();draw()}catch(e){error(e)}}
}
function entry(r){
 let label=r.author?(r.kind==='letters'?r.author+' → '+(r.author==='권능'?'나라':'권능'):r.author):''
 return '<article class="entry panel '+(r.kind==='letters'?'letters':'')+'"><div class="row"><small>'+esc(dateText(r.date))+'　'+esc(label)+'</small><button class="muted" onclick="removeItem(\''+r.id+'\')">삭제</button></div><h3>'+esc(r.title)+'</h3><p>'+esc(r.text)+'</p>'+(r.kind==='letters'?'<button class="soft" onclick="writeBack(\''+r.id+'\')">답장 쓰기</button>':'')+'</article>'
}
function light(id){
 let r=records.find(r=>r.id===id)
 show('<img alt="사진 크게 보기"><p></p>'+(r?'<button class="soft" onclick="removeItem(\''+id+'\')">사진 삭제</button>':''),'light')
 const img=inside.querySelector('img');img.src=$(id).src;if(id==='heroPhoto')img.id='cover';if(r){const all=records.filter(a=>a.kind==='album'&&$(a.id));if(all.length>1){const i=all.indexOf(r);inside.insertAdjacentHTML('beforeend','<div class="actions"><button class="soft" id="prevPic">‹ 이전</button><button class="soft" id="nextPic">다음 ›</button></div>');$('prevPic').onclick=()=>light(all[(i+all.length-1)%all.length].id);$('nextPic').onclick=()=>light(all[(i+1)%all.length].id)}if(!$(id).getAttribute('src'))journal('photo',null,id).then(src=>{if(src.startsWith('data:image/'))img.src=src}).catch(error)}
 inside.querySelector('p').textContent=r?r.title:'권능과 나라의 결혼사진'
}
function album(list){
 photoWatch.disconnect();const grid=$('grid');grid.classList.add('album')
 for(let r of [...(coverMatch()?[{id:'cover',title:'우리의 결혼식',date:game.wedding||''}]:[]),...list]){
 const b=document.createElement('button');b.className='panel pic'
 b.innerHTML='<img alt="'+esc(r.title)+'"><b>'+esc(r.title)+'</b><br><small>'+esc(dateText(r.date))+'</small>'
 const img=b.firstChild;img.id=r.id
 if(r.id==='cover'){if(cover)img.src=cover}
 else photoWatch.observe(img)
 b.onclick=()=>light(r.id);grid.append(b)
 }
}
function calendar(){
 lastBirthdays=[profile(0)[2],profile(1)[2]].join()
 month=month||today().slice(0,7)
 const first=new Date(month+'-01T12:00:00'),y=first.getFullYear(),m=first.getMonth(),last=new Date(y,m+1,0).getDate()
 const touched=new Set(records.filter(r=>r.kind!=='calendar').map(r=>r.date))
 let list=records.filter(r=>r.kind==='calendar'&&r.date.startsWith(month)).reverse()
 list.push(...extrasForMonth(month))
 let h='<div class="panel"><div class="calTools"><button onclick="goDate(today())">오늘</button><button onclick="dateIdea()">데이트 뽑기</button></div><div class="row" style="justify-content:space-between"><button class="soft" id="back" aria-label="이전 달">‹</button><h3>'+y+'년 '+(m+1)+'월</h3><button class="soft" id="next" aria-label="다음 달">›</button></div><div class="days">'+[...'일월화수목금토'].map(d=>'<small>'+d+'</small>').join('')+'<i></i>'.repeat(first.getDay())
 for(let i=1;i<=last;i++){
 let d=month+'-'+String(i).padStart(2,'0')
 h+='<button class="'+(d===today()?'today ':'')+(chosen===d?'selected ':'')+(list.some(r=>r.date===d)?'marked ':'')+(touched.has(d)?'recall':'')+'" onclick="chosen=chosen===\''+d+'\'?\'\':\''+d+'\';calendar()">'+i+'</button>'
 }
 const grid=$('grid');grid.className='dates'
 let rows=list.filter(r=>!chosen||r.date===chosen).sort((a,b)=>a.date.localeCompare(b.date))
 grid.innerHTML=h+'</div></div><div id="events"><h3>'+(chosen?dateText(chosen):'이달의 일정')+'</h3>'+ (rows.map(r=>r.auto?'<div class="panel">'+esc(dateText(r.date))+'　'+esc(r.title)+'</div>':entry(r)).join('')||'<p>아직 약속이 없어요.</p>')+'<button class="soft" onclick="compose(\'calendar\')">＋ 약속 추가</button></div>'
 if(chosen)showRecap()
 for(let [id,n] of [['back',-1],['next',1]])$(id).onclick=()=>{month=day(new Date(y,m+n,1)).slice(0,7);chosen='';calendar()}
}
async function draw(){
 const token=++seq;if(connected&&!seen)talk();stopPetals();photoWatch.disconnect()
 route=Object.hasOwn(menus,location.hash.slice(1))?location.hash.slice(1):'home'
 document.body.dataset.menu=route;homeSound();$('nav').innerHTML=['home','house',...Object.keys(verbs)].map(k=>'<a href="#'+k+'" '+(route===k?'class="active" aria-current="page"':'')+'>'+menus[k]+'</a>').join('')+'<button class="arcadeBtn" aria-haspopup="dialog" onclick="openArcade()">오락실</button>'
 if(!connected)return
 if((['game','two','piggy','forest'].includes(route))){
 if(route==='forest'){home();show('<div class="row">미니게임 4 · 괴물의 숲 〈그림책 편〉</div><iframe src="forest/index.html?open='+Date.now()+'" title="괴물의 숲"></iframe>','play');return}
 if(route==='piggy'){home();show('<div class="row">미니게임 3 · Let&#39;s go Piggy</div><iframe src="piggy/index.html?v=6" title="피기의 모험"></iframe>','play');return}
 if(route==='two'){home();show('<div class="row">미니게임 TWO · 하찮은 생존기</div><iframe src="two.html?v=toys404" title="하찮은 생존기"></iframe>','play');return}
 home();show('<div class="row">둘이섬 · 미니게임</div><iframe src="game.html?v=5" title="둘이섬"></iframe>','play');return
 }
 if(box.open)box.close()
 if(route==='home'||route==='house'){home();if(cover)state().then(()=>{if(token===seq&&route==='home'&&document.querySelector('.date')){document.querySelector('.date').textContent=anniversary();plans()}}).catch(error);return}
 view.innerHTML='<div class="title"><h2>'+menus[route]+'</h2><button id="add" class="primary">＋ '+verbs[route]+'</button></div><div id="grid" class="grid">불러오는 중…</div>'
 $('add').onclick=()=>compose(route)
 try{
 await refresh();if(seq!==token)return
 
 $('grid').innerHTML=''
 if(route==='calendar')calendar()
 else searchBar()
 }catch(e){if(seq===token)$('grid').textContent=e.message}
}
window.onhashchange=()=>{draw();window.scrollTo(0,0)}
window.addEventListener('focus',()=>{if(connected&&!box.open&&!['game','two','piggy','forest','home','house'].includes(route))draw()})
window.addEventListener("DOMContentLoaded",()=>start())





