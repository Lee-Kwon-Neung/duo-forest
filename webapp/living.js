function desktop(){
 const c=document.createElement('canvas');c.width=c.height=1440
 const a=c.getContext('2d'),{o,p}=brush(a)
 a.scale(1.5,1.5)
 for(let j=0;j<10;j++){
 const y=j*96
 a.fillStyle=['#b47054','#c17c59','#bf7757'][j%3];a.fillRect(0,y,960,96)
 for(let i=0;i<19;i++){
 a.strokeStyle=i?'#5c32242b':'#683c39';a.beginPath();a.moveTo(0,y+i*5);a.bezierCurveTo(241,y+i*5+Math.sin(i)*27,799,y+i*5,960,y+i*5);a.stroke()
 }
 }
 a.save();a.translate(385,337);a.rotate(-.16)
 a.shadowColor='#40213199';a.shadowBlur=26;a.fillStyle='#fff0c9';a.fillRect(-243,-205,486,593);a.shadowBlur=0
 for(let i=0;i<17;i++){a.fillStyle='#87a2b861';a.fillRect(-241,-151+i*32,482,1.4);o(-221,-159+i*32,7,7,'#835551')}
 a.font='bold 27px Malgun Gothic';a.fillStyle='#613741';a.fillText('권능  ♥  나라',-179,-156)
 a.restore()
 a.save();a.translate(784,169);o(11,13,101,101,'#46283a66');o(93,0,40,27,'#fff9e9');o(0,0,89,89,'#fff9e9');o(0,0,76,76,'#663932');o(0,3,70,70,'#945632');o(-26,-30,19,9,'#fffad65e');a.restore()
 a.save();a.translate(610,794);a.rotate(.1);a.fillStyle='#302943';a.fillRect(-297,-110,594,218)
 for(let j=0;j<4;j++)for(let i=0;i<12;i++){
 const x=-286+i*48,y=-96+j*49
 a.fillStyle=i%3?'#e0d6ed':'#ffbca2';a.fillRect(x,y,43,42);a.fillStyle='#483950';a.font='bold 15px Arial';a.fillText('QWERTYUIOPASDFGHJKLZXCVBNM'[(i+12*j)%26],x+13,y+25)
 }
 a.restore();return c
}
function bookHud(r){
 $('quill').textContent='✎ '+Math.floor(r.ink)+' / 100'+(innerWidth>620?'　E':'')
 $('quill').disabled=r.ink<35||r.roll>r.time
 const parts=[r.feeling,r.time-r.lastKill<2.6&&r.combo>2?r.combo+' 콤보':'',r.rescued&&r.friendHP?'♡ '+r.friendHP:'',weddings(r).length||r.pairs.length>1?'Ⅱ 결혼 가능':''].filter(Boolean)
 $('feels').hidden=!parts.length;$('feels').textContent=parts.join(' · ')
 document.body.classList.toggle('echo',!!r.shadow)
}
function drawTrail(s,r){
 const pen=s.scriptLine
 for(let i=1;i<r.trail.length;i++){
 const a=r.trail[i-1],b=r.trail[i],k=i/r.trail.length
 pen.lineStyle(6,0x473369,k*.54).lineBetween(a.x,a.y,b.x,b.y)
 pen.lineStyle(2,0xfffbd4,k).lineBetween(a.x,a.y,b.x,b.y)
 }
 for(let m of r.marks){
 const path=stencil(m.i),scale=m.d/(m.i===3?17:1)
 pen.fillStyle(0x7defff,.15).fillCircle(m.x,m.y,m.d)
 pen.lineStyle(4,0xfff7a1).beginPath()
 path.forEach((p,i)=>pen[i?'lineTo':'moveTo'](m.x+p.x*scale,m.y+p.y*scale));pen.strokePath()
 }
 if(r.desk||r.shadow)return
 const z=r.zone,b=r.boss
 if(!b)return
 if(z===1)pen.lineStyle(24,0x7cffff,.6).strokeCircle(b.x,b.y,Math.max(240,400-(b.age||0)*6))
 if(z===3)for(let i=-4;i<=4;i++)pen.lineStyle(18,0x614575,.24).lineBetween(r.x-W/2,i*96+r.y,r.x+W/2,i*96+r.y)
}
function soulArt(r,t){
 const {p,o}=brush(g)
 g.save();g.translate(W/2,H/2);g.scale(r.laws.includes(0)?.55:1,r.laws.includes(0)?.55:1)
 for(const z of r.souls){
 g.save()
 if(z===0){for(let k of [-1,1]){g.save();g.scale(k,1);g.translate(28,5);g.rotate(.45*Math.sin(t*17));p('M0 0Q36 -53 46 -28Q53 -9 0 0','#e9ffffc9',1.6);p('M0 0Q42 -10 33 7Q26 19 0 0','#bceaffb8',1.4);g.restore()}}
 if(z===1){g.translate(-42,11+5*Math.sin(t*6));p('M0 17Q-30 6 -18 -18L-8 -4L1 -21Q15 0 0 17Z','#fc664d');o(0,15,6,6,lemon,2)}
 if(z===2){g.globalAlpha=.56;g.drawImage(drawings[hero][r.stage][Math.floor(t*8)%4],-83,-10,54,54)}
 if(z===3){g.translate(34,-29);g.rotate(t*2);o(0,0,14,14,'#ffca61',2);for(let i=0;i<8;i++){g.rotate(TAU/8);o(0,14,3,5,lemon,1)}o(0,0,5,5,ink)}
 if(z===4)o(0,22,37+3*Math.sin(t*8),19,'#ffae595f',1.5)
 if(z===5){p('M-15 -61L0 -39L18 -61',null,2);o(-15,-61,5,5,pink,2);o(18,-61,5,5,pink,2)}
 if(z===6){for(let i=0;i<3;i++)o(i*14-16,-63+Math.cos(t*4+i)*4,14,11,'#514a73');p('M-3 -60L-9 -49L-1 -49L-4 -39L9 -53L3 -53L6 -60Z',lemon,1)}
 if(z===7){g.translate(-38,28);g.rotate(Math.sin(t*6));p('M-19 -8H12V8H-19Z',pink);p('M-10 -8H5V8H-10Z',sky)}
 if(z===8){g.rotate(t*2);p('M0 42L9 57L0 71L-9 57Z','#affafa')}
 if(z===9){g.translate(44,0);g.rotate(-.6);p('M-4 -23H5V16L0 25L-4 16Z',lemon)}
 g.restore()
 }
 if(r.shield)circle(0,0,52,'#8bfff82a','#88fffb',3)
 if(r.rescued&&r.friendHP>0){g.translate(-42,43+3*Math.sin(t*7));p('M-13 8L-16 -12L-5 -7L12 -13L14 10Z',paper,1.5);o(-5,0,2,2,ink);o(5,0,2,2,ink)}
 g.restore()
}
function illustrate(r){
 const t=r.time,z=r.zone,b=r.boss
 g.save()
 if(!r.shadow&&!r.desk){
 const dark=(Math.sin(t*.083-1)+1)*.09
 g.fillStyle='rgba(35,18,85,'+dark+')';g.fillRect(0,0,W,H)
 for(let j=0;j<36;j++){
 const x=(j*157.41+t*(z===6?88:18))%W,y=(j*83.7+t*([1,6,7].includes(z)?268:31))%H
 if(z===1||z===6||z===7){g.strokeStyle=z===7?'#ffcb8273':'#efffff70';g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x-8,y+22);g.stroke()}
 else{g.save();g.translate(x,y);g.rotate(t+j);g.fillStyle=['#ffbddbaa','#fff','#fff9a699','#ffde8288','#fffaf6ac','#a1eeff80','#fff','#faa','#edf8ffb0','#fff6cfcc'][z];g.beginPath();g.ellipse(0,0,j%3+2,1.65,0,0,TAU);g.fill();g.restore()}
 }
 }
 if(r.curse>0||r.kills>650){let v=g.createRadialGradient(W/2,H/2,60,W/2,H/2,Math.max(W,H)*.6);v.addColorStop(0,'#9c163500');v.addColorStop(1,'#b3103455');g.fillStyle=v;g.fillRect(0,0,W,H)}
 if(r.regen>0)for(let i=0;i<7;i++)mark((i*127+t*3)%W,H-32-i%2*18,'✿',18,'#ffe3fd')
 g.save();g.translate(W/2-r.x,H/2-r.y)
 for(const m of r.mobs){
 if(m.role!==undefined||m.fan>t||m.bound>t){
 const txt=m.fan>t?'♥ 팬':m.bound>t?'봉인':roles[m.role]
 g.lineWidth=3;g.strokeStyle=ink;g.font='bold 12px Malgun Gothic';g.textAlign='center';g.textBaseline='middle';g.strokeText(txt,m.x,m.y-m.size-14);mark(m.x,m.y-m.size-14,txt,12,lemon)
 }
 }
 if(r.shadow&&b){g.drawImage(drawings[hero][r.stage][Math.floor(t*8)%4],b.x-52,b.y-50,100,100);drawTool(b.held??first,b.x+40,b.y+12,t,46)}
 for(const q of r.danger){
 if(q.kind==='ink')circle(q.x,q.y,q.size,q.live?'#342032cf':'#3d1e5645',null)
 if(q.kind==='paw')mark(q.x,q.y,'🐾',62)
 if(q.kind==='pencil')mark(q.x,q.y,'✎',32)
 }
 g.restore()
 if(r.smudge>t)inkwash(t)
 if(r.staticUntil>t)for(let i=0;i<28;i++){g.fillStyle='#cdeaff53';g.fillRect(0,((i*27+t*354)%H),W,2)}
 if(r.freeze>t){g.fillStyle='#4edaff33';g.fillRect(0,0,W,H)}
 daydream(r);aura(r);soulArt(r,t)
 if(r.chatTill>t){
 const y=H/2+80
 g.font='bold 14px Malgun Gothic';const d=Math.min(W-12,g.measureText(r.chat).width+24)
 g.fillStyle=paper;g.strokeStyle=ink;g.lineWidth=2;g.beginPath();g.roundRect((W-d)/2,y-15,d,30,12);g.fill();g.stroke();g.fillStyle=ink;g.textAlign="center";g.textBaseline="middle";g.fillText(r.chat,W/2,y,d-16)
 }
 g.restore()
}
function aura(r){
 const t=r.time
 g.save()
 for(const m of r.marks){
 const x=W/2+m.x-r.x,y=H/2+m.y-r.y
 g.save();g.translate(x,y);g.rotate(t*.6)
 const color=['#ffeb90','#ffe894','#8bfbff','#ffafc1','#f9beff','#94d7ff'][m.i]
 g.globalAlpha=Math.min(1,(m.until-t)*2);g.strokeStyle=color;g.lineWidth=1.7
 g.shadowBlur=8;g.shadowColor=color
 for(const k of [.9,1,1.13]){g.beginPath();g.arc(0,0,m.d*k,0,TAU);g.stroke()}
 for(let j=0;j<16;j++){g.rotate(TAU/16);mark(0,m.d*1.06,j%4?'✦':glyphIcons[m.i],j%4?11:19,color)}
 g.restore()
 }
 const z=r.zone,b=r.boss
 if(b&&!r.shadow){
 const x=W/2+b.x-r.x,y=H/2+b.y-r.y
 if(r.desk){
 if(r.vacuum>t){for(let i=0;i<18;i++){let a=i*2.4+t*5;circle(x+120*Math.cos(a),y+120*Math.sin(a),6,'#fff9',null)}}
 for(let q of r.danger){
 const u=W/2+q.x-r.x,v=H/2+q.y-r.y
 if(q.kind==='slow')circle(u,v,q.size,'#86403396','#f9d578')
 if(q.kind==='pencil'){g.save();g.translate(u,v);g.rotate(.18);g.fillStyle='#f59b46';g.fillRect(-28,-10,56,20);g.fillStyle='#ffe68e';g.fillRect(-28,-9,56,6);g.restore()}
 if(q.kind==='key'){g.fillStyle='#272244';g.fillRect(u-32,v-34,64,68);g.fillStyle='#f2d2af';g.fillRect(u-31,v-33,62,59);mark(u,v,'K',23)}
 }
 }else{
 if(z===0)for(const q of r.danger)if(q.kind==='ink'){
 const u=W/2+q.x-r.x,v=H/2+q.y-r.y
 g.save();g.translate(u,v);g.rotate(Math.sin(t*4)*.11)
 const {p,o}=brush(g)
 for(let k=0;k<5;k++)o(0,9*k-19,21-Math.abs(k-2)*4,8,k%2?'#f09d35':'#ffcc4d',1.3)
 o(0,9,6,8,'#5e383b');p('M-7 -24Q-20 -38 -4 -37L0 -27Q9 -45 18 -36L6 -24Z','#66af69',1.5)
 g.restore()
 }
 if(z===2&&r.smudge>t)mark(W/2,H*.8,'먹물 주의',16,paper)
 if(z===5&&r.staticUntil>t)mark(W*.18,H*.32,'CH '+(Math.floor(t*7)%12+1),22,paper)
 if(z===6)for(let j=0;j<6;j++){g.strokeStyle='#ffffff9c';g.beginPath();g.moveTo((j*124+t*142)%W,H*.25+j*54);g.lineTo((j*124+t*142)%W+72*Math.cos(t),H*.25+j*54+22*Math.sin(t));g.stroke()}
 if(z===9&&b.cool<.55){g.strokeStyle=ink;g.lineWidth=3;g.beginPath();g.moveTo(x-60,y+12);g.quadraticCurveTo(x,y+110,x+77,y-29);g.stroke()}
 }
 }
 if(r.hp<r.max*.22){g.strokeStyle='rgba(255,32,62,'+(.23+.12*Math.cos(t*8))+')';g.lineWidth=24;g.strokeRect(0,0,W,H)}
 if(r.curse){circle(W/2,H/2,46,'#40004720',null);for(let i=0;i<r.curse*3;i++)circle(W/2+Math.sin(i*2.4+t)*52,H/2+Math.cos(i*2.4+t)*50,3,'#3a1744','#ff7891',1)}
 if(r.pairs.length||r.blends.length){
 const names=[...r.pairs,...r.blends.flat()]
 names.forEach((i,j)=>{let a=t*.9+j*TAU/names.length;const x=W/2+Math.cos(a)*67,y=H/2+Math.sin(a)*57
 circle(x,y,12,'#352846cc','#ffedb2',1.5);mark(x,y,['ϟ','☁','♥','◈','✦','★','➤','❄','ϟ','✿','♫','☾'][i],16,paper)})
 }
 g.restore()
}


