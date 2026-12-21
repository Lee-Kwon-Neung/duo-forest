const palettes=[
 ['#237e79','#86d88f','#e9ef93','#13647f','#63e0dc','#ffb2c6'],
 ['#096aa0','#23bcca','#9ef3dc','#12589c','#59e2fb','#ffe8b6'],
 ['#201855','#53479e','#ba83dc','#170e40','#978aff','#ffd897'],
 ['#784863','#d79069','#ffc876','#55304a','#ffaf53','#f9d986'],
 ['#b74b83','#f992ad','#ffe1aa','#a03963','#ffd8c3','#fff0cd'],
 ['#111f50','#384989','#639eaf','#140f40','#69f9ed','#ff78e7'],
 ['#428ada','#90ceee','#ffebde','#455cae','#f3dcff','#fffdf9'],
 ['#552244','#ac494c','#ef8c54','#471337','#ff9e3a','#ffc663'],
 ['#191144','#45459b','#9d86ee','#140d32','#6be3ed','#f5b9ff'],
 ['#55416b','#c58e88','#ffdfae','#4b396d','#ffc06e','#fff5c4']
]
function panorama(z){
 const c=document.createElement('canvas');c.width=c.height=1536
 const a=c.getContext('2d'),{p,o}=brush(a),[dark,mid,sun,deep,sea,bloom]=palettes[z]
 let seed=31415+z,rand=n=>(seed=seed*16807%2147483647)*n/2147483647
 a.scale(1.6,1.6)
 a.fillStyle=mid;a.fillRect(0,0,960,960)
 function light(x,y,d,col){
 const g=a.createRadialGradient(x,y,0,x,y,d);g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
 a.fillStyle=g;a.fillRect(x-d,y-d,d*2,d*2)
 }
 for(let j=0;j<37;j++){
 const x=rand(960),y=rand(960),r=rand(230)+85
 for(let i of [-960,0,960])for(let k of [-960,0,960])light(x+i,y+k,r,j%2?dark+'a5':sun+'af')
 }
 a.globalAlpha=z===0?.19:.23
 a.drawImage(tile(z),0,0,960,960);a.globalAlpha=1
 for(let i=0;i<3200;i++){
 const x=rand(960),y=rand(960)
 o(x,y,rand(5)+.4,rand(1.7)+.35,i%3?dark+'44':sun+'80',0,rand(1)-.5)
 if(!z&&i%6===0){
 a.save();a.translate(x,y);a.rotate(rand(.8)-.4)
 p('M-7 2L-11 -5L-3 -1L0 -10L2 -2L7 -5L5 1Z','#408a6066',0);a.restore()
 }
 }
 const river=y=>196+z*53+(z%2?116:94)*Math.cos(y*TAU/960+z)+35*Math.sin(y*TAU/480+z)
 const band=(w,col,shift=0)=>{
 a.beginPath()
 for(let y=-60;y<1030;y+=3)a.lineTo(river(y)+shift,y)
 a.strokeStyle=col;a.lineWidth=w;a.stroke()
 }
 band(150,dark+'70');band(132,sun+'bb');band(119,deep);band(106,sea);band(89,deep+'66');band(75,deep+'66')
 for(let i=0;i<420;i++){
 const y=rand(960),d=rand(104)-52
 o(river(y)+d,y,rand(12)+2,rand(1.6)+.6,rand(1)>.6?'#fff9df76':sea+'9e')
 }
 for(let i=0;i<97;i++){
 let y=rand(920)+20,x=river(y)+(i%2?-1:1)*(68+rand(26))
 o(x,y,13,7,deep+'47');o(x,y-5,10,8,dark);o(x-2,y-8,8,5,mid)
 if(i%4===0)o(x-3,y-11,5,2,sun)
 }
 for(let y of [222,705]){
 a.save();a.translate(river(y),y);a.rotate(y===222?.28:-.26)
 o(0,11,121,53,deep+'47')
 for(let i=-6;i<=6;i++){
 const x=i*15
 a.fillStyle=deep;a.fillRect(x-8,-39,15,87)
 a.fillStyle=[2,5,8].includes(z)?mid:['#cc8c5f','#e7ae71','#e2a26c'][Math.abs(i)%3];a.fillRect(x-7,-39,14,80)
 a.fillStyle='#fff3be84';a.fillRect(x-7,-39,2,80)
 for(let t of [-1,1])o(x,31*t,2,2,deep)
 }
 for(let t of [-1,1])for(let i=-1;i<=1;i++){
 let x=i*88;o(x,39*t,9,7,deep);o(x,39*t-9,9,7,'#774457');o(x,39*t-12,8,5,bloom)
 }
 a.restore()
 }
 for(let j=0;j<58;j++){
 const x=rand(888)+36,y=rand(888)+36
 if(Math.abs(river(y)-x)<90)continue
 o(x,y,30,10,dark+'50')
 for(let k=0;k<8;k++){
 let dx=x+rand(45)-22,dy=y+rand(15)-10
 if([2,5,8].includes(z)){light(dx,dy,16,bloom+'66');o(dx,dy,1.5,1.5,bloom);continue}
 o(dx,dy,6,3,dark+'98',0,k)
 for(let i=0;i<5;i++)o(dx+Math.sin(i*1.257)*3,dy-4+Math.cos(i*1.257)*3,2.7,2.5,k%3?bloom:'#fffde9')
 o(dx,dy-4,2,2,'#ffb736')
 }
 }
 return c
}
function tell(r){
 const el=$('forecast'),m=r.boss
 const hint=m?.cue?'⚠ '+m.cue.name+' · '+m.cue.hint:m?.ritual>0?'⚠ '+trials[r.zone][0]+' · '+trials[r.zone][1]:m?.rest>0?'✦ 보스 탈진 · 지금 집중 공격!':r.slow>0?'이동 속도 감소':!m&&r.zoneAge<2.8?(r.cleared?trials[r.zone][2]:'초록 조각으로 성장 · 편지 3개로 방패'):!m&&r.zoneAge<5.4?'청록 표식 · '+fieldTips[r.zone]:''
 el.hidden=!hint;el.textContent=hint;el.className=m?.cue||m?.ritual>0?'alert':''
}
function atmosphere(s,r){
 const t=r.time,z=r.zone,fx=s.fx,pal=palettes[z],col=parseInt(pal[5].slice(1),16)
 for(let i=0;i<26;i++){
 const x=r.x-W/2+(i*213.47+t*23)%W+Math.sin(i+t)*17,y=r.y-H/2+((i*157+(z%2?-1:1)*t*32)%H+H)%H
 const p=s.sprite('glow',x,y,23+10*Math.sin(i+t),10,t,.56).setTint(col)
 if(z===0||z===4){p.setDisplaySize(22,11);fx.fillStyle(col,.83).fillEllipse(x,y,7,4)}
 }
 if(!r.boss)return
 const m=r.boss,x=m.x,y=m.y,f=m.ritual>0,color=f?0xff3955:m.rest>0?0x55ffe8:0xffde75,d=f?100+8*Math.sin(t*9):78
 s.pen.lineStyle(3,color,.85).strokeCircle(x,y,d).lineStyle(1,0xffffff,.82).strokeCircle(x,y,d+6)
 for(let i=0;i<12;i++){
 let a=i*TAU/12+t*(f?2:.45)
 s.sprite('spark',x+Math.cos(a)*d,y+Math.sin(a)*d,i%3?10:22,6,a).setTint(color)
 }
}

