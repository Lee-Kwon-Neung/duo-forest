// Character rig. All coordinates are in the same 200 x 224 portrait frame.
function portrait(canvas,who,age){
 canvas.width=600;canvas.height=672
 const g=canvas.getContext('2d');g.scale(3,3);person(g,who,age)
}
function person(g,f,a){
 const baby=a===1,kid=a===2,teen=a===3,wedding=a===5
 const ink='#332536',skin='#ffdbbf',hair=f?'#3c2b32':'#272433',white='#fffdf8',navy='#29304a',rose='#ef7381'
 function paint(fill,line=ink,w=3){g.lineCap='round';g.lineJoin='round';if(fill){g.fillStyle=fill;g.fill()}if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke()}}
 function e(x,y,rx,ry,fill,line=ink,w=3,rot=0){g.beginPath();g.ellipse(x,y,rx,ry,rot,0,7);paint(fill,line,w)}
 function p(d,fill,line=ink,w=3){const path=new Path2D(d);g.beginPath();g.lineJoin='round';g.lineCap='round';if(fill){g.fillStyle=fill;g.fill(path)}if(line){g.strokeStyle=line;g.lineWidth=w;g.stroke(path)}}
 function dot(x,y,r,col){e(x,y,r,r,col,null)}
 function flower(x,y,r,col){for(let j=0;j<5;j++)dot(x+r*Math.cos(j*1.257),y+r*Math.sin(j*1.257),r*.85,col);dot(x,y,r*.62,'#f9c360')}
 g.save();g.translate(100,213)
 const h=[0,55,75,89,99,99][a]-(f&&a>=4?6:0)
 const top=-h,shirt=baby?(f?'#ffabbf':'#9ed6f9'):kid?(f?'#ffce64':'#5cbbb1'):teen?navy:wedding?(f?white:'#24273b'):(f?'#ff998e':'#8496cb')
 g.save();g.scale(1,h/100)
 if(kid){e(0,-63,47,34,'#ec8053')}
 if(wedding&&f)p('M-37 -114 Q-60 -65 -76 -19 Q-58 -8 -35 -18 L35 -18 Q60 -8 76 -19 Q60 -65 37 -114Z','#fff9fcdd','#bbabbc',2)
 for(let d of [-1,1]){
  g.save();g.scale(d,1)
  if(!baby){
   p('M3 -48 L28 -46 L25 -8 L7 -8Z',f?skin:wedding?navy:'#455578')
   if(f&&!wedding)p('M7 -20 L26 -20 L25 -9 L7 -9Z',white)
   e(18,-6,14,7,teen||wedding?ink:white)
   p('M10 -7 L20 -7',null,'#ad8a89',2)
  }
  e(35,-64,11,26,wedding&&f?skin:shirt,ink,3,-.32);e(41,-42,9,10,skin)
  g.restore()
 }
 p('M-26 -99 Q-37 -78 -32 -42 Q0 -34 32 -42 Q37 -78 26 -99Z',shirt)
 if(f&&!baby){
 p(wedding?'M-26 -79 Q-38 -40 -59 -9 Q0 10 59 -9 Q38 -40 26 -79Z':'M-28 -60 L-40 -30 Q0 -22 40 -30 L28 -60Z',wedding?white:teen? '#50516e':kid?'#c65262':'#ffedce')
 if(wedding){p('M-20 -53 L-32 -10 M16 -51 L31 -9 M0 -43 L2 -6',null,'#e3deec',4);p('M-26 -72 Q0 -66 26 -72',null,'#dbcedb',5)}
 else p('M-18 -49 L-22 -33 M15 -49 L20 -33',null,teen?'#30304e':'#bf7873',2)
 }
 if(teen||wedding&&!f){p('M-20 -94 L0 -48 L20 -94Z',white);p('M-6 -84 L6 -84 L3 -74 L7 -60 L0 -50 L-7 -60 L-3 -74Z',teen?rose:ink);dot(21,-59,2,'#ffc976')}
 if(kid||a===4){p('M-18 -90 Q0 -48 18 -90',null,white,6);if(kid){p('M-26 -90 L-25 -53 M26 -90 L25 -53',null,'#834239',6);dot(-25,-58,3,'#ffdb69')}else p('M-17 -58 Q0 -51 17 -58',null,white,3)}
 if(baby){e(0,-63,22,25,white);dot(0,-55,8,rose);for(let d of [-1,1])e(d*27,-18,18,21,shirt)}
 g.restore()
 if(baby){for(let d of [-1,1])e(d*27,-11,14,13,skin)}
 g.save();g.translate(0,top-36);g.scale(baby?1.07:kid?1.01:.95,baby?1.07:kid?1.01:.95)
 if(f&&!baby){
 p('M-52 41 Q-82 36 -70 9 Q-70 -61 -10 -62 Q59 -72 66 -9 Q82 24 63 39 Q53 54 30 43 L-32 43 Q-45 51 -52 41Z',hair)
 for(let d of [-1,1]){e(d*55,22,15,21,hair,null);p('M'+(d*61)+' 4 q'+(d*12)+' 20 -3 29',null,'#67464a',3)}
 if(kid)for(let d of [-1,1]){e(d*55,-34,20,20,hair);dot(d*50,-20,6,rose)}
 }
 for(let d of [-1,1])e(d*53,10,10,12,skin)
 p('M-55 -5 Q-57 -55 0 -55 Q57 -55 55 -5 L54 13 Q53 49 0 50 Q-53 49 -54 13Z',skin)
 if(baby){
 p('M-54 -4 Q-58 -56 -4 -58 Q56 -57 55 -3 Q42 -24 20 -30 Q27 -19 16 -13 Q12 -28 -4 -28 Q-42 -28 -54 -4Z',hair)
 p('M-14 -48 Q3 -82 19 -60 Q24 -52 10 -54',hair)
 }else if(f){
 p('M-58 19 Q-78 -61 -8 -63 Q66 -65 58 20 Q42 9 41 -25 L35 -8 L23 -10 L22 -30 L16 -10 L0 -10 L-6 -32 L-8 -10 L-22 -9 L-26 -30 L-34 -8 L-42 -8 L-42 -22 Q-45 13 -58 19Z',hair)
 p('M-45 -33 Q-34 -49 -13 -50 M-21 -37 L-20 -30 M-7 -39 L-6 -32 M8 -38 L10 -31',null,'#785456',4)
 }else{
 p('M-54 15 Q-82 -39 -32 -58 Q-10 -68 1 -56 Q22 -69 47 -47 Q76 -17 54 15 L45 -7 Q13 -12 7 -48 Q-2 -34 2 -14 Q-12 -24 -6 -43 Q-18 -11 -46 -8Z',hair)
 p('M-48 -25 Q-40 -45 -19 -48 M17 -48 Q23 -29 37 -24',null,'#50485a',5)
 }
 if(f&&(baby||kid||wedding)){flower(-47,-25,8,wedding?white:rose);flower(-55,-11,5,'#ffbad5')}
 for(let d of [-1,1]){
 let x=d*22
 e(d*37,23,10,5,'#f79a94',null)
 p('M'+(x-8)+' 0 q8 -5 15 0',null,hair,2.5)
 e(x,13,5.7,8.4,ink,null);dot(x-1.6,10,2.2,white)
 if(f)p('M'+x+' 6 l'+(d*7)+' -2',null,ink,2.5)
 if(!f&&!baby)e(x,13,18,16,'#ffffff12','#433b49',2.3)
 }
 if(!f&&!baby)p('M-4 12 Q0 9 4 12 M-40 10 L-54 6 M40 10 L54 6',null,ink,2.5)
 if(f||baby)p('M-10 28 Q0 31 10 28 Q1 45 -10 28Z',white,ink,2.2)
 else p('M-9 29 Q0 36 10 28',null,ink,2.7)
 g.restore()
 if(f&&wedding){
 p('M-26 -58 L-11 -19 M1 -61 L-11 -19',null,'#629065',6)
 for(let j=0;j<12;j++)flower(-17+Math.cos(j*2.4)*Math.sqrt(j)*8,-54+Math.sin(j*2.4)*Math.sqrt(j)*6,5+j%2,['#ffb6c4','#e3c2f6','#ffedc4','#fff8f4'][j%4])
 e(-8,-29,10,7,skin,ink,2)
 }
 g.restore()
}
// Little ink actors. Positions are drawn in a 200 x 200 sketchbook.
const ink='#25212c',paper='#fffcf4',lemon='#ffe28a',pink='#ffb8c3',mint='#a2e4cc',sky='#a4d5fc'
function sketch(who,stage,frame){
 const c=document.createElement('canvas');c.width=c.height=540
 const g=c.getContext('2d');g.scale(2.7,2.7);g.lineCap=g.lineJoin='round'
 let seed=361+frame*11+stage
 function rnd(){return (seed=seed*16807%2147483647)/2147483647}
 function path(s,fill=null,width=3.2){
 const d=new Path2D(s.replace(/-?\d+(?:\.\d+)?/g,n=>String(+n+(rnd()-.5)*1.45)))
 if(fill){g.fillStyle=fill;g.fill(d)}
 g.lineWidth=width;g.strokeStyle=ink;g.stroke(d)
 g.save();g.translate(.8,-.55);g.lineWidth=width*.46;g.globalAlpha=.55;g.stroke(new Path2D(s));g.restore()
 }
 function oval(x,y,a,b,col=paper,w=3,angle=0){
 g.beginPath();g.ellipse(x,y,a,b,angle,0,Math.PI*2);g.fillStyle=col;g.fill()
 if(w){g.strokeStyle=ink;g.lineWidth=w;g.stroke()}
 }
 function group(x,y,k,r,draw){g.save();g.translate(x,y);g.rotate(r);g.scale(k,k);draw();g.restore()}
 const step=[0,1,0,-1][frame%4],blink=frame===4,hit=frame===5
 function puff(x,y,k,face=false){
 group(x,y,k,step*.08,()=>{
 path('M-16 17 Q-33 14 -22 1 Q-32 -16 -14 -16 Q-8 -34 6 -19 Q25 -24 21 -7 Q38 6 20 13 Q22 26 5 21 Q-7 32 -16 17Z',paper)
 if(face){oval(-6,-4,1.5,2,ink);oval(4,-4,1.5,2,ink);path('M-2 0L-6 10L0 11Z',ink,1.7)}
 })
 }
 function sunglasses(k){
 if(blink){path('M-34 -6 L-7 -2 L7 -3 L33 -8',null,6);return}
 for(let side of [-1,1]){
 const x=side*18
 oval(x,-5,14,k?23:16,ink,3,-.15)
 oval(x+6,-7,4,k?17:11,paper,0,-.14)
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
 sunglasses(mode>=2)
 oval(0,13,5,3,ink);path('M0 15L1 24L-18 '+(mode===3?38:47)+' M1 24L23 '+(mode===3?38:45))
 }
 function feet(x,y,k){
 for(let d of [-1,1])group(x+9*d,y,k,step*d*.42,()=>path('M-7 -9L-5 10Q2 24 6 9L7 -9Z',paper))
 }
 if(who===0){
 if(stage===3){
 path('M64 174 L167 165L178 188L55 194Z',lemon,2.6)
 for(let j=0;j<6;j++)oval(74+16*j,181-j,4,2,j%2?ink:paper,1.5)
 feet(116,165,.69)
 path('M94 136Q115 112 136 132Q157 159 123 162Q88 166 94 136Z',paper)
 path('M100 136Q81 154 79 132L69 126 M136 131L149 147L140 155 M108 127L70 74 M124 126L151 83',null,3.4)
 path('M80 139L25 100',null,3);puff(23,100,.75)
 group(61,53,.635,-.25+step*.04,()=>lionFace(3))
 group(150,72,.55,.24-step*.06,()=>lionFace(3))
 }else{
 feet(101,171,.8)
 path('M85 140L74 154L86 161M119 143L129 155L125 161')
 oval(102,148,stage?24:16,stage?21:20)
 if(stage===1)path('M78 140L49 149L72 169Z M70 145L72 162L57 151L70 156L64 148',lemon)
 if(stage===2){group(72,155,.9,hit?-1:-.3,()=>{path('M-6 -17L6 -17L6 15L-6 15Z',paper);for(let i=0;i<4;i++)oval(0,i*7-11,2,1,ink,1)})}
 group(100,stage===2?89:78+step*2,stage===2?.78:.94,step*.04+(hit?-.13:0),()=>lionFace(stage))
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
 if(stage>0)group(130,143,1,hit?.52:step*.05,()=>{
 path(last?'M-78 41L31 -54L36 -51L-77 46Z':'M-6 5L37 -39',last?paper:null)
 puff(39,last?-60:-43,big?.96:.78,stage===2)
 })
 group(92,stage===0?85:94,stage===0?.89:.88,step*.04,()=>{
 const h=[-62,-90,-97,-100][stage]
 path('M-54 37L-61 '+h+'Q-49 '+(h-6)+' -32 '+h+'L-29 -34L25 -37L31 '+h+'L55 '+h+'L52 35L-54 37Z',paper,3.6)
 for(let d of [-1,1]){
 let x=d*43
 path('M'+(x-8)+' -35 L'+(x-10)+' '+(h+4)+' L'+(x+5)+' '+(h+3)+' L'+(x+6)+' -36Z',pink,2)
 path('M'+(x-6)+' -37 L'+(x-8)+' '+(h+4)+' M'+(x-3)+' -36 L'+(x-4)+' '+(h+4),null,2.3)
 if(last)puff(x,h+2,.82)
 }
 if(blink)path('M-26 -9L-14 -9 M8 -9L19 -9')
 else{oval(-19,-8,3,3.3,ink);oval(12,-9,2.8,3,ink)}
 oval(-4,6,4,2.5);path('M-4 9L-4 20L-18 36M-4 20L16 35')
 if(last)path('M-27 -16l-4 -7 M-20 -17l-1 -6 M9 -17l-3 -7 M16 -16l-1 -7 M-43 11L-28 12 M21 10L39 8')
 })
 if(last){
 path('M94 130L76 121L74 142L93 132L109 144L113 122Z',pink)
 group(165,165,.78,step*.07,()=>{path('M-2 -5L-20 -31L-23 7L-6 4L-7 20L3 12L10 19L9 2L26 7L27 -26Z',paper);oval(-9,-6,2,2,ink);oval(9,-5,2,2,ink);path('M-2 -2L0 6L-7 10 M1 6L8 11 M9 8Q25 21 31 8')})
 }
 }
 return c
}
const drawings=[0,1].map(i=>[0,1,2,3].map(s=>[0,1,2,3,4,5].map(f=>sketch(i,s,f))))

