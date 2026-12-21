const lands=[
 {title:'꽃비 초원',boss:'여왕벌 봉봉',tip:'점선을 보고 옆으로 피하세요',main:'#89d392',deep:'#214f48',light:'#fff2a1',foes:['새싹 젤리','나비콩','도토리 돌돌','민들레꽃'],desc:['통통 뛰며 추격','지그재그 비행','묵직한 발걸음','쓰러지면 씨앗 둘로 분열'],pool:[0,1,2,8,0]},
 {title:'유리빛 산호섬',boss:'집게 선장',tip:'집게 사이로 나오는 거품을 피하세요',main:'#64cedb',deep:'#12496b',light:'#fff1b2',foes:['물방울','가오리','복어','해파리'],desc:['파도처럼 튀어 올라요','옆으로 휘어지며 추격','점선을 따라 돌진','거품을 쏘며 접근'],pool:[0,5,6,7,5]},
 {title:'별이 잠든 숲',boss:'먹물 대왕',tip:'남은 체력 45%부터 폭주해요',main:'#a58aff',deep:'#291e50',light:'#ffd298',foes:['밤박쥐','별 마법사','유령불','혜성 가시','달꽃'],desc:['물결처럼 날아요','바닥에 폭발 문양을 새겨요','사라졌다 나타나요','잠시 멈춘 뒤 돌진','회전하며 먹물을 쏴요'],pool:[1,3,5,6,7]}
]
function brush(c){
 const p=(d,f,w=2)=>{const q=new Path2D(d);if(f){c.fillStyle=f;c.fill(q)}if(w){c.lineJoin=c.lineCap='round';c.strokeStyle='#322937';c.lineWidth=w;c.stroke(q)}}
 const o=(x,y,a,b,f,w=0,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,6.29);c.fillStyle=f;c.fill();if(w){c.lineWidth=w;c.strokeStyle='#322937';c.stroke()}}
 return {p,o}
}
function face(c,t,boss,angry){
 const {p,o}=brush(c)
 for(let d of [-1,1]){
 const x=d*(boss?8:6)
 o(x,-1,4.7,Math.sin(t*.76)>.98?.8:5,'white',1.2);o(x*.86,-.6,2.2,2.9,ink);o(x*.86+.6,-1.7,.8,.8,'white')
 if(angry||boss)p('M'+(x+d*5)+' -9L'+(x-d*4)+' -5',null,2.6)
 if(!boss)o(d*10,5,3,1.6,'#ed8480')
 }
 if(boss)p('M-6 5 Q0 9 6 5 Q0 16 -6 5Z','#e5747b',1.4)
 else p('M-3 7Q0 '+(6+Math.sin(t)*4)+' 3 7',null,1.6)
}
function actor(c,z,type,t,flash=false,rage=false){
 if(z>2)return newActor(c,z,type,t,flash,rage)
 if(z===2){mobArt(type,t,flash,rage,c);return}
 const {p,o}=brush(c),s=Math.sin(t),b=type===4
 const col=flash?paper:rage?'#ff786f':b?(z?'#fc8261':'#ffd453'):(z?['#9de5f3',0,0,0,0,'#768fdb','#ffc560','#ffb4cb']:['#a1d46d','#ffabbe','#d79964',0,0,0,0,0,'#ffcd73'])[type]
 c.rotate(s*(b?.055:.11))
 if(b&&!z){
 for(let d of [-1,1]){
 c.save();c.scale(d,1);c.rotate(Math.cos(t*2)*.38)
 o(21,-8,15,7,'#fffaf1',1.3,-.65);o(24,3,11,6,'#b3edf8',1.2,.4);c.restore()
 }
 p('M-4 16L1 27L5 14Z',ink,1)
 o(0,7,14,14,ink,1);o(0,14,11,2,lemon)
 o(0,-2,19,16,col,1.6)
 p('M-11 -14L-15 -26L-5 -21L0 -30L5 -21L14 -26L11 -14Z','#ffc438',1.5);o(0,-20,2,2.7,'#f35272',1)
 for(let d of [-1,1])o(d*15,11+s*d*3,4,4,ink)
 }else if(b){
 for(let d of [-1,1]){
 c.save();c.scale(d,1)
 for(let j=0;j<3;j++)p('M12 '+(4+j*4)+'q11 '+(s*5+j*2)+' 12 '+(6+j),null,2.7)
 c.rotate(.25*s*d);p('M12 5L25 -1L28 -10',null,3)
 p('M26 -3Q12 -9 22 -22L27 -12L34 -24Q45 -9 30 -3Z',col,1.6);c.restore()
 }
 o(0,2,19,14,col,1.6)
 p('M-22 -9L-25 -19L-12 -16Q0 -36 13 -16L25 -20L20 -9Z','#393455',1.4)
 o(0,-17,4,4,paper);o(-1,-17,1,1,ink);o(2,-17,1,1,ink)
 }else if(z===0){
 if(type===0){c.scale(1-s*.12,1+s*.15);p('M1 -9Q-20 -28 -4 -25L1 -19Q12 -32 13 -23Q14 -17 1 -9Z','#56a352')}
 if(type===1)for(let d of [-1,1]){c.save();c.scale(d,1);c.rotate(.6*s);o(16,-4,9,15,'#ffe7a1',2,.57);o(17,9,7,6,pink,2);o(19,-8,3,4,pink);c.restore()}
 if(type===2)for(let d of [-1,1])o(d*9,14+d*s*3,5,4,ink)
 if(type===8)for(let j=0;j<8;j++){let a=j*TAU/8+t*.22;o(15*Math.cos(a),15*Math.sin(a),8,8,paper,1.5)}
 o(0,1,15,type===1?12:15,col,2)
 if(type===2)p('M-18 -6Q-18 -21 -2 -20L1 -26L5 -25L4 -20Q20 -17 17 -6Z','#885349')
 }else{
 if(type===0){c.scale(1+s*.12,1-s*.14);p('M0 -23Q28 6 9 14Q-7 22 -15 7Q-18 -4 0 -23Z',col);o(-6,-10,2,3,paper)}
 if(type===5)p('M-13 -9Q-3 -20 13 -9L28 '+(-6+s*10)+'Q19 14 3 12L-3 27L-4 12Q-20 12 -28 '+(-7+s*12)+'Z',col)
 if(type===6){for(let j=0;j<10;j++){c.rotate(TAU/10);p('M-4 -12L0 -21L5 -12Z','#e77743',1.2)}o(0,0,16,15,col,2)}
 if(type===7){for(let j=-1;j<2;j++)p('M'+j*10+' 4q'+(7*s)+' 7 0 12t2 8',null,2.5);p('M-18 8Q-19 -17 0 -18Q21 -17 18 9L12 11L5 9L-1 12L-8 9L-14 11Z',col);o(-6,-11,4,2,paper)}
 }
 face(c,t,b,rage||type===6)
}
const floors=[]
function tile(z){
 if(floors[z])return floors[z];if(z>2)return landscapeTile(z)
 const c=document.createElement('canvas');c.width=c.height=1024
 const a=c.getContext('2d'),{p,o}=brush(a);a.scale(2,2)
 let seed=5657;const random=n=>((seed=seed*16807%2147483647)/2147483647)*n
 a.fillStyle=['#c7e9ad','#9ce2e5','#302950'][z];a.fillRect(0,0,512,512)
 for(let i=0;i<160;i++){
 a.save();a.translate(random(512),random(512))
 if(z===0){o(0,0,random(20),random(7),'#82bc752e');p('M-4 0L-8 -6L-2 -2L0 -9L2 -1L8 -4L4 1Z','#85bd7488',0)}
 if(z===1){p('M-13 0Q-8 5 0 0Q7 5 13 0L13 3Q6 8 0 3Q-5 8 -13 3Z','#d6fffe83',0);o(6,6,2,2,'#59b3d6aa')}
 if(z===2){o(0,0,random(2),random(2),'#d6c6ff88');if(i%7===0)p('M0 -6L2 -1L6 0L1 1L0 6L-1 1L-6 0L-1 -1Z','#fdce7a99',0)}
 a.restore()
 }
 for(let i=0;i<12;i++){
 a.save();a.translate(35+i%4*128+random(57),51+Math.floor(i/4)*167+random(66));let k=.52+random(.63);a.scale(k,k);a.rotate((random(1)-.5)*.6)
 if(!z){
 o(0,0,36,13,'#86be7966')
 if(i%4===0){o(-9,-14,21,25,'#89c782');o(12,-9,16,17,'#7eb977')}
 for(let j=0;j<4;j++){let x=random(50)-26,y=-random(16);for(let k=0;k<5;k++)o(x+Math.sin(k*1.257)*4,y+Math.cos(k*1.257)*4,3,3,j%2?'#fff7e5':'#ffb4a8');o(x,y,2,2,'#e8ad52')}
 }else if(z===1){
 if(i%3===1){
 a.fillStyle='#6ecad5';a.beginPath();a.ellipse(0,0,43,21,-.24,0,6.3);a.fill()
 for(let j=0;j<3;j++){let x=-15+14*j,y=6-j*8;o(x,y,8,4,'#53b4c5');p('M'+(x-6)+' '+y+'l-7 -5v10Z','#53b4c5',0)}
 }else if(i%3===2){
 o(0,0,32,16,'#87d4da')
 for(let j=0;j<4;j++){let x=15*j-20;p('M'+x+' 0q-12 -18 0 -35q-2 14 8 34Z',j%2?'#55b9af':'#67c9b6',0)}
 o(2,1,12,8,'#fcd6ab');o(-7,6,9,6,'#faada3')
 }else{
 o(0,0,44,21,'#bff6ed');o(0,-4,38,17,'#f8dfab')
 for(let j=0;j<3;j++){a.translate(7,-2);a.rotate(.38);p('M-13 4L-15 -20L-11 -20L-8 -12L-4 -19L0 -16L-5 -6L-5 3Z',j%2?'#ec987f':'#52b8ac',0)}
 }
 }else if(i%3===0){
 o(0,0,39,15,'#57487a')
 for(let j=0;j<3;j++){a.translate(15,4);a.scale(.84,.84);p('M-18 0L-17 -21L-7 -39L2 -18L-6 0Z','#7b69bd',0);p('M-7 -39L-6 0L-15 -17Z','#c0a2f3',0)}
 }else if(i%3===1){
 o(0,0,36,13,'#423566')
 for(let j=0;j<2;j++){a.translate(20,6);a.scale(.73,.73);p('M-15 -2L-10 -72L-6 -2Z','#201e42',0)
 for(let k=0;k<3;k++)p('M-9 '+(-102+k*23)+'l-34 53h65Z',['#7468ae','#564f94','#433e79'][k],0)
 o(-17,-34,2,2,'#ffe598');o(0,-63,2,2,'#ffcd79')}
 }else{
 for(let j=0;j<3;j++){a.translate(16,5);a.scale(.76,.76);o(0,0,9,4,'#524376');o(0,-9,5,13,'#ad93d6');o(0,-21,15,9,'#776ec4');o(-7,-23,3,2,'#efd5f0');o(6,-20,2,2,'#b4eff7')}
 }
 a.restore()
 }
 floors[z]=c;return c
}
function terrain(r){
 const z=r.zone,x0=r.x-W/2,y0=r.y-H/2
 for(let x=Math.floor(x0/512)*512;x<x0+W;x+=512)for(let y=Math.floor(y0/512)*512;y<y0+H;y+=512)g.drawImage(tile(z),x,y,513,513)
 const {o}=brush(g)
 for(let i=0;i<25;i++){
 const x=x0+((i*163.4+r.time*17)%W),y=y0+((i*59.6+r.time*(z===0?29:-21))%H+H)%H
 o(x+Math.sin(i+r.time)*12,y,3+Math.sin(i+r.time),2,['#fff3faac','#ffffffa0','#ffee72bb'][z]||lands[z].light+'99',0,i+r.time)
 }
}

