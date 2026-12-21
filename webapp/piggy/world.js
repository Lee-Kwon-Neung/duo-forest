let cx,cy,zoom,hero,target,face=1,walking=false,near=-1
const clamp=Phaser.Math.Clamp,dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function garden(){}
function world(){
 const p=hero
 zoom=Math.max(.72,Math.min(W/485,H/530,1.55),W/1536,H/1088)
 cx=clamp(p.x,W/zoom/2,1536-W/zoom/2);cy=clamp(p.y-48,H/zoom/2,1088-H/zoom/2)
 g.save();g.translate(W/2,H/2);g.scale(zoom,zoom);g.translate(-cx,-cy)
 terrain()
 for(let [x,y] of [[375,678],[865,333],[670,385],[356,437],[1115,516],[873,865]])glow(x,y,63+6*swing(T+x),'#ffab4844')
 if(target){g.save();g.setLineDash([2,12]);g.lineDashOffset=-T*24;line(p.x,p.y,target.x,target.y,'#ffdf9cab',3);g.restore();oval(target.x,target.y,17,7,'#e8bd7944','#fddd9d',1)}
 const roof=cy-H/zoom/2
 for(let n of [...village,p].sort((a,b)=>a.y-b.y)){
 const i=village.indexOf(n)
 if(n===p){shadow(p.x,p.y,50);pig(p.x,p.y,.89,face,run.won?2:step>=3||made(0)?1:0,walking);continue}
 let x=n.x,y=n.y
 if(!i){x=604;y=271;if(y<roof+58)y=416}
 if(i===step)glow(x,y-42,82,"#efb46357");shadow(x,y,i?41:21);neighbor(i,x,y,i?1:1.12)
 let top=y-[80,116,137,123,158][i]
 if(!i&&top<roof+84){top=377;x=746}
 if(step===i){glow(x,top,50,'#efb54780');star(x,top-26+3*swing(T),8,'#ffcf67')}
 box(x-44,top-14,88,28,4,'#0b1424e8',step===i?'#ffcf73':'#8c8274',1.2);label(x,top,n.name,14,step===i?'#ffdc91':milk)
 }
 g.restore();haze();weatherFX()
 if(target?.i!=null&&mode==='walk')bird(W/2+zoom*(p.x-cx+face*60),H/2+zoom*(p.y-cy-75),.8*zoom,face)
 const goal=village[step]
 if(goal&&mode==='walk'){
 let dx=(goal.x-cx)*zoom,dy=(goal.y-cy)*zoom,r=Math.max(Math.abs(dx)/(W/2-36),Math.abs(dy)/(H/2-86))
 if(r>1)at(W/2+dx/r,H/2+dy/r,1,()=>{oval(0,0,17,17,'#15131cdd','#dbaf66',1);path('M-7 -9 L10 0 L-7 9 L-3 0Z','#ffdc85',null)},Math.atan2(dy,dx))
 }
}

const objectives=['지붕 위 삐요 만나기','연못의 개굴이 찾기','사과밭에서 날개 찾기','텃밭에서 똥 모으기','트럭의 악덕점주 찾기']
const other=['삐요|내가 부르면 언제든 와. 여기서 다 보이거든!','개굴|오늘도 목 풀고 있어. 개굴, 개굴!','양털|사과에 구름이 비쳐. 꼭 빨간 풍선 같지?','두더지|오늘 밭에 거름을 얼마나 줬는지 몰라.','악덕점주|줄 서! 아니, 줄 서는 값부터 내!']
function move(dt){
 let x=axis('right','left'),y=axis('down','up')
 if(x||y)target=null
 if(target){x=target.x-hero.x;y=target.y-hero.y;if(Math.hypot(x,y)<6){let n=target.i,id=target.site;target=null;if(id!=null)return enterSite(id);;x=y=0;if(n!=null)return meet(n)}}
 walking=!!(x||y)
 if(walking){let k=dt*248/Math.hypot(x,y);hero.x=clamp(hero.x+x*k,64,1472);hero.y=clamp(hero.y+y*k,110,1030);if(x)face=Math.sign(x)}
 let j=village.findIndex(n=>dist(hero,n)<124)
 if(near!==j){near=j;walkUI()}
}
function point(x,y){
 if(mode==='walk'){
 const X=(x-W/2)/zoom+cx,Y=(y-H/2)/zoom+cy
 const site=sites.findIndex(([x,y],k)=>visible(k)&&Math.abs(x-X)<55&&Math.abs(y-Y)<29);if(site>=0)return route(site);const i=village.findIndex((n,i)=>Math.abs(n.x-X)<[95,49,49,49,130][i]&&n.y-Y> -24&&n.y-Y<[275,134,158,165,215][i])
 if(i>=0){if(dist(hero,village[i])<124)meet(i);else go(i)}
 else target={x:clamp(X,64,1472),y:clamp(Y,110,1030)}
 }else if(mode==='timing')press('act')
}
