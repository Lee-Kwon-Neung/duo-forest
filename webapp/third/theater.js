const atlas3=new Image(),tiles3=[]
atlas3.src='third/ascend.webp'
function tile3(i){
 if(!atlas3.naturalWidth)return null
 if(tiles3[i])return tiles3[i]
 const c=document.createElement('canvas');c.width=c.height=362
 const y=[0,355,712,1086],j=Math.floor(i/4)
 c.getContext('2d').drawImage(atlas3,i%4*362,y[j],362,y[j+1]-y[j],0,0,362,362)
 return tiles3[i]=c
}
function cutIcon(i){return '<div class="cut3" style="background-position:'+i%4*100/3+'% '+Math.floor(i/4)*50+'%"></div>'}
function title3(){
 const r=R,m=r.boss,z=r.rubber?10:r.zone,u=(performance.now()-r.cue)/2190,d=Math.min(W,H)
 if(u>=1){r.inv=Math.max(r.inv,1.2);resume();return}
 const pal=lands[r.zone]
 g.save();g.fillStyle=pal.deep;g.fillRect(0,0,W,H);panelBackdrop(g,r.zone,W,H)
 g.fillStyle='#240f31bb';g.fillRect(0,0,W,H)
 pageSeam(u,d,pal.main);g.translate(W/2,H*.46);paperBurst(g,u*7,d*.72,pal.light)
 gild(g,d,u*9,r.zone)
 const art=u<.34&&!r.rubber?paintedGuardian(z):tile3(z),s=d*(.48+.055*Math.sin(u*4))*(.3+.7*Math.min(1,Math.abs(u-.34)*12))
 if(art)g.drawImage(art,-s/2,-s/2,s,s)
 g.globalAlpha=Math.max(0,1-Math.abs(u-.34)*11);g.fillStyle='#fffde8';g.fillRect(-W,-H,W*2,H*2);g.globalAlpha=1
 sceneCaption(0,-d*.38,'✦   두 번째 모습   ✦',d*.047,pal.light)
 sceneCaption(0,d*.347,crowns[z],d*.079,paper)
 sceneCaption(0,d*.435,crownMoves[z]+'  ·  붉은 예고를 피해요',d*.036,pal.light)
 g.restore()
}
function pencil3(c,u,size){
 const v=Math.min(1,Math.max(0,u<.48?u/.48:(u-.48)/.36)),edge=size*(v-.5)
 c.save();c.translate(edge,size*.39*Math.sin(v*28));c.rotate(-.72)
 if(u<.48){c.fillStyle='#f497a1';c.fillRect(-14,-22,28,44);c.fillStyle=paper;c.fillRect(-14,-15,28,22);c.strokeStyle=ink;c.lineWidth=2;c.strokeRect(-14,-22,28,44)}
 else if(v<1){c.rotate(1.42);c.fillStyle='#ffbf37';c.fillRect(-6,-85,12,72);c.fillStyle='#f5dcad';c.beginPath();c.moveTo(-6,-13);c.lineTo(6,-13);c.lineTo(0,0);c.fill();c.fillStyle=ink;c.fillRect(-1,-4,3,5)}
 c.restore()
}
function redraw3(c,u,size,art){
 const from=u<.48,v=Math.min(1,from?u/.48:(u-.48)/.36)
 c.save();c.beginPath();c.rect(from?size*(v-.5):-size/2,-size/2,size*(from?1-v:v),size);c.clip();c.drawImage(art,-size/2,-size/2,size,size);c.restore();pencil3(c,u,size)
}
function onStage3(s,m,d,t){
 const z=R.rubber?10:R.zone,art=tile3(z)
 if(!art)return false
 const key='throne'+z
 if(!s.textures.exists(key))s.install(key,art)
 auraFX(s,m,d)
 if(!R.rubber)guardianMotion(s,m,d,t)
 const x=m.x,y=m.y-d*(.19+.12*Math.sin(t))
 if(m.awake)for(let j=0;j<6;j++){
 const a=t*.38+TAU*j/6
 s.sprite('spark',x+Math.cos(a)*d*1.53,y+Math.sin(a)*d*1.53,d*.37,5,a,.95).setTint(0xffde71)
 }
 const body=s.sprite(key,x,y,d*(m.awake?3.19:2.57),4,.055*Math.sin(t)+(m.wind>0?.23:0))
 if(m.flash>0)body.setTint(0xff9689)
 else if(m.ritual>0)body.setTint(0xffd1bd)
 return true
}
function unionBody(s,r){
 const k='duetForm'+r.unionForm
 if(!s.textures.exists(k)){
 const c=document.createElement('canvas');c.width=c.height=400
 const a=c.getContext('2d')
 a.drawImage(tile3(11),44,41,312,312)
 if(r.unionForm>1){
 a.strokeStyle=ink;a.lineWidth=6;a.fillStyle='#b7f7ff'
 for(let j of [-1,1]){a.save();a.translate(200+j*131,177);a.rotate(j*.22);a.fillRect(-49,-33,98,66);a.strokeRect(-49,-33,98,66);a.fillStyle=ink;a.font='bold 28px Arial';a.fillText('•ᴗ•',-23,7);a.restore()}
 }
 if(r.unionForm===3){a.strokeStyle='#ffc300';a.lineWidth=12;a.beginPath();a.ellipse(200,34,93,19,0,0,TAU);a.stroke()}
 s.install(k,c)
 }
 return k
}
function supportArt3(s,r){
 if(!r.companion||r.shadow||inUnion(r)||r.echoTill>r.time)return
 const k='partner'+hero+'-'+r.stage,side=hero?-1:1
 if(!s.textures.exists(k))s.install(k,drawings[1-hero][r.stage][7])
 const [sway,lift]=motionAt(r.time*.76);s.sprite(k,r.x+side*(49+5*sway),r.y+23+lift*6,54,6,.09*sway,r.cleared<8?.49:.97)
}
function tags3(s,m,d,t){
 if(m.burn>R.time)s.sprite('glow',m.x,m.y,d*3,5,0,.78).setTint(0xff603d)
 if(m.strategy===0)s.sprite('tool25',m.x,m.y+d*.67,d*1.25,5,.12)
 if(m.strategy===1)s.sprite('tool18',m.x,m.y-d,d,5,t*.45)
 if(m.strategy===2)s.sprite('tool34',m.x,m.y-d,d*.85,5,t*.63)
 if(m.strategy===3)s.sprite('tool19',m.x,m.y-d,d,5,.48)
 if(m.odd)s.sprite('tool46',m.x,m.y-d,d*1.4,5,t)
}
function effects3(r){
 const t=r.time,d=Math.min(W,H)
 g.save()
 if(r.adviceTill>t&&!(r.route4?.until>t)&&r.eventTime<=0&&!r.boss){
 const texts=['리모컨이 너무 세! 방패 들어!','자꾸 도망가네. 앞에서 만나자!','뭉치면 맞아. 양쪽으로!','얼음이야! 털장갑 꺼내!']
 g.fillStyle='#37273aea';g.beginPath();g.roundRect(W/2-d*.44,H*.72-19,d*.88,38,15);g.fill()
 g.font='bold 14px Malgun Gothic';g.textAlign='center';g.fillStyle=paper;g.fillText('긴급회의  ·  '+texts[r.lastAdvice],W/2,H*.72+5,d*.82)
 }
 if(r.interUntil>t){
 const k=r.intervention,v=1-(r.interUntil-t)/2.85
 if(k===1){g.fillStyle='#ffefc885';g.fillRect(W*v*1.4-W*.4,0,W*.25,H)}
 g.font='40px sans-serif';g.textAlign='center';g.fillText(['☕','📖','✏️','⭐','⚡','💕','🐾'][k],W/2+Math.sin(v*6)*45,H*.31-25*v)
 }
 if(inUnion(r)){mark(W/2,H*.27,joined[r.unionForm]+' · '+Math.ceil(r.unionEnd-t)+'초',15,'#482242')}
 if(r.hp<r.max*.24){for(let j=0;j<3;j++){const v=(t*2+j*.35)%1;circle(W/2+33+j*5,H/2-41+v*24,2+v*2,sky,ink,1)}}
 if(r.sticker>t)mark(W/2,H/2-71,'⭐',22)
 g.restore()
}
function scars3(s,r){
 for(const q of r.scars){
 const t=r.time-q.t
 if(t>6)continue
 for(let j=0;j<6;j++){const a=j*TAU/6+q.t,x=q.x+Math.cos(a)*q.d*.47,y=q.y+Math.sin(a)*q.d*.47
 s.scriptLine.lineStyle(2,0x463140,.39*(1-t/6)).lineBetween(q.x,q.y,x,y).lineBetween(x,y,x+Math.cos(a+.53)*q.d*.47,y+Math.sin(a+.53)*q.d*.47)}
 }
}


