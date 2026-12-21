const crowns=['폭군 여왕벌','유령 해적왕','심해의 지배자','폭주 기계곰','초거대 푸딩','방송사 최종병기','폭풍의 세라핌','흑기사 지우개','거울의 짐승','분노한 그림쟁이','기억의 수호자']
const crownMoves=['벌집 소환','유령선 일제 사격','심해 먹구름','세 걸음 전으로','푸딩 늪','채널 교차 송출','번개 계단','여백 자르기','거울 십자포','살아난 낙서','지워지는 별자리']
const joined=['','사토끼','천공 방송국','하찮음의 신']
function wakeName(r){return r.rubber?'최초의 지우개':r.desk?'그림을 그린 사람':r.boss?.awake?crowns[r.zone]:lands[r.zone].boss}
function inUnion(r){return r.unionEnd>r.time&&!r.shadow}
function heartPower(r){
 const d=r.nature
 return (inUnion(r)?1.12+r.unionForm*.04:1)*(d===1&&r.firedUp>r.time?1.4:d===4?1+Math.min(.26,r.mobs.length*.02):d===5?r.moving?.9:1.38:d===6&&!r.companion?.95:1)
}
function unite(r){
 if(!r.companion||r.shadow)return
 const rank=r.stage<3?1:new Set(r.promises.filter(v=>v!=null)).size<2?2:3
 r.unionForm=rank;r.unionRank=Math.max(r.unionRank,rank);r.unions++
 r.unionEnd=r.time+7+(r.nature===6?4:0);r.unionPulse=r.time
 say(joined[rank]+'! 손 놓지 마!',2)
}
function assist3(r){
 if(!r.companion||r.time<(r.assistAt||0))return
 const m=r.mobs.find(m=>m.hp>0&&!(m.fan>r.time));if(!m)return
 r.assistAt=r.time+(r.station===r.cleared?1.9:3.8)
 if(r.companion===2&&r.hp<r.max)recover(r,3)
 else ray(r,m,14+r.lv*1.8,r.x+(hero?-1:1)*48,r.y+29)
}
function proc3(r,m,n,p){
 const d=dist(r,m)
 if(m.t!==4&&d>180)r.counters[0]+=1.6
 if(r.nature===0&&d<100)p*=.88
 if(m.strategy===0&&d>165)p*=.72
 if(n==null||n<0||r.cd3[n]>r.time)return p
 const [a,b]=r.mods[n]||r.kit
 r.cd3[n]=r.time+1.35
 const x=m.x,y=m.y,v=Math.atan2(y-r.y,x-r.x),q=Math.min(29+r.lv*2,p*.46)
 const others=r.mobs.filter(e=>e!==m&&e.hp>0&&!(e.fan>r.time))
 const after=(delay,rad,mult)=>r.effects.push({x,y,at:r.time+delay,p:q*mult,rad,aux:true})
 const old=r.source;r.source=-1
 if(a===0){m.burn=r.time+2;m.burnAt=r.time+.45;m.heat=q*.43}
 if(a===1){if(m.t!==4&&m.strategy!==3)m.bound=r.time+.87;r.counters[3]+=7}
 if(a===2&&others.length)ray(r,others.sort((a,b)=>dist(a,m)-dist(b,m))[0],q*1.35,x,y)
 if(a===3){if(m.t!==4){m.x+=25*Math.cos(v);m.y+=25*Math.sin(v)}p+=q*.65}
 if(a===4)recover(r,1)
 if(a===5)for(let e of others)if(e.t!==4&&dist(e,m)<140){e.x+=(x-e.x)*.27;e.y+=(y-e.y)*.27}
 if(a===6&&r.danger.some(e=>dist(e,r)<e.size+30))r.inv=Math.max(r.inv,.44)
 if(a===7)m.poison=r.time+2
 const send=(angle,seek)=>{fling(r,n,angle,q*.72,345,2,8);Object.assign(r.shots.at(-1),{seek,aux:true})}
 if(b===0)send(v,true)
 if(b===1)for(let i=-1;i<=1;i++)send(v+i*.34,false)
 if(b===2)after(.07,118,1)
 if(b===3)after(.2,78,1.25)
 if(b===4&&r.inkShots.length){r.inkShots.shift();send(v,true);p+=q*.4}
 if(b===5){if(+n===1)m.orbit-=.09;else r.cd[n]=Math.max(.03,(r.cd[n]||0)*.67)}
 if(b===6)r.meter=Math.min(100,r.meter+3.5)
 if(b===7)for(const drop of r.drops)if(dist(r,drop)<330)drop.pull=true
 r.source=old
 dust(x,y,['#ff7249',sky,lemon,mint,pink,'#ba8af5','#fffefd','#99bb3f'][a],4)
 return p
}
function strategy3(m,r,dt){
 const s=m.strategy;if(s==null||m.t===4)return
 if(s===1){m.x+=(r.motionX||0)*.24*dt;m.y+=(r.motionY||0)*.24*dt}
 if(s===2&&dist(m,r)>92){const angle=Math.atan2(m.y-r.y,m.x-r.x)+m.side*Math.PI/2;m.x+=Math.cos(angle)*dt*53;m.y+=Math.sin(angle)*dt*53}
 if(s===3&&m.bound>r.time)m.bound=Math.min(m.bound,r.time+.16)
}
const interference=[
 ['권능의 커피 홍수','갈색 웅덩이를 피해요'],['나라가 넘긴 공책','옆 페이지로 이동 · 경험치 선물'],['권능의 졸음 낙서','꼬마 낙서 세 마리 출현'],['나라의 별 스티커','방패와 별빛 지원 사격'],['잠깐, 우리 말이 엇갈렸어','번개 세 줄을 피해요'],['미안해, 이리 와','하트 비와 체력 회복'],['고양이가 올라왔다','발바닥 그림자를 피해요']]
