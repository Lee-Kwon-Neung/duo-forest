const glyphNames=['봉인 폭발','삼각 번개','안전지대','회복과 매혹','별똥별','시간 정지'],glyphIcons=['○','△','□','♡','☆','∞']
function stencil(i){
 let n=[48,3,4,60,10,60][i]
 return Array.from({length:n+1},(_,j)=>{
 const a=j/n*Math.PI*2,d=i===4&&j%2?.42:1
 if(i===3)return {x:16*Math.sin(a)**3,y:-13*Math.cos(a)+5*Math.cos(a*2)+2*Math.cos(a*3)+Math.cos(a*4)}
 if(i===5)return {x:Math.sin(a),y:Math.sin(2*a)*.6}
 return {x:Math.sin(a)*d,y:-Math.cos(a)*d}
 })
}
function resample(path){
 let ds=[0],p=[]
 for(let i=1;i<path.length;i++)ds.push(ds.at(-1)+Math.hypot(path[i].x-path[i-1].x,path[i].y-path[i-1].y))
 for(let k=0,j=1;k<40;k++){
 const d=ds.at(-1)*k/40
 while(j<ds.length-1&&ds[j]<d)j++
 let f=(d-ds[j-1])/(ds[j]-ds[j-1]||1),a=path[j-1],b=path[j]
 p.push({x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f})
 }
 const cx=p.reduce((a,b)=>a+b.x,0)/40,cy=p.reduce((a,b)=>a+b.y,0)/40
 const length=Math.sqrt(p.reduce((a,b)=>a+(b.x-cx)**2+(b.y-cy)**2,0))||1
 return p.map(v=>({x:(v.x-cx)/length,y:(v.y-cy)/length}))
}
const templates=glyphNames.map((_,i)=>resample(stencil(i)))
function recognize(path){
 const p=resample([...path,path[0]])
 let best=0,id=-1
 for(let i=0;i<6;i++)for(let dir of [-1,1])for(let j=0;j<40;j++){
 let x=0,y=0
 for(let k=0;k<40;k++){
 const a=p[k],b=templates[i][(j+k*dir+40)%40]
 x+=a.x*b.x+a.y*b.y;y+=a.x*b.y-a.y*b.x
 }
 const score=Math.hypot(x,y)
 if(score>best){id=i;best=score}
 }
 return best>.876?id:-1
}
function charm(r){
 const m=r.mobs.find(m=>m.t!==4&&m.hp>0&&!m.fan)
 if(m){m.fan=r.time+5;m.shout=0}
}
function magic(p,manual){
 const r=R
 if(p.length<6||r.ink<35||r.time<r.roll)return false
 const xs=p.map(q=>q.x),ys=p.map(q=>q.y),w=Math.max(...xs)-Math.min(...xs),h=Math.max(...ys)-Math.min(...ys)
 if(Math.min(w,h)<34||dist(p[0],p.at(-1))>Math.max(manual?48:24,Math.min(w,h)*(manual?.5:.14)))return false
 const i=recognize(p)
 if(i<0)return false
 let x=Math.min(...xs)+w/2,y=Math.min(...ys)+h/2,d=Math.min(218,Math.max(106,Math.max(w,h)*.62))
 r.ink-=35;r.roll=r.time+2;r.runes++;r.trail=[]
 r.marks.push({i,x,y,d,born:r.time,until:r.time+(i===2?5:1.3)})
 chime([60+i,67+i,72+i],.052);say(glyphIcons[i]+' '+glyphNames[i]);tone(760,.29);dust(x,y,sky,20)
 if(i===0){for(let m of r.mobs)if(m.t!==4&&dist(m,{x,y})<d)m.bound=r.time+2;wave(x,y,d,75+9*r.lv,sky)}
 if(i===1)for(let m of r.mobs.slice().sort((a,b)=>dist(a,{x,y})-dist(b,{x,y})).slice(0,7))ray(r,m,58+8*r.lv)
 if(i===3){r.hp=Math.min(r.max,r.hp+r.max*.24);charm(r);if(!r.rescued){r.rescued=true;r.friendHP=6}else r.friendHP=Math.min(6,r.friendHP+2)}
 if(i===4)for(let j=0;j<8;j++)r.effects.push({x:x+rand(d*2)-d,y:y+rand(d*2)-d,at:r.time+j*.19,p:64+r.lv*5})
 if(i===5)r.freeze=r.time+3
 return true
}
function trace(r){
 if(!r.moving||r.ink<35||r.roll>r.time||drawing)return
 const p=r.trail
 if(p.length&&dist(p.at(-1),r)<9)return
 p.push({x:r.x,y:r.y})
 if(p.length>116)p.shift()
 for(let i=0;i<p.length-15;i++)if(dist(p[i],r)<18&&magic(p.slice(i),false))break
}
let drawing=null
function penMode(){
 if(mode!=='run')return
 if(R.ink<35||R.time<R.roll){say('잉크가 차면 다시 그려요');return}
 drawing=drawing?null:{path:[]};stick=null;keys={}
}
function setupPen(){
 const show=document.createElement('div');show.id='sketchPad';show.hidden=true
 show.innerHTML='<strong>한 번에 이어 그린 뒤 손을 떼세요</strong><div>○ 폭발　△ 번개　□ 보호<br>♡ 회복　☆ 별똥별　∞ 정지</div><button>취소</button>'
 document.body.append(show);show.querySelector('button').onclick=()=>drawing=null
 const canvas=document.createElement('canvas');canvas.id='writing';document.body.append(canvas)
 canvas.onpointerdown=e=>{if(!drawing)return;canvas.setPointerCapture(e.pointerId);drawing.id=e.pointerId;drawing.path=[];canvas.onpointermove(e)}
 canvas.onpointermove=e=>{
 if(!drawing||drawing.id!==e.pointerId)return
 const p=drawing.path,q={x:e.clientX/zoom-W/2+R.x,y:e.clientY/zoom-H/2+R.y}
 if(p.length&&dist(q,p.at(-1))<3)return
 p.push(q)
 }
 canvas.onpointercancel=()=>drawing=null
 canvas.onpointerup=e=>{
 if(!drawing||e.pointerId!==drawing.id)return
 if(!magic(drawing.path,true))say('끝을 이어서 다시 그려 봐!')
 drawing=null
 }
 addEventListener('keydown',e=>{if(!e.repeat&&e.code==='KeyE')penMode();if(e.code==='Escape')drawing=null})
}
function writingFrame(){
 if(mode!=='run')drawing=null
 const c=$('writing')
 c.hidden=$('sketchPad').hidden=!drawing
 if(!drawing)return false
 c.width=innerWidth;c.height=innerHeight
 const ctx=c.getContext('2d')
 ctx.strokeStyle='#fff9ad';ctx.lineWidth=5;ctx.lineCap='round';ctx.shadowBlur=12;ctx.shadowColor='#55dbff'
 ctx.beginPath()
 for(const q of drawing.path)ctx.lineTo((q.x-R.x+W/2)*zoom,(q.y-R.y+H/2)*zoom)
 ctx.stroke()
 return true
}


