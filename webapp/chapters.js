function enterFight(){
 const r=R
 r.slow=0;r.intro=false;r.danger=[];r.inkShots=[];r.mobs=[];r.shots=[];r.drops=[];r.skill=0;r.next=2.4;r.xp=0
 knock([.48,.36,.24],.16);spawn(4);r.pressure=null;r.patternStep=r.cleared%3;r.dangerAt=0;r.nectar=0;r.floorAt=0;r.trail=[];scene('arrival')
}
function clearZone(){
 const r=R
 if(r.desk){r.trueEnd=!!r.rubber;r.escaped=true;return epilogue()}
 r.cleared=r.pathLog.length;r.numbers=[]
 if(r.zone===9){logResult(1);saveRecord(true)}
 camp()
}
function tactics(m,r,dt,d){
 const angle=Math.atan2(r.y-m.y,r.x-m.x),z=r.zone,rage=m.hp<m.max*.45
 m.cycle=(m.cycle||0)+dt
 if(m.cool<=0){
 m.cool=[3.2,2.45,2.2][z]*(rage?.76:1);m.round=(m.round||0)+1
 if(!z){m.wind=.82;m.heading=angle}
 else{
 const n=z===1?(rage?9:6):(rage?14:9)
 for(let i=0;i<n;i++){
 const a=z===1?angle+(i-(n-1)/2)*.27:angle+i*TAU/n
 r.inkShots.push({x:m.x,y:m.y,vx:Math.cos(a)*(130+17*z),vy:Math.sin(a)*(130+17*z),life:3.4})
 }
 if(z===2||m.round%2===0)for(let i=0;i<(z===1?3:5);i++){
 let q=i*1.57+m.round,offset=i?130:0
 r.danger.push({x:r.x+Math.cos(q)*offset,y:r.y+Math.sin(q)*offset,size:47+z*7,life:1.12})
 }
 }
 }
 if(m.wind>0){m.wind-=dt;if(m.wind<=0)m.charge=.56;return}
 let a=angle,v=(58+z*12)*(rage?1.17:1)
 if(m.charge>0){m.charge-=dt;a=m.heading;v=460}
 else if(d>340)v=239
 else if(z===1&&d<250){a+=Math.sin(m.cycle*1.2)>0?1.65:-1.65;v=103}
 else if(z===0)a+=Math.sin(m.cycle*4)*.54
 m.x+=Math.cos(a)*v*dt;m.y+=Math.sin(a)*v*dt
}
function scene(kind){
 mode=kind;board.hidden=false;R.cut=0;R.cue=performance.now();keys={};stick=null
 $('hud').hidden=true;$('loadout').hidden=true;screenEl.hidden=true
 music()
}
function skipScene(){
 if(mode==='morph')resume()
 else if(mode==='travel')story();else if(mode==='arrival'){R.inv=1.5;resume()}
}
function film(){
 const r=R,arrival=mode==='arrival',travel=mode==='travel',z=r.zone,map=lands[z]
 const duration=arrival?2.7:3
 const u=Math.min(1,(performance.now()-r.cue)/(duration*1000))
 r.cut=u*duration
 if(u>=1){skipScene();return}
 const D=Math.min(W,H),t=u*TAU
 g.save();g.fillStyle=map.deep;g.fillRect(0,0,W,H);panelBackdrop(g,z,W,H)
 if(travel){
 
 g.fillStyle=map.deep+'ee';g.fillRect(0,H*.5-D*.235,W,D*.47)
 mark(W/2,H*.5-D*.14,lands[r.pathLog.at(-2)].boss+' 격파!',D*.049,map.light)
 mark(W/2,H*.5-D*.045,(r.cleared+1)+'단계 · '+map.title,D*.075,paper)
 mark(W/2,H*.5+D*.045,'체력 +'+r.recovered+'  ♥  장비 유지',D*.034,paper)
 g.drawImage(drawings[hero][r.stage][Math.floor(20*u)%4],W*(.2+.6*u)-D*.07,H*.5+D*.076,D*.14,D*.14)
 }else{
 g.translate(W/2,H*.47);paperBurst(g,t,D*.83,map.light)
 g.save();g.rotate(t*.28);g.globalAlpha=.13;g.fillStyle=map.main
 for(let j=0;j<24;j++){g.rotate(TAU/24);g.beginPath();g.moveTo(0,0);g.lineTo(W+H,0);g.lineTo(W+H,(W+H)*.13);g.fill()}
 g.restore()
 for(let j=0;j<42;j++){
 let a=j*2.4+t*.64,d=D*(.12+((j*.107+u*.55)%.47))
 mark(Math.cos(a)*d,Math.sin(a)*d,'✦',9+j%6*3,j%2?map.light:paper)
 }
 gild(g,D,t,z)
 if(arrival){
 if(!revealGuardian(z,D,t,u)){
 const size=D*.0047*Math.min(1,u*3.5)
 g.save();g.translate(0,-D*.6*Math.max(0,1-u*3.5)**2);g.scale(size,size);actor(g,z,4,t*3);creatureDetail(g,z,4,t*3);g.restore()
 }
 sceneCaption(0,-D*.32,(r.cleared+1)+'단계  /  '+map.title,D*.046,map.light)
 sceneCaption(0,D*.274,map.boss+' 등장!',D*.079,paper)
 sceneCaption(0,D*.372,u<.44?guardLines[z]:map.tip,D*.034,map.light)
 }else{
 const phase=Math.max(0,(u-.48)/.52)
 const energy=1-Math.min(1,Math.abs(u-.48)*6)
 for(let i=0;i<3;i++){
 let rad=D*(.27-.15*energy+.019*i)
 g.save();g.rotate(t*(i%2?1.2:-.8));g.setLineDash([rad*.45,rad*.14]);circle(0,0,rad,null,i===1?map.light:paper,1+i);g.restore()
 }
 for(let j=0;j<10;j++){const [ox,oy]=motionAt(u*1.34+j/10),rad=D*(.265-.19*energy);mark(ox*rad,oy*rad,j%2?"✧":"♥",D*.038,r.affinity4?"#98ffea":"#ffe784")}
 const from=u<.48,size=D*(from?.41-.18*u:.44+.09*Math.sin(phase*11)*Math.exp(-phase*3))
 g.save();g.rotate(from?Math.sin(t*12)*u*.27:Math.sin(phase*TAU)*.085)
 if(!from||r.stage===3)mantle(g,r.path,size,u*3,from?r.stage-1:r.stage,hero);redraw3(g,u,size,drawings[hero][from?r.stage-1:r.stage][from?Math.floor(u*22)%4:phase<.42?7:5]);if(!from)dress(g,r.path,size,u);g.restore()
 g.globalAlpha=energy;circle(0,0,D*energy*.29,paper,null);g.globalAlpha=1
 if(u>.56)sceneCaption(0,D*.27,r.affinity4?'토끼의 약속 · 무적 +0.38초':'사자의 약속 · 궁극기 +13%',D*.034,map.light)
 sceneCaption(0,-D*.37,species[hero]+' · Lv.'+r.lv,D*.045,map.light)
 sceneCaption(0,D*.37,from?forms[r.stage-1]+'  →  ?':forms[r.stage]+' 진화!',D*.068,paper)
 }
 }
 g.restore();mark(W/2,H*.94,'탭 또는 Space로 건너뛰기',Math.max(13,D*.027),paper)
}
function monsterBook(z=0){
 let ids=[...new Set(lands[z].pool),4],land=lands[z]
 page('book','<h2>열 지역의 괴물들</h2><div class="row zones">'+lands.map((l,i)=>btn(l.title,'monsterBook('+i+')',z===i?'yellow':'')).join('')+'</div><div class=bestMoves><b>'+land.boss+' · '+saga[z][0]+'</b><small>“'+saga[z][2]+'”</small><b>필살기</b> · '+trials[z][0]+tricks[z].map(([name,hint])=>'<small>'+name+' · '+hint+'</small>').join('')+'</div><div class="bestiary">'+ids.map((id,i)=>'<article><canvas width="216" height="168" data-zone="'+z+'" data-monster="'+id+'"></canvas><b>'+(id===4?'★ '+land.boss:land.foes[i])+'</b><small>'+(id===4?land.tip:land.desc[i])+'</small></article>').join('')+'</div>'+btn('돌아가기','menu()','yellow'),'sheet')
}
function animateBook(time){
 screenEl.querySelectorAll('[data-monster]').forEach(c=>{
 let ctx=c.getContext('2d'),id=+c.dataset.monster,t=time*.006+id
 ctx.clearRect(0,0,216,168);ctx.save();ctx.translate(108+Math.sin(t)*9,87+Math.cos(t)*6)
 if(id===4&&paintedGuardian(+c.dataset.zone)){ctx.rotate(.07*Math.sin(t));ctx.drawImage(paintedGuardian(+c.dataset.zone),-72,-72,144,144);ctx.restore();return}
 let k=id===4?2.25:2.85;ctx.scale(k,k);actor(ctx,+c.dataset.zone,id,t,false,id===4&&Math.cos(t*.35)>0);ctx.restore()
 })
}



