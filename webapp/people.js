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
const classicSprite=sprite
sprite=function(c,i,l=1){if(i===0||i===1)portrait(c,i,l);else classicSprite(c,i,l)}

