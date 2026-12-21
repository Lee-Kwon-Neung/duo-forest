let g,W,H,T=0
const ink='#100e1c',milk='#fff0cd',rose='#b6534f',sun='#ffca66',pi=Math.PI,TAU=2*pi
const swing=t=>curve[Math.floor(t*120)%120][0]
function at(x,y,scale,fn,angle=0,flip=1){g.save();g.translate(x,y);g.rotate(angle);g.scale(scale*flip,scale);fn();g.restore()}
function paint(c,b=ink,w=2){if(c){g.fillStyle=c;g.fill()}if(b){g.lineWidth=w;g.strokeStyle=b;g.stroke()}}
function oval(x,y,a,b,c,edge=ink,w=2){g.beginPath();g.ellipse(x,y,a,b,0,0,TAU);paint(c,edge,w)}
function box(x,y,w,h,r,c,b=ink,d=2){g.beginPath();g.roundRect(x,y,w,h,r);paint(c,b,d)}
function path(p,c,b=ink,w=2){let s=new Path2D(p);if(c){g.fillStyle=c;g.fill(s)}if(b){g.strokeStyle=b;g.lineWidth=w;g.stroke(s)}}
function line(x,y,X,Y,c=ink,w=2){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);paint(null,c,w)}
function shade(x,y,a,b,light,c,dark){let r=g.createRadialGradient(x-a*.35,y-b*.47,0,x,y,Math.max(a,b)*1.06);r.addColorStop(0,light);r.addColorStop(.69,c);r.addColorStop(1,dark);return r}
function ball(x,y,w,h,c,d,light=milk,b=ink,z=2){oval(x,y,w,h,shade(x,y,w,h,light,c,d),b,z)}
function label(x,y,str,n=16,c=ink,font='sans-serif',border=0){g.font='900 '+n+'px '+font;g.textAlign='center';g.textBaseline='middle';if(border){g.strokeStyle='#080d18';g.lineWidth=border;g.strokeText(str,x,y)}g.fillStyle=c;g.fillText(str,x,y)}
function star(x,y,r,c=sun){at(x,y,r/10,()=>path('M0 -13 Q2 -2 10 0 Q2 2 0 13 Q-2 2 -10 0 Q-2 -2 0 -13Z',c,ink,1.3))}
function cream(){
 path('M-16 0 L0 38 L16 0Z','#e39744');for(let j=0;j<3;j++)line(-12+j*3,7+j*7,12-j*3,4+j*7,'#9e562f')
 for(let [x,y,r,c] of [[-10,-4,13,'#879b89'],[10,-5,13,'#ffe18d'],[0,-21,16,'#be7258']])ball(x,y,r,r,c,'#cb667a')
 for(let i=0;i<6;i++)line(-9+i*3,-24+Math.sin(i*2)*6,-6+i*3,-21+Math.sin(i*2)*6,i%2?'#fff3a7':rose,2)
 star(6,-38,8)
}
function poo(){path('M-14 9 Q-23 1 -12 -4 Q-14 -10 -5 -11 Q0 -13 -2 -21 Q11 -17 10 -9 Q17 -8 14 -2 Q23 7 14 10Z',shade(0,0,20,20,'#ffc77f','#a65831','#603321'),'#dfab68',1.4);path('M-11 -3 Q-4 0 4 -2 M-5 -11 Q2 -8 9 -10',null,'#6d3428',1.5)}
const sheets={},rects=[[32,31,376,305],[439,44,365,291],[854,30,388,288],[20,340,397,390],[453,348,353,380],[882,343,326,387],[70,733,271,514],[417,738,360,510],[846,731,374,519]]
const ready=Promise.all(['cast','night','hill','beasts','sketch','dawn','dusk'].map(async id=>{let im=sheets[id]=new Image();im.src=id+'.png';await im.decode()}))
function shadow(x,y,w){g.save();g.translate(x,y);g.scale(1,.24);glow(0,0,w*1.38,'#040614ed');g.restore()}
function glow(x,y,r,c){let z=g.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,c);z.addColorStop(1,'transparent');g.fillStyle=z;g.fillRect(x-r,y-r,2*r,2*r)}
function puppet(i,x,y,w,f=1,a=0){
 let [X,Y,b,h]=rects[i]
 const active=mode==='talk'&&portrait.i===(i<4?0:i)
 const pulse=active?Math.sin(Math.min(1,(T-portrait.t)/.45)*pi):0
 at(x,y,w/b*(1+pulse*.027),()=>{g.imageSmoothingQuality='high';g.drawImage(sheets.cast,X,Y,b,h,-b/2,-h,b,h);g.translate(-b/2-X,-h-Y);rig(g,i)},a-pulse*.035,f)
}
function wing(){
 for(let j=0;j<5;j++)at(-6,9,1,()=>{path('M0 0 Q-1 -27 19 -40 Q23 -14 0 0',shade(9,-20,18,26,'#fff9e7','#c8bba6','#75637a'),'#827771',.65);line(2,-4,17,-35,'#8d7c74',.65)},j*.22)
}
function pig(x,y,s=1,f=1,form=0,walk=false,mood=''){
 const tick=Math.floor(T*12),j=walk?[0,1,1,2,2,0][tick%6]:0
 const b=walk?[0,1,4,9,6,2][tick%6]:1.2*swing(tick/19)
 at(x,y-b*s,s,()=>{
 if(form===2)glow(0,-45,103,'#ffdf9787')
 puppet(form===2?3:j,0,0,form===2?119:105,1,mood==='ouch'?-.14:mood==='spit'?.10:walk?.036*swing(tick/6):0)
 if(form===1)at(-7,-34,.87,wing,-.3+.43*swing(tick/7),-1)
 },0,f)
}
function bird(x,y,s=1,f=1){puppet(4,x,y,54*s,f,.07*swing(Math.floor(T*9)/11))}
function vendor(x,y,s=1,spit=false){puppet(8,x,y,95*s,mode==='battle'&&battle.enemy>battle.x?-1:1,spit?-.16:.025*swing(T*.93))}
function neighbor(i,x,y,s=1){
 if(!i)return bird(x,y,s)
 if(i===4)return vendor(x,y,s)
 puppet(i+4,x,y,[0,87,63,76][i]*s,(mode==='walk'||mode==='talk')&&hero.x<x?-1:1,.027*swing(Math.floor(T*11)/13+i))
}
function haze(){
 const v=g.createRadialGradient(W*.5,H*.48,0,W*.5,H*.48,Math.hypot(W,H)*.56)
 v.addColorStop(0,'#060d1800');v.addColorStop(.58,'#04081718');v.addColorStop(1,'#030511da')
 g.fillStyle=v;g.fillRect(0,0,W,H)
 for(let j=1;j<34;j++){
 let x=((j*.618+T*.009)%1)*W,y=((j*.327+T*.018)%1)*H+16*swing(j*.23+T*.09)
 if(j%6===0)at(x,y,.75,()=>oval(0,0,6,2,'#b66b35bc',null),T+j)
 else{glow(x,y,8,'#ffc27066');oval(x,y,1.3,1.3,'#ffe5a2bc',null)}
 }
}
function coverArt(im,cx,cy,z=1,ax=.5,ay=.5){
 const k=Math.max(W/im.width,H/im.height)*z,w=im.width*k,h=im.height*k
 g.drawImage(im,clamp(W*ax-cx*w,W-w,0),clamp(H*ay-cy*h,H-h,0),w,h)
}
function nightScene(dark=.32){
 coverArt(sheets.night,.64,.51,1.015,.54)
 g.fillStyle='rgba(3,9,22,'+dark+')';g.fillRect(0,0,W,H);haze()
}
function trialScene(){
 const n=village[step],k=Math.max(W/580,H/520)
 coverArt(sheets.hill,(step===1?166:n.x)/1536,n.y/1088,k/Math.max(W/1536,H/1024))
 g.fillStyle='#050c1c89';g.fillRect(0,0,W,H);haze()
}
function titleArt(end=false){
 let wide=W>H*1.1,x=wide?W*.31:W*.5,s=Math.min(W/(wide?860:500),H/660),y=H*(wide?.735:.715)
 coverArt(sheets.night,wide?.53:.605,.52,1.015+.008*swing(T*.045))
 let fade=g.createLinearGradient(0,0,wide?W:0,wide?0:H)
 fade.addColorStop(0,'#05091999');fade.addColorStop(.48,'#060a1c29');fade.addColorStop(1,wide?'#05102020':'#070b1beb')
 g.fillStyle=fade;g.fillRect(0,0,W,H);haze()
 let px=wide?W*.53:W*.46
 if(mode==='talk'){
   const low=H<=500,compact=!low&&W<=610
   const reserved=low?148:compact?Math.max(258,H*.34):Math.min(270,H*.34)
   y=Math.max(H*.43,Math.min(y,H-reserved))
   px=compact?W*.56:W*.55
   s=Math.min(s,(y-20)/231)
 }
 shadow(px,y+7,120*s);pig(px,y-(end?18*swing(T*.4):0),s*(end?2.36:2.62),1,end?2:0,false)
 bird(px-149*s,y-6*s,1.21*s)
 if(mode==='title'||mode==='finish'){
 at(x,H*(wide?.335:.268),s,()=>{
 g.shadowColor='#02030b';g.shadowBlur=13;g.shadowOffsetY=4
 if(end)label(0,-4,'우리 같이 날자',45,milk,'serif')
 else{
 g.letterSpacing='6px';label(0,-79,"LET’S GO",26,'#edc18b','Georgia');g.letterSpacing='0px'
 let grad=g.createLinearGradient(0,-42,0,62);grad.addColorStop(0,'#fffae9');grad.addColorStop(1,'#c08c54')
 label(0,0,'Piggy',131,grad,'Georgia')
 for(let d of [-1,1]){line(d*106,-80,d*172,-80,'#d6a870',1);star(d*179,-80,4,'#d6a870')}
 }
 })
 }
}
function timber(x,y,w,h){
 let fill=g.createLinearGradient(0,y,0,y+h);fill.addColorStop(0,'#af7953');fill.addColorStop(.28,'#563724');fill.addColorStop(1,'#211721')
 box(x,y,w,h,3,fill,'#120f18');line(x,y,x+w,y,'#ffd597',2)
 for(let i=8;i<w;i+=45){line(x+i,y+2,x+i+2,y+h-1,'#261d25',2);oval(x+i+7,y+h*.46,1.6,1.6,'#cbae80',null)}
}
