const roles=['늑대','일벌','젤리','유령','도둑','겁쟁이','치유사']
function ray(r,m,p,x=r.x,y=r.y){
 r.rays.push({x,y,tx:m.x,ty:m.y,life:.2,color:sky});hit(m,p)
}
function ecology(m,r,dt,d){
 if(m.fan>r.time){
 m.x+=((r.x+65*Math.sin(r.time*3))-m.x)*dt*4;m.y+=(r.y+55-m.y)*dt*4
 if(m.shout<r.time){m.shout=r.time+.82;let other=r.mobs.find(q=>q!==m&&q.hp>0);if(other)ray(r,other,30+r.lv*3,m.x,m.y)}
 return true
 }
 if(m.bound>r.time)return true
 if(m.role===undefined)return false
 const role=m.role
 if(role===4){
 const drop=r.drops.find(q=>!q.gone&&q.v&&dist(q,m)<160)
 if(drop&&!m.stolen){m.stolen=drop.v;drop.gone=true}
 if(m.stolen&&d<230){let a=Math.atan2(m.y-r.y,m.x-r.x);m.x+=dt*105*Math.cos(a);m.y+=dt*105*Math.sin(a);return true}
 }
 if(m.act>r.time)return false
 m.act=r.time+3.6
 const ally=r.mobs.find(q=>q!==m&&!q.elite&&q.t!==4&&q.hp>0&&dist(q,m)<145&&!(q.fan>r.time))
 if((role===0||role===2)&&ally&&m.size<32){
 ally.hp=0;m.hp+=ally.max*.54;m.max+=ally.max*.54;m.size+=6;m.speed+=9
 }
 if(role===1){r.nectar=Math.min(5,(r.nectar||0)+1);m.speed+=12;dust(m.x,m.y,lemon)}
 if(role===3&&r.corpse){m.x=r.corpse.x;m.y=r.corpse.y;m.t=r.corpse.t;m.hp=m.max;r.corpse=null;m.role=undefined}
 if(role===5&&r.mobs.length<72){spawn(0);spawn(1);m.role=undefined}
 if(role===6)for(let q of r.mobs)if(q.t!==4&&q.hp>0&&dist(q,m)<130){q.hp=Math.min(q.max,q.hp+q.max*.28);q.healed=r.time+.5}
 return false
}
function dropLife(m,r){
 r.ink=Math.min(100,r.ink+3)
 r.combo=r.time-r.lastKill<2.6?r.combo+1:1;r.lastKill=r.time;r.peak=Math.max(r.peak,r.combo)
 if([10,30,50,100].includes(r.combo)){r.meter=Math.min(100,r.meter+r.combo/2);r.ink=Math.min(100,r.ink+15);say(r.combo+' 연속! 잉크 +15');tone(988,.19)}
 if(m.stolen)r.drops.push({x:m.x,y:m.y,v:m.stolen*2})
 if(m.t!==4){
 r.corpse={x:m.x,y:m.y,t:m.t}
 if(r.laws.includes(3)&&r.effects.length<22)r.effects.push({x:m.x,y:m.y,p:20+r.lv*1.7,at:r.time+.12})
 }
}
function pulse(r){
 const t=r.time,list=r.mobs.filter(m=>m.hp>0).sort((a,b)=>dist(r,a)-dist(r,b)),m=list[0]
 if(!m)return
 const z=r.souls,p=19+r.lv*2.15
 if(z.includes(0)){m.poison=t+3;ray(r,m,p*.6)}
 if(z.includes(2))ray(r,m,p,r.x-55,r.y+20)
 if(z.includes(3))r.ice=Math.max(.65,r.ice||0)
 if(z.includes(4)&&t>(r.pud||0)){r.shield=1;r.pud=t+15}
 if(z.includes(5))for(let q of list.slice(0,6))if(q.t!==4)q.trick=(q.trick||0)+.87
 if(z.includes(6))wave(m.x,m.y,83,p,lemon)
 if(z.includes(7))r.inkShots=r.inkShots.filter(b=>dist(b,r)>116)
 if(z.includes(9))r.ink=Math.min(100,r.ink+6)
 for(let i of [...r.pairs,...r.blends.flat()]){
 const h=p*(r.blends.flat().includes(i)?1.52:1)
 if(i>=12)duetPulse(i,r,m,h)
 else if(i>=6)toyCouple(i,r,m,list,h)
 if(i===0){ray(r,m,h,m.x+35,m.y-300);wave(m.x,m.y,95,h,sky)}
 if(i===1){wave(r.x,r.y,198,h*1.5,pink,-56);if(Math.random()<.26)r.drops.push({x:r.x+32,y:r.y,v:0})}
 if(i===2){charm(r);wave(r.x,r.y,160,h,pink)}
 if(i===3)for(const q of list.slice(0,8)){
 if(q.t!==4){let x=q.x-r.x,y=q.y-r.y;q.x=r.x-y;q.y=r.y+x}ray(r,q,h*.84)
 }
 if(i===4)list.slice(0,6).forEach((q,j)=>ray(r,q,h*1.3,list[j-1]?.x,list[j-1]?.y))
 if(i===5){ray(r,m,h*2.3);if(m.hp<=0){r.big=t+2;recover(r,3)}}
 }
}
function damageFactor(r){
 const a=r.laws
 return (a.includes(1)?2-r.hp/r.max:1)*(a.includes(4)?5:1)*(a.includes(5)?r.moving?3:.15:1)*(a.includes(7)?1+Math.min(.7,r.time/400):1)*(r.feeling==='분노'?1.45:1)*(r.big>r.time?1.28:1)
}
function protect(r){
 return r.inv>0||r.laws.includes(5)&&!r.moving&&r.stopGuard>r.time||r.marks.some(m=>m.i===2&&dist(m,r)<m.d)
}
function pain(r){
 if(protect(r))return false
 if(r.shield){r.shield=0;r.inv=.8;say('방패가 막았다!');return false}
 if(r.souls.includes(8)&&r.boss)hit(r.boss,22+r.lv*3)
 r.counter=r.time-r.lastPain<3?r.counter+1:1;r.lastPain=r.time
 return true
}
function life(r,dt){
 const t=r.time
 trace(r)
 r.marks=r.marks.filter(m=>m.until>t)
 const todo=r.effects;r.effects=[]
 for(const q of todo)if(q.at>t)r.effects.push(q);else{if(q.follow&&r.mobs.length){const target=r.mobs.reduce((a,b)=>dist(a,r)<dist(b,r)?a:b);q.x=target.x;q.y=target.y}r.source=q.aux?-1:q.toy;wave(q.x,q.y,q.rad||76,q.p,q.toy>=24?paints[q.toy-24]:lemon);r.source=undefined;dust(q.x,q.y,q.toy>=24?paints[q.toy-24]:lemon)}
 if(t>=r.nextPulse){r.nextPulse=t+(r.blends.length?1.42:1.96)/(r.laws.includes(0)?1.45:1);pulse(r)}
 if(r.moving)r.still=0;else {if(r.still===0&&r.laws.includes(5)&&t>=(r.stopReady||0)){r.stopGuard=t+.7;r.stopReady=t+4}r.still=(r.still||0)+dt}
 if(r.hp/r.max<.22)r.closeCall=true
 let mood=r.closeCall&&r.hp/r.max>.4?'감동':r.counter>=2&&t-r.lastPain<3?'분노':r.mobs.filter(q=>dist(r,q)<142).length>=5?'공포':r.combo>=10&&t-r.lastKill<2.6?'광기':t-r.rested>38?'지침':t-r.lastPain>12?'자신감':''
 if(mood==='감동'){r.closeCall=false;r.shield=1;r.thanks=t+2}
 if(t<r.thanks)mood='감동'
 if(mood!==r.feeling&&mood&&r.chatTill<t)say(({분노:'이번엔 내 차례!',공포:'잠깐, 너무 많은데?',광기:'손이 안 멈춰!',감동:'살았다…!',지침:'잠깐만 쉬자',자신감:hero?'나 오늘 좀 잘하는 듯?':'리모컨은 내 거야!'})[mood])
 r.feeling=mood
 if(mood==='지침'&&r.still>1){r.hp=Math.min(r.max,r.hp+12);r.rested=t;r.joy=.6}
 if(r.souls.includes(1)&&r.blockAt<=t){
 const b=r.inkShots.find(q=>dist(q,r)<73)
 if(b){b.life=0;r.blockAt=t+1;let m=r.mobs[0];if(m)ray(r,m,24+r.lv*2,b.x,b.y)}
 }
 if(r.rescued&&r.friendHP>0&&t>(r.friendAt||0)&&r.mobs.some(m=>Math.hypot(m.x-r.x+42,m.y-r.y-43)<24)){
 r.friendAt=t+4;r.friendHP--
 }
 if(!r.shadow&&!r.rubber&&r.boss&&!(r.freeze>t))terrainEvent(r,dt)
}
function mirrorAI(m,r,dt,d){
 m.x-=r.motionX*dt*.42;m.y-=r.motionY*dt*.42
 const a=Math.atan2(r.y-m.y,r.x-m.x)
 if(d>190){m.x+=Math.cos(a)*dt*149;m.y+=Math.sin(a)*dt*149}
 if(m.cool>0)return
 m.cool=1.42
 const weapons=[...Object.keys(r.arms).map(Number),...r.pairs.flatMap(i=>vows[i].slice(0,2)),...r.blends.flat().flatMap(i=>vows[i].slice(0,2))]
 const n=weapons[(m.round=(m.round||0)+1)%weapons.length];m.held=n
 if(n===2||n===5)blot(n===2?r.x:m.x,n===2?r.y:m.y,n===2?74:148)
 else volley(m,a,n===4?10:n===1?6:3,n===4?.628:n===1?1.047:.28,n===0?213:146,n===1?.76:0)
}
function terrainEvent(r,dt){
 const m=r.boss,t=r.time,z=r.zone,a=(m.age||0)
 if(!r.desk&&z===3)r.x+=Math.sin(t*1.4)*dt*46
 if(!r.desk&&z===6){r.x+=Math.cos(t)*dt*44;r.y+=Math.sin(t)*dt*37}
 if(!r.desk&&z===1&&dist(r,m)>Math.max(240,400-a*6))r.slow=.24
 if(t<r.floorAt||m.ritual>0)return
 r.floorAt=t+4.9
 if(r.desk){
 const k=r.deskBeat++%5
 say(['커피가 쏟아진다!','연필을 피해!','키보드 쾅!','청소기 흡입 중','고양이 발 조심!'][k])
 if(k===0)blot(r.x,r.y,81,1.45,'slow',3)
 if(k===1)for(let i=-4;i<=4;i++)blot(r.x+i*48,r.y,36,1.2+i*.1,'pencil')
 if(k===2)for(let j=-3;j<=3;j++)blot(r.x,r.y+j*68,39,1.32,'key')
 if(k===3)r.vacuum=t+2.6
 if(k===4)blot(r.x,r.y,91,1.5,'paw')
 volley(m,t,5,1.26,117)
 }else if(z===0)blot(r.x+60,r.y,47,1.6,'ink',3.4)
 else if(z===2)r.smudge=t+2.2
 else if(z===4)blot(r.x,r.y,53,1.2,'slow',3)
 else if(z===5)r.staticUntil=t+1.5
 else if(z===7||z===9){blot(r.x,r.y,60,1.65,'ink',4);if(z===9)spawn(0)}
}
function graze(b,r){
 if(b.life<=0||r.inv>0||r.time<r.miss)return
 let d=dist(b,r)
 if(d<37&&d>22)b.grazed=true
 if(b.grazed&&d>38){r.miss=r.time+5;r.slowTime=.45;r.meter=Math.min(100,r.meter+8);say('아슬아슬! +8%',.74);tone(918)}
}


