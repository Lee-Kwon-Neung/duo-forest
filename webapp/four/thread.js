// 한 판 동안만 이어지는 신호와 수문장
const motionAt=t=>motionKeys[Math.floor((t%1+1)%1*120)%120]
const fieldTips=['벌집 폭발','밀물로 밀어내기','등불로 기절','벨트 가속','푸딩 도약','전파로 탄 지우기','번개 연쇄','잉크로 둔화','반사 방패','접어서 소환']
const fieldSigns=['✹','≈','☼','»','⌒','ϟ','ϟ','✎','◇','✧']
let sample4,loading4
function knock(notes,vol=.09){
 if(!sound||!audio)return
 const ctx=audio
 if(!sample4){
 loading4??=fetch('four/call.wav').then(x=>x.arrayBuffer()).then(x=>ctx.decodeAudioData(x)).then(x=>sample4=x).catch(()=>{loading4=null})
 if(loading4)loading4.then(()=>{if(sample4&&sound&&audio===ctx)knock(notes,vol)})
 return
 }
 notes.forEach((rate,i)=>{
 const s=ctx.createBufferSource(),v=ctx.createGain()
 s.buffer=sample4;s.playbackRate.value=rate;v.gain.value=vol
 s.connect(v).connect(ctx.destination);s.start(ctx.currentTime+i*.125)
 })
}
function threadStart(r){
 r.route4={x:r.x,y:r.y,flip:Math.random()<.5?-1:1,turn:Math.floor(Math.random()*4),used:new Map(),nodes:[],found:0,phase:0,spent:0,until:0,threshold:14+r.cleared*.95,level:r.lv}
 r.threads??=0;r.guards??=0;r.vacuum=0
 knock(hero?[.72,.85,1.08]:[.72,.85])
}
function threadNotice(r,label,seconds=1.7){
 r.route4.label=label;r.route4.until=r.time+seconds
}
function threadHint(r){
 const p=r.route4
 if(!p)return ''
 if(p.phase===3)return '신호 연결 · 보스 출현'
 if(p.elite)return '수문장 '+Math.ceil(Math.max(0,p.elite.hp/p.elite.max)*100)+'%'
 if(r.lv>=nextTarget())return '포위망 · '+Math.max(1,Math.ceil(p.threshold-r.zoneAge))+'초'
 return (r.lv>p.level?'돌파':'탐색')+' · Lv.'+nextTarget()+' 수문장'
}
function drawMapNodes(r){
 const p=r.route4
 if(!p||r.boss||r.shadow||r.desk)return
 const t=r.time,[u,v,b]=motionAt(t*.56)
 for(const n of p.nodes){
 const x=W/2+n.x-r.x,y=H/2+n.y-r.y
 if(x< -65||x>W+65||y< -65||y>H+65)continue
 g.save();g.translate(x,y)
 const gold=n.signal,clr=gold?'#ffe286':'#96fff1'
 g.globalAlpha=.84
 g.setLineDash([6,5]);g.lineDashOffset=-t*18
 circle(0,0,n.radius,gold?'#ffdf7326':'#59fbdf20',gold?'#f9b732':'#36cab1',2.5)
 g.setLineDash([]);g.globalAlpha=1
 g.translate(0,4*b)
 if(gold){
 g.rotate(u*.13);g.fillStyle='#fff9e5';g.strokeStyle='#53354a';g.lineWidth=2
 g.beginPath();g.roundRect(-16,-11,32,22,3);g.fill();g.stroke()
 g.beginPath();g.moveTo(-15,-10);g.lineTo(0,2);g.lineTo(15,-10);g.stroke()
 mark(0,3,'♥',15,'#df3357');circle(u*26,v*16,3,'#fff8cd','#fc9625',1)
 }else{circle(0,0,16,'#174654',clr,2);mark(0,0,fieldSigns[r.zone],21,clr)}
 g.restore()
 }
}
function activateField(r,n){
 const p=r.route4,t=r.time,z=r.zone
 p.used.set(n.key,t+(n.signal?15:9))
 dust(n.x,n.y,n.signal?lemon:sky,9)
 if(n.signal){
 p.mail={x:n.x,y:n.y,at:r.time};p.found++;r.threads++;r.meter=Math.min(100,r.meter+10)
 knock(hero?[.8,1]:[.8,1,1.2])
 if(p.found%3===0){
 r.shield=1;r.skill=0
 threadNotice(r,'답장 도착!  보호막 + 기술 충전')
 }else threadNotice(r,'편지 '+p.found%3+' / 3  ·  궁극기 +10')
 if(r.lv<nextTarget())r.xp+=2
 return
 }
 const power=18+r.lv*4
 threadNotice(r,fieldTips[z]);knock([.59,1.18],.06)
 switch(z){
 case 0:wave(n.x,n.y,210,power*1.6,lemon,44);break
 case 1:wave(n.x,n.y,260,power,sky,150);break
 case 2:r.freeze=Math.max(t+1.4,r.freeze||0);break
 case 3:p.sprint=t+2.6;break
 case 4:p.sprint=t+.85;r.inv=Math.max(r.inv,1.3);wave(n.x,n.y,145,power,pink,60);break
 case 5:r.inkShots=[];r.danger=[];r.skill=0;break
 case 6:for(const m of r.mobs.filter(m=>m.hp>0&&dist(m,n)<380).slice(0,7))ray(r,m,power*1.8,n.x,n.y);break
 case 7:r.ice=3;wave(n.x,n.y,230,power,ink);break
 case 8:r.shield=1;for(const m of r.mobs.slice(0,Math.min(7,r.inkShots.length)))ray(r,m,power*2,n.x,n.y);r.inkShots=[];break
 case 9:for(const m of r.mobs)if(dist(m,n)<380){m.x=n.x+(m.x-n.x)*.48;m.y=n.y+(m.y-n.y)*.48}wave(n.x,n.y,210,power*1.75,lemon,80)
 }
}
function visitMap(r){
 const p=r.route4
 p.nodes.length=0
 for(const [x,y,d,s] of fieldMaps[r.zone][1]){
 let a=x*p.flip,b=y
 for(let i=0;i<p.turn;i++)[a,b]=[-b,a]
 const cx=p.x+a,cy=p.y+b,ix=Math.round((r.x-cx)/768),iy=Math.round((r.y-cy)/768)
 const key=x+','+y+':'+ix+','+iy
 if(p.used.get(key)>r.time)continue
 const n={key,x:cx+ix*768,y:cy+iy*768,radius:d,signal:s}
 if(dist(r,n)<d+6)activateField(r,n)
 else p.nodes.push(n)
 }
}
function guardSpawn(r,p){
 spawn(lands[r.zone].pool.find(k=>![3,4,8].includes(k))??0)
 const m=p.elite=r.mobs.at(-1)
 m.elite=true;m.role=undefined;m.strategy=undefined
 m.hp=m.max=Math.round((115+55*r.cleared+15*r.cleared**2)*(1+r.damage*.28))
 m.size=31;m.speed=78+r.cleared*4
 m.x=r.x+Math.cos(p.turn*1.57)*Math.min(200,W*.38);m.y=r.y+Math.sin(p.turn*1.57)*Math.min(200,H*.32);if(r.cleared===0&&r.hp<r.max*.56)r.shield=1;p.phase=2;p.at=r.time;p.shot=r.time+.65;p.volley=0
 r.intro=false;r.xp=0;r.meter=Math.min(100,r.meter+8)
 knock([.64,.48,.32],.15);threadNotice(r,'수문장 등장!  왕관을 노려',2)
}
function threadTick(r,dt){
 const p=r.route4
 if(!p||r.shadow||r.desk)return
 if(r.hp<r.max*.28&&!(p.pulse>r.time)){p.pulse=r.time+1.65;knock([.24,.21],.08)}
 if(r.boss)return
 if(p.phase===3&&r.time>=p.exit){p.elite=null;if(r.cleared%2===0){r.intro=true;r.bonus=true;r.sealBonus=true;choose()}else enterFight();return}
 if(p.phase===3)return
 visitMap(r)
 if(!p.phase&&r.zoneAge>=p.threshold*.48){
 p.phase=1
 threadNotice(r,'포위 시작  ·  틈을 찾아 이동!')
 for(let j=0;j<5+r.cleared/2;j++){
 spawn(pick(lands[r.zone].pool))
 let m=r.mobs.at(-1),a=TAU*j/(7+r.cleared/2)+p.turn
 m.x=r.x+Math.cos(a)*270;m.y=r.y+Math.sin(a)*270
 }
 }
 if(r.lv<nextTarget()&&r.zoneAge>p.threshold&&r.time>=(p.pullAt||0)){
 p.pullAt=r.time+2.5;for(const b of r.drops)if(b.v)b.pull=true
 }
 if(r.lv>=nextTarget()&&r.zoneAge>=p.threshold&&!p.elite)guardSpawn(r,p)
 const m=p.elite
 if(!m)return
 if(m.hp<=0||!r.mobs.includes(m)){
 if(p.phase!==3){
 p.phase=3;p.exit=r.time+1.75;r.guards++;r.inv=2;r.inkShots=[];r.danger=[]
 r.meter=Math.min(100,r.meter+10);r.hp=Math.min(r.max,r.hp+Math.round(r.max*(r.cleared<2?.115:hero?.04:.065)))
 threadNotice(r,'길이 열렸다!  '+lands[r.zone].boss,1.7);knock([.76,1,1.22,1.5])
 }
 return
 }
 if(r.time>=p.shot&&!(r.freeze>r.time)&&r.danger.length<5){
 p.shot=r.time+Math.max(2.45,3.2-r.cleared*.12)
 const a=Math.atan2(r.y-m.y,r.x-m.x)
 if((p.volley++ +r.zone)%2===0)volley(m,a,3+2*Math.floor(r.cleared/4),.33,112+4*r.cleared)
 else for(let j=-1;j<=1;j++)blot(r.x+Math.cos(a)*82*j,r.y+Math.sin(a)*82*j,42,1.25+.12*j)
 }
}
function threadDraw(r){
 if(!r.route4||r.shadow||r.desk)return
 letterFlight(r);const p=r.route4,t=r.time,m=p.elite
 g.save()
 if(m&&m.hp>0&&!r.boss){
 const x=W/2+m.x-r.x,y=H/2+m.y-r.y
 if(x<30||x>W-30||y<80||y>H-48){const a=Math.atan2(y-H/2,x-W/2);mark(W/2+Math.cos(a)*W*.39,H/2+Math.sin(a)*H*.32,'♛',26,'#bc3d30')}
 circle(x,y,38+motionAt(t)[0]*3,null,'#ffb12e',3)
 g.fillStyle='#3b233a';g.fillRect(x-33,y-46,66,7);g.fillStyle='#ffce44';g.fillRect(x-32,y-45,64*m.hp/m.max,5)
 mark(x,y-59,'♛',25,'#ffcd41')
 }
 if(!r.boss&&p.until>t&&r.eventTime<=0&&(H>=485||r.zoneAge>5.4)){
 const y=H<485?H*.34:H*.72
 g.fillStyle='#302137ea';g.beginPath();g.roundRect(W/2-128,y-16,256,32,15);g.fill()
 mark(W/2,y,p.label,15,'#ffedb4')
 }
 if(r.hp<r.max*.28){g.strokeStyle='rgba(229,36,77,'+(.29+.18*motionAt(t*1.3)[2])+')';g.lineWidth=12;g.strokeRect(0,0,W,H)}
 g.restore()
}


