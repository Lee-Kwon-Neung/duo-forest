const moreMaps=[
 ['장난감 공장','태엽 곰돌이','두 번 연속 돌진해요','#f0aa67','#643d56','#ffdf8a','#dbc7ae',[2,0,6,1],['깡통 병정','고무공','태엽 로켓','종이비행기']],
 ['과자 왕국','푸딩 황제','푸딩 조각을 피하며 본체를 노려요','#f8889c','#853b69','#fff190','#f8d4da',[8,0,7,5],['잼쿠키','젤리콩','사탕포','크림 유령']],
 ['망가진 방송국','지직이 국장','가로세로 전파 사이를 통과해요','#8bdbea','#23335f','#f7a5e8','#afc5dc',[6,3,1,7],['고장 난 안테나','리모컨 요정','잡음 박쥐','스피커']],
 ['구름 천국','먹구름 천사','번개가 내 경로를 따라와요','#a4cef8','#465785','#ffe598','#c6defa',[5,6,3,0],['바람 요정','벼락','소나기','구름떡']],
 ['낙서 지옥','지우개 군주','빗금 친 구역은 곧 지워져요','#f57e65','#512742','#fff489','#f1b998',[2,6,7,8],['지우개 가루','빨간 연필','잉크통','구겨진 종이']],
 ['거울의 틈','그림자','네 모습과 움직임을 따라 해요','#a196ed','#29254e','#c2f8ff','#403755',[1,5,7,6],['검은 날개','흐린 기억','그림자 구슬','빛의 파편']],
 ['공책의 마지막 장','창조자의 손','그려진 선과 소환된 낙서를 피해요','#f0cb81','#3d3755','#fff5cd','#f6edcf',[0,1,2,3,5,6,7,8],['첫 낙서','종이 박쥐','연필깎이','물감 마법사','빈칸 유령','펜촉','팔레트','종이꽃']]
]
const foeTips=['뛰어오르며 추격해요','지그재그로 날아요','몸이 단단해요','바닥에 폭발을 그려요','','휘어지며 다가와요','예고 후 돌진해요','구슬을 쏘며 접근해요','둘로 갈라져요']
moreMaps.forEach(([title,boss,tip,main,deep,light,ground,pool,foes])=>lands.push({title,boss,tip,main,deep,light,ground,pool,foes,desc:pool.map(n=>foeTips[n])}))
const bossLevel=z=>3+z*2
function landscapeTile(z){
 const map=lands[z],c=document.createElement('canvas');c.width=c.height=1024
 const a=c.getContext('2d'),{p,o}=brush(a);a.scale(2,2)
 a.fillStyle=map.ground;a.fillRect(0,0,512,512)
 let seed=124+z;const random=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<16;i++){
 a.fillStyle=z===8?'#baaaff22':'#463b5c12'
 a.fillRect(0,i*32,512,z===9?2:1)
 if(z!==9)a.fillRect(i*32,0,1,512)
 }
 for(let i=0;i<80;i++){
 a.save();a.translate(22+random()*462,22+random()*463);a.rotate(random()*.65-.3)
 let k=i<13?.62+random()*.55:.18+random()*.22;a.scale(k,k);a.globalAlpha=.45
 if(z===3){
 if(i%3){for(let j=0;j<8;j++){a.rotate(.7854);a.fillStyle='#857477';a.fillRect(-4,-23,8,12)}o(0,0,17,17,'#857477');o(0,0,9,9,map.ground)}
 else{a.fillStyle='#c78160';a.fillRect(-20,-20,40,40);p('M-18 -18L18 18M-18 18L18 -18',null,3)}
 }else if(z===4){o(0,0,21,21,i%2?'#d8a274':'#ed8baa');if(i%2){for(let j=0;j<6;j++)o(random()*25-12,random()*25-12,3,3,'#865238')}else{o(0,0,9,9,map.ground);p('M-15 3L-10 10M10 -11L14 -4M-9 -10L-4 -16',null,2)}}
 else if(z===5){a.strokeStyle='#626b9a';a.lineWidth=4;a.strokeRect(-22,-15,44,31);p('M-12 -27L0 -15L11 -28M-17 0L-8 0L-3 -9L4 9L9 0L16 0',null)}
 else if(z===6){o(0,0,42,11,'white');o(3,-8,22,20,'white');o(-17,-6,15,12,'white')}
 else if(z===7){p('M-15 22Q-34 -7 -8 -19L-10 -5L6 -30Q26 -12 15 15Z','#d44e49',0);p('M-10 19L6 -9L11 19Z','#ffdf65',0)}
 else if(z===8){p('M-24 -8L0 -29L22 -4L3 28Z','#9fa2e5',0);p('M-24 -8L0 -29L3 28Z','#7263ad',0);p('M1 -20L10 -7','#fff',1)}
 else{a.strokeStyle='#a8896d';a.lineWidth=2;a.font='italic 34px Georgia';a.strokeText(['♡','☆','✎','?','K + N'][i%5],-15,9)}
 a.restore()
 }
 if(z===9){a.fillStyle='#d75e603a';a.fillRect(40,0,2,512)}
 floors[z]=c;return c
}
function newActor(c,z,type,t,hurt,rage){
 const b=type===4,{p,o}=brush(c),m=lands[z],s=Math.sin(t),color=hurt?paper:rage?'#ff635d':m.main
 if(!b){
 c.save();c.rotate(s*.14)
 if(type===1||type===5)for(let d of [-1,1])o(18*d,-4,11,6,m.light,2,d*s)
 if(type===6||type===7){for(let i=0;i<6;i++){let a=t*.7+i*TAU/6;o(Math.cos(a)*17,Math.sin(a)*17,5,5,m.light,1.6)}}
 if(type===2||type===3)for(let d of [-1,1])o(10*d,14+s*d*4,6,5,ink)
 if(z===3||z===5||z===7)p('M-16 -14L13 -16L17 12L-14 15Z',color)
 else if(z===8)p('M-17 -4L0 -22L16 -6L11 12L-10 12Z',color)
 else o(0,0,16,15+2*s,color,2)
 if(z===3)p('M-9 -15L-9 -24L-14 -26M-8 -24L-3 -27',null,3)
 if(z===4)p('M-15 -7Q-15 -21 0 -19Q18 -19 15 -7Q8 -3 5 -8Q-4 -4 -15 -7Z',paper)
 if(z===5)p('M-9 -24L0 -15L11 -25M-13 9H11',null,2)
 if(z===6)o(0,-20,11,3,lemon,1.3)
 if(z===7)p('M-16 -12L-20 -27L-7 -14L17 -26L15 -12Z',roseInk)
 if(z===9)p('M-10 -12L-6 -23L1 -17L7 -24L11 -12Z',lemon)
 face(c,t,false,type===6);c.restore();return
 }
 c.save();c.rotate(.075*s)
 if(z===3){
 for(let d of [-1,1]){o(16*d,-15,8,8,color,1.6);o(16*d,-15,4,4,pink);o(23*d,11+s*d*7,8,10,color,1.6)}
 o(0,3,22,21,color,1.5);p('M-5 -16L-4 -6M-10 -13L0 -13M-10 -9L0 -10',null,1.2)
 o(0,8,10,7,creamInk);face(c,t,true,true)
 }else if(z===4){
 c.scale(1+.08*s,1-.1*s);p('M-26 15L-17 -17Q0 -24 17 -17L27 17Q-1 26 -26 15Z',hurt?paper:'#ffca68',1.6)
 p('M-18 -13Q-2 -26 18 -14L19 -4Q10 1 6 -9Q-1 -2 -7 -10Q-15 -2 -18 -6Z','#a65840',1.4);o(0,-21,6,6,roseInk,1.3);p('M2 -24L9 -31')
 face(c,t,true,rage)
 }else if(z===5){
 for(let d of [-1,1])p('M'+d*17+' 0l'+(d*14)+' '+s*d*10+'v13',null,4)
 p('M-16 -30L-2 -18L12 -29M-24 -18L26 -17L24 19L-23 20Z',color,1.8);p('M-19 -14L13 -13L14 14L-19 14Z','#617194',1.4)
 o(20,-7,2,2,roseInk);o(20,3,2,2,lemon);c.translate(-3,1);face(c,t,true,true)
 p('M-17 4L18 3M-20 -6L-9 -7',null,1)
 }else if(z===6){
 for(let d of [-1,1]){c.save();c.scale(d,1);c.rotate(s*.42);p('M12 -3L37 -22Q38 -8 31 -8Q38 -1 27 1Q32 8 12 10Z',paper,1.5);c.restore()}
 o(0,-26,16,4,lemon,1.2);o(0,-6,15,14,color,1.5);o(0,3,23,14,color,1.5)
 p('M-6 15L-12 25L0 22L-2 33L13 18L4 18L9 12Z',lemon,1.2);face(c,t,true,rage)
 }else if(z===7){
 c.rotate(-.32);p('M-20 -23L18 -24L21 22L-19 24Z',hurt?paper:'#ff999a',2)
 p('M-20 -11H19L21 14H-19Z',m.deep);p('M-23 -14L-32 -25L-12 -16M18 -13L30 -24L25 -6Z',ink);face(c,t,true,true)
 }else if(z===8){
 const who=typeof R!=='undefined'&&R?hero:0
 c.drawImage(drawings[who][3][Math.floor(Math.abs(t)*2)%4],-32,-34,64,64)
 c.globalAlpha=.8;o(0,0,20,15,'#352753',1.2);c.globalAlpha=1
 for(let d of [-1,1])o(d*7,-1,4,2,roseInk,0,d*-.5)
 }else{
 c.rotate(s*.2)
 p('M-11 25L-25 2Q-32 -11 -22 -8L-14 0L-17 -18Q-17 -27 -10 -23L-5 -10L-4 -26Q-4 -34 3 -30L5 -12L10 -24Q17 -29 17 -20L14 -6L22 -11Q29 -10 23 1L14 24Z',hurt?paper:'#ffdebc',1.7)
 p('M-30 16L23 -18L27 -11L-26 23L-36 24Z',lemon,1.5);p('M-36 24L-30 16L-26 23Z',ink)
 p('M-8 7Q-2 1 5 3L13 14L4 21L-8 19Z','#ffd7b6',1.3)
 }
 c.restore()
}
const roseInk='#f04e64',creamInk='#ffefd2'
function extraTactics(m,r,dt,d){
 const z=r.zone,a=Math.atan2(r.y-m.y,r.x-m.x),rage=m.hp<m.max*.44
 m.cycle=(m.cycle||0)+dt
 const bullets=(count,spread,angle,speed)=>{for(let i=0;i<count;i++){let h=angle+(i-(count-1)/2)*spread;r.inkShots.push({x:m.x,y:m.y,vx:Math.cos(h)*speed,vy:Math.sin(h)*speed,life:3})}}
 const warning=(x,y,size)=>r.danger.push({x,y,size,life:1.12})
 if(m.cool<=0){
 m.round=(m.round||0)+1;m.cool=(2.65-.09*z)*(rage?.8:1)
 if(z===3||z===8){m.wind=.65;m.heading=a;if(z===3&&m.round%2)m.cool=1.42;else bullets(5,.4,a,145)}
 if(z===4){bullets(10,TAU/10,a,140);if(r.mobs.length<40){spawn(8);const b=r.mobs.at(-1);b.x=m.x;b.y=m.y}}
 if(z===5){for(let j=0;j<4;j++)bullets(rage?4:3,.15,j*TAU/4+m.round*.25,180)}
 if(z===6){for(let j=-2;j<=2;j++)warning(r.x+Math.cos(a)*j*83,r.y+Math.sin(a)*j*83,46);bullets(5,.4,a,165)}
 if(z===7){for(let j=-4;j<=4;j++)warning(r.x+(m.round%2?j*60:0),r.y+(m.round%2?0:j*60),55);bullets(8,TAU/8,a,162)}
 if(z===8)for(let j=0;j<3;j++)warning(r.x+Math.cos(j*2.1)*115,r.y+Math.sin(j*2.1)*115,49)
 if(z===9){
 if(m.round%3===0){m.heading=a;m.wind=.7;for(let j=0;j<4;j++)spawn(pick(lands[z].pool))}
 else if(m.round%3===1)for(let i=-3;i<=3;i++){warning(r.x+i*60,r.y+i*60,48);warning(r.x+i*60,r.y-i*60,48)}
 bullets(rage?16:11,TAU/(rage?16:11),a,159)
 }
 }
 if(m.wind>0){m.wind-=dt;if(m.wind<=0)m.charge=.5;return}
 let v=d>350?270:80+z*4,dir=a
 if(m.charge>0){dir=m.heading;v=485;m.charge-=dt}
 else if(z===4)v*=1+.7*Math.sin(m.cycle*3)
 else if(z===8&&d<300){m.x-=r.motionX*dt*.32;m.y-=r.motionY*dt*.32}
 else if(d<225)dir+=Math.sin(m.cycle*2)*1.26
 m.x+=Math.cos(dir)*v*dt;m.y+=Math.sin(dir)*v*dt
}

