let dailyDay=today(),answers=[],answerSeq=0,dbDown=false
function question(d){return promptsForUs[Math.floor(Date.parse(d)/86400000)%promptsForUs.length]}
async function answerData(op,params={}){
 const result=await request('answers.jsp?op='+op,new URLSearchParams(params))
 const [date,...lines]=(await result.text()).trim().split('\n')
 const rows=lines.map(row=>{const [date,i,s]=row.split(' ');return {date,i:+i,text:decodeURIComponent(s.replaceAll('+',' '))}})
 return {date,rows}
}
async function loadDaily(){
 const id=++answerSeq
 try{
 const {date,rows}=await answerData('today')
 if(id!==answerSeq)return
 dailyDay=date;answers=rows;dbDown=false
 }catch{if(id!==answerSeq)return;dbDown=true}
 paintDaily()
}
function paintDaily(){
 if(!$('daily'))return
 const done=answers.some(a=>String(a.i)===who)
 const markup='<p>'+esc(question(dailyDay))+'</p><div class="dailyActions"><button class="primary" onclick="openDaily()">'+(done?'답변 보기':'답하기')+'　→</button><small>'+(dbDown?'DB 연결 대기':answers.length+' / 2명 답변')+'</small></div>'
 if($('daily').dataset.content!==markup){$('daily').dataset.content=markup;$('daily').innerHTML=markup}
}
function responseCard(a){
 return '<div class="answerCard"><b>'+pairNames[a.i]+'</b><p>'+esc(a.text)+'</p>'+(String(a.i)===who?'<button class="muted" onclick="dropAnswer(\''+a.date+'\')">내 답변 삭제</button>':'')+'</div>'
}
function dropAnswer(date){
 if(!linked()||!confirm('이 답변을 두 사람의 화면에서 삭제할까요?'))return
 answerData('remove',{person:who,date}).then(async()=>{box.close();await loadDaily();toast('삭제했어요.')}).catch(error)
}
function openDaily(){
 if(!linked()){identity();inside.querySelectorAll('.identify button').forEach((b,i)=>b.onclick=async()=>{who=String(i);localStorage.nestWho=who;localStorage.duoWho=who;nestHome();openDaily()});return}
 const date=dailyDay,person=who,mine=answers.find(a=>String(a.i)===who),draft='duo.draft.'+date+'.'+who
 show('<h2>오늘의 질문</h2><p>'+esc(question(date))+'</p>'+answers.map(responseCard).join('')+'<form id="dailyForm"><label for="replyText">'+pairNames[who]+'의 답변 · 둘이 함께 볼 수 있어요</label><textarea maxlength="500" required id="replyText"></textarea><p id="err" class="error"></p><button class="primary">'+(mine?'답변 수정':'답변 남기기')+'</button></form>')
 $('replyText').value=localStorage.getItem(draft)??mine?.text??''
 if(dbDown)$('err').textContent='서버 연결을 확인 중이에요. 저장 실패 시 이 기기에 임시 보관합니다.'
 $('dailyForm').onsubmit=async e=>{
 e.preventDefault()
 const f=e.target,answer=$('replyText').value.trim()
 if(!answer)return error(Error('답변을 적어 주세요.'))
 const btn=f.querySelector('button');btn.disabled=true
 try{await answerData('save',{date,person,answer});localStorage.removeItem(draft);if(f.isConnected)box.close();await loadDaily();toast('두 사람의 답변에 저장했어요.')}
 catch(e){localStorage.setItem(draft,answer);btn.disabled=false;error(Error(e.message+' 이 기기에 임시 보관했어요.'))}
 }
}
async function answerHistory(page=0){
 show('<h2>지난 답변</h2><div id="past">불러오는 중…</div><p id="err" class="error"></p>')
 const host=$('past')
 try{
 const {rows}=await answerData('history',{page})
 if(!host.isConnected)return
 host.innerHTML=(rows.slice(0,20).map((a,i)=>(rows[i-1]?.date===a.date?'':'<small>'+dateText(a.date)+'</small><h3>'+esc(question(a.date))+'</h3>')+responseCard(a)).join('')||'<p>오늘의 질문에 답하면 여기에 쌓여요.</p>')+'<div class="actions">'+(page?'<button class="soft" onclick="answerHistory('+(page-1)+')">이전</button>':'')+(rows.length>20?'<button class="soft" onclick="answerHistory('+(page+1)+')">다음</button>':'')+'</div>'
 }catch(e){if(host.isConnected)error(e)}
}
setInterval(()=>{if(route==='home'&&connected&&!document.hidden&&!box.open){loadDaily();syncHome()}},30000)
function coverMatch(){return ('우리의 결혼식 '+(game.wedding||'')).includes($('findUs').value.trim())&&(!$('monthUs').value||game.wedding?.startsWith($('monthUs').value))}
function browseList(){
 const list=records.filter(r=>r.kind===route),term=$('findUs').value.toLowerCase().trim(),month=$('monthUs').value
 const filtered=list.filter(r=>(!month||r.date.startsWith(month))&&[r.title,r.author,r.text,r.date].join(' ').toLowerCase().includes(term))
 const grid=$('grid');grid.innerHTML=''
 $('matches').textContent=filtered.length+'건'
 if(route==='album'&&coverMatch())$('matches').textContent=(filtered.length+1)+'건';if(!filtered.length&&(term||month)&&!(route==='album'&&coverMatch())){grid.innerHTML='<div class="panel empty">일치하는 기록이 없어요.</div>';return}
 if(route==='album'){album(filtered);return}
 grid.innerHTML=filtered.map(entry).join('')||'<div class="empty panel">'+icon(route)+'<h3>'+(route==='letters'?'첫 편지를 기다리고 있어요':'오늘의 첫 줄을 남겨 보세요')+'</h3><button class="soft" onclick="compose(route)">'+verbs[route]+'</button></div>'
}
function searchBar(){
 const months=[...new Set(records.filter(r=>r.kind===route).map(r=>r.date.slice(0,7)))];if(route==='album'&&game.wedding&&!months.includes(game.wedding.slice(0,7)))months.push(game.wedding.slice(0,7))
 $('grid').insertAdjacentHTML('beforebegin','<div class="searchUs"><input type="search" id="findUs" aria-label="기록 검색" placeholder="'+(route==='album'?'사진 설명이나 날짜 검색':'제목, 내용, 작성자 검색')+'"><select aria-label="월별 보기" id="monthUs"><option value="">모든 달</option>'+months.map(d=>'<option>'+esc(d)+'</option>').join('')+'</select><small id="matches"></small></div>')
 $('findUs').oninput=browseList;$('monthUs').onchange=browseList;browseList()
}
function writeBack(id){
 const r=records.find(r=>r.id===id);if(!r)return
 compose('letters');$('author').selectedIndex=r.author==='권능'?1:0
 $('subject').value=('답장 · '+r.title.replace(/^답장 · /,'')).slice(0,70)
 $('write').insertAdjacentHTML('afterbegin','<details><summary>받은 편지 보기</summary><p class="quoted">'+esc(r.text)+'</p></details>')
 $('body').focus()
}
function photoPreview(){
 const f=$('file').files[0],img=$('samplePhoto')
 if(!f||f.size>8388608||!['image/jpeg','image/png','image/webp'].includes(f.type)){img.hidden=true;return}
 const src=URL.createObjectURL(f);img.onload=img.onerror=()=>URL.revokeObjectURL(src);img.src=src;img.hidden=false
}
const photoWatch=new IntersectionObserver(items=>{for(const {target:img,isIntersecting} of items)if(isIntersecting){
 photoWatch.unobserve(img)
 if(img.isConnected)journal('photo',null,img.id).then(src=>{if(/^data:image\/(png|jpeg|webp);base64,/.test(src))img.src=src}).catch(error)
}},{rootMargin:'400px'})
function chooseDish(){
 const choices=['김치볶음밥과 달걀프라이','토마토 파스타','둘이 말아 먹는 김밥','삼겹살과 파채','따끈한 수제비','매콤한 떡볶이','카레라이스','치킨과 샐러드','된장찌개와 계란말이']
 const n=choices.filter(d=>d!==chooseDish.last)
 const d=chooseDish.last=n[Math.floor(Math.random()*n.length)]
 show('<h2>오늘 뭐 먹지?</h2><p id="dish">'+d+'</p><div class="actions"><button class="soft" onclick="chooseDish()">한 번 더</button><button id="dinner" class="primary">식사 약속 잡기</button></div>')
 $('dinner').onclick=()=>createDate(today(),d)
}


