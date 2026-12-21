const evolveAt=[1,3,6,9]
let dialogue
function chatOpen(end,secret=false){
 const r=R,z=r.zone,chapter=r.cleared+1
 r.promises??=[]
 const text=secret?secretEnd:end?shortEnd:friendsLines[r.cleared]
 const title=secret?'맨 처음의 우리':end?endings[r.ending][0]:chapterNames[r.cleared]
 const picture=secret?'<img class="firstSketch" src="third/first.png" alt="처음 그린 우리">':end||chapter>=9?'<div class="reunion">'+art(0,r.stage)+art(1,r.stage)+'<i>♥</i></div>':plate(z)
 dialogue={r,text,end,secret,index:0}
 const hint=!end&&evolveAt.slice(1).includes(chapter)?'<b class="evoTag">이번 장에서 '+forms[evolveAt.indexOf(chapter)]+' 진화!</b>':''
 page(secret?'credits3':'story','<section class="chatCard"><div class="chatHead"><b>'+(end?'에필로그':chapter+'장 / 10')+'</b><button id="skipLines">대화 건너뛰기 »</button></div><div class="chatScene">'+picture+'<div><h2>'+title+'</h2><small>'+(end?'권능 ♥ 나라':lands[z].title+' · '+lands[z].boss)+'</small>'+hint+'</div></div><div id="bubbles" aria-live="polite"></div><div id="chatFoot"></div></section>','chatPaper')
 if(!end&&chapter<9){const path=document.createElement('div');path.className='roadThread';path.style.setProperty('--near',(chapter-1)*5.25+'%');path.innerHTML=art(0,r.stage)+'<span>♥</span>'+art(1,r.stage);$('bubbles').before(path)}
 screenEl.querySelector('.chatCard').onclick=e=>{
 if(e.target.closest('button'))return
 moreChat()
 }
 $('skipLines').onclick=skipChat
 paintChat();knock([.72,.85])
}
function inChat(){return (mode==='story'||mode==='credits3')&&dialogue?.r===R&&!!$('chatFoot')}
function paintChat(){
 if(!inChat())return
 const {index,text,end,secret}=dialogue
 const done=index===text.length-1
 $('skipLines').hidden=done
 $('bubbles').innerHTML=text.slice(0,index+1).map((t,i)=>'<div class="bubble b'+i%2+(i===index?' current said':'')+'">'+art(i%2,R.stage)+'<div><b>'+species[i%2]+'</b>'+t+'</div></div>').join('')
 $('chatFoot').innerHTML=done?((end?(secret?'<small>원작 그림　권능과 나라</small>':''):replyTabs())+btn(end?'모험 기록 보기':'모험 계속하기 →',end?'finish(true)':'depart()','yellow')):'<button class="yellow" id="nextLine" onclick="moreChat()">다음 대화　'+(index+1)+' / '+text.length+'　›</button>'
 preview(performance.now())
}
function moreChat(){
 if(!inChat()||dialogue.index>=dialogue.text.length-1)return
 dialogue.index++;knock(dialogue.index%2?[.83,.95,1.13]:[.67,.83],.075);paintChat()
}
function skipChat(){
 if(!inChat())return
 dialogue.index=dialogue.text.length-1;paintChat()
}
function chatKey(e){
 if(!inChat()||!['Space','Enter','ArrowRight'].includes(e.code)||e.target.closest?.('button')&&e.code!=='ArrowRight')return false
 e.preventDefault()
 if(!e.repeat){if($('nextLine'))moreChat();else if(dialogue.end)finish(true);else depart()}
 return true
}
function evolutionGate(){
 const r=R,next=evolveAt.indexOf(r.cleared+1)
 if(next<=r.stage){resume();return}
 if(next===3)r.meter=100;knock([.6,.75,.9,1.2],.14);r.stage=next;const balance=r.promises.reduce((sum,n)=>sum+(n===0?1:-1),0);r.affinity4=balance===0?r.promises[r.zone]:balance>0?0:1;r.max+=10;r.hp=Math.min(r.max,r.hp+10);r.damage+=.15;r.inv=1.2
 saveRecord(false)
 if(next===2)routeMenu();else scene('morph')
}
function progressHint(){
 const target=evolveAt[R.stage+1]
 return target?target+'장 진화 · Lv.'+nextTarget()+' 보스':'최종 진화 · Lv.'+nextTarget()+' 보스'
}
function restAfterBoss(r){
 const old=r.hp
 r.hp=Math.min(r.max,Math.max(r.max*.49,r.hp+r.max*.14))
 r.recovered=Math.round(r.hp-old)
 r.pressure=null;r.buffUntil=0;r.cleanUntil=0;r.dangerAt=0;r.healDelay=0
}
function hurtPlayer(n){
 const r=R
 if(!pain(r))return
 if(r.nature===1){n*=1.09;r.firedUp=r.time+4}
 if(r.laws.includes(7))n*=1+Math.min(.42,r.time/580)
 const dmg=Math.round(Math.min(r.max*.27,n*(r.cleared===0?.82:r.cleared===1?.94:1)*(hero?1:.935)*(r.path===1?.82:1)*(1.19+.022*r.cleared)*(r.hp<r.max*.3?.76:1)))
 if(r.hp<=dmg&&!r.saved4&&r.threads>=3&&!r.shadow&&!r.desk){r.saved4=true;r.slowTime=.64;r.shield=1;r.meter=100;knock([1.26,.92,1.26]);say('내 손 잡아!  궁극기 충전',2);r.inv=2;r.hp=Math.max(1,r.max*.14);return}
 r.hp=Math.max(0,r.hp-dmg);r.hurt=.42;r.shake=6;r.inv=.72;r.healDelay=r.time+3.2;r.damageStamp=r.time
 r.hitsTaken=(r.hitsTaken||0)+1;r.damageTaken=(r.damageTaken||0)+dmg
 r.lost=dmg;r.lostAt=r.time
 stageView.cameras.main.shake(125,.005);tone(120,.1);dust(r.x,r.y,'#fc6763')
}
function recover(r,amount){
 if(r.hp<=0||r.hp>=r.max)return
 const pool=Math.min(10,(r.healPool??10)+Math.max(0,r.time-(r.poolTime??r.time))*.52)
 const heal=Math.min(amount,pool,r.max-r.hp)
 r.hp+=heal;r.healPool=pool-heal;r.poolTime=r.time
}
function newPressure(r){
 const x=r.x,y=r.y,t=r.time,chapter=r.cleared+1
 const type=(r.patternStep++%3),speed=Math.hypot(r.motionX||0,r.motionY||0)
 const a=speed>5?Math.atan2(r.motionY,r.motionX):Math.atan2(y-r.boss.y,x-r.boss.x)
 const windup=1.29-.031*chapter
 const lead=Math.min(80,speed*.38)
 const cx=x+Math.cos(a)*lead,cy=y+Math.sin(a)*lead
 const area={x:cx,y:cy,a:a+(type===2?Math.PI/2:0),start:t,until:t+windup,type,owner:r.boss,width:type===0?72+chapter:type===1?39:29}
 r.pressure=area
 r.dangerAt=t+Math.max(3.9,6.1-.22*chapter)
 knock([.52,.4],.105)
}
function gap(q,r){
 const x=r.x-q.x,y=r.y-q.y
 if(!q.type)return Math.hypot(x,y)-q.width
 const u=Math.abs(x*Math.cos(q.a)+y*Math.sin(q.a)),v=Math.abs(y*Math.cos(q.a)-x*Math.sin(q.a))
 return (q.type===1?v:Math.min(u,v))-q.width
}
function duelPace(r){
 const m=r.boss,t=r.time,q=r.pressure
 if(!m||r.shadow||m.hp<=0||r.desk||m.ritual>0||m.rest>0||(!q&&(m.cue||m.wind>0||m.charge>0))){r.pressure=null;return}
 if(!q){
 if(m.age>1.7&&t>=r.dangerAt&&r.danger.length<3&&r.inkShots.length<16)newPressure(r)
 return
 }
 if(q.owner!==m){r.pressure=null;return}
 if(t<q.until)return
 const miss=gap(q,r)
 if(miss<0)harm(16+1.35*r.cleared)
 else if(miss<105&&!(r.damageStamp>=q.start)){
 r.buffUntil=t+1.85;r.cleanUntil=t+1.05;r.meter=Math.min(100,r.meter+11)
 r.countersWon=(r.countersWon||0)+1;knock([1,1.55],.12);dust(r.x,r.y,sky,7)
 }
 r.pressure=null
}
function warnLayer(r){
 const q=r.pressure,t=r.time
 if(q&&r.boss===q.owner){
 const u=Math.min(1,(t-q.start)/(q.until-q.start)),w=q.width,D=Math.hypot(W,H)
 g.save();g.translate(W/2+q.x-r.x,H/2+q.y-r.y);g.rotate(q.a)
 const rect=()=>{g.fillRect(-D,-w,D*2,2*w);g.strokeRect(-D,-w,D*2,2*w)}
 g.fillStyle='rgba(214,26,68,'+(.12+.2*u)+')';g.lineWidth=2;g.strokeStyle='#bb123f'
 if(!q.type){circle(0,0,w,g.fillStyle,g.strokeStyle,2);circle(0,0,w*(1-u),null,'#fff2ca',3)}
 else for(let j=0;j<q.type;j++){
 g.strokeStyle='#bb123f';rect();g.strokeStyle='#fff8de';g.beginPath()
 for(let k of [-1,1]){g.moveTo(-D,k*w*(1-u));g.lineTo(D,k*w*(1-u))}g.stroke();g.rotate(Math.PI/2)
 }
 g.restore()
 const text=['원 밖으로!','옆으로!','대각선으로!'][q.type]
 warningTag(text+'  '+Math.max(.1,q.until-t).toFixed(1)+'초','#a60c39')
 }else if(r.cleanUntil>t)warningTag('회피 성공!  반격 +35%','#135e65')
 if(r.lostAt!=null&&t-r.lostAt<.65){
 const u=(t-r.lostAt)/.65
 g.save();g.globalAlpha=1-u;g.strokeStyle='#e73249';g.lineWidth=14;g.strokeRect(0,0,W,H)
 g.font='900 21px Malgun Gothic';g.textAlign='center';g.strokeStyle='#fff';g.lineWidth=4;g.strokeText('−'+r.lost,W/2-32,H/2-45-u*33);g.fillStyle='#c01438';g.fillText('−'+r.lost,W/2-32,H/2-45-u*33);g.restore()
 }
}
function warningTag(text,col){
 g.save();const y=H*.63
 g.fillStyle=col;g.beginPath();g.roundRect(W/2-85,y-16,170,31,14);g.fill()
 mark(W/2,y,text,14,'white');g.restore()
}


