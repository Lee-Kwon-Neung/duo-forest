// 6–11 stay reserved for passive upgrades.
const toyBook=[
 ['색연필 다발','앞쪽으로 색연필을 펼쳐 쏴요',.68,0,'무지개 필통',7,'부채꼴에 관통 색연필 2개 추가'],
 ['딱지','던진 딱지가 돌아오며 두 번 때려요',1.04,1,'왕딱지',8,'돌아오는 딱지가 양옆으로 더 나가요'],
 ['번개 플러그','가까운 적 사이를 번개가 옮겨가요',.89,2,'과충전',6,'마지막 적에게 낙뢰 폭발'],
 ['도장 쾅','가장 튼튼한 적을 찍고 잔상을 남겨요',1.52,0,'합격 도장',9,'도장을 두 번 더 찍어요'],
 ['나팔','앞쪽 부채꼴로 음파를 쏴서 밀어내요',1.08,1,'사자 합창단',10,'뒤쪽까지 울리는 전방위 합창'],
 ['팝콘 통','옥수수알이 적에게 닿으면 팝콘이 터져요',.92,2,'영화관 개장',11,'폭발할 때 팝콘 조각이 사방으로 튀어요'],
 ['종이비행기','목표를 따라 방향을 바꾸며 날아가요',.81,2,'편지 배달부',9,'비행기 한 대 추가 · 연속 관통'],
 ['얼음 막대','얼음꽃이 터져 주변 일반 적을 얼려요',1.35,1,'설탕 눈보라',8,'얼음꽃 범위 증가 · 결빙 시간 연장'],
 ['당근밭','적의 발밑에서 당근이 줄줄이 솟아요',1.3,0,'풍년',10,'옆줄에도 당근이 자라요'],
 ['잉크 방울','먹구름이 적 위에 머물며 여러 번 때려요',1.56,2,'먹물 장마',7,'먹구름이 가장 가까운 적을 따라가요'],
 ['민들레 홀씨','빙글빙글 휘어지는 홀씨를 흩뿌려요',1.23,1,'꽃바람',6,'반대로 휘는 홀씨를 한 겹 더 발사'],
 ['달빛 종','초승달이 강한 적부터 때리고 체력을 회복해요',1.65,0,'보름달',11,'달빛이 두 적에게 더 닿고 회복량 증가']
]
const startingSets=[[0,1,2,12,13,14,15,16,17],[3,4,5,18,19,20,21,22,23]]
const weaponIDs=startingSets.flat(),isArm=n=>n<6||n>=12
const toyColors=['#ff7152','#ed564b','#ffdb53','#ee6858','#f7ce52','#ff6264','#74c7ff','#91eeff','#ff922b','#8565ed','#ffe45e','#ffdc88']
function toyDrawing(i){
 const paint=toyColors[i]
 return inkFinish(makeInk(152,(c,{p,o})=>{
 c.lineJoin=c.lineCap='round'
 const line=(s,col=paint,w=3)=>p(s,col,w)
 switch(i){
 case 0:
 for(let j=-1;j<=1;j++){c.save();c.rotate(j*.31);line('M-36 -7H22L39 0L22 7H-36Z',['#6ab7fa',paint,'#ffce4a'][j+1]);line('M21 -7L40 0L21 7Z','#ffe2a5');line('M31 -3L40 0L31 3Z',ink,1);c.restore()}break
 case 1:for(let j=0;j<4;j++){c.rotate(Math.PI/2);line('M-32 -32H32L0 0H-32Z',j%2?sky:paint)}line('M0 -9L9 0L0 9L-9 0Z',paper);break
 case 2:line('M-43 22Q-25 39 -24 0H-11',null,6);line('M7 -20H38V-10H7ZM7 9H38V19H7Z',paper);line('M-23 -13Q-13 -30 15 -26V26Q-17 29 -23 13Z');line('M-7 -17L6 -6L-3 -1L6 15L-12 2L-4 -4Z',paper,2);break
 case 3:line('M-13 -14C-47 -49 -47 44 -12 14H14V-14Z','#cc704c');line('M6 -33H21V33H6Z');line('M21 -31H29V31H21Z',paper);o(-28,-6,5,4,paper);break
 case 4:line('M-41 -7Q6 -3 27 -34V34Q4 6 -41 8Z');o(27,0,10,34,'#f7aa51',3);o(28,0,6,23,'#985145');line('M-28 9Q-11 42 5 12',null,5);break
 case 5:for(let j=0;j<7;j++)o(-26+j*9,-17-10*Math.sin(j*2),11,12,lemon,2);line('M-34 -11H34L24 35H-24Z');line('M-21 -10L-12 35H-5L-9 -10ZM9 -10L4 35H14L20 -10Z',paper,1);break
 case 6:line('M-43 -28L43 -8L-29 31L-19 5Z',paper);line('M-19 5L43 -8L-7 11L-29 31Z');line('M-29 31L-7 11L-5 21Z','#4279ba');break
 case 7:line('M-42 -6H-8V6H-42Z','#efb467');line('M-19 -24H19Q44 -20 35 10Q32 24 14 24H-19Z');line('M-9 -11H17M-9 8H17',null,3);break
 case 8:for(let j=-1;j<=1;j++){c.save();c.rotate(j*.64);o(-28,0,17,7,'#88c45c',3);c.restore()}line('M-17 -20Q-33 0 -17 21Q22 14 43 0Q13 -15 -17 -20Z');line('M-6 -16V-5M8 13V4M20 -9V-3',null,2.5);break
 case 9:line('M-1 -42Q-40 -2 -28 17C-21 47 25 44 30 12Q34 -4 -1 -42Z');o(-12,3,7,10,paper);o(11,11,4,5,ink);break
 case 10:for(let j=0;j<10;j++){c.rotate(Math.PI/5);o(0,23,8,17,paper,2)}o(0,0,19,19,paint,3);o(-7,0,2,4,ink);o(7,0,2,4,ink);break
 case 11:o(-30,0,10,10,lemon,3);o(32,0,9,9,pink,3);line('M-24 -6Q-17 -22 1 -21Q20 -20 23 -33L30 -32V32L23 33Q20 21 0 21Q-18 21 -24 6Z');line('M1 -12Q-16 0 1 12Q-7 0 1 -12Z',paper,2)
 }
 }),3)
}
function registerToys(){
 toyBook.forEach(([name,desc,cd,path,title,stat,extra],i)=>{
 const n=i+12
 gear[n]=[name,'✦',desc];fusions[n]=[title,stat,extra]
 toolsArt[n]=toyDrawing(i);badges[n]=toolsArt[n].toDataURL()
 })
 vows.push([12,18,'종이 편대','색연필을 실은 비행기가 적을 관통해요'],[13,19,'냉동 딱지','적을 얼리고 딱지로 때려요'],[14,20,'전기 당근','적 사이에 번개가 퍼져요'],[15,21,'잉크 천지','도장 아래 먹물이 연속으로 터져요'],[16,22,'봄바람 악단','꽃잎 음파로 주변을 밀어내요'],[17,23,'달콤한 심야극장','팝콘 폭발과 함께 체력을 회복해요'])
}
function starterGrid(){
 return '<div class=starterGrid>'+startingSets[hero].map(n=>btn(badge(n)+'<b>'+gear[n][0]+'</b>','equipToy('+n+',this)',first===n?'sel':'')).join('')+'</div><div id=toyHint>'+toyHint()+'</div>'
}
function toyHint(){
 return '<b>'+gear[first][0]+'</b> · '+gear[first][2]+'<small>Lv.'+(persona===3?2:3)+' + '+gear[fusions[first][1]][0]+' → '+fusions[first][0]+'</small>'
}
function equipToy(n,b){
 first=n;tone(510)
 b.parentNode.querySelectorAll('button').forEach(q=>q.classList.toggle('sel',q===b))
 $('toyHint').innerHTML=toyHint()
}
function fling(r,n,a,power,speed=340,pierce=1,size=10){
 r.shots.push({n,x:r.x,y:r.y,vx:Math.cos(a)*speed,vy:Math.sin(a)*speed,power,size,pierce,life:2,seen:new Set(),age:0})
}
function toyStrike(r,n,l,m,a){
 const i=n-12,f=!!r.fused[n],p=18+l*5+(f?8:0)
 r.cd[n]=toyBook[i][2]/(r.rate+.09*(l-1))
 r.held=n;r.aim=a;r.swing=.27
 const rivals=r.mobs.filter(q=>q.hp>0&&!(q.fan>r.time))
 const strongest=rivals.reduce((v,q)=>q.hp>v.hp?q:v,m)
 const blast=(x,y,delay,amount)=>r.effects.push({x,y,p:amount,at:r.time+delay,toy:n})
 switch(n){
 case 12:{const k=1+Math.floor(l/3)+Number(f);for(let j=-k;j<=k;j++)fling(r,n,a+j*.18,p*.86,454,2+Number(f),8);break}
 case 13:for(let j=f?-1:0;j<=(f?1:0);j++)fling(r,n,a+j*.31,p,410,12,16);break
 case 14:{
 let point=r
 for(let j=0;j<l+2&&rivals.length;j++){
 const next=rivals.sort((u,v)=>dist(u,point)-dist(v,point))[0]
 rivals.shift();ray(r,next,p*1.44,point.x,point.y);point=next
 }
 if(f)wave(point.x,point.y,104,p,lemon);break}
 case 15:wave(strongest.x,strongest.y,92+l*6,p*1.85,pink);for(let j=0;j<(f?3:1);j++)blast(strongest.x,strongest.y,.22+j*.21,p*.72);break
 case 16:
 for(const q of rivals){
 let b=Math.atan2(q.y-r.y,q.x-r.x)
 if(dist(q,r)<=Math.max(255,dist(m,r)+2)&&(f||Math.cos(b-a)>.4)){
 ray(r,q,p*1.84);if(q.t!==4){q.x+=38*Math.cos(b);q.y+=38*Math.sin(b)}
 }}
 break
 case 17:fling(r,n,a,p*1.26,375,1,12);break
 case 18:for(let j=0;j<(f?3:2);j++)fling(r,n,a+(j-1)*.48,p*.86,316,f?4:2,11);break
 case 19:{let d=f?158:102;for(const q of rivals)if(q.t!==4&&dist(q,m)<d)q.bound=r.time+(f?1.6:.86);wave(m.x,m.y,d,p*2,sky);break}
 case 20:for(let j=-1;j<=1;j++)for(let k=0;k<=(f?1:0);k++)blast(m.x+j*63*Math.cos(a)-k*85*Math.sin(a),m.y+j*63*Math.sin(a)+k*85*Math.cos(a),.12*(j+1),p*.81);break
 case 21:for(let j=0;j<5;j++)r.effects.push({x:m.x,y:m.y,p:p*.58,at:r.time+.24*j,toy:n,follow:f});break
 case 22:{const count=7+l;for(let j=0;j<count*(f?2:1);j++){fling(r,n,a+j*TAU/count,p,261,3,11);r.shots.at(-1).turn=j<count?.97:-.97}break}
 case 23:for(const q of rivals.sort((a,b)=>b.hp-a.hp).slice(0,f?5:3))ray(r,q,p*2.2,r.x,r.y-70)
 recover(r,(f?3:1));break
 }
}
function flyToy(b,r,dt){
 b.age+=dt
 if((b.n===13||b.n===25||b.n===41)&&b.age>.67){
 if(!b.back){b.seen.clear();b.back=true}
 let a=Math.atan2(r.y-b.y,r.x-b.x)
 b.vx=Math.cos(a)*530;b.vy=Math.sin(a)*530
 if(dist(r,b)<15)b.life=0
 }
 if(b.n===18||b.turn||b.seek){
 let a=Math.atan2(b.vy,b.vx),v=Math.hypot(b.vx,b.vy)
 if(b.turn)a+=b.turn*dt
 else{
 let target=null,d=Infinity
 for(const q of r.mobs)if(q.hp>0&&!b.seen.has(q)&&dist(q,b)<d){d=dist(q,b);target=q}
 if(target){let delta=Math.atan2(target.y-b.y,target.x-b.x)-a;a+=Math.max(-6*dt,Math.min(6*dt,Math.atan2(Math.sin(delta),Math.cos(delta))))}
 }
 b.vx=v*Math.cos(a);b.vy=v*Math.sin(a)
 }
}
function popcorn(r,b){
 wave(b.x,b.y,85,b.power*.6,lemon)
 if(r.fused[17])for(let i=0;i<6;i++)r.shots.push({n:22,x:b.x,y:b.y,age:0,vx:Math.cos(i*TAU/6)*256,vy:Math.sin(i*TAU/6)*256,life:.52,power:b.power*.5,pierce:1,size:7,seen:new Set()})
}
function toyCouple(i,r,m,list,h){
 if(i===6)for(let j=-2;j<=2;j++)fling(r,18,Math.atan2(m.y-r.y,m.x-r.x)+j*.32,h*.65,320,4)
 if(i===7){for(const q of list)if(q.t!==4&&dist(q,m)<132)q.bound=r.time+1;wave(m.x,m.y,132,h*2,sky)}
 if(i===8)list.slice(0,7).forEach((q,j)=>ray(r,q,h*1.65,list[j-1]?.x,list[j-1]?.y))
 if(i===9)for(let j=0;j<4;j++)r.effects.push({x:m.x,y:m.y,p:h*.75,at:r.time+.2*j,toy:15})
 if(i===10)wave(r.x,r.y,240,h*2,mint,70)
 if(i===11){wave(m.x,m.y,133,h*2.4,lemon);recover(r,3)}
}
