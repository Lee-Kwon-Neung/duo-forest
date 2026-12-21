// Painted paper and the cut-out animation layers. No gameplay state lives here.
const folioSheet=new Image(),folioCover=new Image()
folioSheet.src='fields.webp';folioCover.src='valley.webp'
const quietMotion=matchMedia('(prefers-reduced-motion: reduce)')
function paperSurface(n){
 const c=document.createElement('canvas');c.width=c.height=n;return c
}
function inkFinish(c,rim=0){
 const n=c.width,ctx=c.getContext('2d')
 ctx.save();ctx.resetTransform()
 ctx.globalCompositeOperation='source-atop'
 const light=ctx.createLinearGradient(n*.25,0,n*.65,n)
 for(const [v,col] of [[0,'#fff5a943'],[.46,'#ffffff00'],[.88,'#6a366e32'],[1,'#45233951']])light.addColorStop(v,col)
 ctx.fillStyle=light;ctx.fillRect(0,0,n,n)
 if(!inkFinish.texture){
 const tex=paperSurface(128),a=tex.getContext('2d')
 let seed=118
 for(let i=0;i<3200;i++){
 seed=seed*16807%2147483647
 a.fillStyle=i%3?'#fff7c81a':'#4f204017'
 a.fillRect(seed%128,Math.floor(seed/128)%128,1+i%3,1)
 }
 inkFinish.texture=tex
 }
 ctx.fillStyle=ctx.createPattern(inkFinish.texture,'repeat');ctx.fillRect(0,0,n,n);ctx.restore()
 if(!rim)return c
 const out=paperSurface(n),a=out.getContext('2d')
 for(let i=0;i<12;i++)a.drawImage(c,Math.cos(i*.524)*rim,Math.sin(i*.524)*rim)
 a.globalCompositeOperation='source-in';a.fillStyle='#fff9e5';a.fillRect(0,0,n,n)
 a.globalCompositeOperation='source-over';a.drawImage(c,0,0)
 return out
}
function paintedFloor(z){
 if(!folioSheet.naturalWidth)return panorama(z)
 const c=paperSurface(1440),a=c.getContext('2d'),w=folioSheet.naturalWidth/4,h=folioSheet.naturalHeight/3
 a.imageSmoothingQuality='high'
 for(let y=0;y<2;y++)for(let x=0;x<2;x++){
 a.save();a.translate(1440*x,1440*y);a.scale(x?-1:1,y?-1:1)
 a.drawImage(folioSheet,z%4*w+3,Math.floor(z/4)*h+3,w-6,h-6,0,0,721,721)
 a.restore()
 }
 a.fillStyle=['#3d986a23','#00598120','#190b351c','#fff0bc30','#ffefd728','#27063f22','#92c4e222','#72192c30','#2e1b561f','#ab753911'][z]
 a.fillRect(0,0,1440,1440)
 return c
}
function actorTicket(i){
 return '<button class="hero ticket" onclick="selectHero('+i+')"><span class=windowArt>'+art(i,0)+'<em>'+badge(i*3)+'</em></span><b>'+species[i]+'</b><small>'+(i?'빠른 발 · 관통 구름':'튼튼한 몸 · 강한 한 방')+'</small><small class=best>최고 Lv.'+(rec[i].lv||0)+'　승리 '+(rec[i].wins||0)+'회</small><strong>'+species[i]+'로 시작　→</strong></button>'
}
function folioMenu(){
 const links=[['시즌 안내','seasonGuide','✦'],['랭킹과 전적','league','♛'],['낙서 마법','bookHelp','✎'],['합성 노트','fusionInfo','✦'],['진화 도감','gallery','✿'],['몬스터 도감','monsterBook','♧'],['게임 방법','help','?']]
 page('home','<header class=folioHead><div class=ribbon>시즌 4　·　똑, 똑, 똑</div><h1>하찮은 <span>생존기</span></h1></header><div class=pair>'+actorTicket(0)+actorTicket(1)+'</div>'+guardianCards()+'<nav>'+links.map(([text,fn,sym])=>btn('<i>'+sym+'</i>'+text,fn+'()')).join('')+'</nav><footer>'+soundBtn()+'</footer>','shelf')
}
function folioPage(m){
 document.body.dataset.page=m
 const sheet=screenEl.querySelector('main')
 if(!sheet)return
 const z=R?.zone||0
 sheet.style.setProperty('--spot',(z%4)*100/3+'% '+Math.floor(z/4)*50+'%')
 if(m==='book'){
 const n=Number(sheet.querySelector('[data-zone]')?.dataset.zone||0)
 sheet.style.setProperty('--spot',n%4*100/3+'% '+Math.floor(n/4)*50+'%')
 sheet.querySelectorAll('.bestiary canvas').forEach(c=>{const scenery=document.createElement('div');scenery.className='specimen';c.replaceWith(scenery);scenery.append(c)})
 }
 if(m==='story'){
 const route=document.createElement('div');route.className='trailhead'
 route.innerHTML=Array.from({length:10},(_,i)=>'<i class="'+(i===z?'here':i<z?'passed':'')+'">'+(i===z?'✦':'')+'</i>').join('')
 if(!R.won)sheet.querySelector('.leaf')?.after(route)
 }
 if(m==='setup'||m==='upgrade'||m==='law'||m==='reward')sheet.querySelectorAll('.options button').forEach((b,i)=>b.style.setProperty('--stagger',(i%3)*55+'ms'))
}
function windLayer(){
 const c=document.createElement('canvas');c.id='garden';document.body.insertBefore(c,$('arena'))
 const a=c.getContext('2d');let prev=-1
 function animate(ms){
 requestAnimationFrame(animate)
 if(screenEl.hidden||document.hidden||ms-prev<(quietMotion.matches?1000:33))return
 prev=ms
 const w=innerWidth,h=innerHeight,t=quietMotion.matches?0:ms*.001
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 a.clearRect(0,0,w,h)
 for(let i=0;i<32;i++){
 const x=((i*291+t*(17+i%7*3))%(w+70))-35,y=((i*113+t*14)%(h+70))-35+Math.sin(t+i)*27
 a.save();a.translate(x,y);a.rotate(i+t*.87)
 const d=(i%4+1)*1.85
 if(i%3===0){
 a.fillStyle='#fffde6';a.shadowColor='#ffe781';a.shadowBlur=10
 a.fill(new Path2D('M0 -9Q1 0 6 0Q1 1 0 9Q-1 1 -6 0Q-1 -1 0 -9'))
 }else{
 a.scale(d,d*(.22+.7*Math.abs(Math.sin(i+t))))
 a.fillStyle=i%2?'#ff8469cc':'#fff8cfee'
 a.fill(new Path2D('M-1 0Q0 -1.4 1 0Q.5 1 -1 0'))
 }
 a.restore()
 }
 const x=(t*41%(w+160))-80,y=h*.15+Math.cos(t*.85)*32
 a.save();a.translate(x,y);a.rotate(-Math.sin(t*.85)*.38)
 a.strokeStyle='#fffadc';a.lineWidth=2;a.setLineDash([4,6]);a.beginPath();a.moveTo(-12,3);a.quadraticCurveTo(-65,18,-130,-14);a.stroke()
 const {p}=brush(a);p('M-21 -6L24 -6L-8 13L-9 2Z','#fffdea',0);p('M-9 2L24 -6L-5 6L-8 13Z','#e0af78',0);a.restore()
 }
 requestAnimationFrame(animate)
}
function creatureDetail(c,z,id,t){
 const {p,o}=brush(c)
 if(id===4){
 c.save();c.rotate(.03*Math.sin(t));c.translate(0,-31+Math.cos(t)*1.5)
 for(let i=-1;i<=1;i++){
 c.save();c.translate(10*i,Math.abs(i)*3);c.rotate(t*.6);c.scale(i?.63:.92,i?.63:.92)
 p('M0 -5L1 -1L5 0L1 1L0 5L-1 1L-5 0L-1 -1Z','#ffe181',.65);c.restore()
 }
 c.restore()
 }else if(id!==5){
 for(const k of [-1,1])o(10*k,4+Math.cos(t),2.4,1.25,'#ff7a887a')
 }
}
function littleWing(z,i){
 return makeInk(112,(c,{p,o})=>{
 const bright=['#ff935e','#fead7e','#b9a3ff','#ffe9a5','#fff6c3','#55ffe2','#ffffff','#ffcf61','#b6fdff','#ffb373'][z]
 if(z===1){p('M-12 0L-39 -21L-33 15Z',bright,2);o(3,0,27,14,bright,2);o(17,-4,3,3,ink);p('M-2 -14Q8 0 -2 14',null,5);return}
 if(z===6||z===9){p('M-46 -15L46 -22L-18 31L-16 2Z',paper,2);p('M-16 2L46 -22L-8 9L-18 31Z','#d99a67',1.4);return}
 for(let side of [-1,1]){
 c.save();c.scale(side*(.18+.8*Math.abs(Math.cos(i*Math.PI/6))),1)
 p('M0 -4C8 -46 54 -39 31 -10Q25 -3 11 0C51 17 6 39 0 6Z',bright,2.3)
 o(23,-19,7,6,'#fff3bf');o(14,12,4,3,paper);c.restore()
 }
 o(0,0,3,14,'#462640')
 })
}
function lifeLayers(s,r){
 const t=r.time,z=r.zone,pen=s.scriptLine
 if(r.desk||r.shadow)return
 for(let n=0;n<5;n++){
 const x=r.x-W*.5-50+((n*217+32*t)%(W+100)),y=r.y-H*.5+((n*179+47)%H)+Math.sin(t*1.55+n)*24
 const k=16+n*3
 s.sprite('shade',x-7,y+18,k*1.25,1.2,0,.55)
 s.sprite('wisp'+(Math.floor(t*11+n)%6),x,y,k,2.3,z===1||z===6||z===9?.22*Math.cos(n+t):1.25+Math.cos(t+n)*.6,.88)
 }
 if(r.moving){
 for(let i=1;i<6;i++){
 let x=r.x-r.motionX*.074*i,y=r.y-r.motionY*.074*i+31
 s.sprite('spark',x+Math.sin(i*6.7+t*4)*10,y,14-i*1.6,5,i+t,.82-i*.12).setTint(hero?0xffb7dc:0xffdc71)
 }
 }
 if(z===1||z===2||z===6||z===8){
 for(let j=0;j<9;j++){
 const k=(t*.45+j*.243)%1
 pen.lineStyle(1.5,0xeaffff,.52*(1-k)).strokeEllipse(r.x-W*.5+(j*133)%W,r.y-H*.5+(j*231)%H,16+k*52,7+k*17)
 }
 }
}
function panelBackdrop(ctx,z,w,h){
 if(!folioSheet.naturalWidth)return
 const a=folioSheet.naturalWidth/4,b=folioSheet.naturalHeight/3
 ctx.save();ctx.globalAlpha=.55;ctx.drawImage(folioSheet,z%4*a+4,Math.floor(z/4)*b+4,a-8,b-8,0,0,w,h)
 ctx.globalAlpha=1
 const mask=ctx.createLinearGradient(0,0,0,h);mask.addColorStop(0,'#181635c9');mask.addColorStop(.5,'#2b195b38');mask.addColorStop(1,'#201936da')
 ctx.fillStyle=mask;ctx.fillRect(0,0,w,h);ctx.restore()
}
function paperBurst(c,t,d,col){
 c.save()
 for(let i=0;i<3;i++){
 c.save();c.rotate(t*(i%2?-.6:.42))
 const radius=d*(.26+i*.049)
 c.strokeStyle=i===1?col:'#fff9d9';c.lineWidth=1.3;c.setLineDash([radius*.14,radius*.06])
 c.beginPath();c.arc(0,0,radius,0,TAU);c.stroke()
 for(let j=0;j<8;j++){
 c.rotate(TAU/8);c.save();c.translate(0,-radius);c.rotate(Math.PI/4);c.fillStyle=i===1?col:paper;c.fillRect(-4,-4,8,8);c.restore()
 }
 c.restore()
 }
 c.restore()
}