const guardLines=['꿀 묻은 발자국? 저쪽이야!','바다 너머에도 소리가 닿을까?','작은 빛 하나만 따라와.','혼자서도 씩씩한 척하네.','둘이 나눠 먹으려고 남겼어.','잡음 사이에 네 이름이 들려.','비가 그치면 종이가 마를 거야.','지워지지 않는 선도 있구나.','비친 게 아니야. 돌아봐.','마지막 선은 너희가 그려.']
// Tear the page along a hand-drawn seam at the second phase.
function pageSeam(u,dim,col){
 if(u<.09||u>.72)return
 const phase=(u-.09)/.63,open=Math.max(0,phase-.36)*W*1.22
 g.save()
 g.globalAlpha=Math.min(1,phase*6,(1-phase)*4)
 for(const side of [-1,1]){
 g.save();g.translate(W*.5+side*open,H*.5)
 const edge=new Path2D()
 for(let i=0;i<=48;i++){
 const x=dim*(Math.sin(i*3.25)*.021+Math.sin(i*.89)*.014+Math.sin(i*.22)*.053),y=H*(i/48-.5)
 if(!i)edge.moveTo(x,y);else edge.lineTo(x,y)
 }
 g.lineWidth=10;g.strokeStyle='#45233f';g.stroke(edge)
 g.lineWidth=5;g.strokeStyle='#fff8e0';g.stroke(edge)
 edge.lineTo(side*W,H);edge.lineTo(side*W,-H);edge.closePath()
 g.fillStyle=col+'65';g.fill(edge)
 for(let i=0;i<20;i++){
 const [ox,oy]=motionAt(phase+i*.37)
 g.save();g.translate(ox*dim*phase*.35,oy*dim*.38+i%4*20-30);g.rotate(ox*5);g.fillStyle=i%3?'#fff2c7':col;g.fillRect(-4,-2,6+i%7,3+i%4);g.restore()
 }
 g.restore()
 }
 g.restore()
}
function letterFlight(r){
 const p=r.route4
 if(!p?.mail||r.shadow||r.desk)return
 const {x,y,at}=p.mail,u=(r.time-at)/.78
 if(u<0||u>1)return
 g.save()
 for(let j=0;j<7;j++){
 const f=Math.max(0,u-j*.039),[ox,oy]=motionAt(f)
 g.globalAlpha=(1-u*u)*(1-j*.11)
 const xx=W/2+(x-r.x)*(1-f)+ox*42,yy=H/2+(y-r.y)*(1-f)-f*65+(oy-1)*23
 if(j===0)mark(xx,yy,'♥',22,'#f63d62')
 else circle(xx,yy,5-j*.5,'#ffeb83','#fff6dc',1)
 }
 g.restore()
}