function showRecap(){
 const items=records.filter(r=>['album','diary','letters'].includes(r.kind)&&r.date===chosen)
 const host=document.createElement('div');host.className='recap panel'
 host.innerHTML='<h3>이날의 기록</h3>'+items.map(r=>'<button class="recallRow" data-item="'+r.id+'">'+icon(r.kind)+'<span><small>'+menus[r.kind]+'　'+esc(r.author)+'</small>'+esc(r.title)+'</span></button>').join('')+'<div class="actions">'+['album','diary','letters'].map(k=>'<button class="soft" data-write="'+k+'">'+verbs[k]+'</button>').join('')+'</div>'
 $('events').append(host)
 host.querySelectorAll('[data-write]').forEach(b=>b.onclick=()=>{compose(b.dataset.write);$('when').value=chosen})
 host.querySelectorAll('[data-item]').forEach(b=>b.onclick=async()=>{
 const r=items.find(x=>x.id===b.dataset.item)
 if(r.kind!=='album'){show(entry(r));return}
 show('<img alt="사진 크게 보기"><p>'+esc(r.title)+'</p>','light')
 const img=inside.querySelector('img')
 try{const src=await journal('photo',null,r.id);if(/^data:image\/(png|jpeg|webp);base64,/.test(src))img.src=src}catch(e){error(e)}
 })
}


document.addEventListener('keydown',e=>{
 if(!box.open||!box.classList.contains('light'))return
 if(e.key==='ArrowLeft')$('prevPic')?.click()
 if(e.key==='ArrowRight')$('nextPic')?.click()
})
