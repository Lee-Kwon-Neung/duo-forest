// One active cue at a time. Red marks are locked to the original target.
const tricks=[
 [['꿀방울 삼각진','세 꽃 사이로 이동'],['벌침 부채','탄 사이로 피하기']],
 [['집게 샌드위치','두 집게 사이에 서기'],['거품 분수','휘는 거품을 피하기']],
 [['검은 별자리','별 바깥으로 이동'],['달의 메아리','발자국에 떨어지는 먹물 주의']],
 [['태엽 행진','옆으로 이동'],['고장 난 톱니','회전하는 틈 찾기']],
 [['사탕 꼬치','사선에서 벗어나기'],['시럽 배달','지나간 자리로 돌아가지 않기']],
 [['세로 송출','두 전파 사이로 이동'],['채널 돌리기','방송국에서 멀어지기']],
 [['번개 갈래','세 갈래 사이로 이동'],['바람개비','휘는 탄 사이로 이동']],
 [['지우개 도장','빈 모서리로 탈출'],['줄 긋기','줄과 줄 사이로 피하기']],
 [['거울 복도','탄 사이 높이로 이동'],['잔상 폭발','가짜 그림자 사이로 피하기']],
 [['펜촉 소나기','빈 칸으로 이동'],['낙서 은하','나선 방향을 따라가기']]
]
function startTrick(m,r,k){
 const z=r.zone,[name,hint]=tricks[z][k],x=r.x,y=r.y,a=Math.atan2(y-m.y,x-m.x)
 const wait=1.48-z*.029
 const cue=m.cue={name,hint,remaining:wait,at:m.age,x,y,a,k,shots:[],trail:false}
 const mark=(dx,dy,rad=37,lag=0,kind='burst')=>blot(x+dx,y+dy,rad,wait+lag,kind,kind==='slow'?1.6:0)
 const point=(angle,d,rad,lag)=>mark(Math.cos(angle)*d,Math.sin(angle)*d,rad,lag)
 const fan=(u,v,h,count,gap,speed,spin=0)=>cue.shots.push({x:u,y:v,h,count,gap,speed,spin})
 switch(z*2+k){
 case 0:for(let i=0;i<3;i++)point(a+i*TAU/3,47,43,.14*i);break
 case 1:fan(m.x,m.y,a,5,.42,132);break
 case 2:for(let side of [-1,1])for(let j=-1;j<=1;j++)mark(side*83,68*j,46,.14*(j+1));break
 case 3:for(let side of [-1,1])fan(m.x,m.y,a+side*.52,4,.38,126,-side*.41);break
 case 4:mark(0,0,45);for(let i=0;i<5;i++)point(a+i*TAU/5,104,37,i*.09);break
 case 5:cue.trail=true;break
 case 6:for(let j=-3;j<=3;j++)mark(0,j*59,36,.12*(j+3));break
 case 7:fan(m.x,m.y,a,10,TAU/10,144,.61);break
 case 8:for(let j=-3;j<=3;j++)mark(46*j,46*j,38,.08*(j+3));break
 case 9:cue.trail=true;break
 case 10:for(let j=-3;j<=3;j++)if(j!==1)fan(x+j*62,y-222,Math.PI/2,1,0,156);break
 case 11:for(let j=0;j<4;j++)fan(m.x,m.y,a+j*Math.PI/2,3,.19,141);break
 case 12:for(let j=0;j<3;j++)for(let i=1;i<=3;i++)point(a+j*TAU/3,i*57,35,.16*i);break
 case 13:fan(m.x,m.y,a,8,TAU/8,154,.8);break
 case 14:for(let u=-1;u<=1;u++)for(let v=-1;v<=1;v++)if(u+v!==2&&u+v!==-2)mark(u*68,v*68,42);break
 case 15:for(let y of [-64,64])for(let i=-3;i<=3;i++)mark(i*61,y,37,.075*(i+3));break
 case 16:for(let j of [-1,1])for(let i=-2;i<=2;i++)fan(x+j*200,y+67*i,Math.PI*(j===1?1:0),1,0,158);break
 case 17:for(let i=0;i<6;i++)point(a+i*TAU/6,120,45,.12*i);mark(0,0,48,.45);break
 case 18:for(let i=-3;i<=3;i++)if(i!==-1&&i!==2)fan(x+i*60,y-216,Math.PI/2,2,.095,171);break
 case 19:for(let j of [-1,1])fan(m.x,m.y,a+j*.25,7,TAU/7,146,j*.5)
 }
 m.cool=Math.max(m.cool,wait+.94)
 tone(326,.12)
}
function trickClock(m,r,dt){
 if(r.shadow||r.desk)return false
 if(m.cue){
 const c=m.cue;c.remaining-=dt
 if(c.trail&&m.age-c.at>=(c.step||0)*.36&&(c.step||0)<4){
 const sticky=r.zone===4
 blot(r.x,r.y,sticky?40:35,1,sticky?'slow':'burst',sticky?1.5:0);c.step=(c.step||0)+1
 }
 if(c.remaining<=0){
 for(const q of c.shots)volley(q,q.h,q.count,q.gap,q.speed,q.spin)
 stageView.sparks.explode(12,m.x,m.y);tone(195,.11)
 m.cue=null;m.nextCue=m.age+Math.max(3.08,4.66-r.zone*.17)
 }
 return true
 }
 if(m.age>=(m.nextCue??.48)&&!(m.wind>0||m.charge>0)&&r.danger.length<4&&r.inkShots.length<27){
 const k=m.trickIndex??(Math.random()<.5?0:1);m.trickIndex=1-k;startTrick(m,r,k);return true
 }
 return false
}
function previewTrick(s,r){
 const cue=r.boss?.cue
 if(!cue)return
 const fx=s.fx
 for(const q of cue.shots){
 for(let j=0;j<q.count;j++){
 const a=q.h+(j-(q.count-1)/2)*q.gap,len=Math.min(330,Math.max(145,dist(q,cue)+85))
 for(let k=0;k<len;k+=17){
 const t=a+q.spin*k/(q.speed*2)
 fx.lineStyle(3,0xfff3ce,.92).lineBetween(q.x+Math.cos(t)*k,q.y+Math.sin(t)*k,q.x+Math.cos(t)*(k+10),q.y+Math.sin(t)*(k+10))
 fx.lineStyle(1.6,0xcc2942).lineBetween(q.x+Math.cos(t)*k,q.y+Math.sin(t)*k,q.x+Math.cos(t)*(k+10),q.y+Math.sin(t)*(k+10))
 }
 }
 }
}
function toyEffects(s,r){
 for(const q of r.effects)if(q.toy&&q.at-r.time<.38)s.sprite('tool'+q.toy,q.x,q.y-65*(q.at-r.time),34,9,Math.PI/2,.8)
 if(r.held===16&&r.swing>0){
 const u=1-r.swing/.27
 for(let i=0;i<3;i++)s.fx.lineStyle(4,0xfff49a,1-u).beginPath().arc(r.x,r.y,30+i*19+u*107,r.aim-1.1,r.aim+1.1).strokePath()
 }
}

