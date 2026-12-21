// Shared diorama materials. Keep scene time independent of the simulation and save data.
const Atelier=(()=>{
 const daylight={value:1},clock={value:0},cloth=new Map()
 function finish(m,kind){
  m.customProgramCacheKey=()=> 'atelier-'+kind
  m.onBeforeCompile=s=>{
   Object.assign(s.uniforms,{leafDay:daylight,leafTime:clock})
   s.vertexShader='varying vec3 studioPos;\n'+s.vertexShader.replace('#include <project_vertex>',`
    studioPos=transformed;
    #ifdef USE_INSTANCING
     studioPos=(instanceMatrix*vec4(studioPos,1.)).xyz;
    #endif
    studioPos=(modelMatrix*vec4(studioPos,1.)).xyz;
    #include <project_vertex>`)
   s.fragmentShader='varying vec3 studioPos; uniform float leafDay,leafTime;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
    float edge=1.-max(0.,dot(normal,normalize(vViewPosition)));
    ${kind==='garden'?`
     vec2 uvLeaf=studioPos.xz+studioPos.y*vec2(-.55,.32);
     uvLeaf+=.09*vec2(sin(.75*leafTime+uvLeaf.y),cos(.53*leafTime+uvLeaf.x));
     float patches=sin(uvLeaf.x*2.1+cos(uvLeaf.y*2.7))+cos(uvLeaf.y*2.1-uvLeaf.x*.94)+.45*sin(uvLeaf.x*6.+uvLeaf.y*4.);
     outgoingLight*=mix(vec3(1.),mix(vec3(.41,.61,.76),vec3(1.08,1.02,.91),smoothstep(-1.25,.78,patches)),leafDay);
    `:kind==='velvet'?`
     float nap=sin(studioPos.y*182.+sin(studioPos.x*122.)*2.);
     outgoingLight*=.98+.022*nap;
     outgoingLight+=sqrt(diffuseColor.rgb)*(.16+.18*leafDay)*edge*edge;
    `:kind==='jelly'?`
     outgoingLight+=vec3(.44,.19,.08)*edge*edge+vec3(.49,.39,.24)*smoothstep(.93,.992,dot(normal,normalize(vec3(-.5,.8,.7))));
    `:`
     outgoingLight+=vec3(.21,.093,.06)*edge*edge;
    `}
    #include <opaque_fragment>`)
  }
  return m
 }
 function material(type){
  if(!names.includes(type))return mat
  const k=type==='crab'?'jelly':type==='pig'?'satin':'velvet'
  if(!cloth.has(k)){
   const m=mat.clone();m.roughness=k==='jelly'?.17:k==='satin'?.45:.89
   cloth.set(k,finish(m,k))
  }
  return cloth.get(k)
 }
 // Warm pooled window light, shared between the closest cabins.
 const halo=texture(96,(g,n)=>{
  let r=g.createRadialGradient(48,48,0,48,48,48)
  r.addColorStop(0,'#fff9ce');r.addColorStop(.26,'rgba(255,183,69,.44)');r.addColorStop(1,'rgba(255,118,27,0)')
  g.fillStyle=r;g.fillRect(0,0,n,n)
 })
 function glow(c,size){
  const m=new T.Sprite(new T.SpriteMaterial({map:halo,transparent:true,depthWrite:false,color:c,blending:T.AdditiveBlending}))
  m.scale.setScalar(size);return m
 }
 const pane=new T.CircleGeometry(.264,28)
 const amber=new T.MeshBasicMaterial({color:0xffe995,transparent:true,depthWrite:false})
 const bars=new T.BoxGeometry(.054,.557,.044),walnut=new T.MeshStandardMaterial({color:0x643234})
 function windows(o){
  const frame=new T.Group();o.add(frame)
  for(const k of [-1,1]){
   const group=new T.Group();frame.add(group)
   group.position.set(k*1.073,1.24,1.42)
   const glass=new T.Mesh(pane,amber);group.add(glass)
   for(let j=0;j<2;j++){
    const sill=new T.Mesh(bars,walnut);sill.position.z=.032;sill.rotation.z=j*1.571;group.add(sill)
   }
   const glowPane=glow(0xffb852,1.85);glowPane.position.z=.09;group.add(glowPane)
  }
  return frame
 }
 const lamp=new T.PointLight(0xff993f,0,6,1.7)
 scene.add(lamp)
 const flies=new T.Group();scene.add(flies)
 for(let i=0;i<(mobile?14:30);i++)flies.add(glow(0xfffa77,.24))
 function light(t,night,gold){
  const outside=!Wild.inside()&&!S.r2.belly
  daylight.value=outside&&S.weather==='sun'?1-night:0;clock.value=t
  lamp.intensity=0;flies.visible=outside&&night>.04
  if(!outside)return
  amber.opacity=night
  for(const a of S.land)if(a.kind==='cottage'){
   const o=objects.get(a)
   if(!o?.visible)continue
   const frame=o.windows??=windows(o)
   frame.visible=night>.02&&o.body.base.children[0].material.opacity>.7
   if(frame.visible)for(const g of frame.children)g.children[3].material.opacity=night*.87
  }
  sun.position.copy(focus).add(new V(-10,13-gold*4,5))
  sky.intensity*=.84+.31*night;sky.groundColor.set(0xd29a81).lerp(new T.Color(0x68528d),night)
  sun.intensity*=1.17;rim.intensity*=1.16+night*.7
  if(night>.01){
   sky.color.lerp(new T.Color(0x99bfff),night*.8)
   let best=16
   for(let a of S.land)if(a.kind==='cottage'){
    const o=objects.get(a)
    if(!o?.visible||!o.lamp)continue
    if(!o.wick){
     o.wick=glow(0xffba65,1.9);o.add(o.wick);o.wick.position.set(0,1.82,1.78)
    }
    o.wick.visible=o.lamp.visible&&o.windows.visible;o.wick.material.opacity=night*(.84+.08*Math.sin(t*3+a.x))
    let d=dist(a,focus)
    if(d<best){lamp.position.copy(o.position).add(new V(0,1.55,2.1));lamp.intensity=night*8*(1-clamp((d-12)/4,0,1));best=d}
   }
  }else for(const a of S.land){const w=objects.get(a)?.wick;if(w)w.visible=false}
  if(flies.visible)flies.children.forEach((f,i)=>{
   const a=t*.51+i*2.4
   f.position.set(8*Math.sin(i*13)+Math.sin(a)*1.55,1.12+.73*Math.sin(a*1.7),8*Math.cos(i*1.21)+Math.cos(a))
   f.material.opacity=night*(.55+.44*Math.sin(2*t+i))
  })
 }

 // Render only coloured character geometry, mirrored across the surface.
 const pool=[],reflection=new T.Scene(),paint=new T.MeshLambertMaterial({vertexColors:true})
 reflection.add(new T.HemisphereLight(0xc5defe,0xffedd6,2.35))
 const flip=new T.Matrix4().makeScale(1,-1,1).setPosition(0,.39,0)
 const rt=new T.WebGLRenderTarget(mobile?256:512,mobile?256:512)
 const wake=new T.Vector3(),clear=new T.Color(),lightLevel={value:1}
 function surface(w){
  w.material.dispose()
  w.material=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{
   tm:clock,mirrorTex:{value:rt.texture},wake:{value:wake},lightLevel
  },vertexShader:`
   varying vec4 clip; varying vec2 q; varying vec2 lake;
   void main(){
    q=uv-.5;lake=(modelMatrix*vec4(position,1.)).xz;
    clip=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=clip;
   }`,fragmentShader:`
   uniform sampler2D mirrorTex;
   uniform float tm,lightLevel;
   uniform vec3 wake;
   varying vec4 clip;varying vec2 q,lake;
   void main(){
    float r=length(q),d=length(lake-wake.xy);
    float rings=sin(24.*d-7.*tm)*exp(-d*1.2)*wake.z;
    float w=sin(14.*lake.y+sin(lake.x*5.+tm)*1.5+tm*1.9);
    vec2 screen=clip.xy/clip.w*.5+.5+vec2(w*.002+rings*.013,.0015*sin(lake.x*9.+tm));
    vec4 ref=texture2D(mirrorTex,screen);
    float shore=smoothstep(.29,.51,r);
    vec3 c=mix(vec3(.014,.174,.238),vec3(.14,.63,.51),shore);
    c+=vec3(.22,.38,.32)*(smoothstep(.93,1.,w)*smoothstep(.38,.93,sin(lake.x*4.+tm))+.72*max(0.,rings));
    c+=.27*smoothstep(.965,1.,cos((r+.001*w)*182.-tm*1.7))*shore;
    c=mix(c,ref.rgb*.73+vec3(.018,.075,.093),ref.a*.74);
    gl_FragColor=vec4(c*lightLevel,.69+.26*ref.a);
    #include <colorspace_fragment>
   }`})
 }
 function lake(w,t,dt,night){
  if(!w.userData.pool){surface(w);w.userData.pool=true}
  lightLevel.value=1.-.76*night
  if(dist(focus,pond)>17*w.scale.x)return
  let n=0,nearest=Infinity
  for(const a of S.folk){
   const o=objects.get(a),d=dist(a,pond)
   if(!o?.visible||!o.body||d>3.42*w.scale.x+2.5)continue
   if(d<nearest&&a.move>0){nearest=d;wake.set(a.x,a.z,1)}
   o.body.updateWorldMatrix(true,true)
   o.body.traverseVisible(m=>{
    if(!m.isMesh||!m.geometry.attributes.color||m.material.transparent||n>=(mobile?35:70))return
    if(!pool[n]){
     let q=new T.Mesh(m.geometry,paint);q.matrixAutoUpdate=false;reflection.add(q);pool.push(q)
    }
    let q=pool[n++];q.visible=true;q.geometry=m.geometry;q.matrix.multiplyMatrices(flip,m.matrixWorld);q.matrixWorldNeedsUpdate=true
   })
  }
  if(!isFinite(nearest))wake.z=Math.max(0,wake.z-dt*.87)
  for(let i=n;i<pool.length;i++)pool[i].visible=false
  if(!n&&w.userData.empty)return
  w.userData.empty=!n
  const old=renderer.getRenderTarget(),alpha=renderer.getClearAlpha()
  renderer.getClearColor(clear)
  try{
   renderer.setRenderTarget(rt);renderer.setClearColor(0,0);renderer.clear()
   if(n)renderer.render(reflection,cam)
  }finally{renderer.setRenderTarget(old);renderer.setClearColor(clear,alpha)}
 }
 function frame(t,dt,night,gold,w){
  light(t,night,gold)
  if(w&&!Wild.inside()&&!S.r2.belly)lake(w,t,dt,night)
 }
 return {frame,material,ground:m=>finish(m,'garden')}
})()

