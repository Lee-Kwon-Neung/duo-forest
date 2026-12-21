const $=id=>document.getElementById(id)
function sprite(c,i,l=1){
let ctx=c.getContext('2d'),ink='#30243d',w='#fff9dd'
function r(x,y,a,b,col){ctx.fillStyle=col;ctx.fillRect(x,y,a,b)}
function oval(x,y,a,b,col){for(let j=-b;j<=b;j++){let h=Math.round(a*Math.sqrt(1-j*j/b/b));r(x-h,y+j,h*2+1,1,col)}}
function ball(x,y,a,b,col){oval(x,y,a+1,b+1,ink);oval(x,y,a,b,col)}
function heart(x,y){['.xx..xx.','xxxxxxxx','xxxxxxxx','.xxxxxx.','..xxxx..','...xx...'].forEach((s,j)=>[...s].forEach((k,h)=>{if(k=='x')r(x+h,y+j,1,1,'#f15370')}))}
if(i==9){heart(2,3);return}
if(i>=3){
ctx.scale(2,2)
if(i==3){ball(7,9,5,4,'#fa5964');r(7,2,1,4,ink);r(8,2,4,2,'#569c50');r(4,7,2,2,w)}
if(i==4){ball(8,8,6,6,'#ff9c46');oval(8,8,3,5,'#ffe077');r(2,7,13,2,ink);r(7,2,2,13,ink)}
if(i==5){ball(8,8,6,6,'#a597fa');oval(10,6,4,4,w);r(11,3,2,2,'#ffcd46')}
if(i==6){r(2,7,12,3,ink);for(let x of [1,11]){r(x,3,4,11,ink);r(x+1,4,2,9,'#9088db')}}
if(i==7){for(let j=0;j<10;j++){r(2+j,11-j,4,3,ink);r(3+j,11-j,2,2,w)}r(2,9,2,3,'#ed604f');r(6,13,3,2,'#ed604f')}
return}
if(i==1){ctx.translate(40,0);ctx.scale(-1,1)}
let a=['#ff8346','#6dd9ef','#ad85fa'][i],d=['#cc4941','#4478cc','#6a51b3'][i],t=['#ffcc60','#c6ffff','#fb8bc5'][i]
if(l>=3){for(let x of [0,29]){ball(x+5,24,4,7,t);r(x+3,21,4,6,w)}}
if(i==0){ball(8,28,6,5,d);ball(5,24,4,5,a);oval(5,22,3,3,w)}
if(i==1)ball(6,29,4,4,w)
ball(20,29,9,7,d);oval(20,28,8,6,a);oval(21,31,5,4,w)
for(let x of [14,26]){ball(x,35,4,2,d);r(x-2,34,5,2,a);ball(x+(x==14?-2:2),28,2,3,a)}
if(i==0){for(let x of [11,30]){ball(x,13,4,5,d);oval(x,13,2,3,t)}
r(19,6,2,5,ink);ball(16,6,4,2,'#71c456');ball(23,4,3,2,'#98e258')}
if(i==1){for(let x of [14,26]){ball(x,9,3,7,a);oval(x,9,1,5,'#fb9ebc')}ball(9,14,4,3,d)}
if(i==2){ball(11,12,4,6,d);ball(31,12,4,6,d)}
ball(21,19,12,9,d);oval(21,18,11,8,a);oval(21,23,9,4,i==2?'#8457bc':w)
for(let x of [16,27]){r(x-1,17,3,5,ink);r(x,17,1,2,'white');r(x-3+(x>20?3:0),22,3,2,'#ff8988')}
r(20,22,3,1,ink);r(21,23,1,1,ink);r(19,24,2,1,ink);r(22,24,2,1,ink)
if(i==1){oval(21,14,2,2,w);oval(22,13,1,1,a)}
if(i==2){r(14,16,4,1,ink);r(25,16,4,1,ink);r(20,23,4,3,ink);r(21,25,2,1,'pink')}
if(l>=2){r(14,27,13,2,d);r(19,27,4,3,'#ffe258');r(20,28,2,1,w)}
if(l>=4){r(16,8,10,4,ink);for(let j=0;j<3;j++)r(17+3*j,6,2,5,'gold');r(17,9,8,2,'gold')}
}
sprite($('logo'),9)
function landscape(){
let c=$('bg'),g=c.getContext('2d'),seed=720
let rnd=n=>Math.floor((seed=seed*16807%2147483647)/2147483647*n)
let rect=(x,y,w,h,col)=>{g.fillStyle=col;g.fillRect(Math.floor(x),Math.floor(y),w,h)}
function blob(x,y,a,b,col){for(let j=-b;j<=b;j+=2){let h=Math.round(a*Math.sqrt(1-j*j/b/b));rect(x-h,y+j,h*2,2,col)}}
let sky=g.createLinearGradient(0,0,0,120);sky.addColorStop(0,'#63bcfa');sky.addColorStop(1,'#e7fcfb');rect(0,0,480,186,sky)
blob(320,39,21,21,'#fff9cc');blob(320,39,17,17,'#ffe481')
for(let [x,y,s] of [[0,46,2],[100,65,1],[203,44,1],[362,63,2],[453,30,1],[253,74,1]]){
for(let j of [5,0]){let col=j?'#d0eeff':'#ffffef';for(let k of [-2,-1,0,1,2])blob(x+12*k*s,y+j-4*(2-Math.abs(k))*s,14*s,(k?8:12)*s,col);rect(x-43*s,y+j+5*s,86*s,3,col)}}
for(let k=0;k<2;k++)for(let x=0;x<480;x+=2){let y=Math.round(88+k*17+13*Math.sin(x/30+k)+8*Math.cos(x/14)+rnd(3));rect(x,y,2,130-y,k?'#67bac1':'#98d2e7');if(k)rect(x,y,2,4,'#7acfc1')}
rect(0,117,480,26,'#62cbea')
for(let j=0;j<98;j++)rect(rnd(480),117+rnd(25),4+rnd(18),1,'#b9f9fa')
function bush(x,y,s){blob(x,y,s,s,'#307c68');blob(x,y-3,s-1,s-2,'#51ac68');blob(x-2,y-s+3,s-4,4,'#96d75a')}
for(let x=0;x<480;x+=8)if(Math.abs(x-240)>72)bush(x,137,8+rnd(12))
rect(0,138,480,48,'#8ed452');rect(0,139,480,7,'#bbec68');rect(0,168,480,18,'#75c353')
for(let j=0;j<600;j++){let x=rnd(480),y=139+rnd(47);rect(x,y,2+rnd(6),1,['#a8e857','#6dbd4e','#ceef70'][rnd(3)])}
function tree(x,y){rect(x-9,y-66,18,67,'#68434b');rect(x-6,y-60,8,60,'#ad6548');rect(x-3,y-54,3,50,'#d58a53')
for(let k=0;k<3;k++)for(let j=-2+k;j<=2-k;j++){let a=x+j*15,b=y-58-k*14+rnd(6);bush(a,b,21);for(let n=0;n<6;n++)rect(a+rnd(26)-13,b-rnd(14),4,3,'#caed6c');if(j%2){blob(a,b+5,3,3,'#ff634e');rect(a-1,b+3,2,2,'#ffef9c')}}}
tree(37,144);tree(452,144)
for(let x of [2,21,52,465,437,478])bush(x,153,15+rnd(9))
for(let j=0;j<60;j++){let x=rnd(480),y=144+rnd(42);if(x>102&&x<378&&y<171)continue;rect(x,y,1,5,'#398d51');rect(x-2,y+2,2,2,'#398d51');blob(x,y-1,3,2,['#fffceb','#ff91ad','#ffe465'][rnd(3)]);rect(x-1,y,2,2,'#ff993c')}
for(let [x,y] of [[132,38],[148,31],[154,44],[279,59]]){rect(x,y,3,1,'#436698');rect(x+3,y+1,2,1,'#436698');rect(x+5,y,3,1,'#436698')}
}
landscape()
