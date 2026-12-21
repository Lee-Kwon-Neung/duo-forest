// The scene owns the display list, animation clock and circular Arcade sensors.
let stageView
function overlaps(a,ra,b,rb){
 if(Math.abs(a.x-b.x)>ra+rb||Math.abs(a.y-b.y)>ra+rb)return false
 return stageView.touch(a,ra,b,rb)
}
function makeInk(size,draw){
 const c=document.createElement('canvas');c.width=c.height=size
 const ctx=c.getContext('2d');ctx.translate(size/2,size/2);ctx.scale(size/100,size/100)
 draw(ctx,brush(ctx));return c
}
function grove(z){
 return makeInk(320,(c,{p,o})=>{
 const map=lands[z],colors=z===0?['#377a69','#509e6e','#88c664','#b5db69','#e9ee95']: [map.deep,map.main,map.main,map.light,'#fffbee']
 o(4,30,43,13,'#18244c21');o(2,27,32,10,'#18244c25')
 if(z===1){
 for(let i=-1;i<=1;i++){
 c.save();c.translate(i*18,27);c.rotate(i*.35);c.scale(1,i?.67:1)
 const coral='M-4 0V-25Q-21 -26 -21 -44Q-18 -51 -14 -45Q-14 -35 -5 -36V-60Q0 -67 5 -60V-42Q13 -42 14 -52Q19 -57 21 -50Q22 -36 5 -33V0Z'
 p(coral,i?'#f49c95':'#e37b86',.75);p('M-2 -12L-2 -58',null,.65);c.restore()
 }
 for(let i=0;i<7;i++)o(34*Math.cos(3*i),Math.sin(i*3)*7+31,8,5,i%2?'#fbb474':'#ffecbd')
 return
 }
 if([3,5,9].includes(z)){
 c.save();c.rotate(-.12)
 if(z===3){
 for(let i=0;i<8;i++){c.rotate(Math.PI/4);p('M-9 -24V-39H9V-24Z','#90576a',1)}
 for(const [d,col] of [[31,'#90576a'],[27,'#ffbd6e'],[17,'#964959'],[11,'#ffe5a3']])o(0,0,d,d,col,1)
 }else if(z===5){
 p('M-21 -34L0 -19L12 -42',null,2)
 p('M-39 -22H39V30H-39Z','#52618b',1.5);p('M-33 -16H21V23H-33Z','#313558',1)
 for(let j=0;j<6;j++)p('M'+(-31+j*8)+' -13h8v33h-8Z',['#ffada2','#ffe49c','#96edd4','#a4deff','#eca1ff','#9977e1'][j],0)
 o(30,-6,4,4,map.light);o(30,7,4,4,map.main)
 }else{
 p('M-30 -29H33V36H-30Z','#fffcea',1)
 for(let i=0;i<5;i++)p('M-23 '+(-19+10*i)+'h48',null,.6)
 p('M-18 15L16 -37L26 -31L-8 21L-21 29Z','#ffb454',1)
 p('M-18 15L-8 21L-21 29Z','#ffe2bb',1)
 }
 c.restore();return
 }
 if(z===6){
 for(let i=0;i<5;i++)o(16*i-32,8+7*Math.cos(i*1.6),16,19,'#ecf6ff')
 o(0,-5,25,23,'white');o(-20,3,20,17,'white')
 return
 }
 p('M-17 30Q-4 22 -8 -9L7 -8Q4 23 17 31L4 29L-1 34L-6 28Z','#805964',1)
 p('M-5 26L-4 -6L0 3L-2 22Z','#df9f78',0)
 for(const [x,y,d] of [[-21,6,.84],[17,7,.91],[1,-8,1.18],[-6,22,.46],[24,22,.55],[-29,24,.44]]){
 c.save();c.translate(x,y);c.scale(d,d)
 if([1,2,5,7,8].includes(z)){
 p('M-16 2L-16 -15L-6 -30L8 -15L13 5L-3 15Z',map.deep,1)
 p('M-16 2L-16 -15L-6 -30L-2 9Z',map.main,0)
 p('M-6 -30L8 -15L-4 -10L-16 -15Z',map.light,0)
 p('M-4 -10L8 -15L13 5L-3 15Z',map.main+'aa',0)
 }else{
 for(let k=0;k<4;k++){
 o(0,-5*k,21-k*2,15-k,colors[k])
 for(let i=0;i<7;i++)o((17-k*2)*Math.sin(i*2.4),-5*k+Math.cos(i*2.4)*9,6,7,colors[k])
 }
 for(let i=0;i<13;i++)o(Math.sin(i*8)*15,Math.cos(i*3.7)*11-15,2.2,1.2,i%3?colors[4]:'#fffaf1',0,i*.6)
 }
 c.restore()
 }
 })
}
class InkStage extends Phaser.Scene{
 constructor(){super('InkStage')}
 create(){
 stageView=this
 this.fx=this.add.graphics().setDepth(10);this.labels=[];this.pool=[];this.hulls=[];this.used=0
 for(let i=0;i<2;i++){
 const zone=this.add.zone(0,0,2,2)
 this.physics.add.existing(zone);zone.body.moves=false;this.hulls.push(zone)
 }
 toolsArt.forEach((c,n)=>this.textures.addCanvas('tool'+n,c))
 const art=(name,fn)=>this.textures.addCanvas(name,makeInk(128,fn))
 art('spark',(c,{p})=>p('M0 -49Q5 -4 42 0Q5 5 0 49Q-5 4 -42 0Q-5 -5 0 -49','#fff',0))
 art('shade',(c,{o})=>{for(let i=1;i<=6;i++)o(0,0,48-i*3,16-i,'#1b143511')})
 art('glow',c=>{let r=c.createRadialGradient(0,0,0,0,0,50);r.addColorStop(0,'white');r.addColorStop(1,'#ffffff00');c.fillStyle=r;c.fillRect(-50,-50,100,100)})
 art('xp',(c,{p})=>{p('M0 -42L35 -6L0 44L-35 -6Z','#17ba8d',6);p('M0 -42L35 -6L-35 -6Z','#b5ffcb',0);p('M-35 -6L0 -6L0 44Z','#6ef4dd',0)})
 art('heart',(c,{p})=>p('M0 39C-93 -18 -20 -60 0 -23C20 -60 93 -18 0 39','#ff627f',6))
 art('zap',(c,{p})=>p('M-42 -19L11 -21L0 -6L46 0L-14 24L0 6L-40 12Z','#ffdb54',4))
 art('puff',(c,{o})=>{for(let i of [-1,1,0])o(i*23,4,18,16,paper,4);o(0,3,31,14,paper);for(let i of [-1,1])o(i*6,1,2.8,4,ink)})
 art('orb',(c,{o})=>{o(0,0,42,42,'#ff605c',6);o(0,0,29,29,'#8d2355');o(-11,-14,10,10,paper)})
 art('slash',(c,{p})=>p('M12 -45Q80 0 7 44Q60 0 12 -45','#fffbe2',0))
 this.sparks=this.add.particles(0,0,'spark',{emitting:false,lifespan:420,speed:{min:48,max:215},scale:{start:.15,end:0},rotate:{start:0,end:160},tint:[0xfffef2,0xffcb44,0xff8580],maxParticles:180}).setDepth(11)
 this.pen=this.add.graphics().setDepth(6);this.scriptLine=this.add.graphics().setDepth(2.5)
 this.fit();this.events.once('shutdown',()=>stageView=null)
 }
 fit(){
 this.scale.resize(board.width,board.height)
 this.cameras.main.setZoom(board.width/W)
 }
 touch(a,ra,b,rb){
 const [u,v]=this.hulls
 const place=(z,m,d)=>{
 if(z.body.radius!==d){z.setSize(d*2,d*2);z.body.setCircle(d,0,0)}
 z.body.reset(m.x,m.y)
 }
 place(u,a,ra);place(v,b,rb)
 return this.physics.overlap(u,v)
 }
 sprite(key,x,y,size,layer,angle=0,alpha=1){
 let s=this.pool[this.used]
 if(!s){s=this.add.sprite(0,0,'__WHITE');this.pool.push(s)}
 this.used++
 if(s.tag!==key){
 s.stop();s.tag=key
 if(this.anims.exists(key))s.play(key)
 else s.setTexture(key)
 }
 return s.setActive(true).setVisible(true).setPosition(x,y).setDepth(layer).setRotation(angle).setAlpha(alpha).clearTint().setFlip(false,false).setDisplaySize(size,size)
 }
 cycle(key,frames,rate){
 this.anims.create({key,frames:frames.map(key=>({key})),frameRate:rate,repeat:-1})
 }
 loadZone(z){
 if(this.region===z&&this.desk===!!R.desk&&this.painted===!!folioSheet.naturalWidth)return;this.desk=!!R.desk;this.painted=!!folioSheet.naturalWidth
 for(const s of this.pool){s.stop();s.setTexture('__WHITE');s.tag=null}
 for(const key of this.zoneCycles||[])this.anims.remove(key)
 for(const key of this.zoneArt||[])this.textures.remove(key)
 this.zoneCycles=[];this.zoneArt=[];this.region=z
 this.install('hazard',hazardArt(z));this.install('ground',R.desk?newDesktop():paintedFloor(z));this.install('grove',inkFinish(grove(z),4));for(let i=0;i<6;i++)this.install('wisp'+i,littleWing(z,i))
 this.cameras.main.flash(330,255,244,213)
 }
 install(key,canvas){this.zoneArt.push(key);this.textures.addCanvas(key,canvas);return key}
 enemy(m){if(R.shadow)return
 let rage=m.t===4&&m.hp<m.max*.45
 const key='enemy'+m.t+(rage?'angry':'')
 if(!this.anims.exists(key)){
 const frames=Array.from({length:12},(_,i)=>this.install(key+'_'+i,inkFinish(makeInk(m.t===4?384:160,c=>{actor(c,R.zone,m.t,i*TAU/12,false,rage);creatureDetail(c,R.zone,m.t,i*TAU/12)}),m.t===4?4:3)))
 this.cycle(key,frames,m.t===1?23:rage?20:15);this.zoneCycles.push(key)
 }
 const t=R.time*7+m.phase,d=m.size*1.13,boss=m.t===4
 ember(this,m,t,d);this.sprite('shade',m.x,m.y+d,d*3,2)
 if(m.elite)this.sprite('glow',m.x,m.y,d*4,2,0,.55+.2*motionAt(t*.22)[0]).setTint(0xff8e24)
 if(boss)this.sprite('glow',m.x,m.y,d*4.8,2,0,.62).setTint(rage?0xff3145:0xffb922)
 if(boss&&guardianFight(this,m,d,t,rage))return
 const lift=boss?0:creatureMotion(this,m,t,d)
 let s=this.sprite(key,m.x,m.y-lift,d*100/17,4,m.t===2&&R.zone===0?t*.75:Math.sin(t)*.09,R.zone===2&&m.t===5?.65+.3*Math.cos(t):1)
 tags3(this,m,d,t);s.scaleY*=1+Math.cos(t*2)*.045;s.scaleX*=1-Math.sin(t*2)*.033
 if(m.poison>R.time||m.healed>R.time)s.setTint(0x95ffad);if(m.casting>0)s.setTint(0xffbb63);if(m.flash>0){s.setTint(0xff9787);s.scaleY*=.87;s.angle+=Math.sin(t*10)*6}
 }
 protagonist(r){
 const base='h'+hero+'-'+r.stage+'-'+r.path+'-',t=r.time
 if(!this.anims.exists(base+'walk')){
 const keys=drawings[hero][r.stage].map((c,i)=>{
 const k=base+i
 this.install(k,makeInk(256,a=>{
 mantle(a,r.path,77,i*.12,r.stage,hero);a.drawImage(c,-38,-42,76,76);dress(a,r.path,76,i*.12)
 }))
 return k})
 for(const [state,frames,rate] of [['walk',[10,11,12,13,14,15,16,17],hero?15:17],['idle',[0,0,0,0,0,0,0,4],4],['swing',[18,19,20,21,22,23],22]]){
 this.cycle(base+state,frames.map(i=>keys[i]),rate);this.zoneCycles.push(base+state)
 }
 }
 const size=((hero?107:96)+r.stage*10)*(r.laws.includes(0)?.55:r.big>r.time?1.4:1),x=r.x,y=r.y,a=r.aim
 const stride=r.moving?Math.sin(t*13):0,sw=Math.sin(Math.max(0,r.swing)*Math.PI/.27)
 const state=r.feeling==='분노'?9:r.feeling==='공포'?6:r.feeling==='광기'?8:r.feeling==='감동'?7:r.feeling==='지침'?4:r.feeling==='자신감'&&!r.moving?5:r.hurt>0?6:r.special>0?8:r.joy>0?7:sw>0?'swing':r.moving?'walk':'idle'
 this.sprite('shade',x,y+size*.32,size*(.96+Math.sin(t*5)*.06),3)
 this.sprite('glow',x,y,size*1.55,3,0,.74).setTint(hero?0xffc9f1:0xfff083)
 actorFlourish(this,r,x,y,size,stride,sw)
 if(r.stage)for(let i=0;i<r.stage;i++){const [u,v]=motionAt(t*.45+i/r.stage);this.sprite('spark',x+u*size*.47,y+v*size*.31,10+4*sw,7.1,t*2,.9).setTint(r.affinity4?0x74fff1:0xffbf3b)}
 const bodyState=r.hurt>0?6:sw>0&&r.special<=0?18+Math.min(5,Math.floor((.27-r.swing)*6/.27)):state
 const s=this.sprite(inUnion(r)&&tile3(11)?unionBody(this,r):base+bodyState,x,y-(hero?Math.max(0,stride)*7:0)-(r.special>0?17*Math.sin(r.special*6):5*Math.abs(stride)),size/.76,7,stride*.08+(r.hurt>0?.23:sw*.2)*Math.sign(Math.cos(a)),r.inv>0&&Math.sin(t*22)>0?.84:1)
 const [sway,lift,breath]=motionAt(t*(r.moving?2.5:.62)),bend=motionAt(Math.max(0,r.swing)*2.45)[0]
 s.scaleY*=1+breath*.053+sw*.09;s.scaleX*=1-breath*.038-sw*.05
 s.rotation+=sway*(hero?.063:.044)+bend*.12;s.y+=lift*(hero?3.6:2.4)
 if(r.hp<r.max*.26)s.rotation+=.042*motionAt(t*1.3)[0]
 const dir=a+.09*Math.sin(t*6)+(sw>0?(r.swing/.27-.5)*sw*(hero?1.6:3.8):0),d=size*.4+sw*11,wx=x+Math.cos(dir)*d,wy=y+13+Math.sin(dir)*d*.8
 this.pen.lineStyle(3,0x282335).lineBetween(x,y+14,wx,wy)
 this.sprite('tool'+r.held,wx,wy,45+sw*15,8,r.held===1?t*5:dir).setFlipY(Math.cos(dir)<0)
 if(sw>.12)this.sprite('glow',wx,wy,86,7.5,0,.66*sw).setTint(hero?0x8afffe:0xffcf5a);if(sw>0)this.sprite('slash',x,y,size*1.35,9,a+sw*.65,sw)
 }
 effects(r){
 const fx=this.fx.clear(),red=0xef4151;atmosphere(this,r)
 for(let q of r.danger){
 const u=1-Math.max(0,q.life)/(q.duration||1.12),red=q.kind==="slow"?0x9254d8:q.kind==="ink"?0x462052:0xef4151
 fx.fillStyle(red,.16).fillCircle(q.x,q.y,q.size).fillStyle(red,.27).fillCircle(q.x,q.y,q.size*u)
 fx.lineStyle(6,0xfff7c8,.82).strokeCircle(q.x,q.y,q.size);fx.lineStyle(3,red).strokeCircle(q.x,q.y,q.size).lineStyle(2,0xfffadc).strokeCircle(q.x,q.y,q.size-3)
 fx.lineStyle(5,red).lineBetween(q.x,q.y-11,q.x,q.y+3).fillStyle(red).fillCircle(q.x,q.y+10,3)
 }
 for(let m of r.mobs){
 if(!(m.t===4&&m.wind>0||m.t===6&&m.cool>0&&m.cool<.56))continue
 const dx=Math.cos(m.heading||0),dy=Math.sin(m.heading||0),d=m.t===4?260:174
 fx.lineStyle(m.t===4?34:16,red,.18).lineBetween(m.x,m.y,m.x+dx*d,m.y+dy*d)
 for(let j=0;j<d;j+=21)fx.lineStyle(4,red,.92).lineBetween(m.x+j*dx,m.y+j*dy,m.x+(j+12)*dx,m.y+(j+12)*dy)
 }
 for(const a of r.rays){
 const col=parseInt(a.color.slice(1),16)
 for(let w of [22,9,3])fx.lineStyle(w,w===3?0xfffdf2:col,a.life*(w>10?1:5)).lineBetween(a.x,a.y,a.tx,a.ty)
 }
 for(const b of r.rings){
 const alpha=Math.min(1,b.life*3),d=b.size*(1-b.life/.42),col=parseInt(b.col.slice(1),16)
 fx.fillStyle(col,.09*alpha).fillCircle(b.x,b.y,d)
 fx.lineStyle(10,col,.73*alpha).strokeCircle(b.x,b.y,d)
 fx.lineStyle(2,0xfffefa,alpha).strokeCircle(b.x,b.y,d+3)
 for(let j=0;j<8;j++){
 const a=j*TAU/8+b.life*2
 fx.lineStyle(3,col,alpha).beginPath().arc(b.x,b.y,d*.86,a,a+.39).strokePath()
 }
 }
 r.numbers.forEach((n,i)=>{
 let label=this.labels[i]
 if(!label){
 label=this.add.text(0,0,'',{fontFamily:'Arial',fontSize:24,fontStyle:'bold',stroke:'#2a2235',strokeThickness:5,resolution:2}).setDepth(13).setOrigin(.5)
 this.labels.push(label)
 }
 label.setVisible(true).setPosition(n.x,n.y-6).setText(n.text).setColor(n.crit?lemon:paper).setScale((n.crit?1:.7)+Math.max(0,n.life-.39)*1.8).setAlpha(Math.min(1,n.life*4))
 })
 for(let j=r.numbers.length;j<this.labels.length;j++)this.labels[j].setVisible(false)
 }
 paint(r){
 const t=r.time,z=r.zone,cam=this.cameras.main
 this.loadZone(z);this.used=0;this.pen.clear();this.scriptLine.clear();drawTrail(this,r);scars3(this,r)
 if(this.run!==r){this.run=r;this.sparks.killAll();cam.resetFX()}
 cam.centerOn(r.x,r.y)
 const left=r.x-W/2,top=r.y-H/2
 for(let i=Math.floor(left/960);i<=(left+W)/960;i++)
 for(let j=Math.floor(top/960);j<=(top+H)/960;j++)this.sprite('ground',480+i*960,480+j*960,961,0)
 for(let i=Math.floor(left/360)-1;i<=(left+W)/360+1;i++)
 for(let j=Math.floor(top/330)-1;j<=(top+H)/330+1;j++){
 let a=Math.sin(i*77+j*3),b=Math.cos(i*14+j*32)
 const x=i*360+161+a*83,y=j*330+146+b*82
 if(!r.desk&&(i+j)%2===0){this.sprite('shade',x,y+28,120,1);this.sprite('grove',x,y,114+b*32,1.1,.059*Math.sin(t*2+a*5),.96)}
 this.sprite('glow',x-25,y-49,260,1,0,.26+.1*Math.sin(t+a*4)).setTint(0xfff3ab)
 }
 lifeLayers(this,r);for(let i=0;i<22;i++){
 let x=left+(i*137.23+t*9)%W,y=top+((i*83.47-t*21)%H+H)%H
 this.sprite('spark',x+Math.sin(t+i)*18,y,7+5*Math.cos(t*2+i),2,t*.4,.77)
 }
 for(const b of r.drops){
 if(Math.abs(b.x-r.x)>W/2+40||Math.abs(b.y-r.y)>H/2+40)continue
 const s=this.sprite(b.v?'xp':'heart',b.x,b.y+2*Math.sin(t*6+b.x),b.v===1?17:26,3,.18*Math.sin(t*4))
 if(b.v===3)s.setTint(0xffdd34)
 }
 for(const m of r.mobs)if(Math.abs(m.x-r.x)<W/2+130&&Math.abs(m.y-r.y)<H/2+130)this.enemy(m)
 for(const b of [...r.shots,...r.inkShots]){
 if(b.n!==undefined&&Math.hypot(b.x-r.x,b.y-r.y)<32)continue
 const a=Math.atan2(b.vy,b.vx),n=b.n
 if(n>=24)traceShots(this,b,a)
 if(n!==undefined)this.sprite('spark',b.x-Math.cos(a)*19,b.y-Math.sin(a)*19,11,8,a,.8);this.pen.lineStyle(5,n===undefined?0xff385d:0xfff8da,.6).lineBetween(b.x,b.y,b.x-Math.cos(a)*27,b.y-Math.sin(a)*27)
 this.sprite('glow',b.x,b.y,53,8,0,.8).setTint(n===undefined?0xff4e6c:0xffed84)
 this.sprite(n>=12?'tool'+n:n===0?'zap':n===3?'puff':n===4?'tool4':'hazard',b.x,b.y,b.size?b.size*3.4:26,9,n===4||n===13||n===22?t*7:n===undefined&&z!==6&&z!==5?t*4:a)
 }
 orbit((x,y)=>this.sprite('tool1',x,y,46,8,t*7))
 echoArt(this,r);supportArt3(this,r);this.protagonist(r);this.effects(r);faceMarks3(this,r,r.x,r.y,(hero?107:96)+r.stage*10);previewTrick(this,r);toyEffects(this,r)
 for(let i=this.used;i<this.pool.length;i++)this.pool[i].setVisible(false).setActive(false)
 }
 update(){
 loop(performance.now())
 const visible=['run','paused','upgrade','victory','end'].includes(mode)
 if(this.game.canvas.hidden===visible)this.game.canvas.hidden=!visible
 this.cameras.main.visible=visible
 if(visible&&this.run!==R)this.paint(R)
 }
}
function startDuoScene(){
 window.duoEngine=new Phaser.Game({type:Phaser.AUTO,parent:'arena',width:board.width,height:board.height,
 banner:false,autoFocus:false,backgroundColor:'#fcf4dc',audio:{noAudio:true},input:{keyboard:false,mouse:false,touch:false,gamepad:false},
 physics:{default:'arcade',arcade:{customUpdate:true}},scene:InkStage})
}
