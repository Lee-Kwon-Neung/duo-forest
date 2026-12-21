const {chromium}=require('playwright'),path=require('path'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
let p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});p.setDefaultTimeout(6500)
const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,320))})
const ev=f=>p.evaluate(f),click=n=>p.getByRole('button',{name:n,exact:true}).first().tap()
await p.goto(process.argv[2]||require('url').pathToFileURL(path.join(__dirname,'../webapp/forest/index.html')).href)
await click('숲으로')
p.on('pageerror',e=>console.log(e.stack.slice(0,200)));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,350))})
await p.setViewportSize({width:1200,height:800})
console.log(await ev(()=>{S.town.cinema=true;draw(.03);return [renderer.capabilities.isWebGL2,ForestTech.stats.fx]}))
await p.waitForTimeout(500)
await p.screenshot({path:__dirname+'/'+process.argv[3]+'.png'})
if(typeof process.argv[4]==='undefined'){
let report=await ev(()=>{
 let active=new Set(),states=new Set(),coords=S.folk.map(a=>[a.x,a.z]),changes=0,start=S.time
 for(let t=0;t<3200;t++){
 if(panel.open)close()
 if(S.r2.belly){R2.leaveBelly(false)}
 me.food=94;me.hp=100
 tick(.075)
 if(S.dead)break
 for(let a of S.folk.slice(1,7)){if(a.move>0)active.add(a.name);if(a.speech>0)states.add(a.line)}
 if(t%280===0){draw(.05);hud()}
 if(S.folk.some(a=>!Number.isFinite(a.x+a.z)))throw Error('position')
 }
 let town=S.land.filter(o=>o.lot50!=null)
 return {active:[...active],lines:states.size,elapsed:S.time-start,sites:town.map(o=>o.name),relationships:Object.keys(S.fable.links).length,visits:S.folk.slice(1,7).map(a=>a.life50?.visits),diag:[$('resume').hidden,ForestTech.stats.fx]}
})
console.log(report);assert(report.active.length>=4&&report.lines>5&&report.relationships&&report.diag[0])
await ev(()=>{if(panel.open)close();S.time=83;me.x=0;me.z=1;draw(.02);save()});await p.waitForTimeout(450)
await p.screenshot({path:__dirname+'/dusk.png'})
}
assert.deepEqual(errors,[])
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
