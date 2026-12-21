// Articulated accessories are drawn in local joint coordinates at each frame.
function joint(g,x,y,X,Y,w,col){
 g.lineStyle(w+3,0x362438,1).lineBetween(x,y,X,Y)
 g.lineStyle(w,col,1).lineBetween(x,y,X,Y)
 g.fillStyle(col,1).fillCircle(X,Y,w*.5)
}
function guardianMotion(s,m,d,t){
 const g=s.scriptLine,p=s.pen,z=R.zone,x=m.x,y=m.y-d*.14
 const beat=t*(m.ritual>0?2:1),pulse=Math.sin(beat),w=d*.12
 const color=[0xffed9e,0xe95336,0x995ace,0x9c583d,0xffba32,0x67dcfa,0xe7f4ff,0xff86ac,0x47315e,0xffdb5a][z]
 for(let side of [-1,1]){
 const a=side*d
 if(z===0||z===6){
 for(let k=0;k<3;k++){
 const phi=-.64+.49*k+.56*Math.sin(beat*(z===0?2:1)+k*.38)
 const X=x+a*(.65+Math.cos(phi)*(1.15-k*.11)),Y=y+d*(Math.sin(phi)-.22)
 joint(g,x+a*.56,y,X,Y,d*(.31-k*.045),z===0?0xfff2bc:0xc6e9ff)
 g.lineStyle(3,0xffffff,1).lineBetween(x+a*.8,y,X,Y)
 }
 }else if(z===1||z===3){
 const ax=x+a*1.28,ay=y+d*(.25+side*.37*pulse),bx=ax+a*.22,by=ay-d*(.47+.31*side*pulse)
 joint(g,x+a*.4,y,ax,ay,d*.23,color);joint(g,ax,ay,bx,by,d*.24,color)
 if(z===1)for(let j of [-1,1])joint(g,bx,by,bx+j*d*(.15+.1*pulse),by-d*.4,d*.17,color)
 else{g.fillStyle(0x38243d).fillCircle(bx,by,d*.33).fillStyle(color).fillCircle(bx,by,d*.28).fillStyle(0xffce85).fillCircle(bx,by,d*.16)}
 }else if(z===2||z===8){
 for(let k=0;k<(z===2?3:1);k++){
 let X=x+a*.61,Y=y+d*.43
 for(let j=1;j<=7;j++){
 const angle=.72*k-.87+Math.sin(beat*.73-j*.6+k)*.96
 const nx=X+a*.2*Math.cos(angle),ny=Y+d*.22*Math.sin(angle)
 joint(g,X,Y,nx,ny,d*(.25-.025*j),color);X=nx;Y=ny
 if(j%2)g.fillStyle(z===2?0xffbbdf:0xe8b9ff).fillCircle(X,Y,w*.44)
 }
 }
 }else if(z===4){
 for(let k=0;k<3;k++){const u=(k/3+R.time*.72)%1
 s.sprite('tool17',x+a*(.8+u*.88),y+d*(.45-1.6*Math.sin(u*Math.PI)),d*.48,3,side*u*6,1-u)}
 }else if(z===5){
 const X=x+a*(1.22+pulse*.17),Y=y-d*1.4
 joint(g,x+a*.49,y-d*.45,X,Y,4,color)
 p.fillStyle(0xff6450).fillCircle(X,Y,w)
 for(let k=0;k<3;k++){const u=(k/3+R.time*1.3)%1;g.lineStyle(2,color,1-u).strokeCircle(X,Y,u*d*.52)}
 }else if(z===7){
 const X=x+a*(1.2+.46*pulse),Y=y+d*(.51-.56*side*Math.cos(beat))
 joint(g,x+a*.35,y,X,Y,w,color)
 s.sprite('tool12',X,Y,d*.96,5,beat*side*.35)
 }else{
 let lx=x-d,ly=y+d
 for(let k=1;k<14;k++){
 const X=x+d*(k*.21-1),Y=y+d*(1+.19*Math.sin(beat+k*.71))
 p.lineStyle(3,color,1-k/15).lineBetween(lx,ly,X,Y);lx=X;ly=Y
 }
 break
 }
 }
}
function creatureMotion(s,m,t,d){
 const kind=m.t,x=m.x,y=m.y,g=s.scriptLine
 const a=t*(m.wind>0||m.charge>0?2:1),v=Math.sin(a),lift=Math.abs(v)
 const color=parseInt(lands[R.zone].light.slice(1),16)
 if(kind===1||kind===5){
 for(let sign of [-1,1]){
 const angle=.89*Math.sin(a*2.1)
 joint(g,x,y,x+sign*d*(1.04+.6*Math.cos(angle)),y+d*(Math.sin(angle)-.29),d*.33,color)
 }
 return d*(.22+.31*Math.cos(a))
 }
 if(kind===7||kind===8){
 for(let i=0;i<3;i++){
 const u=a+i*TAU/3;s.sprite('spark',x+Math.cos(u)*d*1.37,y+Math.sin(u)*d*1.09,d*.42,5,u,.88).setTint(color)
 }
 return d*.27*lift
 }
 if(kind===2)return d*.09*lift
 for(let k of [-1,1]){
 const stride=k*v
 joint(g,x+k*d*.27,y+d*.35,x+d*k*(.48+.24*v),y+d*(1.04-.36*Math.max(0,stride)),d*.22,color)
 }
 return d*lift*(kind===0?.46:.2)
}
function actorFlourish(s,r,x,y,size,stride,sw){
 const t=r.time,side=Math.cos(r.aim)>0?1:-1,g=s.pen,d=size
 if(r.moving){
 const a=Math.atan2(r.motionY,r.motionX)
 for(let k=0;k<4;k++){
 const u=(t*2+k*.25)%1,X=x-d*u*Math.cos(a)+Math.cos(k*5)*9,Y=y+d*.31-d*u*Math.sin(a)
 s.sprite(hero?'spark':'shade',X,Y,d*(hero?.15:.24)*(1-u),3,t*3,.79*(1-u)).setTint(hero?0xfff6aa:0xb64f30)
 }
 }
 let X=x-side*d*.08,Y=y+d*.13
 for(let j=1;j<=9;j++){
 const angle=.55*Math.sin(7*t-j*.61)+(hero?.12:-.14)+stride*.21
 const nx=X-side*d*.055*Math.cos(angle),ny=Y+d*.062*Math.sin(angle)
 g.lineStyle(d*.082*(1-j*.065),hero?0x413980:0x862838,.96).lineBetween(X,Y,nx,ny)
 g.lineStyle(d*.052*(1-j*.065),hero?0x89ffe0:0xff693c,1).lineBetween(X,Y,nx,ny)
 X=nx;Y=ny
 }
 s.sprite('spark',X,Y,11,6.5,t*3,.95).setTint(hero?0x91ffff:0xffdb6d)
 if(sw>.12)for(let i=-1;i<=1;i++){
 const a=r.aim+.49*i,distance=d*(.46+sw*.16)
 s.sprite(hero?'spark':'slash',x+Math.cos(a)*distance,y+Math.sin(a)*distance,hero?18:31,9,a+.2*sw,sw*.82).setTint(hero?0x8fffff:0xffbf55)
 }
}

