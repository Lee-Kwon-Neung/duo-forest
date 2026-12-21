// Illustrated gear. Reuse the same artwork on the pick screen and on the field.
const toolsArt=[],badges=[]
function buildGear(){
 for(let n=0;n<6;n++){
 const c=document.createElement('canvas');c.width=c.height=144
 const ctx=c.getContext('2d');ctx.scale(2,2);ctx.translate(36,36);ctx.lineJoin=ctx.lineCap='round'
 function p(d,col,w=2.4){const path=new Path2D(d);ctx.lineWidth=w;ctx.strokeStyle=ink;if(col){ctx.fillStyle=col;ctx.fill(path)}ctx.stroke(path)}
 function oval(x,y,r,col){ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fillStyle=col;ctx.fill();ctx.lineWidth=1.8;ctx.stroke()}
 if(n===0){
 p('M-27 -10Q-31 -10 -30 8L21 11Q28 10 27 -12Z',sky)
 p('M-29 -11L26 -14L24 6L-30 8Z',paper)
 oval(16,-5,4,'#fc6d66');for(let i=0;i<3;i++)for(let j=0;j<2;j++)oval(-20+8*i,-7+j*9,2.3,i?ink:lemon)
 p('M29 -9Q32 -6 29 -3M32 -13Q37 -6 32 1',null,1.8)
 }else if(n===1){
 for(let i=0;i<8;i++){ctx.rotate(TAU/8);p('M-8 -16Q-5 -34 11 -30L9 -13Z',i%2?lemon:'#ffb753')}
 oval(0,0,19,paper);p('M-13 -3L14 -5',null,3);oval(-7,-3,5,ink);oval(7,-4,5,ink);p('M-5 11L0 6L6 10M0 6V3')
 }else if(n===2){
 p('M-10 -11L-19 -29M-10 -11L1 -28M-19 20L-21 24M17 20L20 24')
 p('M-30 -17L27 -19Q31 -18 30 18L-28 21Z',lemon)
 p('M-24 -11L10 -12L12 12L-23 14Z','#80cbe2')
 p('M-3 -13L-16 2L-6 1L-9 11L5 -3L-3 -3Z',paper,1.6)
 oval(20,-7,4,'#ff8476');oval(20,6,3,paper)
 }else if(n===3){
 p('M-32 -2L12 -5L15 3L-31 4Z',pink)
 p('M5 1Q-7 -13 9 -13Q12 -29 24 -15Q36 -17 31 -4Q39 10 25 10Q16 22 8 12Q-5 14 5 1Z',paper)
 oval(13,-6,1,ink);oval(21,-6,1,ink);p('M15 0L18 4L19 0Z',pink,1.4)
 p('M2 -1L-7 -13L-12 0L-7 14Z',pink)
 }else if(n===4){
 p('M-2 2L-29 -20L-32 14L-5 8L-18 28L-5 24L-1 11L12 29L16 18L7 6L31 15L28 -21Z',pink)
 p('M0 -21L6 -7L20 -6L9 4L13 17L0 11L-12 17L-10 4L-20 -6L-6 -7Z',lemon);oval(-4,0,1,ink);oval(4,0,1,ink)
 }else{
 p('M-34 -3L-4 -3L-4 4L-34 4Z',sky)
 p('M-10 4Q-20 -6 -9 -16Q-8 -30 9 -25Q20 -31 25 -18Q38 -11 29 1Q34 16 20 17Q12 30 2 18Q-17 25 -10 4Z',pink)
 p('M0 -12Q15 -24 20 -10M-1 8Q11 14 14 4',null,2)
 oval(2,-3,1,ink);oval(13,-4,1,ink)
 }
 toolsArt.push(c)
 const icon=document.createElement('canvas');icon.width=icon.height=112
 const b=icon.getContext('2d');b.translate(56,56);b.rotate(n===2?-.09:-.45);b.drawImage(c,-54,-54,108,108);badges.push(icon.toDataURL())
 }
}
function badge(n){return '<img class="badgeArt" alt="" src="'+badges[n]+'">'}
function drawTool(n,x,y,a,size){
 g.save();g.translate(x,y);g.rotate(a);if(Math.cos(a)<0&&n!==1)g.scale(1,-1)
 g.drawImage(toolsArt[n],-size/2,-size/2,size,size);g.restore()
}
function mobArt(type,t,hurt=false,rage=false,ctx=board.getContext('2d')){
 const g=ctx
 const circle=(x,y,d,fill,stroke=ink,w=2)=>{g.beginPath();g.arc(x,y,d,0,TAU);if(fill){g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}}
 const shape=(d,fill,line=2)=>{let p=new Path2D(d);g.strokeStyle=ink;g.lineWidth=line;g.lineJoin=g.lineCap='round';if(fill){g.fillStyle=fill;g.fill(p)}g.stroke(p)}

 const sin=Math.sin(t),cos=Math.cos(t),color=hurt?paper:['#a38cf2','#ff8a83','#8bbbd6','#dc96e3',rage?'#b03f6a':'#665389','#81d7ae','#feb45d','#8099cb','#ffc7db'][type]
 g.rotate(sin*.09)
 if(type===0){
 g.scale(1-.08*cos,1+.14*cos)
 shape('M-18 12Q-17 -16 0 -17Q16 -17 18 12Q11 19 4 14Q0 19 -5 14Q-11 18 -18 12Z',color)
 circle(-8,-9,3,paper,null)
 }else if(type===1){
 for(let side of [-1,1]){g.save();g.scale(side,1);g.rotate(sin*.68);shape('M9 2L30 -17Q21 -6 27 8L19 4L15 12Z',color);g.restore()}
 shape('M-15 -4L-14 -20L-5 -12L6 -13L15 -20L16 -1Q16 18 0 16Q-15 16 -15 -4Z',color)
 }else if(type===2){
 for(let side of [-1,1])circle(side*10,14+cos*side*3,5,ink)
 shape('M-17 11L-21 -9L-10 -17L13 -16L20 -7L17 14L-8 17Z',color)
 shape('M-15 -8L-7 -13L-4 -10L-8 -4M10 8L6 14',null,1.8)
 }else if(type===3){
 shape('M-15 13Q-20 -12 0 -14Q18 -12 16 13L6 9L0 16L-6 9Z',color)
 shape('M-22 -9L-9 -15L3 -30L15 -25L9 -22L17 -11L22 -6L-22 -6Z','#785495')
 circle(1,-16,3,lemon)
 }else if(type===4){
 for(let side of [-1,1]){g.save();g.scale(side,1);g.rotate(sin*.21)
 shape('M9 1C32 -19 23 10 38 -4Q31 21 12 11Z',color,1.2)
 shape('M2 12Q12 29 24 16Q16 14 16 11Q8 17 9 6Z',color,1.2);g.restore()}
 shape('M-19 1Q-23 -22 1 -19Q21 -21 19 1Q19 17 1 18Q-18 19 -19 1Z',color,1.3)
 shape('M-13 -15L-16 -27L-6 -21L-1 -32L5 -22L15 -28L12 -16Z',lemon,1.2)
 circle(0,-21,2,pink,ink,.8)
 shape('M-12 6Q0 15 12 5Q4 22 -12 6Z',ink,1)
 shape('M-7 8L-4 12L-2 9M4 9L6 12L8 7',paper,.7)
 }else if(type===5){
 g.translate(0,sin*4)
 shape('M-16 17L-17 -3Q-13 -21 3 -18Q19 -16 17 16L8 10L0 18L-7 11Z',color)
 }else if(type===6){
 g.rotate(.23*sin);shape('M-11 16L-19 -3L0 -22L19 -3L12 16L0 11Z',color)
 shape('M-8 13L0 '+(21+cos*5)+'L9 13',lemon)
 }else if(type===7){
 for(let i=0;i<6;i++){let a=i*TAU/6+t*.45;circle(Math.cos(a)*18,Math.sin(a)*18,6,lemon)}
 circle(0,0,16,color)
 }else{
 for(let i=0;i<6;i++){let a=i*TAU/6+.8*sin;circle(Math.cos(a)*15,Math.sin(a)*15,9,color)}
 circle(0,0,14,lemon)
 }
 for(let d of [-1,1]){
 circle(d*6,-1,4.8,paper,ink,1.3);circle(d*5,-1+sin,2.2,ink,null)
 if(type===4||type===6)shape('M'+(d*12)+' -9L'+(d*2)+' -5',null,2.3)
 }
 if(type!==4)shape('M-4 7L0 5L5 7')
}
function advance(m,r,dt,d,speed){
 const a=Math.atan2(r.y-m.y,r.x-m.x),t=r.time+m.phase
 let angle=a
 if(m.t===0)speed*=1+.62*Math.sin(t*6)
 if(m.t===1)angle+=Math.sin(t*6)*.88
 if(m.t===5)angle+=Math.cos(t*2)*1.16
 if(m.t===6){
 if(m.cool<.56&&m.cool>0){m.heading=a;speed=0}
 if(m.cool<=0){angle=m.heading??a;speed=dt*345;if(m.cool<-.5)m.cool=2.9}
 }
 if(m.t===7||m.t===4){
 const rage=m.t===4&&m.hp<m.max*.45
 if(m.t===7&&d<190)speed*=.45
 if((m.inkTimer=(m.inkTimer??1.35)-dt)<=0&&d<490){
 m.inkTimer=m.t===7?3.8:rage?2.3:3.3
 const count=m.t===7?1:rage?12:8
 for(let j=0;j<count;j++){let q=a+TAU*j/count;r.inkShots.push({x:m.x,y:m.y,vx:Math.cos(q)*142,vy:Math.sin(q)*142,life:3.1})}
 }
 }
 if(m.t===8){angle+=.7*Math.sin(t*4);speed*=1+.7*Math.cos(t*3)}
 m.x+=Math.cos(angle)*speed;m.y+=Math.sin(angle)*speed
}
function cast(){
 if(mode!=='run'||R.skill>0)return
 knock(hero?[1.1,1.46,1.85]:[.41,.29,.22],.11);R.special=.52;R.skill=9;R.inv=Math.max(R.inv,.75);R.swing=.27
 wave(R.x,R.y,hero?205:256,hero?51:85,hero?pink:lemon,75)
 if(hero)R.hp=Math.min(R.max,R.hp+8)
 dust(R.x,R.y,hero?pink:lemon,24);tone(hero?826:264,.32)
}

// Original two-part chiptune. The audio clock schedules notes independently of the drawing rate.
function toggleMusic(){
 musicOn=!musicOn;localStorage.inkMusic=musicOn?'on':'off'
 if(musicOn){sound=true;localStorage.doodleSound='on';tone(520)}
 if(mode==='paused')pause();else menu()
}
function battleHud(){
 let skill=$('skill');skill.disabled=R.skill>0
 skill.textContent=R.skill>0?Math.ceil(R.skill)+'초':hero?'☁ 회복파':'✦ 포효'
 $('bossHP').hidden=!R.boss
 if(R.boss){$('bossHP').firstChild.style.width=Math.max(0,R.boss.hp/R.boss.max*100)+'%';$('bossHP').className=R.boss.hp<R.boss.max*.45?'rage':''}
}



