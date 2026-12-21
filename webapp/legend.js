const plates=new Image()
plates.src='pages/book.webp'
function plate(z,cls=''){
 return '<div class="plate '+cls+'" style="background-position:'+((z%4)*100/3)+'% '+(Math.floor(z/4)*50)+'%"></div>'
}
function talePage(end=false){
 const z=R.zone,land=lands[z],a=saga[z],ep=endings[R.ending],prev=R.lastChoice
 const intro=end?saga[9][prev===-2?7:8]:(z&&prev!=null?saga[z-1][prev===-2?7:8]+' ':'')+a[1]
 const lines=end?[[species[hero],ep[1]],[species[1-hero],lastPromise()]]:[[land.boss,a[2]],[species[R.promises?.[z]??hero],voices[z*4+(R.promises?.[z]??hero)]]]
 page('story','<section style="--ink:'+land.deep+';--light:'+land.light+'">'+plate(end?(R.escaped?11:10):z)+'<article><div class="leaf">'+(end?'에필로그':'제 '+(z+1)+' 장　·　'+land.title)+'</div><h2>'+(end?ep[0]:a[0])+'</h2><p>'+intro+'</p>'+lines.map(([n,l])=>'<div class="speech"><b>'+n+'</b>'+l+'</div>').join('')+(end?'':replyTabs())+btn(end?'모험 기록 보기':'모험 계속하기 →',end?'finish(true)':'depart()','yellow')+'</article></section>','storybook')
}
function guardianCards(){
 return '<div class="guards">'+saga.map((a,i)=>'<button aria-label="'+lands[i].boss+' 도감" title="'+lands[i].boss+'" onclick="monsterBook('+i+')">'+plate(i)+'</button>').join('')+'</div>'
}
function gild(c,D,t,z){
 c.save()
 c.globalCompositeOperation='lighter'
 for(let j=0;j<2;j++){
 c.rotate(j?-t*.53:t*.21)
 const radius=D*(j?.316:.29)
 c.strokeStyle=lands[z].light;c.lineWidth=1.3;c.globalAlpha=.49
 c.beginPath();c.arc(0,0,radius,0,TAU);c.stroke()
 for(let k=0;k<24;k++){
 c.rotate(TAU/24);c.fillStyle=lands[z].light
 let q=k%3?D*.005:D*.015
 c.beginPath();c.moveTo(radius-q*1.8,0);c.lineTo(radius,q*.53);c.lineTo(radius+q*1.8,0);c.lineTo(radius,-q*.53);c.fill()
 }
 }
 c.restore()
}
function revealGuardian(z,D,t,u){
 if(!plates.naturalWidth)return false
 g.save()
 const size=D*.426,scale=Math.min(1,u*5)
 g.rotate(-.26*(1-scale));g.globalAlpha=scale
 g.shadowColor='#160b29';g.shadowBlur=22
 g.drawImage(plates,z%4*362,Math.floor(z/4)*362,362,362,-size/2,-size/2,size,size)
 g.restore()
 sceneCaption(0,-D*.404,'“'+saga[z][4]+'”',D*.039,paper)
 return true
}
function haloArt(z){
 return makeInk(512,c=>{
 let col=lands[z].light
 c.shadowColor=col;c.shadowBlur=8;c.strokeStyle=col;c.fillStyle=col
 for(const radius of [32,34,44]){
 c.lineWidth=radius===34?.6:.26
 c.beginPath();c.arc(0,0,radius,0,TAU);c.stroke()
 }
 for(let i=0;i<12;i++){
 c.rotate(TAU/12)
 c.beginPath();c.moveTo(0,-49);c.quadraticCurveTo(1,-42,8,-40);c.quadraticCurveTo(2,-39,0,-33);c.quadraticCurveTo(-2,-39,-8,-40);c.quadraticCurveTo(-1,-42,0,-49);c.stroke()
 c.beginPath();c.arc(0,-40,1.3,0,TAU);c.fill()
 }
 })
}
function auraFX(s,m,d){
 const t=R.time,k='aureole',fury=m.awake,active=m.ritual>0||m.cue
 if(!s.textures.exists(k))s.install(k,haloArt(R.zone))
 s.sprite(k,m.x,m.y,d*(active?4.4:3.65),2.5,t*(fury?-.87:.42),active?.94:.65)
 for(let i=0;i<(fury?10:5);i++){
 const a=i*2.513+t*(fury?2:1),rad=d*(1.5+.25*Math.sin(t*3+i))
 s.sprite('spark',m.x+Math.sin(a)*rad,m.y+Math.cos(a)*rad,d*(.23+.13*Math.sin(t*5+i)),5,a,.86).setTint(fury?0xff8848:0xfffabc)
 }
}
const handArt=new Image();handArt.src='pages/hand.webp'
const guardsArt=new Image();guardsArt.src='pages/guard.webp'
const cuts=[
'M0 0H426V148L393 193V414H0Z','M426 0H830V413H393V193L426 148Z','M830 0H1254V413H830Z',
'M0 420H410V819H0Z','M410 420H810V700L844 755V802H410Z','M810 420H1254V820H844V755L810 700Z',
'M0 838H423V1100L376 1184V1254H0Z','M423 838L550 838L625 805L805 838H822V1254H376V1184L423 1100Z','M822 821H1254V1254H822Z']
const paintings=[]
function paintedGuardian(z){
 if(z===9)return handArt.naturalWidth?handCanvas():null
 if(!guardsArt.naturalWidth)return null
 if(paintings[z])return paintings[z]
 const c=document.createElement('canvas');c.width=c.height=456
 const a=c.getContext('2d')
 a.translate(19-(z%3)*418,19-Math.floor(z/3)*418+(z===7?15:0))
 a.clip(new Path2D(cuts[z]));a.drawImage(guardsArt,0,0);return paintings[z]=c
}
function guardianFight(s,m,d,t,rage){
 const z=R.zone
 if((m.awake||R.rubber)&&onStage3(s,m,d,t))return true
 auraFX(s,m,d);guardianMotion(s,m,d,t)
 if(!paintedGuardian(z))return false
 const key='guardian'+z
 if(!s.textures.exists(key))s.install(key,paintedGuardian(z))
 let x=m.x,y=m.y-d*.14,face=Math.atan2(R.y-y,R.x-x),phase=m.ritual>0?1:0
 if(m.charge>0)for(let j=1;j<=3;j++)s.sprite(key,x-Math.cos(face)*j*10,y-Math.sin(face)*j*10,d*2.83,3,-.08,.18/j)
 const body=s.sprite(key,x,y-Math.abs(Math.sin(t))*d*.24,d*2.83,4,Math.sin(t)*.08+(m.wind>0?.2:0))
 if(m.flash>0)body.setTint(0xffafa4)
 else if(phase||rage)body.setTint(0xffd4bc)
 if(phase||m.casting>0||m.cue){
 for(let i=0;i<3;i++){
 const a=R.time*3+i*TAU/3,b=d*(1.36+.11*Math.sin(t))
 const px=x+b*Math.cos(a),py=y+b*Math.sin(a)
 s.sprite('glow',px,py,d*1.1,5,0,.8).setTint(0xffda56)
 s.sprite('spark',px,py,d*.51,5,a,.98)
 }
 }
 return true
}


function handCanvas(){
 if(!paintings[9]){
 const c=document.createElement('canvas');c.width=c.height=512
 c.getContext('2d').drawImage(handArt,0,0);paintings[9]=c
 }
 return paintings[9]
}
