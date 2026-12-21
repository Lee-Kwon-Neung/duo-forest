const players=['권능','나라'], pendingPrefix='two.outbox.'
let adventurer=Number(localStorage.nestWho??localStorage.twoPlayer??0)===1?1:0
function playerChoice(){
 return '<div class="row identity">'+players.map((v,i)=>btn(v,'adventurer='+i+';prepare()',i===adventurer?'yellow':'')).join('')+'</div>'
}
function ticket(){
 return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g,c=>{
 let n=crypto.getRandomValues(new Uint8Array(1))[0]&15
 return (c==='y'?8|n&3:n).toString(16)})
}
async function postRun(form){
 const res=await fetch('records.jsp',{method:'POST',headers:{'X-Key':localStorage.duoKey||''},body:new URLSearchParams(form),keepalive:true})
 if(res.status===400)return {invalid:true}
 if(!res.ok)throw Error(res.status===403?'홈페이지에서 초대코드를 확인해 주세요.':'전적 서버에 연결할 수 없어요.')
 const result=await res.json();waitingDB=!!result.pending;return result
}
function queueKeys(){return Object.keys(localStorage).filter(k=>k.startsWith(pendingPrefix))}
let waitingDB=false,sending
async function syncRuns(){
 if(sending)await sending
 if(sending)return sending
 sending=(async()=>{
 for(const k of queueKeys()){
 const raw=localStorage.getItem(k)
 if(!raw)continue
 let form;try{form=JSON.parse(raw)}catch{continue}
 if(form?.id&&k===pendingPrefix+form.id&&(await postRun(form)).saved)localStorage.removeItem(k)
 }
 })()
 try{await sending}finally{sending=null}
}
function recordState(){
 const el=$('saveState')
 if(el)el.textContent=queueKeys().length?'기기에 보관 중 · 랭킹을 열면 다시 저장해요':waitingDB?'서버 보관 완료 · DB 동기화 대기':'전적 저장 완료'
}
function logResult(o){
 const r=R
 if(r.logged)return
 const run={id:r.ticket,p:r.player,h:hero,lv:r.lv,b:r.cleared,k:r.kills,s:Math.floor(r.time),o}
 localStorage.setItem(pendingPrefix+r.ticket,JSON.stringify(run));r.logged=true
 syncRuns().catch(()=>{}).finally(recordState)
}
addEventListener('online',()=>syncRuns().catch(()=>{}))
syncRuns().catch(()=>{})
async function league(player=2,offset=0){
 page('league','<div class=stamp>두 사람의 모험 일지</div><h2>랭킹과 전적</h2><div id=standings>기록을 불러오는 중…</div>'+btn('돌아가기','menu()'),'sheet ledger')
 const el=$('standings')
 try{
 await syncRuns()
 const {rank,history}=await postRun({player,offset})
 const tabs=[2,0,1].map(i=>btn(players[i]||'전체','league('+i+')',player===i?'yellow':'')).join('')
 const points=x=>x.toLocaleString('ko-KR')+'점'
 el.innerHTML=(waitingDB?'<small>서버 보관 기록 · DB 복구 후 자동 반영</small>':'')+rank.map(([i,best,n,w,q,k],idx)=>'<div class=standing><b>'+(best===null?'–':rank.findIndex(row=>row[1]===best)+1+'위')+'　'+players[i]+'</b><strong>'+(best===null?'미등록':points(best))+'</strong><small>'+n+'전 · '+w+'승 '+(n-w-q)+'패 '+q+'포기　총 '+k+' 처치</small></div>').join('')+
 '<small>개인 최고점 · 보스당 10,000점 + 처치당 10점<br>완주 시 1시간에서 남은 초만큼 추가 · 포기는 순위 제외</small><div class=row>'+tabs+'</div>'+
 (history.slice(0,10).map(([p,h,lv,b,k,s,o,score,date])=>'<div class=match><b>'+players[p]+' · '+species[h]+' Lv.'+lv+'</b><strong>'+['패배','완주','포기'][o]+(o===2?'':' · '+points(score))+'</strong><small>'+date+'　'+Math.floor(s/60)+'분 '+s%60+'초</small><small>보스 '+b+' · '+k+' 처치</small></div>').join('')||'<p>아직 끝낸 모험이 없어요.</p>')+
 '<div class=row>'+(offset?btn('이전','league('+player+','+(offset-10)+')'):'')+(history.length>10?btn('다음','league('+player+','+(offset+10)+')'):'')+'</div>'
 }catch(e){el.textContent=e.message+' 미전송 '+queueKeys().length+'건 ';el.insertAdjacentHTML('beforeend',btn('다시 시도','league('+player+','+offset+')'))}
}

setInterval(async()=>{if(document.hidden)return;try{if(queueKeys().length)await syncRuns();if(waitingDB)await postRun({player:2,offset:0});recordState()}catch{}},30000)
