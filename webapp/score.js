// Four-bar themes, accompanied by broken chords, a soft bass and a delayed answer.
let beat=0,nextBeat=0,track='',musicOn=localStorage.inkMusic!=='off',bus
const scores={
 meadow:[.182,[60,55,57,53],[76,0,79,81,0,79,76,74,71,0,74,79,0,76,74,0,72,0,76,79,81,0,84,83,81,0,79,76,0,74,72,0]],
 coast:[.199,[53,55,52,57],[81,84,0,88,0,84,79,81,83,0,81,79,74,76,0,0,79,83,0,86,0,83,79,76,81,0,76,72,0,76,79,0]],
 night:[.217,[57,53,60,55],[81,0,0,76,79,0,76,72,77,0,81,0,79,76,0,0,76,0,79,83,84,0,83,79,74,0,79,0,76,74,71,0]],
 duel:[.148,[57,53,55,52],[69,76,79,81,0,76,72,76,77,0,81,84,0,81,79,77,74,79,83,86,0,83,79,74,76,80,83,88,86,83,80,76]],
 storm:[.13,[50,53,55,57],[74,0,77,81,86,81,77,74,72,77,81,84,81,0,77,76,74,79,82,86,0,82,81,79,76,81,85,88,0,85,81,76]],
 final:[.115,[57,53,50,52],[81,81,0,84,88,86,84,81,77,81,84,89,88,0,84,81,74,77,81,86,84,81,77,74,76,80,83,88,92,88,83,80]],
 evolve:[.125,[60,53,55,60],[60,64,67,72,76,79,84,88,81,84,89,93,91,88,84,79,86,88,91,96,0,0,0,0]],
 intro:[.14,[45,41,40],[57,0,57,0,64,69,72,76,77,0,72,69,0,65,64,0,52,0,0,0]],
 clear:[.145,[60,55,60],[72,76,79,84,0,88,84,0,86,83,79,74,79,83,86,91,96,0,0,0]]
}
function note(midi,t,len,vol,type='sine',attack=.012){
 const o=audio.createOscillator(),env=audio.createGain();o.type=type;o.frequency.value=440*2**((midi-69)/12)
 env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(vol,t+attack);env.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(env);env.connect(bus);o.start(t);o.stop(t+len+.02)
}
function synthMusic(){
 if(!audio||audio.state!=='running')return
 const name=soundtrack();heartBeat(name)
 if(track!==name){
 if(bus){let old=bus;old.gain.setTargetAtTime(.0001,audio.currentTime,.043);setTimeout(()=>{old.disconnect();old.chain?.forEach(n=>n.disconnect())},450)}
 track=name;beat=0;nextBeat=audio.currentTime+.012
 bus=audio.createGain();bus.gain.value=.68
 const control=audio.createDynamicsCompressor();control.threshold.value=-18;control.ratio.value=4;control.connect(audio.destination);bus.connect(control)
 const echo=audio.createDelay(),wet=audio.createGain();echo.delayTime.value=.285;wet.gain.value=.16;bus.chain=[control,echo,wet];bus.connect(echo);echo.connect(wet);wet.connect(control)
 }
 if(!name)return
 const [s,roots,line]=scores[name],battle=/^(fight|rage|spell)/.test(name),field=battle||name.startsWith('road')
 nextBeat=Math.max(audio.currentTime,nextBeat)
 while(nextBeat<audio.currentTime+.115){
 if(beat>=line.length){if(['evolve','clear','intro','ultimate'].includes(name))return;beat=0}
 let t=nextBeat,root=roots[Math.floor(beat/8)],mel=line[beat],minor=[50,52,57].includes(root),third=minor?3:4
 if(name==='mirrorSong'){pianoLine(t,s,root,mel);beat++;nextBeat+=s;continue}
 if(name==='deskSong'){rhythm(t,s,root,mel,true);accompany(t,s,root,mel,true)}
 if(field){accompany(t,s,root,mel,battle);arrange(t,s,root,mel,battle,name);beat++;nextBeat+=s;continue}
 rhythm(t,s,root,mel,battle)
 if(mel){
 note(mel,t,s*5,.078,'triangle')
 note(mel+12,t,s*2,.023)
 note(mel,t+1.5*s,s*4,.025)
 }
 if(!(beat%8)){
 for(let d of [0,third,7,12])note(root+d,t,10*s,.035,'sine',.13)
 }
 if(beat%2===0)note(root+[0,7,12,third+12][beat%8/2],t,s*3,.043)
 if(beat%4===0)note(root-12,t,s*5,.083,'triangle')
 if(battle){
 note(root-12+(beat%2?7:0),t,s*.94,.034,'triangle')
 if(beat%4===0)note(35,t,.14,.105)
 if(beat%4===2)note(102,t,.047,.021,'square')
 }
 beat++;nextBeat+=s
 }
}


