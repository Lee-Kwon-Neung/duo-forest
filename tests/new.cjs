const {chromium}=require('playwright'),path=require('path'),assert=require('node:assert/strict')
;(async()=>{let b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']});try{
let p=await b.newPage({viewport:{width:390,height:844},hasTouch:true});p.setDefaultTimeout(6500)
const errors=[];p.on('pageerror',e=>errors.push(e.stack));p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,320))})
const ev=f=>p.evaluate(f),click=n=>p.getByRole('button',{name:n,exact:true}).first().tap()
await p.goto(process.argv[2]||require('url').pathToFileURL(path.join(__dirname,'../webapp/forest/index.html')).href)
await click('숲으로')
p.on('pageerror',e=>console.log(e.stack.slice(0,350)));p.on('console',m=>{if(m.type()==='error')console.log(m.text().slice(0,350))})
const shot=async n=>{await p.waitForTimeout(460);await p.screenshot({path:__dirname+'/'+n+'.png'})}
await shot('morning')
await click('종이 너머');await click('살아 있는 마을');await click('꿈에 들어가기');await click('토끼 · 사자만 남은 들판');await shot('dream')
for(let j=0;j<3;j++){
 const pos=await ev(()=>{let d=Fable.dream(),v=d.orbs.find(o=>o.visible).position.clone();v.y=0;v.project(d.c);return [(1+v.x)*innerWidth/2,(1-v.y)*innerHeight/2]})
 await p.touchscreen.tap(...pos)
 await p.waitForFunction(k=>!Fable.dream()||Fable.dream().orbs.filter(o=>!o.visible).length>k,j,{timeout:12000})
}
assert(await ev(()=>S.fable.found.includes(1)))
await ev(()=>{for(let i=2;i<=6;i++){Fable.sleep(i);Fable.dreamFrame(.01);Fable.wake(true)}})
console.log('dreams',await ev(()=>S.fable.found))
await ev(()=>{R2.swallow(by(4));close();Object.assign(S.r2.belly,{x:-2.4,z:1.7});R2.act();hud()})
await click('안쪽 마을');await click('친구와 집 짓기');await click('안쪽 마을');await click('몸 조종하기')
await p.keyboard.down('d');await shot('belly');await p.keyboard.up('d')
console.log('belly',await ev(()=>[S.r2.belly.houses,S.r2.belly.t,by(4).x,S.time]))
assert(await ev(()=>S.r2.belly.houses===1&&S.r2.belly.pilot))
await click('안쪽 마을');await click('밖으로 탈출')
console.log('check',await ev(()=>{
 me.bag=7
 let results=[]
 for(let i=0;i<12;i++){Fable.build(by(1),i);Fable.service(me,i)}
 let a=spawn(2,{name:'기묘한 피기',i:2,bits50:[0,1,2,3,4,5,6]})
 for(let i=0;i<6;i++){S.time+=1;draw(.1)}
 results.push([S.land.filter(o=>o.lot50!=null).length,objects.get(a).fable.legs.length,objects.get(a).body.head.visible])
 let c=Canopy.child(by(1),by(4),true);results.push(c?.bits50)
 for(let j=0;j<32;j++){for(let q of S.folk.slice(0,7)){q.m50=j;q.pose50=S.time+1;q.move=0;q.wait=4}draw(.016)}
 for(let i=0;i<7;i++){let o=objects.get(by(i));if(!Number.isFinite(o.body.head.rotation.y)||o.body.scale.y<.8)throw Error('bad rig '+i)}
 for(let i=0;i<9;i++)Fable.social(by(1),by(3))
 results.push(S.fable.links['1/3'])
 Fable.incident(by(2),'도둑',me);results.push(S.fable.rumors[0]);save()
 return results
}))
await p.setViewportSize({width:1260,height:740});await shot('wide')
await p.reload();await p.waitForTimeout(530);console.log('persist',await ev(()=>[date(),S.fable.found,S.land.filter(o=>o.lot50!=null).length,!!S.r2.belly]));assert.deepEqual(errors,[])

}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})
