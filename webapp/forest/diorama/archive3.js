'use strict'
const Archive3=(()=>{
 const prefix='forest.3.', here=location.protocol.startsWith('http'), slot=()=>localStorage.getItem(prefix+'slot')||'lion'
 let busy=false,status='',rev=Number(localStorage.getItem(prefix+'rev')||0),linked=localStorage.getItem(prefix+'auto')==='yes',conflict=false
 const valid=w=>w&&Number.isFinite(w.time)&&Array.isArray(w.land)&&Array.isArray(w.folk)&&w.folk[0]?.id===0&&w.folk.every(a=>Number.isFinite(a.x+a.z)&&names.includes(a.kind)&&Array.isArray(a.mem))&&w.town&&w.r2&&w.wildlife
 async function api(action,body,version=rev){
 if(!here||!localStorage.duoKey)throw Error('홈페이지에서 초대코드로 연결해 줘.')
 let c=new AbortController(),id=setTimeout(()=>c.abort(),9000)
 try{
 let res=await fetch('world.jsp',{method:'POST',headers:{'X-Duo':'1','X-Key':localStorage.duoKey,'X-Slot':slot(),'X-Rev':String(version),'X-Action':action},body,signal:c.signal})
 if(!res.ok)throw Error(({403:'홈페이지 초대코드를 다시 확인해 줘.',409:'다른 기기가 먼저 저장했어. 서버 기록을 확인해 줘.',413:'저장 크기가 너무 커. 이 기기에서 계속할 수 있어.'})[res.status]||'서버에 연결하지 못했어.')
 return await res.json()
 }finally{clearTimeout(id)}
 }
 function remember(n){rev=n;localStorage.setItem(prefix+'rev',String(n));conflict=false;linked=true;localStorage.setItem(prefix+'auto','yes')}
 function unlink(){linked=false;localStorage.removeItem(prefix+'auto')}
 function fail(e){status=e.message.includes('먼저')?e.message:e.message.match(/[가-힣]/)?e.message:'서버 연결 대기 중. 기기 저장은 유지돼.';if(status.includes('먼저')){unlink();conflict=true}if(!panel.open)hint(status)}
 async function send(version=rev,manual=false){
 if(busy)return
 busy=true
 try{save();let world=JSON.stringify(S);let owner=S,r=await api('save',world,version);if(owner!==S)return;remember(r.rev);status='서버에 저장했어. '+r.rev+'번째 기록';if(manual)hint(status)}
 catch(e){fail(e)}finally{busy=false}
 }
 async function inspect(){
 if(busy)return
 busy=true
 try{
 let owner=S,r=await api('read');if(owner!==S)return
 if(panel.open)return
 if(!r.rev)return box('비어 있는 자리','<p>지금 숲을 저장하고 30초마다 자동 저장할까?</p>',[['이 기기의 숲 연결',()=>send(0,true)]])
 let w=r.world
 if(!valid(w))throw Error('이 기록은 불러올 수 없어.')
 box('두 숲 중에 골라 줘','<p>서버　'+(Math.floor(w.time/day)+1)+'일째 · 사과 '+w.folk[0].bag+'개 · 기록 '+r.rev+'\n이 기기　'+date()+'일째 · 사과 '+me.bag+'개</p><small>연결 후 30초마다 저장해. 불러오기 전의 숲은 이 기기에 한 번 보관해.</small>',[
 ['서버 기록 불러오기',()=>{try{localStorage.setItem(prefix+'before',JSON.stringify(S));localStorage.setItem(key,JSON.stringify(w));remember(r.rev);window.loadingForest=true;location.reload()}catch{hint('기기 저장 공간을 확인해 줘.')}}],
 ['이 기기 기록으로 교체',()=>box('서버 기록을 교체할까?','<p>다른 기기의 진행 상황을 바꾸게 돼.</p>',[['교체하고 연결',()=>send(r.rev,true)]])]])
 }catch(e){fail(e)}finally{busy=false}
 }
 function menu(){if(busy)return hint('저장 서버 응답을 기다리고 있어.')
 box('저장과 이어하기','<p>공유 자리　'+(slot()==='lion'?'사자':'토끼')+' · '+(linked?'자동 저장 중':'기기 저장 중')+'</p><small>'+safe(status||'같은 홈페이지에 연결된 두 기기에서 이어 할 수 있어. 한 번에 한 기기에서 플레이해 줘.')+'</small>',[
 ['기기에 저장',()=>{save();hint('이 브라우저에 저장했어.')}],
 ['서버 기록 확인',inspect],
 ...(linked?[['서버에 지금 저장',()=>send(rev,true)],['자동 저장 끄기',unlink]]:[]),
 ['자리 바꾸기',()=>{unlink();localStorage.setItem(prefix+'slot',slot()==='lion'?'rabbit':'lion');rev=0;status='';menu()}],
 ...(localStorage.getItem(prefix+'before')?[['불러오기 전으로',()=>box('이 기기의 이전 숲으로 돌아갈까?','<p>자동 연결도 해제돼.</p>',[['돌아가기',()=>{let w=JSON.parse(localStorage.getItem(prefix+'before'));if(valid(w)){unlink();localStorage.setItem(key,JSON.stringify(w));window.loadingForest=true;location.reload()}}]])]]:[]),
 ['흔적 남기기 '+(localStorage.getItem(prefix+'echo')?'켜짐':'꺼짐'),()=>{let k=prefix+'echo';if(localStorage.getItem(k))localStorage.removeItem(k);else localStorage.setItem(k,'yes');menu()}]])
 }
 function legacy(){
 unlink()
 if(!localStorage.getItem(prefix+'echo'))return null
 return {day:date(),name:S.folk.find(a=>a.gone&&a!==me)?.name||'사자',line:(S.grove?.history?.[0]||S.events[0]||'내 이름은 사자였다.').slice(0,140),friend:S.folk.find(a=>a.party)?.name||'토끼'}
 }
 setInterval(()=>{if(linked&&!busy&&!conflict&&!document.hidden&&!panel.open&&S.intro)send()},30000)
 return {menu,legacy,api}
})()