function secondAct3(r){
 const t=r.time
 if(r.boss?.awake&&!r.shadow&&!r.desk&&r.act3>t){
 const u=(r.act3-t)/2.7,m=r.boss,xx=W/2+m.x-r.x,yy=H/2+m.y-r.y
 g.save();g.globalAlpha=Math.min(1,u*3)
 if(!r.zone){
 for(let j=0;j<6;j++){
 const a=j*TAU/6+t*.65
 g.save();g.translate(xx+104*Math.cos(a),yy+104*Math.sin(a));g.fillStyle='#ffbd3870';g.strokeStyle='#fff4a1';g.lineWidth=3;g.beginPath()
 for(let h=0;h<=6;h++)g.lineTo(23*Math.cos(h*TAU/6),23*Math.sin(h*TAU/6))
 g.fill();g.stroke();g.restore()
 }
 }
 if(r.zone===1){
 const x=W*(1.3*u-.15),y=H*.24+8*Math.sin(6*t)
 g.save();g.translate(x,y);g.fillStyle='#1e4b6199';g.strokeStyle='#93fff6';g.lineWidth=3
 const hull=new Path2D('M-88 0L-60 27H54L93 0Z M0 -80V0M-7 -70L-7 -11L-68 -11Z M7 -61L53 -11H7Z');g.fill(hull);g.stroke(hull);g.restore()
 }
 if(r.zone===3){
 g.save();g.translate(W/2,H/2);g.strokeStyle='#fff2bc';g.lineWidth=3;g.globalAlpha*=.6
 for(let j=0;j<12;j++){g.rotate(TAU/12);g.fillStyle='#ffefaf';g.fillRect(-2,-123,4,11)}
 g.rotate(-t*6);g.beginPath();g.moveTo(0,-100);g.lineTo(0,0);g.lineTo(60,0);g.stroke();g.restore()
 }
 if(r.zone===4){
 g.fillStyle='rgba(255,143,125,.17)';g.fillRect(0,0,W,H)
 for(let y=0;y<H;y+=67){g.beginPath();g.strokeStyle='#fff2c4a8';g.lineWidth=2
 for(let x=0;x<W;x+=10)g.lineTo(x,y+9*Math.sin(x*.044+t*5))
 g.stroke()}
 }
 if(r.zone===5){
 const channels=['날씨','요리','사랑'],j=Math.min(2,Math.floor((1-u)*3))
 g.fillStyle=['#6174d229','#ffbd4529','#ff7fbb29'][j];g.fillRect(0,0,W,H)
 g.fillStyle='#2919381a';for(let y=0;y<H;y+=6)g.fillRect(0,y,W,2)
 mark(W*.19,H*.32,'채널 '+(j+1)+' · '+channels[j],14,paper)
 }
 if(r.zone===9||r.zone===7){
 const x=W/2+92*Math.sin(t*5),y=H*.31+47*Math.cos(t*3)
 g.translate(x,y);g.rotate(.63)
 g.fillStyle=r.zone===7?'#fa8093':'#ffbc2a';g.fillRect(-10,-87,20,72);g.strokeStyle=ink;g.lineWidth=2;g.strokeRect(-10,-87,20,72)
 g.fillStyle='#fff1c9';g.fill(new Path2D('M-10 -15H10L0 0Z'));g.stroke(new Path2D('M-10 -15H10L0 0Z'))
 }
 g.restore()
 }
 if(r.interUntil>t&&r.intervention===5){
 for(let j=0;j<9;j++)mark((j+.5)*W/9,H*((t*.5+j*.36)%1),'♥',14+j%4*4,'#e36984')
 }
 if(r.interUntil>t&&r.intervention===2){g.save();g.translate(W*.55,H*.4);pencil3(g,.5+.3*((t*1.3)%1),110);g.restore()}
 if(r.critTill>t){
 const k=1-(r.critTill-t)/.23,x=W/2+r.critX-r.x,y=H/2+r.critY-r.y
 g.save();g.translate(x,y);g.rotate(r.aim);g.globalAlpha=1-k;g.fillStyle='#fff5ad'
 for(let i=0;i<8;i++){g.rotate(TAU/8);g.beginPath();g.moveTo(13+25*k,-3);g.lineTo(53+39*k,0);g.lineTo(13+25*k,3);g.fill()}
 g.restore()
 }
}
function faceMarks3(s,r,x,y,size){
 const g=s.fx,side=hero?1:-1,u=r.time
 if(r.hurt>0||r.hp<r.max*.24||r.nature===0){
 for(let i=0;i<2;i++){const k=(u*1.9+i*.5)%1;g.fillStyle(0x8becff,1-k).fillCircle(x+side*size*.26,y-size*.22+k*19,3+k*2)}
 }else if(r.nature===1&&r.firedUp>u){
 g.lineStyle(3,0xfb562f).lineBetween(x+14,y-34,x+24,y-27).lineBetween(x+24,y-27,x+30,y-36)
 }else if(r.nature===3||r.nature===4||r.nature===6&&r.companion){
 s.sprite(r.nature===6?'tool46':'spark',x+side*size*.28,y-size*.36+3*Math.sin(u*4),14,9,u*.45,.95).setTint(r.nature===6?0xffbbd9:0xffcd38)
 }else if(r.nature===5&&!r.moving)s.sprite('tool21',x+size*.27,y-size*.22,17,9,.3,.8)
 else if(r.nature===2&&r.joy>0)s.sprite('tool17',x-size*.34,y-size*.27,22,9,.2)
}
