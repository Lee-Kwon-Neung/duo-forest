// Little ink actors. Positions are drawn in a 200 x 200 sketchbook.
const ink='#25212c',paper='#fffcf4',lemon='#ffe28a',pink='#ffb8c3',mint='#a2e4cc',sky='#a4d5fc'
function sketch(who,stage,frame){
 const c=document.createElement('canvas');c.width=c.height=400
 const g=c.getContext('2d');g.scale(2,2);g.lineCap=g.lineJoin='round'
 let seed=361+frame*11+stage
 function rnd(){return (seed=seed*16807%2147483647)/2147483647}
 function path(s,fill=null,width=3.2){
 const d=new Path2D(s.replace(/-?\d+(?:\.\d+)?/g,n=>String(+n+(rnd()-.5)*1.45)))
 if(fill){
 const grad=g.createLinearGradient(-22,-48,30,64)
 grad.addColorStop(0,fill===lemon||fill==='#fff2c9'?'#ffdf71':fill)
 grad.addColorStop(.62,fill===lemon||fill==='#fff2c9'?'#ffb840':fill)
 grad.addColorStop(1,fill===paper?'#f1dbbd':fill===lemon||fill==='#fff2c9'?'#e97d35':fill)
 g.fillStyle=grad;g.fill(d)}
 g.lineWidth=width;g.strokeStyle=ink;g.stroke(d)
 g.save();g.translate(.8,-.55);g.lineWidth=width*.46;g.globalAlpha=.55;g.stroke(new Path2D(s));g.restore()
 }
 function oval(x,y,a,b,col=paper,w=3,angle=0){
 g.beginPath();g.ellipse(x,y,a,b,angle,0,Math.PI*2);g.fillStyle=col;g.fill()
 if(w){g.strokeStyle=ink;g.lineWidth=w;g.stroke()}
 }
 function group(x,y,k,r,draw){g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);draw();g.restore()}
 const gait=frame>=10&&frame<18,attack=frame>=18
 const phase=gait?(frame-10)*Math.PI/4:0,recoil=attack?[-.45,.2,1,.75,.27,.04][frame-18]:0
 const step=gait?Math.sin(phase):[0,1,0,-1][frame%4],blink=frame===4,hit=frame===5||recoil>.5
 if(gait||attack){g.translate(100+step*(who?1:3)+recoil*4,140-(who?Math.max(0,step)*7:Math.abs(step)*3));g.rotate(recoil*(who?.06:-.11));g.translate(-100,-140)}
 function puff(x,y,k,face=false){
 group(x,y,k,step*.08,()=>{
 path('M-16 17 Q-33 14 -22 1 Q-32 -16 -14 -16 Q-8 -34 6 -19 Q25 -24 21 -7 Q38 6 20 13 Q22 26 5 21 Q-7 32 -16 17Z',paper)
 if(face){oval(-6,-4,1.5,2,ink);oval(4,-4,1.5,2,ink);path('M-2 0L-6 10L0 11Z',ink,1.7)}
 })
 }
 function sunglasses(k){
 if(frame===6){path('M-32 -18L-10 4M-30 4L-10 -18M10 -18L32 4M10 4L32 -18',null,5);return}
 if(frame===7){path('M-35 -1Q-20 -27 -9 -1M9 -1Q23 -27 35 -1',null,5);return}
 if(frame===8||hit)path('M-38 -30L-7 -20M39 -30L6 -20',null,4)
 if(blink){path('M-34 -6 L-7 -2 L7 -3 L33 -8',null,6);return}
 for(let side of [-1,1]){
 const x=side*18
 oval(x,-5,14,k?23:16,ink,3,-.15)
 oval(x+6,-7,4,k?17:11,paper,0,-.14);oval(x-4,-12,3,3,'#bae4ff',0);oval(x-6,-6,1.4,1.4,paper,0)
 path('M'+(x-9)+' -13 l3 16 m1 -17 l2 12',null,1.6)
 }
 path('M-9 -8 Q0 -12 8 -6',null,4)
 }
 function lionFace(mode){
 if(mode===3){
 path('M-63 40 Q-87 31 -73 13 Q-95 4 -74 -14 Q-92 -31 -64 -37 Q-68 -61 -34 -53 Q-27 -67 -2 -56 Q24 -70 38 -56 Q73 -62 72 -37 Q97 -30 76 -8 Q95 10 73 17 Q88 43 58 47 Q47 66 24 53 Q8 74 -14 55 Q-44 67 -48 50 Q-72 58 -63 40Z',lemon,4)
 path('M-59 -38L59 -43L62 40L-57 39Z',paper,4)
 }else{
 if(mode===2){path('M-8 -63L-23 -98L-19 -99L-2 -62L16 -104L20 -102L4 -62',null,2.8)}
 path('M-72 21 Q-88 13 -80 -2 Q-90 -14 -78 -20 Q-88 -37 -65 -40 Q-62 -56 -45 -54 Q-32 -70 -15 -65 Q-4 -79 11 -67 Q32 -79 45 -64 Q67 -65 69 -46 Q88 -37 80 -19 Q94 -5 82 10 Q93 28 77 32 Q78 51 55 53 Q49 70 24 64 Q8 78 -8 67 Q-28 78 -41 63 Q-60 68 -67 52 Q-90 48 -72 21Z',mode===0?'#fff2c9':lemon,3.8)
 if(mode===2)path('M-65 -47Q-18 -51 63 -48L68 47L-66 53Z',paper)
 path('M-42 -35 Q-47 -59 -24 -48 M15 -45 Q30 -61 38 -37',paper)
 path('M-12 -42 Q19 -57 46 -26 Q70 6 46 36 Q23 58 -13 52 Q-63 44 -57 5 Q-56 -26 -37 -38 Q-23 -46 -12 -42Z',paper,3.4)
 }
 for(let k of [-1,1]){oval(35*k,13,9,5,"#fa98849e",0);oval(38*k,12,2,1.6,paper,0)};sunglasses(mode>=2)
 oval(0,13,5,3,ink)
 if(frame===7||frame===8||hit){path('M-13 21Q0 24 14 20Q4 48 -13 21Z',pink);oval(-35,17,8,4,pink,0);oval(35,17,8,4,pink,0)}
 else path('M0 15L1 24L-18 '+(mode===3?38:47)+' M1 24L23 '+(mode===3?38:45))
 }
 function feet(x,y,k){
 for(let d of [-1,1])group(x+9*d+(gait?d*step*5:0),y-(gait?Math.max(0,who?step:step*d)*8:0),k,(frame===8?.86:frame===9?-.65:step*(who?.63:.53))*d,()=>path('M-7 -9L-5 10Q2 24 6 9L7 -9Z',paper))
 }
 if(who===0){
 if(stage===3){
 path('M64 174 L167 165L178 188L55 194Z',lemon,2.6)
 for(let j=0;j<6;j++)oval(74+16*j,181-j,4,2,j%2?ink:paper,1.5)
 feet(116,165,.69)
 path('M94 136Q115 112 136 132Q157 159 123 162Q88 166 94 136Z',paper)
 path('M100 136Q81 154 79 132L69 126 M136 131L149 147L140 155 M108 127L70 74 M124 126L151 83',null,3.4)
 path('M80 139L25 100',null,3);puff(23,100,.75)
 group(61,53+step*4,.635,-.25+step*.12,()=>lionFace(3))
 group(150,72-step*4,.55,.24-step*.14,()=>lionFace(3))
 }else{
 feet(101,171,.8)
 path('M85 140L74 154L86 161M119 143L129 155L125 161')
 oval(102,148,stage?24:16,stage?21:20)
 if(stage===1)path('M78 140L49 149L72 169Z M70 145L72 162L57 151L70 156L64 148',lemon)
 if(stage===2){group(72,155,.9,hit?-1:-.3,()=>{path('M-6 -17L6 -17L6 15L-6 15Z',paper);for(let i=0;i<4;i++)oval(0,i*7-11,2,1,ink,1)})}
 path('M82 137L56 '+(146+step*10-recoil*9)+'L65 155L50 163L94 145Z','#f54f40',2.5);path('M82 135Q102 142 121 133L118 143Q99 151 82 143Z','#ed4f43',2.3);group(100,stage===2?89:78+step*2,stage===2?.78:.94,step*.04+(hit?-.13:0),()=>lionFace(stage))
 }
 }else{
 const last=stage===3, big=stage>=2
 if(last){g.translate(12,27);g.scale(.86,.86)}
 feet(95,172,big?.95:.72)
 path('M74 131L58 145L76 151M115 128L134 145L148 129')
 if(big){
 path('M79 119L110 119L131 162Q127 171 118 166Q111 174 103 168Q96 176 89 169Q72 176 62 164Z',stage===3?'#ffe1e8':paper)
 path('M66 157Q97 162 127 154M77 126Q80 138 87 130Q91 140 99 130Q110 140 113 127',null,2.3)
 }else path('M79 119L109 120L114 159L76 160Z',paper)
 if(stage>0)group(130,143,1,attack?.84*recoil:hit?.52:step*.12,()=>{
 path(last?'M-78 41L31 -54L36 -51L-77 46Z':'M-6 5L37 -39',last?paper:null)
 puff(39,last?-60:-43,big?.96:.78,stage===2)
 })
 if(!last)path('M92 131L73 119L72 143L93 135L114 145L114 119Z','#56c9b8',2.7);group(92,stage===0?85:94,stage===0?.89:.88,step*.04,()=>{
 const h=[-64,-90,-97,-100][stage]+step*6+recoil*11
 path('M-54 37L-61 '+h+'Q-49 '+(h-6)+' -32 '+h+'L-29 -34L25 -37L31 '+h+'L55 '+h+'L52 35L-54 37Z',paper,3.6)
 for(let d of [-1,1]){
 let x=d*43
 path('M'+(x-8)+' -35 L'+(x-10)+' '+(h+4)+' L'+(x+5)+' '+(h+3)+' L'+(x+6)+' -36Z',pink,2)
 path('M'+(x-6)+' -37 L'+(x-8)+' '+(h+4)+' M'+(x-3)+' -36 L'+(x-4)+' '+(h+4),null,2.3)
 if(last)puff(x,h+2,.82)
 }
 if(frame===6)path('M-29 -15L-10 -6L-27 2M21 -15L5 -6L22 2')
 else if(frame===7)path('M-29 -5Q-20 -22 -11 -5M4 -6Q12 -23 22 -5')
 else if(blink)path('M-26 -9L-14 -9 M8 -9L19 -9')
 else{oval(-19,-8,3,3.3,ink);oval(12,-9,2.8,3,ink)}
 if(hit||frame===8)path('M-30 -20L-11 -14M22 -22L4 -14')
 oval(-36,5,9,4,"#fd97a7ad",0);oval(31,5,9,4,"#fd97a7ad",0);oval(-4,6,4,2.5)
 if(hit||frame===7||frame===8){path('M-16 15Q-4 18 9 15Q-3 43 -16 15Z',pink);oval(-34,5,7,4,pink,0);oval(29,5,7,4,pink,0)}
 else path('M-4 9L-4 20L-18 36M-4 20L16 35')
 if(last)path('M-27 -16l-4 -7 M-20 -17l-1 -6 M9 -17l-3 -7 M16 -16l-1 -7 M-43 11L-28 12 M21 10L39 8')
 })
 if(last){
 path('M94 130L76 121L74 142L93 132L109 144L113 122Z',pink)
 group(165,165,.78,step*.07,()=>{path('M-2 -5L-20 -31L-23 7L-6 4L-7 20L3 12L10 19L9 2L26 7L27 -26Z',paper);oval(-9,-6,2,2,ink);oval(9,-5,2,2,ink);path('M-2 -2L0 6L-7 10 M1 6L8 11 M9 8Q25 21 31 8')})
 }
 }
 return inkFinish(c,5)
}
const drawings=[0,1].map(i=>[0,1,2,3].map(s=>Array.from({length:24},(_,i)=>i).map(f=>sketch(i,s,f))))

