// LMMS stereo cues. Cache only nearby cues on a phone.
const cueCache=new Map(),cueLoads=new Map(),failedCues=new Map()
let playingCue='',voiceNow,requestedCue='',lastRequest=0
function cueName(){
 if(!sound||!musicOn||document.hidden)return ''
 if(['home','setup','book','gallery','league'].includes(mode))return 'town'
 if(['guide3','temper','parts'].includes(mode))return 'town'
 if(!R)return ''
 if(mode==='awakening')return 'crown'
 if(mode==='credits3')return 'petals'
 if(mode==='secret')return 'eraser'
 if(mode==='run'&&R.rubber)return 'lastInk'
 if(mode==='ultimate'&&inUnion(R))return 'union'
 if(['crossroad','friend'].includes(mode))return 'petals'
 const z=R.zone
 if(mode==='story')return R.won?'end':'story'+z
 if(mode==='morph')return 'evolve'+Math.max(0,R.stage-1)
 if(mode==='arrival')return 'entry'+z
 if(mode==='camp'||mode==='law'||mode==='reward'||mode==='branch'||mode==='upgrade')return 'story'+z
 if(mode==='fusion')return 'clear'
 if(mode==='door')return 'desk'
 if(mode==='end')return R.won?'end':'dark'
 return soundtrack().replace('mirrorSong','dark').replace('deskSong','desk').replace('rage','fight')
}
function loadCue(id){
 if(cueCache.has(id)){const b=cueCache.get(id);cueCache.delete(id);cueCache.set(id,b);return Promise.resolve(b)}
 if(cueLoads.has(id))return cueLoads.get(id)
 const task=fetch('score/'+id+'.wav?v=102').then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()}).then(a=>audio.decodeAudioData(a)).then(b=>{
 cueCache.set(id,b)
 while(cueCache.size>7)cueCache.delete(cueCache.keys().next().value)
 return b
 }).catch(()=>{failedCues.set(id,Date.now());return null}).finally(()=>cueLoads.delete(id))
 cueLoads.set(id,task);return task
}
function fadeCue(){
 if(!voiceNow)return
 const {src,gain}=voiceNow,t=audio.currentTime
 gain.gain.cancelScheduledValues(t);gain.gain.setTargetAtTime(.0001,t,.052);src.stop(t+.32);voiceNow=null;playingCue=''
}
function music(){
 if(!audio||audio.state!=='running')return
 const id=cueName()
 if(!bus){bus=audio.createGain();bus.gain.value=.55;bus.connect(audio.destination)}
 if(id&&Date.now()-(failedCues.get(id)||0)<15000){synthMusic();return}
 heartBeat(id)
 if(id===requestedCue){adaptive3(voiceNow,id)
 if(voiceNow&&id.startsWith('fight')&&voiceNow.rage!==!!R.boss?.awake){voiceNow.rage=!!R.boss?.awake;voiceNow.src.playbackRate.setTargetAtTime(voiceNow.rage?1.085:1,audio.currentTime,.18)}
 return
 }
 requestedCue=id;const seq=++lastRequest
 fadeCue()
 if(track){track='';bus.disconnect();bus=audio.createGain();bus.gain.value=.55;bus.connect(audio.destination)}
 if(!id)return
 loadCue(id).then(buffer=>{
 if(seq!==lastRequest)return
 if(!buffer){requestedCue='';return}
 if(cueName()!==id){requestedCue='';return}
 const src=audio.createBufferSource(),gain=audio.createGain()
 src.buffer=buffer;src.loop=!/^(entry|evolve|clear|ultimate)/.test(id)
 gain.gain.value=.001;gain.gain.setTargetAtTime(id.startsWith('story')?.34:.51,audio.currentTime,.038)
 src.connect(gain).connect(audio.destination);src.start();voiceNow={src,gain,next3:audio.currentTime,beat3:0};playingCue=id
 const z=R?.zone
 if(id==='town')loadCue('story0')
 if(id==='story'+z)loadCue('road'+z)
 if(id==='road'+z){loadCue('entry'+z);if(R.stage<3)loadCue('evolve'+R.stage)}
 if(id==='entry'+z)loadCue('crown')
 if(id==='entry'+z)loadCue('fight'+z)
 if(id==='fight'+z)loadCue('spell'+z)
 })
}
addEventListener('pointerdown',()=>{if(sound&&musicOn&&window.AudioContext){audio??=new AudioContext();if(audio.state==='suspended')audio.resume()}},true)
document.addEventListener('visibilitychange',music)