function outside(r,k){
 const {x,y,time:t}=r;r.intervention=k;r.interUntil=t+2.85;r.eventTime=2.8;r.eventMsg=interference[k].join(' · ')
 if(k===0)for(let j=-1;j<=1;j++)blot(x+98*j,y+35,58,1.34,'slow',2.8)
 if(k===1){r.x+=360;r.y+=210;r.inv=Math.max(r.inv,1.55);for(let j=0;j<5;j++)r.drops.push({x:r.x+j*13,y:r.y-40,v:1})}
 if(k===2)for(let j=0;j<3;j++){spawn(0);const q=r.mobs.at(-1);q.odd=true;q.size=18;q.hp*=.7}
 if(k===3){r.shield=1;r.sticker=t+6;r.nextStar=t}
 if(k===4)for(let j=-1;j<=1;j++)blot(x+j*78,y+j*44,42,1.45+j*.2,'pencil')
 if(k===5){r.hp=Math.min(r.max,r.hp+17);for(let j=0;j<3;j++)r.drops.push({x:x+Math.cos(j*2)*115,y:y+Math.sin(j*2)*115,v:0})}
 if(k===6)blot(x,y,83,1.7,'paw')
}
function newChapter3(r){
 r.counters=r.counters.map(v=>v*.45);r.meeting=false;r.realAt=1.14+rand(1.2);r.scars=[];r.traces=[];r.interUntil=0;r.act3=0;r.adviceTill=0
 r.eventAt=6.4+rand(2);r.lastAdvice=0
}
function seasonTick(r,dt){
 if(r.shadow)return
 if(!r.boss&&r.zoneAge>=r.realAt){
 r.realAt=Infinity
 if(!r.eventDeck.length)r.eventDeck=Phaser.Utils.Array.Shuffle([0,1,2,3,4,5,6])
 outside(r,r.eventDeck.pop())
 }
 if(!r.boss&&!r.meeting&&r.zoneAge>4.7){
 r.meeting=true
 const k=r.counters.indexOf(Math.max(...r.counters))
 r.study=k
 if(r.cleared>0){r.adviceTill=r.time+3.5;r.lastAdvice=k
 for(let j=0;j<r.mobs.length;j+=3)if(r.mobs[j].t!==4){r.mobs[j].strategy=k;r.mobs[j].side=Math.random()<.5?-1:1}}
 }
 if(r.moving)r.counters[1]+=dt*1.7
 assist3(r)
 if(r.sticker>r.time&&r.nextStar<=r.time&&r.mobs.length){r.nextStar=r.time+.72;ray(r,r.mobs[0],23+r.lv,r.x,r.y-72)}
 if(inUnion(r)&&r.time>=r.unionPulse){
 r.unionPulse=r.time+1.25
 const m=r.mobs.find(e=>e.hp>0)
 if(m){ray(r,m,20+r.lv*2);if(r.unionForm>=2)wave(m.x,m.y,100,23+r.lv,sky);if(r.unionForm===3)r.inkShots=r.inkShots.filter(b=>dist(b,r)>95)}
 }
 for(const m of r.mobs){
 if(m.hp<=0)continue
 if(m.burn>r.time&&r.time>=m.burnAt){m.burnAt=r.time+.48;hit(m,m.heat,-1)}
 strategy3(m,r,dt)
 }
 if(r.boss&&r.boss.hp>0){
 const m=r.boss
 if(m.awake&&!m.shown3){m.shown3=true;m.specialAt=(m.age||0)+3.61;r.traces=[];scene('awakening');return}
 if(m.awake&&m.age>=m.specialAt&&!(m.ritual>0||m.cue)&&r.danger.length<5){
 m.specialAt=m.age+6.6;crownMove(r,m,r.rubber?10:r.zone)
 }
 if(r.zone===3){r.traces.push([r.time,r.x,r.y]);while(r.traces.length>1&&r.traces[0][0]<r.time-1.45)r.traces.shift()}
 }
}
function crownMove(r,m,z){
 const {x,y}=r,a=Math.atan2(y-m.y,x-m.x)
 r.act3=r.time+2.7;r.eventMsg=crownMoves[z];r.eventTime=1.95
 if(z===0||z===9){for(let k=0;k<3;k++){spawn(z===0?1:pick(lands[9].pool));r.mobs.at(-1).odd=z===9}}
 if(z===1)for(let j=-1;j<=1;j++)volley({x:x+j*90,y:y-275},Math.PI/2,3,.22,135)
 if(z===2){r.smudge=r.time+1.4;volley(m,a,5,.4,122,.5)}
 if(z===3&&r.traces.length){r.x=r.traces[0][1];r.y=r.traces[0][2];r.inv=1;blot(x,y,65,1.42)}
 if(z===4)for(let i=0;i<5;i++)blot(x+108*Math.cos(i*1.257),y+108*Math.sin(i*1.257),56,1.35,'slow',2.8)
 if(z===5||z===7)for(let j=-3;j<=3;j++)blot(x+62*j,y+(z===5?0:48*j),32,1.45,'pencil')
 if(z===5)for(let j=-2;j<=2;j++)if(j)blot(x,y+j*62,32,1.65)
 if(z===6)for(let j=0;j<5;j++)blot(x+j*(r.motionX||70)*.28,y+j*45,40,1.05+j*.18)
 if(z===8){volley(m,a,4,1.57,139,.6);volley({x:x*2-m.x,y:y*2-m.y},a+Math.PI,4,1.57,139,-.6)}
 if(z===10){volley(m,a,9,.698,122,.36);for(let j=-2;j<=2;j++)blot(x+j*66,y,35,1.35,'key')}
}
function eraserAI(m,r,dt){
 m.age=(m.age||0)+dt
 if(m.ritual>0){m.ritual-=dt;m.pulse-=dt;if(m.pulse<=0){m.pulse=.85;volley(m,m.age,7,.897,126,.24)}return}
 m.x+=(r.x+Math.sin(m.age*1.3)*145-m.x)*dt*1.7
 m.y+=(r.y-145+Math.cos(m.age)*42-m.y)*dt*1.7
 if(m.age>=m.eraserAt){m.eraserAt=m.age+(m.awake?2.8:3.4);volley(m,Math.atan2(r.y-m.y,r.x-m.x),5,.3,151);for(let i=-2;i<=2;i++)blot(r.x,r.y+i*69,36,1.4,'key')}
}
