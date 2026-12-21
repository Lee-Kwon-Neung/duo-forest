// Chapter mechanics. Timers advance in combat time, including telegraphs.
const trials=[
 ['꽃가루 소용돌이','꽃 사이 빈틈으로 이동','씨앗을 날리는 적과 독꽃을 피해요'],
 ['밀려오는 해일','물결 사이의 틈 찾기','거품에 닿으면 잠시 느려져요'],
 ['달빛 감옥','원 안에 머물거나 밖으로 탈출','도깨비불이 휘어져 날아와요'],
 ['태엽 분쇄기','톱니 궤도를 벗어나기','부서진 장난감이 시한폭탄을 남겨요'],
 ['푸딩 비','그림자가 없는 곳으로 이동','시럽 웅덩이를 피해 달려요'],
 ['채널 간섭','십자선 사이로 피하기','TV 전파가 직선으로 번져요'],
 ['천둥 행진','발밑의 번개를 피해 계속 이동','먹구름이 이동 방향에 번개를 내려요'],
 ['페이지 삭제','붉은 줄에서 벗어나기','적이 지나간 곳의 잉크를 조심해요'],
 ['거울 쌍성','양쪽에서 오는 탄을 피하기','반대편에서도 그림자가 쏴요'],
 ['마지막 빗금','빗금 다음에 오는 별탄 주의','펜촉이 플레이어 앞에 선을 그어요']
]
lands.forEach((map,i)=>{map.tip=trials[i][1];map.desc=map.desc.map((d,j)=>d+' · '+(j===0?trials[i][2]:['','측면 기습','강화 체력','특수기 사용','특수기 사용'][j]||'특수기 사용'))})
function blot(x,y,size,delay=1.12,kind='burst',linger=0){
 R.danger.push({x,y,size,life:delay,duration:delay,kind,linger})
}
function volley(m,a,count,gap,v,spin=0){
 for(let i=0;i<count&&R.inkShots.length<90;i++){
 const h=a+(i-(count-1)/2)*gap
 R.inkShots.push({x:m.x,y:m.y,vx:Math.cos(h)*v,vy:Math.sin(h)*v,life:3.6,spin})
 }
}
function ruler(x,y,a,n,delay,size=37){
 for(let i=-n;i<=n;i++)blot(x+Math.cos(a)*i*size*1.65,y+Math.sin(a)*i*size*1.65,size,delay)
}
function wild(m,r,dt,d){
 const z=r.zone,a=Math.atan2(r.y-m.y,r.x-m.x),slot=lands[z].pool.indexOf(m.t)
 if(m.trick===undefined)m.trick=.4+Math.random()*1.1
 m.trick-=dt
 if(slot===1&&d>130){m.x+=Math.sin(a)*dt*46;m.y-=Math.cos(a)*dt*46}
 if(d>360||m.trick>0||r.time<(r.nextTrick||0)||r.danger.length>16||r.inkShots.length>30)return
 m.trick=4.5+rand(2);r.nextTrick=r.time+(r.boss?2.4:1.45-z*.064);m.casting=.36
 const x=r.x,y=r.y
 switch(z){
 case 0:if(slot===0)volley(m,a,1,0,102);else blot(x,y,32,1.5);break
 case 1:volley(m,a,2,.55,100,.24);break
 case 2:volley(m,a,3,.68,115,slot%2?-.68:.68);break
 case 3:blot(m.x,m.y,62,1.3);break
 case 4:blot(x,y,48,1.05,'slow',3);break
 case 5:volley(m,0,4,Math.PI/2,165);break
 case 6:blot(x+r.motionX*.48,y+r.motionY*.48,47,1.25);break
 case 7:blot(m.x,m.y,36,.7,'ink',2);break
 case 8:volley(m,a,1,0,150);volley({x:x*2-m.x,y:y*2-m.y},a+Math.PI,1,0,150);break
 case 9:ruler(x+40*Math.cos(a),y+40*Math.sin(a),a+1.57,2,1.22,29)
 }
}
function signature(m,r){
 const x=r.x,y=r.y,z=r.zone
 say(r.rubber?'내가 지워질까 봐 무서웠어.':saga[z][5],2);m.cue=null;m.nextCue=m.age+5.68;m.sequence=0;m.origin={x,y};m.pulse=0;m.ritual=3.6
 r.inkShots=[];r.danger=[];r.eventTime=0;chime([50,57,62,65],.07);m.charge=m.wind=0
 stageView.cameras.main.flash(320,255,142,166);tone(214,.45)
}
function pattern(m,r){
 const j=m.sequence++,z=r.zone,{x,y}=m.origin,a=Math.atan2(r.y-m.y,r.x-m.x)
 m.pulse=.87
 if(j>=3)return
 switch(z){
 case 0:for(let i=0;i<5;i++)blot(x+Math.cos(i*1.257+j)*108,y+Math.sin(i*1.257+j)*108,39,1.3);break
 case 1:for(let i=-4;i<=4;i++)if(i!==1-j)volley({x:x+i*64,y:r.y-220},Math.PI/2,1,0,153);break
 case 2:for(let i=0;i<11;i++)blot(x+Math.cos(i*TAU/11)*(166-38*j),y+Math.sin(i*TAU/11)*(166-38*j),32,1.18);break
 case 3:volley(m,a+j*.4,10,TAU/10,132,.82);break
 case 4:for(let i=0;i<5;i++)blot(r.x+130*Math.cos(i*1.257+j),r.y+130*Math.sin(i*1.257+j),45,1.26,'slow',1.5);blot(r.x,r.y,52);break
 case 5:ruler(x,y,j*.52,5,1.22,29);ruler(x,y,j*.52+1.57,5,1.22,29);break
 case 6:for(let i=0;i<3;i++)blot(r.x+r.motionX*i*.33,r.y+r.motionY*i*.33,48,1.04+i*.18);break
 case 7:ruler(r.x,r.y,j%2*1.57,6,1.24,44);break
 case 8:for(let side of [-1,1])volley({x:x+side*230,y:y-80+j*80},side===1?Math.PI:0,5,.34,145);break
 case 9:if(j===2)volley(m,a,13,TAU/13,153,.35);else ruler(r.x,r.y,j?-.785:.785,6,1.16,39)
 }
}
function duelAI(m,r,dt,d){
 m.age=(m.age||0)+dt
 m.rest=Math.max(0,(m.rest||0)-dt)
 if(m.ritual>0){
 m.ritual-=dt;m.pulse-=dt
 if(m.pulse<=0)pattern(m,r)
 if(m.ritual<=0){m.rest=2.35;m.cool=2.65;m.repeat=m.age+14;tone(790,.28)}
 return
 }
 if(m.rest>0)return
 if(m.age>=m.repeat){signature(m,r);return}
 if(trickClock(m,r,dt))return
 if(r.zone>2)extraTactics(m,r,dt,d);else tactics(m,r,dt,d)
}
function bossHit(m,power){
 // A regenerating guard absorbs part of repeated hits. Sustained damage cracks it.
 const z=R.zone,age=m.age||0
 const spent=Math.max(0,(m.spent||0)-(age-(m.at||0))*m.max/(12.5+z*1.74))
 m.at=age
 let amount=power*(1+Math.max(0,age-15-z)*.09)*(m.rest>0?1.45:1)
 const free=Math.max(0,m.max*.095-spent)
 const scale=(m.rest>0?.15:m.ritual>0?.009:.039)/(1+z*.072+Math.max(0,R.laws.length-1)*.26)
 amount=Math.min(amount,free)+Math.min(m.max*.035,Math.max(0,amount-free)*scale);if(m.ritual>0)amount*=.55
 
 // Let burst damage through, then harden briefly against stacked multi-hit builds.
 const reserve=m.max*(.16+Math.max(0,age-(m.guardAt||0))*.075)
 m.guard=Math.min(reserve,(m.guard??reserve)+Math.max(0,age-(m.guardAt||0))*m.max/(9+z*.91))
 m.guardAt=age
 const overflow=Math.max(0,amount-m.guard)
 amount-=overflow*(m.rest>0?.62:.91)
 m.guard=Math.max(0,m.guard-amount)
 m.spent=Math.min(m.max*.095,spent+amount)
 if(!m.awake&&m.hp-amount<=m.max*.52){
 amount=m.hp-m.max*.52;m.awake=true;signature(m,R)
 }
 return Math.min(m.ritual>0?Math.max(0,m.hp-m.max*.12):m.hp,amount)
}
function hazards(r,dt){
 r.slow=Math.max(0,(r.slow||0)-dt)
 for(let q of r.danger){
 q.life-=dt
 if(q.life>0)continue
 if(!q.live){q.live=true;if(r.boss){r.scars.push({x:q.x,y:q.y,d:q.size,t:r.time});if(r.scars.length>15)r.scars.shift()}dust(q.x,q.y,'#f38452',6)}
 if(overlaps(q,q.size,r,8)){
 if(q.kind==='slow')r.slow=.89
 else harm(q.kind==='ink'?8:12+r.cleared*.87)
 }
 }
 r.danger=r.danger.filter(q=>q.life>-(q.linger||0))
}
const gifts=[['불꽃 깃털','보스 피해 +25%',r=>r.bonusBoss=(r.bonusBoss||0)+.25],['달빛 방패','최대 체력 +25 · 회복 +0.6',r=>{r.max+=25;r.hp+=25;r.regen+=.6}],['바람 신발','속도 +20 · 자석 +36',r=>{r.speed+=20;r.magnet+=36}]]
function reward(){
 page('reward','<div class=stamp>'+R.cleared+'장 격파</div><h2>다음 장에 가져갈 보물</h2><p>선택한 효과는 이번 모험이 끝날 때까지 쌓여요.</p><div class=options>'+gifts.map(([name,desc],i)=>btn('<i>'+['✦','☾','➤'][i]+'</i>'+name+'<small>'+desc+'</small>','claim('+i+')')).join('')+'</div>','sheet')
}
function claim(i){if(mode==='reward'){gifts[i][2](R);scene('travel')}}

