function replyTabs(){
 const r=R
 r.promises??=[]
 const n=r.promises[r.zone]??hero
 return '<div class=answers>'+['사자의 약속 · 첫 포효','토끼의 약속 · 첫 보호막'].map((v,i)=>'<button class="'+(n===i?'yellow':'')+'" aria-pressed="'+(n===i)+'" onclick="promiseTo('+i+')">'+v+'</button>').join('')+'</div>'
}
function promiseTo(i){
 if(mode!=='story'||R.won)return
 R.promises[R.zone]=i
 tone(i?733:440)
 const a=screenEl.querySelector('.answers')
 if(!a)return;a.outerHTML=replyTabs()
 focusPromise()
}
function promiseStart(){
 const r=R
 r.promises??=[]
 r.promises[r.zone]??=hero
 r.promiseReady=true
}
function promiseCue(r,m){
 if(!r.promiseReady||!m||r.shadow||r.desk)return
 r.promiseReady=false
 const n=r.promises[r.zone]
 say(n?'방패는 내가 맡을게!':'일단 포효부터!',3.8)
 r.echoTill=r.time+1.14
 if(n){r.shield=1;tone(829,.2)}
 else{wave(m.x,m.y,165,35+3*r.lv,lemon,26);tone(265,.22)}
}
function echoArt(s,r){
 const u=(r.echoTill-r.time)/1.14
 if(!(u>0))return
 const i=1-hero,key='echo'+i+'s'+r.stage
 if(!s.textures.exists(key))s.install(key,drawings[i][r.stage][7])
 const x=r.x+(i?-1:1)*57,y=r.y-44-23*Math.sin(Math.PI*u)
 s.sprite('glow',x,y,122,7,0,u).setTint(i?0x7bffed:0xffd041)
 s.sprite(key,x,y,73,8,(i?-1:1)*.15,Math.min(.98,u*3))
}
function lastPromise(){
 const c=R.promises?.filter(n=>n===1).length||0
 return c===5?'다섯 번씩 서로를 믿었어. 마지막 선은 같이 긋자.':c>5?'네가 펼친 우산 아래서 여기까지 왔어. 내일은 내가 들게.':'네가 앞장서 준 길이야. 내일은 내가 먼저 한 걸음 내디딜게.'
}

