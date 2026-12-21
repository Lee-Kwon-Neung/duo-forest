function cottage(){
 const repeat=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('')
 const group=(x,y,s,st)=>'<g transform="translate('+x+' '+y+') scale('+s+')">'+st+'</g>'
 const r=(x,y,w,h,c,b=3)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+b+'" fill="'+c+'"/>'
 const o=(x,y,w,h,c)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+w+'" ry="'+h+'" fill="'+c+'"/>'
 const p=(d,c)=>'<path d="'+d+'" fill="'+c+'"/>'
 const wood='#af6350',dark='#744044',gold='#f9bf70',cream='#fff2ce',rose='#e78578',leaf='#659574'
 const tree=o(0,0,47,82,'#507e68')+o(-7,-24,40,61,'#68966e')+o(-11,-45,30,36,'#94ae70')+p('M-6 90L-2 -38L3 10L24 -13L4 21L6 90Z','#785246')
 const bloom=repeat(10,i=>group(i*10,Math.sin(i*4)*6,1,o(0,0,6,5,[cream,'#ffa69a','#ffcf63'][i%3])+o(0,0,2,2,'#d17c53')))
 const books=repeat(8,i=>r(i*9,6*Math.sin(i),8,34-6*Math.sin(i),[rose,leaf,'#c18e80',gold,cream,'#7a8589'][i%6],1))
 const win=r(-5,-5,88,80,cream,12)+r(0,0,78,68,'url(#glass)',8)+r(37,0,4,68,cream)+r(0,31,78,4,cream)+p('M-8 0H19Q16 28 5 38L16 69H-8Z M86 0H60Q64 30 74 38L62 69H86Z',rose)+r(-10,-6,98,7,wood)+r(-8,68,94,7,wood)
 const light=r(-1,0,2,22,wood)+o(0,32,46,46,'url(#halo)')+o(0,33,7,8,'#fff9cf')+p('M-19 33Q-15 13 0 15Q14 14 19 33Z',gold)
 const plant=r(-12,-18,24,19,wood)+r(-15,-22,30,6,'#e5946a')+p('M1 -22Q-42 -55 -6 -47Q-9 -80 5 -53Q32 -75 14 -44Q47 -53 3 -22Z',leaf)+o(2,-47,5,20,'#95b568')
 const floor=repeat(17,i=>r(i*18,0,17,30,'#d79563',0))+r(0,0,306,6,'#bd7358',0)+r(0,30,306,8,wood,0)
 const room=(x,y,c,contents)=>group(x,y,1,r(0,0,306,118,c,0)+repeat(15,i=>r(i*21,0,4,117,'#ffffff20',0))+r(0,0,306,12,'#81413522',0)+group(0,118,1,floor)+contents)
 const bed=r(18,55,29,73,wood,10)+r(25,82,167,47,wood)+r(32,75,157,43,'#fff4dd',12)+r(37,66,50,23,'#fffcf1',10)+r(77,75,114,43,rose,10)+repeat(5,i=>o(89+i*21,97,4,4,'#ffdfbe'))+r(83,75,13,43,'#ffb4a0')+r(187,83,11,47,wood)
 const library=r(170,22,112,110,wood)+repeat(2,i=>r(178,29+47*i,96,41,dark)+group(188,35+47*i,1,books))
 const sofa=r(65,65,162,54,'#668e81',14)+r(66,86,163,37,'#578677',6)+r(75,86,144,24,'#94b79a',10)+r(56,77,24,46,'#719d8b',10)+r(212,77,24,46,'#719d8b',10)+r(87,65,33,27,'#ffcf87',7)+r(177,64,29,28,'#ffe8c9',8)
 const kitchen=r(10,70,180,58,'#efad75')+r(5,69,190,8,cream)+repeat(4,i=>r(16+i*43,81,39,42,'#ffe3ac')+o(35+i*43,90,3,3,wood))+r(206,33,74,97,'#ecf0d2',9)+r(206,72,74,3,wood)+r(215,82,4,22,wood)+r(230,46,22,16,rose)+r(20,33,66,6,wood)+repeat(3,i=>r(24+i*20,15,14,18,[gold,rose,leaf][i]))+r(26,52,36,17,rose,8)+r(21,52,46,4,wood)
 return `<svg viewBox="0 0 800 520" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
 <defs><linearGradient id="glass" x2="0" y2="1"><stop stop-color="var(--sky)"/><stop offset="1" stop-color="var(--edge)"/></linearGradient><radialGradient id="halo"><stop stop-color="#fff8a6" stop-opacity=".92"/><stop offset="1" stop-color="#ffda65" stop-opacity="0"/></radialGradient><pattern id="tiles" width="38" height="18" patternUnits="userSpaceOnUse"><path d="M0 0H38Q19 32 0 0" fill="#c85d57" stroke="#a84647" stroke-width="2"/></pattern></defs>
 ${r(0,0,800,520,'url(#glass)')}
 <g class="stars">${repeat(48,i=>group((i*151)%800,10+(i*113)%260,.3+(i%5)/7,p('M0 -7L2 -1L7 0L1 2L0 7L-2 1L-7 0L-1 -1Z','#ffefb2')))}</g>
 ${o(695,83,60,60,'url(#halo)')+o(695,83,29,29,'#ffe3a2')}<circle class="moon" cx="706" cy="73" r="25" fill="var(--sky)"/>
 <g fill="#fff" class="cloud"><path d="M-36 123Q-6 89 22 100Q71 49 107 101Q150 90 177 123Z M684 191Q706 167 740 169Q778 112 828 180V191Z"/></g>
 ${p('M0 244Q85 164 230 278T540 241T800 230V520H0Z','var(--hill)')+p('M0 339Q160 213 399 321T800 280V520H0Z','#497961')+r(0,415,800,110,'#81a574',0)}
 ${group(39,304,1.32,tree)+group(769,307,1.49,tree)+group(715,355,.9,tree)}
 ${repeat(20,i=>o(i*44,426,46,29,i%2?'#659066':'#507f59'))+p('M364 442L450 442L525 520H300Z','#dfbf91')}
 ${o(400,456,356,28,'#406a594d')+r(76,132,648,326,dark,6)+r(71,449,658,14,wood)+r(66,460,668,9,'#8c5241')}
 ${room(88,138,'#ffdeb1',group(112,22,.68,win)+group(237,0,1,light)+bed+group(261,127,.88,plant))}
 ${room(406,138,'#f2c999',group(32,18,.86,win)+library+r(34,83,112,8,wood)+r(39,89,7,42,wood)+r(132,89,7,42,wood)+group(72,83,.45,plant)+group(156,0,1,light))}
 ${room(88,294,'#f4c493',group(102,15,.93,win)+group(34,125,.95,plant)+group(247,0,1,light)+o(144,132,109,13,'#ffdda6')+sofa+r(234,77,60,40,dark)+r(240,83,48,28,'#65788d')+r(228,117,72,9,wood))}
 ${room(406,294,'#ffe2aa',group(99,11,.73,win)+kitchen+group(183,0,1,light))}
 ${r(395,134,10,317,wood)+r(80,290,640,9,wood)+r(588,40,50,77,wood)+r(581,35,64,15,dark)}
 ${p('M49 138L145 52H655L751 138Z','#9b4344')+p('M49 138L145 52H655L751 138Z','url(#tiles)')+r(43,132,714,14,'#893d40',7)+r(139,49,521,9,'#e58970')}
 ${p('M290 137L400 22L510 137Z','#ffe3bc')+p('M272 136L400 9L529 136L511 140L400 36L290 140Z','#a54549')+o(400,91,33,33,wood)+o(400,91,27,27,'#ffcf75')+p('M400 105C355 76 400 67 400 84C402 66 444 77 400 105Z','#fff6db')}
 ${repeat(23,i=>o(73+i*30,142,4,4,i%3?'#ffdd81':'#fff6dd'))}
 ${repeat(10,i=>group((i<5?0:520)+(i%5)*58,468+Math.sin(i*6)*19,.8,bloom))}
 </svg>`
}