// The book cover is redrawn only for viewport changes.
function coverWorld(){
 let c=document.getElementById('worldCover')
 if(!c){c=document.createElement('canvas');c.id='worldCover';document.body.prepend(c)}
 c.width=innerWidth*1.5;c.height=innerHeight*1.5
 const a=c.getContext('2d'),w=c.width,h=c.height,{o}=brush(a)
 const sky=a.createLinearGradient(0,0,0,h)
 ;['#17183f','#543788','#e47692','#ffbf85','#614d94','#24264b'].forEach((v,i)=>sky.addColorStop(i/5,v))
 a.fillStyle=sky;a.fillRect(0,0,w,h)
 for(let i=0;i<234;i++){
 let x=(i*.618033%1)*w,y=(Math.sin(i*345)*.5+.5)*h*.57,d=i%7===0?3:1.4
 o(x,y,d,d,'#fff7cbcc')
 if(i%11===0){o(x,y,1,8,'#fff7cb');o(x,y,7,1,'#fff7cb')}
 }
 const x=w*.83,y=h*.22,d=Math.min(w,h)*.079
 for(let i=6;i>=1;i--)o(x,y,d*(1+i*.23),d*(1+i*.23),'#ffce9f0d')
 o(x,y,d,d,'#fff0be');o(x-d*.34,y-d*.23,d*.88,d*.88,'#614088')
 for(let j=0;j<5;j++){
 const col=['#96528a','#643b78','#483069','#332a59','#161b39'][j]
 a.beginPath();a.moveTo(0,h)
 for(let i=0;i<=w+8;i+=6){
 const y=h*(.56+j*.095+.065*Math.sin(i/w*9+j*6)+.044*Math.cos(i/w*21+j*9))
 a.lineTo(i,y)
 }
 a.lineTo(w,h);a.fillStyle=col;a.fill()
 for(let i=0;i<w;i+=23){
 let base=h*(.56+j*.095+.065*Math.sin(i/w*9+j*6)+.044*Math.cos(i/w*21+j*9)),size=(j+1)*(12+Math.sin(i)*7)
 a.fillStyle=col;a.beginPath();a.moveTo(i,base-size);a.lineTo(i+size*.3,base+12);a.lineTo(i-size*.3,base+12);a.fill()
 if(j>1&&i%3===0)o(i,base+Math.random()*60,2,3,'#ffbc7e')
 }
 }
}



function hazardArt(z){
 return makeInk(100,(c,{o,p})=>{
 const hot='#ff415a',lit='#fff193'
 o(0,0,46,46,'#ff315b68')
 if(z===1){
 o(0,0,36,36,'#41d6ff',7);o(0,0,28,28,'#9253d8');o(-12,-12,10,9,'#fff')
 }else if(z===0||z===3||z===4){
 for(let i=0;i<6;i++){c.rotate(TAU/6);o(21,0,19,z===3?8:14,z===4?'#ff80cf':hot,4)}
 o(0,0,19,19,lit,5)
 }else if(z===5||z===6){
 p('M-42 -21L16 -32L6 -8L46 0L-23 31L-9 7L-42 9Z',hot,6);p('M-23 -11L5 -18L-4 -2L22 0L-7 13L0 2Z',lit,0)
 }else{
 p('M0 -46L14 -15L45 0L15 14L0 45L-14 14L-45 0L-15 -15Z',hot,6)
 o(0,0,12,12,lit)
 }
 })
}