function sceneCaption(x,y,text,size,color){
 g.save();g.font='900 '+size+'px Malgun Gothic';g.textAlign='center';g.textBaseline='middle'
 g.lineWidth=Math.max(4,size*.18);g.lineJoin='round';g.strokeStyle='#281e39'
 g.strokeText(text,x,y);g.fillStyle=color;g.fillText(text,x,y);g.restore()
}
function newDesktop(){
 const c=desktop(),ctx=c.getContext('2d')
 if(folioSheet.naturalWidth){
 const w=folioSheet.naturalWidth/4,h=folioSheet.naturalHeight/3
 ctx.save();ctx.resetTransform();ctx.globalCompositeOperation='soft-light';ctx.globalAlpha=.65
 ctx.drawImage(folioSheet,2*w+4,2*h+4,w-8,h-8,0,0,c.width,c.height);ctx.restore()
 }
 return c
}
function inkwash(t){
 for(let i=0;i<8;i++){
 const x=(i*187)%W,y=i%2?H*.8:H*.17
 g.save();g.translate(x,y);g.rotate(i+Math.sin(t*1.8+i)*.15)
 g.fillStyle='#261b48aa';g.beginPath()
 for(let j=0;j<40;j++){
 let k=j*TAU/40,d=54+Math.cos(5*k+i)*7+Math.sin(7*k+t*2)*6
 g.lineTo(Math.cos(k)*d,Math.sin(k)*d)
 }
 g.closePath();g.fill()
 for(let j=0;j<4;j++)circle(69*Math.cos(j*2.4),65*Math.sin(j*2.4),3+j,'#281945bf',null)
 g.restore()
 }
}
function daydream(r){
 const z=r.zone,t=r.time
 g.save()
 if(r.desk){
 for(let x=Math.floor((r.x-W/2)/960)*960+784;x<r.x+W/2+90;x+=960)
 for(let y=Math.floor((r.y-H/2)/960)*960+169;y<r.y+H/2+119;y+=960){
 g.save();g.translate(x-r.x+W/2,y-r.y+H/2)
 for(let i=-1;i<=1;i++){
 g.strokeStyle='#fff3d789';g.lineWidth=4;g.beginPath()
 for(let j=0;j<70;j++)g.lineTo(i*18+Math.sin(i+t*2+j*.08)*7,-15-j)
 g.stroke()
 }
 g.restore()
 }
 }else if(!r.shadow){
 for(let i=0;i<16;i++){
 let x=((i*163-t*(8+i%3*4)-r.x*.7)%W+W)%W,y=((i*81-t*18-r.y*.7)%H+H)%H
 if(z===0||z===4||z===9){
 g.save();g.translate(x,y);g.rotate(t+i);g.scale(1,.2+.8*Math.abs(Math.cos(t+i)))
 g.fillStyle=z===0?'#fff9cbe8':z===4?'#ff8092b0':'#db9059b3';g.fill(new Path2D('M-7 0Q0 -9 6 0Q1 5 -7 0'));g.restore()
 }else if(z===1)circle(x,y,2+i%5,'#ffffff1a','#eafffdc4',1)
 else if(z===5||z===3){g.fillStyle=z===3?'#ffebacb0':'#a7ffee99';g.fillRect(x,y,2+i%3,4)}
 else if(z===7){g.strokeStyle='#ffe880b0';g.lineWidth=2;g.beginPath();g.moveTo(x,y);g.lineTo(x+6,y+11);g.stroke()}
 else {g.globalAlpha=.5+.43*Math.sin(i+t*2);mark(x,y,'✧',11+i%5,paper)}
 }
 }
 g.restore()
}
function ember(s,m,t,d){
 const boss=m.t===4
 if(m.flash>0&&m.hp>0){
 const k=1-m.flash/.09
 for(let i=0;i<(boss?6:3);i++){
 let a=i*2.4+m.phase,rad=d*(.7+k*.8)
 s.sprite('spark',m.x+Math.cos(a)*rad,m.y+Math.sin(a)*rad,16*(1-k*.55),10,a,1-k*.7).setTint(i%2?0xffcb68:0xfffbdb)
 }
 }
 if(boss&&m.ritual>0)for(let i=0;i<6;i++){
 const a=t*.49+i*TAU/6,rad=92+Math.sin(t+i)*7
 s.sprite('glow',m.x+Math.cos(a)*rad,m.y+Math.sin(a)*rad,55,3,0,.8).setTint(0xf94b44)
 }
}
function perkArt(i){
 const colors=['#ff8263','#ffd34e','#ff8292','#68ccc6','#ef695b','#90cf80'],color=colors[i-6]
 const shapes=[
 ['M-35 34L-17 1L-30 -4L12 -40L4 -12L34 -19L-11 27L-4 7Z','M-18 16L6 -15L-2 -1L12 -4Z'],
 ['M-20 -34Q-4 -46 16 -31L10 -15L26 -20L27 -4L41 -6L24 28Q-2 44 -16 26L-34 31L-27 6L-39 -3L-18 -12Z','M-7 -26L14 -26L3 -6L20 -8L-8 23L-3 4L-17 2Z'],
 ['M0 37C-66 -3 -29 -53 0 -24C30 -54 65 -4 0 37Z','M-5 -18H5V-6H17V4H5V16H-5V4H-17V-6H-5Z'],
 ['M-24 -31L11 -35L10 -10L33 8L40 22Q29 33 -31 28L-35 19L-19 4Z','M-31 19L36 15L39 24L-30 28Z'],
 ['M-38 -28H-13V3C-13 23 13 23 13 3V-28H38V4C38 52 -38 52 -38 4Z','M-38 -28H-13V-9H-38ZM13 -28H38V-9H13Z'],
 ['M-14 -33H13L10 -13C52 8 35 42 0 38C-44 41 -39 2 -10 -14Z','M-6 -6H6V5H17V16H6V28H-6V16H-17V5H-6Z']
 ][i-6]
 return '<svg class="perkArt" viewBox="-50 -50 100 100" aria-hidden="true"><g transform="rotate(-10)" stroke="#392437" stroke-width="5" stroke-linejoin="round"><path d="'+shapes[0]+'" fill="'+color+'"/><path d="'+shapes[1]+'" stroke-width="2" fill="#fff5cc"/></g></svg>'
}