function fitWeapon(ms){
 const target=$('try104')
 if(!target||!toolsArt[first])return
 const c=target.getContext('2d'),t=ms/1000,u=t%1.65/1.65,v=Math.max(0,Math.min(1,(u-.18)*2.8)),swing=Math.sin(v*Math.PI)
 const frame=u<.18||v===1?10+Math.floor(t*13)%8:18+Math.min(5,Math.floor(v*6))
 c.clearRect(0,0,360,180);c.save()
 c.translate(105+9*swing,93-(hero?10*Math.abs(Math.sin(t*6)):0))
 c.fillStyle='#5b382637';c.beginPath();c.ellipse(0,64,65,10,0,0,TAU);c.fill()
 c.drawImage(drawings[hero][0][frame],-84,-85,168,168)
 const a=-.36+.15*Math.sin(t*4)+(v-.5)*swing*3.3
 c.save();c.translate(34,36);c.rotate(a)
 c.lineCap='round';c.strokeStyle=ink;c.lineWidth=6;c.beginPath();c.moveTo(0,0);c.lineTo(34+13*swing,0);c.stroke()
 c.drawImage(toolsArt[first],-5+13*swing,-42,84,84);c.restore()
 if(u>.35&&u<.95){
 const r=(u-.35)/.6
 for(let j=-1;j<2;j++){
 c.save();c.translate(95+r*130,16+j*44*r-Math.sin(r*Math.PI)*25)
 c.rotate(t*5+j);c.globalAlpha=1-r
 c.fillStyle=hero?'#6f47c5':'#da5025';c.beginPath();c.moveTo(-14,0);c.lineTo(-3,-3);c.lineTo(0,-14);c.lineTo(3,-3);c.lineTo(14,0);c.lineTo(3,3);c.lineTo(0,14);c.lineTo(-3,3);c.closePath();c.fill();c.restore()
 }
 }
 c.restore()
}