const motifs=[
 [76,79,81,76,72,74,76,79],[81,84,79,76,74,76,81,83],[76,72,71,69,72,76,79,83],
 [72,67,72,76,74,77,76,71],[79,76,84,83,79,81,76,74],[76,75,71,68,71,75,78,80],
 [84,83,81,79,76,79,83,86],[74,69,70,77,76,74,73,69],[69,72,76,83,81,79,76,71],[76,79,81,84,83,79,76,72]
]
const chords=[[60,55,57,53],[53,55,52,57],[57,53,60,55],[60,52,53,55],[53,60,57,55],[52,47,56,51],[60,55,53,55],[50,46,53,45],[57,52,53,52],[60,55,57,53]]
for(let i=0;i<10;i++){
 const m=motifs[i],reply=m.slice().reverse(),mel=[]
 for(let j=0;j<8;j++)mel.push(m[j],0,j%2?reply[j]:0,m[(j+1)%8])
 scores['road'+i]=[[.178,.192,.224,.149,.157,.145,.207,.154,.225,.182][i],chords[i],mel]
 scores['fight'+i]=[.158-.0049*i,chords[i].map(n=>n-12),m.flatMap((n,j)=>[n,j%2?m[(j+3)%8]:n-12,reply[j],j%3?0:n+12])]
}
scores.tale=[.245,[60,55,57,53],[76,0,0,79,0,0,74,0,71,0,74,0,79,0,0,0,72,0,76,0,81,0,79,0,77,0,76,0,72,0,0,0]]
scores.ultimate=[.105,[48,55,60],[60,67,72,76,79,84,88,91,96,0,91,88,84,79,76,72,84,0,0,0]]
scores.finale=[.218,[60,55,57,53,60,55,53,60],[76,0,79,0,81,0,84,0,83,0,79,76,74,0,0,0,72,0,76,0,79,0,81,0,77,0,76,0,72,0,0,0,84,0,88,0,91,0,88,0,86,0,83,0,79,0,74,76,77,0,81,84,88,0,86,0,84,0,0,0,0,0,0,0]]
function soundtrack(){
 if(!sound||!musicOn||document.hidden)return ''
 if(mode==='mirror'||mode==='run'&&R.shadow)return 'mirrorSong';if(mode==='run'&&R.desk)return 'deskSong';if(mode==='story')return R.won?'finale':'tale'
 if(mode==='ultimate')return 'ultimate'
 if(mode==='morph'||mode==='fusion')return 'evolve'
 if(mode==='arrival')return 'intro'
 if(mode==='victory'||mode==='travel')return 'clear'
 if(mode==='end')return R.won?'finale':''
 if(mode==='run')return (R.boss?(R.boss.ritual>0?'spell':R.boss.awake?'rage':'fight'):'road')+R.zone
 return ''
}
function rhythm(t,s,root,mel,battle){
 if(!beat||beat%8===0){
 note(root-12,t,10*s,.051,'sine',.08)
 note(root+19,t,9*s,.017,'triangle',.17)
 }
 if(mel&&beat%4===0){note(mel+7,t+s*.12,s*4,.014);note(mel-12,t+s*.06,s*4,.029)}
 if((battle||mode==='run'&&R.zone>=3)&&beat%2===1){
 let src=audio.createBufferSource(),buffer=audio.createBuffer(1,Math.floor(audio.sampleRate*.085),audio.sampleRate),a=buffer.getChannelData(0)
 for(let j=0;j<a.length;j++)a[j]=(Math.random()-.5)*Math.exp(-6*j/a.length)*.04
 src.buffer=buffer;src.connect(bus);src.start(t)
 }
 if(battle&&beat%4===0){
 let kick=audio.createOscillator(),amp=audio.createGain()
 kick.frequency.setValueAtTime(135,t);kick.frequency.exponentialRampToValueAtTime(38,t+.11)
 amp.gain.setValueAtTime(.115,t);amp.gain.exponentialRampToValueAtTime(.0001,t+.23)
 kick.connect(amp);amp.connect(bus);kick.start(t);kick.stop(t+.24)
 }
}


