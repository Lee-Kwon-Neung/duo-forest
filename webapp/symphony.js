// Chamber arrangement for the mirror and the final escape.
function extraThemes(){
 scores.mirrorSong=[.26,[57,53,50,52,57,55,53,52],[76,0,72,0,69,0,64,0,65,0,69,72,0,0,0,0,69,0,65,62,0,69,0,72,71,0,68,0,64,0,0,0,81,0,76,72,0,69,0,0,79,0,74,0,71,0,67,0,77,0,72,69,0,65,0,0,71,0,68,0,64,0,0,0]]
 scores.deskSong=[.134,[50,46,53,48,50,46,43,45],[74,77,81,0,86,84,81,77,70,74,77,0,82,0,81,77,72,77,81,84,89,0,84,81,79,76,72,79,84,0,0,0,74,0,77,81,86,89,88,86,82,0,77,74,70,74,77,82,79,0,74,70,67,0,74,79,81,85,88,0,85,81,76,73]]
}
let heartAt=0
function heartBeat(name){
 if(!name||!R||mode!=='run'||R.hp>R.max*.22||audio.currentTime<heartAt||!bus)return
 heartAt=audio.currentTime+.84
 note(38,audio.currentTime+.01,.19,.15);note(35,audio.currentTime+.16,.24,.12)
}
function accompany(t,s,root,mel,battle){
 const intensity=R.mobs.length+(battle?9:0)+(R.combo>10?6:0)
 if(beat%8===0){
 const third=[2,4,9].includes(root%12)?3:4
 for(let k of [0,third,7]){
 note(root+k,t,s*9,.022,'triangle',.16)
 note(root+k+.08,t+.012,s*8,.015,'sine',.12)
 }
 }
 if(intensity>=5&&beat%2===1)note(root+[12,19,24,19][(beat>>1)%4],t,s*1.7,.035,'triangle')
 if(intensity>=9){
 if(beat%4===2){note(48,t,.11,.068);note(55,t+.01,.085,.035,'triangle')}
 if(mel&&beat%4===0)note(mel-12,t+s*.5,s*3,.032,'triangle')
 }
 if(intensity>=15&&beat%2===0){
 note(root-12,t,.18,.065,'triangle')
 note(root+19,t+s*.75,s*1.2,.027,'sine')
 }
}
extraThemes()
function chime(notes,step){
 if(!audio||!sound||!bus||!musicOn)return
 notes.forEach((m,i)=>{const at=audio.currentTime+.02+i*step;note(m,at,.62,.09,'triangle');note(m+12,at,.31,.028)})
}
function pianoLine(t,s,root,mel){
 if(beat%8===0)for(const k of [0,7,12])note(root-12+k,t,s*10,.05,'sine',.023)
 if(beat%2===1)note(root+[0,7,12,7][beat>>1&3],t,s*4,.04)
 if(!mel)return
 for(const [d,volume,duration] of [[0,.12,7],[12,.05,3],[19,.02,2],[24,.015,1]])note(mel+d,t,s*duration,volume,'sine',.005)
 note(mel+.04,t+.016,s*6,.031,'sine',.008)
}
