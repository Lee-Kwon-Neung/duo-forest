'use strict'
const T=THREE,$=id=>document.getElementById(id),el=$('view'),mobile=matchMedia('(pointer:coarse)').matches||innerWidth<760
const scene=new T.Scene(),cam=new T.PerspectiveCamera(36,1,.15,90),V=T.Vector3,PI=Math.PI,TAU=PI*2
let renderer
try{renderer=new T.WebGLRenderer({canvas:el,antialias:!mobile,alpha:true});renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12}catch(e){$('hint').textContent='이 기기의 브라우저에서 WebGL을 켜 줘.';throw e}
const min=Math.min,max=Math.max,clamp=(x,a,b)=>max(a,min(b,x)),rand=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)],dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
let seed=19238;function rnd(){return (seed=seed*16807%2147483647)/2147483647}
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();renderer.setPixelRatio(min(devicePixelRatio,mobile?1.25:1.75));renderer.setSize(innerWidth,innerHeight,false)}
resize();addEventListener('resize',resize)
const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.89}),lib={}
for(let [type,groups] of Object.entries(KIT[0])){
 lib[type]={}
 for(let [group,pieces] of Object.entries(groups)){
  let pts=[],idx=[],colors=[],g=new T.BufferGeometry()
 if(type==='dog'&&group==='ears')pieces=pieces.filter(p=>p[4]!==.101)
 if(group==='head'&&['bun','hare','pig','fruit','cat','ghost','moth'].includes(type))pieces=pieces.filter(p=>!(p[0]==='271c30'&&p[3]>.35&&Math.abs(p[1])>.11&&p[4]>.04)&&!(p[0]==='fffdf2'&&p[3]>.35&&p[4]<.04))
  for(let [color,x,y,z,w,h,d,a,k] of pieces){
   let [vs,ix]=KIT[1][k],c=new T.Color('#'+color),co=Math.cos(a),si=Math.sin(a),off=pts.length/3
   for(let i=0;i<vs.length;i+=3){
    let u=vs[i]*w,v=vs[i+1]*h,f=.77+.18*vs[i+1]+.035*Math.cos(i*31.17)
    pts.push(x+co*u-si*v,y+si*u+co*v,z+vs[i+2]*d);colors.push(c.r*f,c.g*f,c.b*f)
   }
   for(let v of ix)idx.push(off+v)
  }
  g.setIndex(idx);g.setAttribute('position',new T.Float32BufferAttribute(pts,3));g.setAttribute('color',new T.Float32BufferAttribute(colors,3));g.computeVertexNormals();lib[type][group]=g
 }
}
const sun=new T.DirectionalLight(0xffedc3,2.15),sky=new T.HemisphereLight(0xfff9ee,0xb9ab91,2),rim=new T.DirectionalLight(0xffdea9,1.2)
scene.add(sky,sun,rim,sun.target);rim.position.set(3,4,-6)
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;sun.castShadow=true;sun.shadow.mapSize.set(mobile?512:2048,mobile?512:2048);Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13,near:1,far:65});sun.shadow.normalBias=.021;sun.shadow.bias=-.0003
const names=['lion','bun','pig','cat','crab','fruit','dog','moth','hare','ghost']
function rig(type,finish=mat){
 let o=new T.Group()
 for(let [n,g] of Object.entries(lib[type])){
  let m=new T.Mesh(g,finish);m.castShadow=m.receiveShadow=true
  let arm=PIVOTS[type]?new T.Bone():new T.Group(),pivot=({ears:1.61,head:1,left:.47,right:.47,leaves:1.5})[n]||0
  arm.name=n;let coords=PIVOTS[type]?.[n]||[0,pivot,0];arm.position.fromArray(coords);m.position.copy(arm.position).multiplyScalar(-1);arm.add(m);o.add(arm);o[n]=arm
 }
 return o
}
function texture(size,draw){
 let c=document.createElement('canvas');c.width=c.height=size;draw(c.getContext('2d'),size)
 let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t
}
const portraits=[]
function photos(){
 let room=new T.Scene(),c=new T.OrthographicCamera(-1.2,1.2,1.2,-1.2,.1,15);c.position.set(1,2.05,6);c.lookAt(0,1.19,0)
 room.add(sky.clone(),rim.clone());let lamp=new T.DirectionalLight(0xffefcc,2);lamp.position.set(-3,4,4);room.add(lamp)
 renderer.setSize(144,144,false)
 for(let n of names){let o=rig(n);if(['bun','pig','cat','fruit','hare','moth','ghost'].includes(n))for(let j of [-1,1]){let [x,y,z]=({bun:[.17,1.32,.416],pig:[.236,1.34,.45],cat:[.22,1.45,.41],fruit:[.14,1.495,.46]})[n]||[.17,1.28,.42];let dot=new T.Mesh(new T.SphereGeometry(.07,10,8),new T.MeshBasicMaterial({color:0x342435}));dot.position.set(x*j,y,z);o.add(dot)}room.add(o);renderer.render(room,c);portraits.push(el.toDataURL());room.remove(o)}
 resize()
}
photos()
const fog=new T.FogExp2(0xffebc2,.029);scene.fog=fog;scene.background=fog.color
function plane(w,h,m,x,y,z,parent=scene){let o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.rotation.x=-PI/2;o.position.set(x,y,z);parent.add(o);return o}
const ground=texture(mobile?1024:2048,(p,N)=>{
 p.fillStyle='#75ae64';p.fillRect(0,0,N,N);p.translate(N/2,N/2);p.scale(32,32)
 for(let i=0;i<800;i++){p.fillStyle=rnd()<.5?'#42794413':'#ddf05e22';p.beginPath();p.arc(rnd()*64-32,rnd()*64-32,rnd()*2.6,0,TAU);p.fill()}
 p.lineCap='round'
 for(let w of [3.6,3.2,2.8]){
  p.lineWidth=w;p.strokeStyle=w>3.4?'#adc757':w>3?'#c29868':'#e3b476'
  for(let line of [[-25,6,-6,-5,3,5,26,-8],[-4,-27,6,-10,-5,7,6,27],[0,1,-2,-2,-3,-3,-6,-5],[0,1,3,6,10,7,12,12]]){
   p.beginPath();p.moveTo(line[0],line[1]);p.bezierCurveTo(...line.slice(2));p.stroke()
  }
 }
 for(let i=0;i<57000;i++){
  p.fillStyle=pick(['#ffffbe58','#657d4538','#504f2221','#fff5a542']);p.beginPath();p.ellipse(rnd()*64-32,rnd()*64-32,rnd()*.111+.023,.044,rnd()*PI,0,TAU);p.fill()
 }
})
ground.anisotropy=mobile?4:8;const gardenFloor=plane(64,64,new T.MeshLambertMaterial({map:ground}),0,0,0);gardenFloor.receiveShadow=true
const shadeMap=texture(128,p=>{let r=p.createRadialGradient(64,64,5,64,64,64);r.addColorStop(0,'#37232dbb');r.addColorStop(.55,'#40262755');r.addColorStop(1,'#3e333000');p.fillStyle=r;p.fillRect(0,0,128,128)})
const shade=new T.MeshBasicMaterial({map:shadeMap,depthWrite:false,transparent:true})
function shadow(o,w){plane(w,w*.83,shade,0,.027,0,o)}
function blob(parent,color,x,y,z,w,h=w,d=w,lit=false){
 let m=new T.Mesh(orb,lit?new T.MeshBasicMaterial({color}):new T.MeshStandardMaterial({color}));m.scale.set(w,h,d);m.position.set(x,y,z);parent.add(m);return m
}
const orb=new T.SphereGeometry(1,12,9)
function batch(type,list){
 const mesh=new T.InstancedMesh(lib[type].base,mat,list.length),o=new T.Object3D()
 list.forEach(([x,z,s],i)=>{o.position.set(x,0,z);o.scale.setScalar(s);o.rotation.y=rnd()*TAU;o.updateMatrix();mesh.setMatrixAt(i,o.matrix)})
 mesh.receiveShadow=true;scene.add(mesh);mesh.userData.total=list.length;return mesh
}
const pond={x:7,z:-4},ripples=[],pondGroup=new T.Group()
pondGroup.position.set(7,0,-4);scene.add(pondGroup)
for(let [size,c,y] of [[3.79,0xf5d591,.02],[3.46,0x6fcdb4,.05],[3.2,0x46b4b5,.07],[2.7,0x29979e,.085]])blob(pondGroup,c,0,y,0,size,.026,size)
for(let i=0;i<26;i++){
 let a=rnd()*TAU,r=3.56,s=.14+rnd()*.31
 blob(pondGroup,i%3?0x92a696:0xffddab,Math.sin(a)*r,.097,Math.cos(a)*r,s,s*.67,s*.82)
}
for(let i=0;i<17;i++)ripples.push(blob(pondGroup,0xd9fdf3,-2+rnd()*4,.123,-2+rnd()*4,.27,.009,.042,true))
for(let i=0;i<6;i++){let a=i*1.29,x=Math.sin(a)*2.65,z=Math.cos(a)*2.65;blob(pondGroup,0x89cb58,x,.125,z,.39,.038,.35);if(i%2)blob(pondGroup,0xffafb0,x,.213,z,.173,.15,.149)}
const floraMeshes={}
for(let n of ['blossom','tuft']){
 let list=[]
 for(let i=0;i<135;i++){
  let x=rnd()*49-24,z=rnd()*49-24
  if(dist({x,z},pond)<3.7||Math.abs(z+x*.2-1)<1.35||Math.abs(x)<1.26)continue
  for(let j=0;j<4;j++)list.push([x+rnd()*1.25,z+rnd()*1.25,.5+rnd()*.92])
 }
 floraMeshes[n]=batch(n,list)
}
const motes=new T.BufferGeometry(),dots=[]
for(let i=0;i<(mobile?240:530);i++)dots.push(rnd()*48-24,rnd()*4,rnd()*48-24)
motes.setAttribute('position',new T.Float32BufferAttribute(dots,3))
const sparks=new T.Points(motes,new T.PointsMaterial({color:0xfff49e,size:.066,transparent:true,opacity:.84,blending:T.AdditiveBlending,depthWrite:false}));scene.add(sparks)
const petalGeo=new T.BufferGeometry(),petalPos=[]
for(let i=0;i<(mobile?90:180);i++)petalPos.push(rnd()*48-24,rnd()*5,rnd()*48-24)
petalGeo.setAttribute('position',new T.Float32BufferAttribute(petalPos,3))
const petals=new T.Points(petalGeo,new T.PointsMaterial({color:0xffc7d9,size:.11,transparent:true,opacity:.75,depthWrite:false}));petals.frustumCulled=false;scene.add(petals)
const objects=new Map(),tagMap=new Map()
function remove(o){if(!objects.has(o))return;scene.remove(objects.get(o));objects.delete(o);tagMap.get(o)?.remove();tagMap.delete(o)}
function sprite(a){
 let o=objects.get(a);if(o)return o
 let type=a.kind
 o=new T.Group();let body=lib[type]?rig(type,Atelier.material(type)):Models.make(a);o.body=body;o.add(body)
 if(a.id!=null){
  if(a.kind==='lion'){o.tail=blob(body,0xe68c23,0,.46,-.52,.056,.052,.355);blob(o.tail,0xa54824,0,0,-.91,2.24,2.4,.37)}
  let e=document.createElement('span');$('tags').append(e);tagMap.set(a,e);shadow(o,1.93)
  if(a.art)Models.mask(body,a.art)
  if(a.tint){body.traverse(m=>{if(m.isMesh&&!m.material.map){m.material=m.material.clone();m.material.color.set(a.tint)}})}
 }else if(type==='oak'||type==='pine'){
  shadow(o,3.5);if(a.eye){blob(body,0x503131,0,2.416,1.55,.51,.425,.205);blob(body,0xfff0b5,0,2.42,1.621,.475,.378,.204);o.eye=blob(body,0x281932,0,2.457,1.793,.17,.236,.082);blob(o.eye,0xfffef2,-.17,.32,.83,.26,.18,.28,true)}
 }else if(type==='cottage'){
  shadow(o,5);o.smoke=blob(o,0xffefd4,.9,4,-.23,.166);o.lamp=blob(o,0xffdf71,0,1.82,1.617,.104,.14,.104,true)
 }else if(type==='plot'){
  for(let j=-1;j<=1;j++){blob(body,0x91502f,j*.45,.044,0,.28,.121,.71);blob(body,0x5b992c,j*.45,.208,0,.156,.27,.145);blob(body,0xf65b42,j*.45,.39,0,.15)}
 }else if(type==='fire'){
  for(let i=0;i<9;i++)blob(body,0x88736a,Math.sin(i*.698)*.69,.104,Math.cos(i*.698)*.69,.24,.158,.22)
  o.flame=blob(body,0xff8529,0,.38,0,.394,.54,.404,true);blob(body,0xffef83,0,.265,.25,.247,.343,.238,true)
  let lamp=new T.PointLight(0xff8630,8,5);lamp.position.y=1;body.add(lamp)
 }else if(type==='grave'){for(let i=0;i<6;i++){let f=rig('blossom');f.position.set(Math.sin(i)*.56,0,Math.cos(i)*.56);body.add(f)}blob(body,0x817e89,0,.411,0,.393,.643,.264);blob(body,0xffb84d,0,.62,.252,.12)}
 else if(type==='cache'){blob(body,0x914427,0,.212,0,.56,.348,.514);for(let i=-1;i<=1;i++)blob(body,0xe74038,i*.253,.535,0,.18)}
 else shadow(o,1.3)
 Models.finish(o,a);objects.set(a,o);scene.add(o);return o
}
let angle=0,yaw=0,zoom=1,focus=new V(),clockT=0,flash=0,shake=0,hitT=0
const sunColor=new T.Color(0xffedc3),nightColor=new T.Color(0x7589ce),dawn=new T.Color(0xffaf77),mistDay=new T.Color(0xffefd2),mistNight=new T.Color(0x454574)
let pulse=new T.Mesh(new T.RingGeometry(.93,1,40),new T.MeshBasicMaterial({color:0xffefab,transparent:true,side:2}));pulse.rotation.x=-PI/2;scene.add(pulse)
const shards=Array.from({length:13},()=>{let m=new T.Mesh(new T.OctahedronGeometry(.094),new T.MeshBasicMaterial());scene.add(m);m.visible=false;return m})
let at=0
function burst(a,c){at=.46;for(let m of shards){m.position.set(a.x,1,a.z);m.material.color.set(c);m.vel=new V(rand(-3,3),rand(1,4),rand(-3,3))}}
let wave=-1
const hitRing=new T.Mesh(new T.RingGeometry(.55,.72,36),new T.MeshBasicMaterial({color:0xffffff,transparent:true,side:2,depthWrite:false}));hitRing.rotation.x=-PI/2;hitRing.visible=false;scene.add(hitRing)
function hitFx(a,strong){hitT=.34;hitRing.position.set(a.x,.17,a.z);hitRing.material.color.set(strong?0xff5a4e:0xffe9a8);burst(a,strong?0xff8a5c:0xffda65)}
const drops=new Float32Array(6*380),drizzle=new T.BufferGeometry()
for(let i=0;i<drops.length;i+=6){drops[i]=rand(-10,10);drops[i+1]=rand(0,9);drops[i+2]=rand(-9,9);drops[i+3]=drops[i]+.075;drops[i+4]=drops[i+1]+.34;drops[i+5]=drops[i+2]}
drizzle.setAttribute('position',new T.BufferAttribute(drops,3));let rain=new T.LineSegments(drizzle,new T.LineBasicMaterial({color:0xdaf2ff,transparent:true,opacity:.49}));rain.frustumCulled=false;scene.add(rain)
function draw(dt){
 clockT+=dt;const t=clockT,p=follow(),h=hour(),night=clamp((Math.abs(12-h)-5)/2,0,1),gold=Math.max(0,1-Math.abs(Math.abs(12-h)-5.5)/1.5)
 yaw+=(angle-yaw)*min(1,dt*8)
 focus.lerp(new V(p.x,.83+Canopy.h(p),p.z),min(1,dt*9))
 let distance=(cam.aspect <.85?15.5:12.6)*zoom*ForestTech.lens.scale*Grove.camera(dt)
 cam.position.set(Math.sin(yaw) *distance*.813,distance*.582,Math.cos(yaw)*distance*.813).add(focus);if(shake>0){cam.position.x+=(Math.random()-.5)*shake;cam.position.y+=(Math.random()-.5)*shake*.7;shake=max(0,shake-dt*1.6)}cam.lookAt(focus);cam.updateMatrixWorld();Fable.camera()
 sun.position.copy(focus).add(new V(-8,16,7));sun.target.position.copy(focus);sun.intensity=2.38-night*1.6;sky.intensity=1.9-night*1.0;rim.intensity=1.3-night*.7
 sun.color.copy(sunColor).lerp(dawn,gold).lerp(nightColor,night);sky.color.set(0xfff6ef).lerp(nightColor,night);fog.color.copy(mistDay).lerp(dawn,gold*.55).lerp(mistNight,night);fog.density=.021+night*.013+(S.weather==='fog'?.018:0)
 sparks.position.set(Math.sin(t*.22),Math.sin(t*.62)*.3,Math.cos(t*.22));sparks.material.size=.054+night*.066;sparks.material.opacity=.62+night*.34+.12*Math.sin(t*2.3)
 petals.position.set(p.x+Math.sin(t*.35)*1.4,0,p.z+Math.cos(t*.28)*1.4);petals.rotation.y=t*.05;petals.material.opacity=.5*(1-night*.75)
 {let pp=petalGeo.attributes.position.array;for(let i=1;i<pp.length;i+=3){pp[i]-=dt*.55;if(pp[i]<.1)pp[i]+=5}petalGeo.attributes.position.needsUpdate=true}
 hitT-=dt;hitRing.visible=hitT>0;if(hitT>0){let k=1-hitT/.34;hitRing.scale.setScalar(.6+k*1.9);hitRing.material.opacity=.95*(1-k)}
 ripples.forEach((o,i)=>o.scale.x=.22+.19*Math.sin(t*1.5+i))
 at-=dt;for(let m of shards){m.visible=at>0;if(m.visible){m.position.addScaledVector(m.vel,dt);m.vel.y-=dt*11;m.scale.setScalar(at*2.5)}}
 wave-=dt;pulse.visible=wave>0;if(wave>0){pulse.scale.setScalar((.54-wave)*8);pulse.material.opacity=wave*1.82}
 rain.visible=S.weather==='rain';if(rain.visible){rain.position.set(p.x,0,p.z);for(let i=1;i<drops.length;i+=6){drops[i]-=dt*11;if(drops[i]<0)drops[i]+=9;drops[i+3]=drops[i]+.34}drizzle.attributes.position.needsUpdate=true}
 Models.weather(t,p);let used=[]
 for(let a of [...S.land,...S.folk]){
  let o=sprite(a),b=o.body,d=dist(a,p),s=a.size||1
  o.visible=(a.id!=null||d<32)&&!a.gone&&!a.inside&&a.caught==null&&(!Wild.inside()||a===me)
  o.position.set(a.x,0,a.z)
  if(a.id!=null){
   if(o.tail)o.tail.rotation.y=Math.sin(t*4)*.39;let run=a.move>0?1:0,f=t*(a.kind==='bun'?13:10)+a.id,u=Math.sin(f)*run
   b.rotation.y+=Math.sin(a.dir-b.rotation.y)*min(1,dt*13)
   if(Math.cos(a.dir-b.rotation.y)<-.98)b.rotation.y+=.24
   b.position.y=Math.abs(u)*(a.kind==='bun'?.254:.103)+.018*Math.sin(t*3+a.id)+.033
   b.rotation.x=a.swing>0?.39:run*.073;b.rotation.z=a.hurt>0?Math.sin(t*48)*.22:u*.057
   if(a.job==='포식'&&a.food<45){b.head.scale.setScalar(1.13+Math.sin(t*6)*.044)}else b.head.scale.setScalar(1)
   b.head.rotation.z=Math.sin(f*.34)*.054;b.head.rotation.x=.053*Math.sin(f*.49)+(a.speech>0?.12*Math.sin(17*t):0)
   b.left.rotation.x=u*.67;b.right.rotation.x=-u*.67-(a.swing>0?1.3:0)
   if(b.ears)b.ears.rotation.x=Math.sin(f)*.151+run*.31
   let tag=tagMap.get(a),v=new V(a.x,2.25*s+.21+Canopy.h(a),a.z).project(cam)
   let tx=(v.x+1)*innerWidth*.5,ty=(1-v.y)*innerHeight*.5,chat=a.speech>0
   tag.hidden=!o.visible||d>18||Math.abs(v.x)>1.05||ty<25||ty>innerHeight-24||(!chat&&a.id>=100000)
   if(chat&&S.r2?.chat?.who===a.id)tag.hidden=true;if(!tag.hidden&&!Wild.inside()){
    if(chat){
     tx=clamp(tx,min(120,innerWidth*.29),innerWidth-min(120,innerWidth*.29));ty=max(ty,innerHeight>510?243:148)
     let slot=[0,-68,68,-136,136,-204,204].map(n=>ty+n).find(y=>y>=(innerHeight>510?229:102)&&y<innerHeight-225&&!used.some(q=>q.chat&&Math.abs(tx-q.x)<235&&Math.abs(y-q.y)<66))
     ty=slot??clamp(ty,157,innerHeight-225)
    }
    tag.style.left=tx+'px';tag.style.top=ty+'px';tag.className=chat?'say':'';tag.dataset.voice=a.loud>S.time?'loud':a.hush>S.time?'hush':'';tag.textContent=chat?a.line:a.name+(a.work?' · '+a.work:'')+(a.mad>0?' !':'');used.push({x:tx,y:ty,chat})
   }
  }else{
   if(!o.visible)continue
   let dx=a.x-p.x,dz=a.z-p.z,front=dx*Math.sin(yaw)+dz*Math.cos(yaw),side=Math.abs(dx*Math.cos(yaw)-dz*Math.sin(yaw))
   if(b.leaves||b.door)b.scale.y=1
   if(b.fruit)b.fruit.visible=!(a.ready>S.time);if(b.leaves){b.leaves.rotation.z=.032*Math.sin(t*1.64+a.x);b.rotation.z=a.shake>0?.093*Math.sin(t*40):0
    if(o.eye){o.eye.position.y=2.49+.095*Math.cos(t*2);o.eye.position.x=clamp((p.x-a.x)*.062,-.158,.158);o.eye.scale.y=Math.sin(t*1.68+a.x)>.983?.012:.246}}
   if(b.door){o.lamp.visible=b.scale.y>.83;b.door.scale.x+=( (a.open>0?.12:1)-b.door.scale.x)*min(1,dt*7);o.smoke.visible=b.scale.y>.8;o.smoke.position.y=4+(t+a.x+26)%2;o.smoke.scale.setScalar(.113+(o.smoke.position.y-4)*.137)}
   if(o.flame)o.flame.scale.y=(.536+.117*Math.sin(13*t))*clamp(S.town.fire/45,.06,1)
   if(a.kind==='plot')b.scale.y=clamp(1-(a.ready-S.time)*.024,.23,1)
   if(a.kind==='cap')b.position.y=.043*Math.sin(t*3+a.x)
  }
  Fable.before(o,a);o.scale.setScalar(s*(a.hurt>0?1+.13*Math.sin(t*42):1));Models.animate(o,a,t);Wild.pose(o,a,t,dt);ForestTech.animate(o,a,dt);R2.pose(o,a,t,dt);Grove.pose(o,a,t,dt);Canopy.pose(o,a,t,dt);Paper.pose(o,a,t,dt);Fable.pose(o,a,t,dt)
 }
 Grove.draw(t,dt);Canopy.draw(t,dt);Wild.paint(dt,t);R2.world(dt,t);Flow.visuals(t,dt);Paper.world(t);Fable.world(t,dt);Fable.render(dt);R2.capture();filmFrame()
}