// Each verse has a second phrase and a different rhythmic answer.
const ensembles=[
 ['flute',8,0x91,0x44],['marimba',6,0x49,0x24],['bell',6,0x21,0x08],
 ['pluck',8,0x55,0xaa],['box',6,0x25,0x12],['pulse',8,0x49,0x92],
 ['choir',6,0x09,0x22],['drum',8,0xb5,0x44],['glass',8,0x81,0x28],['piano',8,0x49,0x54]
]
for(let z=0;z<10;z++){
 const m=motifs[z],bass=chords[z]
 for(const mood of ['road','fight','rage','spell']){
 const hard=mood==='rage',spell=mood==='spell',fight=mood!=='road',mel=[]
 for(let bar=0;bar<8;bar++){
 const i=bar%4,reply=bar>=4,base=m[(i*2+(reply?3:0))%8]
 const line=spell?[base-12,base,0,base-12,base,0,base,m[7-i]]:
 hard?[base,m[7-i],base-12,m[2+i],base,0,m[3+i],m[i]]:
 fight?[base,0,m[7-i],base-12,m[i],m[4+i],0,reply?base:0]:
 reply?[m[7-i],0,base,m[2+i],0,m[i],0,0]:scores['road'+z][2].slice(i*8,i*8+8)
 mel.push(...line)
 }
 const pace=scores['road'+z][0]
 scores[mood+z]=[spell?.104:hard?.138-z*.003:fight?.158-z*.003:pace,bass.concat([bass[2],bass[3],bass[1],bass[0]]).map(n=>n-(fight?12:0)),mel]
 }
}
function arrange(t,s,root,mel,battle,name){
 const [voice,meter,kicks,off]=ensembles[R.zone],n=beat%meter,b=1<<n
 const urgent=name.startsWith('spell'),high=name.startsWith('rage')
 const type=urgent?'drum':voice,minor=[2,4,9].includes(root%12),third=minor?3:4
 if(mel){
 const key=mel-(high&&beat%4===2?0:battle?12:0)
 if(type==='flute'||type==='choir'){
 note(key,t,s*5,.09,'sine',.065);note(key+12,t+.03,s*4,.02,'triangle',.08)
 if(type==='choir')note(key-12,t,s*7,.05,'triangle',.15)
 }else if(['marimba','bell','glass','box'].includes(type)){
 note(key,t,s*(type==='marimba'?2:6),.094)
 note(key+12,t,s*1.4,.038,'triangle')
 if(type==='glass'||type==='bell')note(key+19,t,s*3,.019)
 if(type==='box')note(key-12,t+.032,s*2.7,.037,'triangle')
 }else if(type==='pulse'){
 note(key-12,t,s*1.1,.023,'square');note(key,t+.035,s*1.5,.044,'triangle')
 }else{
 note(key,t,s*(type==='pluck'?1.7:4),.075,'triangle')
 note(key-12,t,s*4,.041)
 if(type==='piano')note(key+12,t,s*1.4,.016)
 }
 }
 if(beat%8===0)for(const k of [0,third,7,14])note(root+k,t,s*11,.028,'sine',.15)
 if(b&kicks||battle&&n%2===0)note(root-12+(n===0?0:7),t,s*3,.081,'triangle')
 if(b&off)note(root+12+[0,third,7,12][beat%4],t,s*2,.046,'sine')
 if(battle||type==='drum'||type==='pulse'){
 rhythm(t,s,root,0,battle)
 if((high||urgent)&&n%2)note(root+(n%3?12:7),t,s*.9,.045,'triangle')
 if(urgent&&n%4===0)note(35,t,.31,.125,'triangle')
 }
}
