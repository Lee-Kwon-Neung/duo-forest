function duetRecipes(){
 const names=['황금 수비대','불꽃 발자국','자석 행진곡','꿀별 폭격','왕의 일격','폭풍 발전기','떡잎 자수','비눗꽃','달무리','한밤의 보석','구름 매듭','행운의 유성']
 names.forEach((name,i)=>vows.push([24+i*2,25+i*2,name,'두 장비가 번갈아 합성 기술을 써요']))
}
function duetPulse(i,r,m,h){
 const turn=r.duetTurn??={}
 const n=vows[i][turn[i]?1:0];turn[i]=!turn[i]
 newStrike(r,n,3,m,Math.atan2(m.y-r.y,m.x-r.x),h*1.26)
}
function newStrike(r,n,l,m,a,duet=0){
 const f=!!duet||!!r.fused[n],p=duet||19+l*6+(f?9:0),u=Math.cos(a),v=Math.sin(a),x=m.x,y=m.y
 if(!duet)r.cd[n]=toyBook[n-12][2]/(r.rate+.09*(l-1))
 r.held=n;r.aim=a;r.swing=.27
 const foes=r.mobs.filter(q=>q.hp>0&&!(q.fan>r.time)).sort((b,c)=>c.hp-b.hp),big=foes[0]||m
 const pop=(X,Y,delay,mul,rad=76,follow=false)=>r.effects.push({x:X,y:Y,p:p*mul,at:r.time+delay,toy:n,rad,follow})
 const shoot=(offset,mul=1,speed=440,pierce=3,turn=0)=>{
 fling(r,n,a+offset,p*mul,speed,pierce,12)
 const b=r.shots.at(-1);b.turn=turn;b.up=f;return b
 }
 const hold=(size,sec)=>{for(const q of foes)if(q.t!==4&&dist(q,m)<size)q.bound=r.time+sec}
 const flash=(size,mul,push=0)=>wave(x,y,size,p*mul,paints[n-24],push)
 switch(n){
 case 24:wave(big.x,big.y,99,p*1.55,lemon);for(let j=0;j<(f?2:1);j++)pop(big.x,big.y,.19+j*.19,.84,116);break
 case 25:for(let j=f?-1:0;j<=(f?1:0);j++)shoot(.28*j,1.36,400,9);break
 case 26:for(let j=-2;j<=2;j++){pop(x+u*j*63,y+v*j*63,.08*(j+2),.85);if(f&&j)pop(x-v*j*63,y+u*j*63,.08*(j+2),.65)}break
 case 27:flash(84,1.03,22);pop(x+22*u,y+22*v,.13,1.02,94);if(f)pop(x,y,.3,1,137);break
 case 28:flash(f?187:143,.99,-53);pop(x,y,.24,1.68,119);if(f)pop(x,y,.44,.85,135);break
 case 29:for(let j=0;j<3;j++)pop(r.x,r.y,j*.16,1,106+j*41);if(f||dist(r,m)>178)pop(x,y,.32,1.25);break
 case 30:shoot(0,1.22,493,11);if(f){shoot(.32,.8);shoot(-.32,.8)}break
 case 31:hold(f?158:111,f?1.52:.77);flash(f?158:111,1.94);break
 case 32:ray(r,m,p);flash(65,.57,15);pop(x+u*17,y+v*17,.12,f?1.2:.53,f?115:55);break
 case 33:for(const q of foes.slice(0,f?5:3))pop(q.x,q.y,.1,2.25,68);break
 case 34:for(let j=0;j<10;j++){shoot(j*TAU/10,1.09,312,4,j%2?.69:-.69);if(f)shoot((j+.5)*TAU/10,.76,245,3,j%2?-1:1)}ray(r,m,p*.64);break
 case 35:case 44:{
 const ribbon=n===44
 let prev=r
 for(let j=0;j<Math.min(foes.length,ribbon?4:2+(f?4:0));j++){
 const q=ribbon?foes.sort((b,c)=>dist(b,r)-dist(c,r))[j]:foes[j]
 if(ribbon&&q.t!==4)q.bound=r.time+.53
 ray(r,q,p*(j?1.36:1.87),prev.x,prev.y);prev=q
 }
 if(ribbon&&f)pop(prev.x,prev.y,.2,1,102);break}
 case 36:for(let j=0;j<3;j++)pop(x+u*j*22,y+v*j*22,j*.15,.82,85);if(f)for(let d of [-1,1])pop(x+v*d*63,y-u*d*63,.49,.65);break
 case 37:for(let j=f?-2:-1;j<=(f?2:1);j++)shoot(j*.125,.75,585,5);break
 case 38:for(let j of [-1,1])shoot(j*.46,1,255,1).seek=true;break
 case 39:for(let j=1;j<=(f?4:3);j++)for(const d of [-1,1])shoot(d*.18*j,.55,342,3,-d*.62*j);break
 case 40:for(let j=0;j<5;j++)pop(x+Math.sin(j*5)*42,y,j*.2,.56,78,true);if(f)pop(x,y,1,1.08,142,true);break
 case 41:for(let d of [-1,1])shoot(.13*d,1,390,7);if(f)shoot(0,.82,430,6);break
 case 42:for(let i=0;i<5;i++)pop(x+Math.cos(i*TAU/5)*58,y+Math.sin(i*TAU/5)*58,i*.064,.53,79);if(f)for(let j=-2;j<=2;j++)shoot(j*.35,.6);break
 case 43:hold(138,f?1.67:1.05);flash(138,1.2);pop(x,y,.4,1.58,138);if(f)pop(x,y,.76,1,138);break
 case 45:for(let j=0;j<(f?6:4);j++)pop(x,y,j*.23,.71,86,true);break
 case 46:for(let i=0;i<(f?8:4);i++)shoot(i*TAU/(f?8:4),1.46,363,3);recover(r,(f?2:1));break
 case 47:for(let j=f?-2:-1;j<=(f?2:1);j++){const b=shoot(.62*j,.72,414,2);b.seek=true}break
 }
}
function shardHit(b,m){
 if(b.n===30||b.n===38&&b.up)wave(m.x,m.y,b.n===30?63:89,b.power*.52,b.n===30?lemon:sky)
}
function traceShots(s,b,a){
 const color=parseInt(paints[b.n-24].slice(1),16)
 for(let j=1;j<=3;j++)s.sprite(j===2?'spark':'glow',b.x-Math.cos(a)*j*10,b.y-Math.sin(a)*j*10+Math.sin(b.age*19+j)*4,25-j*4,7.6,a+b.age*4,.73-j*.13).setTint(color)
}
