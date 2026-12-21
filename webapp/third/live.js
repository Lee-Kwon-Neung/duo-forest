function adaptive3(v,id){
 if(!v||!R||mode!=='run'||!(/^(fight|road|spell)\d$/.test(id)||id==='lastInk'))return
 const r=R,z=r.zone,t=audio.currentTime,road=id.startsWith('road'),spell=id.startsWith('spell'),low=r.hp<r.max*.16
 const bpm=road?[114,101,84,136,126,132,92,144,98,116][z]:spell?142+z*2:id==='lastInk'?168:132+z*4
 const speed=!road&&!spell&&r.boss?.awake?1.085:1
 const interval=30/(bpm*speed)
 if(v.low!==low){v.low=low;v.gain.gain.setTargetAtTime(low?.2:.51,t,.21)}
 if(low)r.wasLow=true
 if(r.wasLow&&r.hp>r.max*.36){r.wasLow=false;chime([62,66,69,74,81],.105)}
 if(t+.064<v.next3)return
 if(t>v.next3+.1)v.next3=t+.016
 const b=v.beat3++,at=Math.max(t+.006,v.next3);v.next3+=interval
 const minor=!road||[2,5,7,8].includes(z),sc=minor?[0,2,3,5,7,8,10]:[0,2,4,5,7,9,11]
 const chords=road||spell?['1356','4165','1637','1415','1645','1647','4516','1465','6315','1645'][z]:['1645','1475','6345'][z%3]
 const root=[60,62,57,60,65,59,63,57,62,60][z]+sc[+chords[Math.floor(b/8)%(spell?2:4)]-1]
 if(low){if(b%4===0||b%4===1)note(33,at,.24,.13);return}
 if(road&&r.route4?.phase===2){if(b%4===0)note(root-12,at,interval,.08,'triangle');if(b%4===1||b%4===3)note(root+7,at,.12,.045,'sine')}
 if(!road||r.mobs.length>=8){
 if(b%2===0)note(34,at,.13,.11,'sine')
 if(b%4===2)note(80,at,.055,.018,'square')
 if(b%2===0)note(root-24,at,interval*1.8,.075,'triangle')
 }
 if(r.combo>=100||inUnion(r)||r.boss?.awake){
 if(b%4===0)for(const n of [root,root+7,root+12]){note(n,at,interval*4.6,.036,'triangle',.12);note(n+.08,at,interval*4.5,.025,'sine',.17)}
 if(b%2===1)note(root+(b%4===1?12:19),at,interval*2,.035)
 }
}
