const {chromium}=require('playwright'),path=require('path'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
let p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});p.setDefaultTimeout(12500)
let errors=[];p.on('pageerror',e=>{if(errors.length<3)console.log(e.stack.slice(0,400));errors.push(e.message)})
p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,145))})
await p.goto(process.argv[2]||require('url').pathToFileURL(path.join(__dirname,'../webapp/forest/index.html')).href)
const click=async name=>p.getByRole('button',{name,exact:true}).first().tap(),shot=async n=>{await p.waitForTimeout(370);await p.screenshot({path:__dirname+'/forest3-'+n+'.png'})}
await click('숲으로')
console.log(await p.evaluate(()=>{
 let out=[]
 for(let j=0;j<46000;j++){
 if(S.r2.end)break
 if(panel.open)close()
 if(S.r2.belly){Object.assign(S.r2.belly,{knots:[0,1],x:2.4,z:.56});R2.act()}
 me.food=88;me.hp=98;tick(.1)
 if(j%1500===0){hud();draw(.033);out.push([date(),S.r2.era,neighbors().length,S.r2.ink,S.land.length]);save()}
 if(S.dead)throw Error(JSON.stringify(S.dead))
 }
 return [out,S.r2.end,localStorage.getItem(key)?.length]
}))
await shot('end2')
assert(await p.evaluate(()=>!!S.r2.end))
await p.reload();await p.waitForTimeout(360)
assert(await p.evaluate(()=>!!S.r2.end&&panel.open))
await Promise.all([p.waitForEvent('load'),click('다음 숲 · 첫날부터')]);await p.waitForFunction(()=>typeof S!=='undefined'&&S.fable?.witness&&date()===1&&S.folk.filter(x=>x.word50).length===1);console.log('witness',await p.evaluate(()=>[S.fable.witness,S.folk.length,me.bag]))
console.log(await p.evaluate(()=>[date(),me.genes,S.town.flags,!!localStorage.getItem('duo.r2.lastBook')]))
assert.deepEqual(errors,[])
}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
