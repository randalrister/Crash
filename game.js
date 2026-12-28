import {arrange,moveCarts,mapView} from "./aim.js"
import {enable,mix,impact} from './sound.js'
import {populate} from './props.js'
import {ranges,crest,bank,obstacles,contact} from './course.js'
import {showDamage} from './report.js'
import {fall} from './physics.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const forward=new Set()
addEventListener('keydown',e=>{if(e.code==='KeyW'||e.code==='ArrowUp')forward.add(e.code)})
addEventListener('keyup',e=>forward.delete(e.code))
addEventListener('blur',()=>forward.clear())
document.addEventListener('visibilitychange',()=>{if(document.hidden)forward.clear()})
let skate=false
try{best.textContent=localStorage.wipeBest||0}catch{}
bmx.onclick=board.onclick=e=>{
 skate=e.currentTarget===board
 board.classList.toggle('on',skate);bmx.classList.toggle('on',!skate)
 document.body.classList.toggle('skating',skate)
}
function unavailable(){
 document.body.classList.remove('playing')
 menu.hidden=shade.hidden=false;report.hidden=hud.hidden=true
 start.textContent='3D UNAVAILABLE • RELOAD TO RETRY'
 start.disabled=true
 onkeydown=null
}
start.onclick=()=>{
 start.disabled=true
 try{boot()}catch(error){console.error(error);unavailable()}
}
onkeydown=e=>{if(e.code==='Enter'&&!e.repeat)start.click()}
function boot(){
const scene=new T.Scene,cam=new T.PerspectiveCamera(44,1,.12,320),renderer=new T.WebGLRenderer({antialias:false,powerPreference:"low-power",alpha:true}),V=T.Vector3,pi=Math.PI,rand=Math.random
document.body.prepend(renderer.domElement)
let pending=0,last=0,scale=1,slow=0,lost=false
function queue(){
 if(!pending&&!lost&&!document.hidden&&state!=='menu')pending=requestAnimationFrame(frame)
}
function resize(){
 const factor=Math.min(1,960/innerWidth,640/innerHeight,Math.sqrt(518400/(innerWidth*innerHeight)))*scale
 renderer.setSize(Math.max(1,innerWidth*factor|0),Math.max(1,innerHeight*factor|0),false)
 cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()
}
resize()
onresize=()=>{resize();queue()}
renderer.domElement.addEventListener('webglcontextlost',()=>{lost=true;cancelAnimationFrame(pending);unavailable()})
document.addEventListener('visibilitychange',()=>{
 cancelAnimationFrame(pending);pending=0;last=performance.now()
 keys={};drive=brake=false;mouse=0;queue()
})
scene.fog=new T.FogExp2(0xf4e5ce,.004)
scene.add(new T.HemisphereLight(0xe8f1ff,0xb2a699,1.55))
let sun=new T.DirectionalLight(0xffebcc,2.4);sun.position.set(6,5,-4);scene.add(sun)
const black=0x20201e,white=0xfff5ea,lime=0xae6437,pink=0x264336,steel=0x69655e
function put(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
function group(p=scene,x=0,y=0,z=0){return put(p,new T.Group,x,y,z)}
function mesh(p,g,c,x,y,z){return put(p,new T.Mesh(g,new T.MeshStandardMaterial({color:c,flatShading:false,roughness:c===steel?.36:.7,metalness:c===steel?.45:0})),x,y,z)}
function box(p,c,x,y,z,a,b,d){return mesh(p,new T.BoxGeometry(a,b,d),c,x,y,z)}
function ball(p,c,x,y,z,a,b=a,d=a){let o=mesh(p,new T.SphereGeometry(1,16,10),c,x,y,z);o.scale.set(a,b,d);return o}
function rod(p,c,r,a,b,t=r){let u=new V(...a),v=new V(...b),m=u.clone().lerp(v,.5),o=mesh(p,new T.CylinderGeometry(t,r,u.distanceTo(v),10),c,...m);o.quaternion.setFromUnitVectors(new V(0,1,0),v.sub(u).normalize());return o}
function ring(p,c,x,y,z,r,w){return mesh(p,new T.TorusGeometry(r,w,9,40),c,x,y,z)}
const panorama=new T.TextureLoader().load(document.getElementById('park').src)
panorama.colorSpace=T.SRGBColorSpace
panorama.wrapS=T.MirroredRepeatWrapping;panorama.repeat.x=2
const horizon=new T.Mesh(new T.CylinderGeometry(185,185,196,80,1,true),new T.MeshBasicMaterial({map:panorama,side:T.BackSide,fog:false}))
scene.add(horizon)
const grain=new T.Texture(document.getElementById('slab'))
grain.colorSpace=T.SRGBColorSpace;grain.needsUpdate=true
grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(51,51);grain.anisotropy=1
let pad=box(scene,0xe3e4e5,0,-.11,0,255,.2,255)
pad.material.map=grain;pad.receiveShadow=true
for(let j=-125;j<=125;j+=5){box(scene,0x766f63,j,0,0,.018,.003,250);box(scene,0x766f63,0,0,j,250,.003,.018)}
let rails=[],ramps=[]
const shadeMat=new T.MeshBasicMaterial({color:0x24252b,transparent:true,opacity:.32,depthWrite:false,side:T.DoubleSide})
function cast(x,z,w,h){
 const plane=new T.PlaneGeometry(w,h)
 const o=new T.Mesh(plane,shadeMat);o.rotation.x=-pi/2
 put(scene,o,x,.005,z);return o
}

for(let i=0;i<4;i++){
 let side=group();side.rotation.y=i*pi/2
 box(side,0xa59d8d,0,.48,-125,251,1,1);box(side,steel,0,1,-125,251,.05,1)
 for(let j=-125;j<125;j+=4)box(side,steel,j,1.4,-125,.05,1.6,.05)
 box(side,steel,0,2.2,-125,250,.04,.04)
}
function ramp(x,z,h,w,d=1){
 let p=group(scene,x,0,z);if(d<0)p.rotation.y=pi
 let l=7,angle=Math.atan(h/l),len=Math.hypot(l,h)
 ramps.push({x,z,h,w,d})
 const shade=cast(x,z+h*.55,7,w)
 const xyz=shade.geometry.attributes.position
 for(let j=0;j<4;j++){
 const a=xyz.getX(j)*d>0?h:0
 xyz.setXYZ(j,xyz.getX(j)-a*1.2,xyz.getY(j)+h*.55-a*1.3,0)
 }
 if(d<0)cast(x-3.5-h*.6,z+h*.65,h*1.2,w)

 let s=new T.Shape;s.moveTo(-3.5,0);s.lineTo(3.5,h);s.lineTo(3.5,0)
 mesh(p,new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false}),steel,0,0,-w/2)
 let top=group(p,0,h/2,0);top.rotation.z=angle
 const finish=grain.clone();finish.repeat.set(1.6,1.6)
 box(top,0xd8d7d5,0,0,0,len,.04,w).material.map=finish
 for(let k of [-1,1])box(top,steel,0,.025,k*(w/2-.03),len,.02,.055)
 rod(top,steel,.043,[len/2,.02,-w/2],[len/2,.02,w/2])
}
// Support the rear wheel at the crest and mark the start line.
box(scene,steel,crest-.74,bank(crest).height-.09,0,1.48,.18,4)
for(let i=0;i<20;i++)for(let j=0;j<2;j++){
 const x=crest+1.35+.2*j
 box(scene,(i+j)%2?white:black,x,bank(x).height+.014,(i-9.5)*.2,.208,.01,.2).rotation.z=Math.atan(bank(x).grade)
}
// A timing cue for the middle landing row.
for(const x of [-27,-26.5,-26]){
 const hill=bank(x)
 box(scene,0xff8b19,x,hill.height+.022,0,.23,.016,2*hill.half).rotation.z=Math.atan(hill.grade)
}
const slopeGeo=new T.BufferGeometry(),vertices=[],uv=[],indices=[]
for(let i=0;i<=-8-crest;i++){
 const x=i+crest,{height,half}=bank(x)
 for(let k of [-1,1]){
 vertices.push(x,height,k*half);uv.push(i/5,k*half/5)
 if(i){
 const prev=bank(x-1)
 rod(scene,0xd59842,.064,[x-1,prev.height,k*prev.half],[x,height,k*half])
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute([x-1,prev.height,k*prev.half,x,height,k*half,x,0,k*half,x-1,0,k*prev.half],3))
 g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals()
 const wall=mesh(scene,g,steel,0,0,0);wall.material.side=T.DoubleSide
 }
 }
 const j=i*2
 if(i)indices.push(j-2,j-1,j,j-1,j+1,j)
}
slopeGeo.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
slopeGeo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
slopeGeo.setIndex(indices);slopeGeo.computeVertexNormals()
const surface=grain.clone();surface.repeat.set(1,1)
mesh(scene,slopeGeo,0xd5d1cc,0,0,0).material.map=surface
for(const [i,x] of ranges.entries()){
 const color=[0x187879,0xbd5d1e,0x9c3335][i]
 box(scene,color,x,.005,0,3,.012,28)
 for(const k of [-1,1]){
 const sign=document.createElement('canvas');sign.width=256;sign.height=96
 const ctx=sign.getContext('2d')
 ctx.fillStyle='#'+color.toString(16);ctx.fillRect(0,0,256,96)
 ctx.fillStyle='white';ctx.font='bold 58px Arial';ctx.textAlign='center';ctx.fillText((x+1)+' M',128,69)
 const map=new T.CanvasTexture(sign);map.colorSpace=T.SRGBColorSpace
 const panel=new T.Mesh(new T.PlaneGeometry(5,1.875),new T.MeshBasicMaterial({map}))
 panel.rotation.x=-pi/2;panel.rotation.z=-pi/2;put(scene,panel,x,.024,k*17)
 }
}
ramp(-4.5,0,5.25,24)

for(let k of [-1,1]){ramp(8,k*18,1.1,7);ramp(29,k*25,2.2,9,-1)
for(let [x,z] of [[27,k*20],[55,k*21]]){
rails.push({x,z});cast(x-1,z+1.08,9,.11);rod(scene,steel,.066,[x-4.5,.82,z],[x+4.5,.82,z])
for(let a of [-4,0,4])box(scene,black,x+a,.4,z,.12,.8,.12)
}}
// Batch unmoving park geometry once, leaving the rider and sky separate.
scene.updateMatrixWorld(true)
const batches=new Map()
scene.traverse(o=>{
 if(!o.isMesh||!o.geometry.attributes.uv||o.material===shadeMat||o===horizon||o.material.map)return
 const key=o.material.color.getHex()
 if(!batches.has(key))batches.set(key,[])
 batches.get(key).push(o)
})
for(const objects of batches.values()){
 if(objects.length<2)continue
 const geometries=objects.map(o=>(o.geometry.index?o.geometry.toNonIndexed():o.geometry).applyMatrix4(o.matrixWorld))
 scene.add(new T.Mesh(mergeGeometries(geometries),objects[0].material))
 for(const o of objects)o.removeFromParent()
}

populate(scene)
let wheels=[]
let root=group(),tilt=group(root),bike=group(tilt),deck=group(tilt),body=group(tilt),shadow=ball(scene,0x211939,0,.008,0,1.25,.012,.44)
shadow.material.transparent=true;shadow.material.opacity=.15
for(let x of [-.63,.63]){
 ring(bike,black,x,.36,0,.31,.055);ring(bike,steel,x,.36,0,.26,.018)
 let hub=group(bike,x,.36,0);wheels.push(hub);box(hub,white,0,.257,0,.08,.018,.023)
 for(let i=0;i<16;i++){let a=i*pi/16;box(hub,steel,0,0,0,.51,.006,.006).rotation.z=a}
 rod(bike,black,.046,[x,.36,-.17],[x,.36,.17])
}
for(let k of [-1,1]){
 let a=[-.63,.36,k*.066],b=[-.24,.82,0],c=[-.09,.35,0],d=[.45,.86,0]
 for(let [u,v] of [[a,b],[a,c],[b,c],[b,d],[c,d]])rod(bike,lime,.033,u,v)
 rod(bike,black,.03,[.63,.36,k*.075],[.42,.96,k*.06])
 rod(bike,black,.023,[.42,.96,0],[.46,1.18,k*.3])
 rod(bike,black,.035,[.46,1.18,k*.22],[.46,1.18,k*.39])
 for(let x of [-.31,.31])rod(deck,white,.058,[x,.06,k*.08],[x,.06,k*.145])
 box(deck,lime,k*.5,.16,0,.21,.05,.29).rotation.z=k*.31
}
box(deck,black,0,.13,0,.86,.06,.29)
ball(bike,black,-.29,.88,0,.17,.055,.09)
ring(bike,black,-.09,.35,0,.1,.023)
let phase=0
const shadowCanvas=document.createElement('canvas')
shadowCanvas.width=shadowCanvas.height=128
const brush=shadowCanvas.getContext('2d')
const shadowTexture=new T.CanvasTexture(shadowCanvas)
const silhouette=cast(0,0,7,7)
silhouette.material=shadeMat.clone();silhouette.material.map=shadowTexture
function movingShadow(){
 silhouette.visible=!doll
 if(doll)return
 const hill=bank(p.x)
 const inside=p.x>=crest&&p.x<-8&&Math.abs(p.z)<hill.half
 silhouette.position.set(p.x,.018+(inside?hill.height:0),p.z)
 silhouette.rotation.set(-pi/2,0,inside?Math.atan(hill.grade):0,'ZXY')
 root.updateMatrixWorld(true)
 brush.clearRect(0,0,128,128)
 function stroke(a,b,width){
 brush.beginPath();brush.lineWidth=width;brush.lineCap='round';brush.strokeStyle='white'
 for(let pt of [a,b]){
 const pos=pt.clone().applyMatrix4(tilt.matrixWorld).sub(p)
 brush.lineTo(64+18*(pos.x-pos.y*1.2),64+18*(pos.z+pos.y*1.3))
 }
 brush.stroke()
 }
 for(const limb of parts.limbs){stroke(limb.a,limb.b,4);stroke(limb.b,limb.c,3)}
 let hip=parts.torso.position
 stroke(hip,new V(0,hip.y+.51,0),8)
 stroke(new V(0,hip.y+.53,0),new V(.12,hip.y+.8,0),6)
 stroke(new V(-.56,.16,0),new V(.56,.16,0),4)
 if(!skate)for(let x of [-.63,.63])stroke(new V(x,0,0),new V(x,.67,0),4)
 shadowTexture.needsUpdate=true
}
const skins=['front','rear'].map(id=>{
 const map=new T.Texture(document.getElementById(id));map.colorSpace=T.SRGBColorSpace;map.needsUpdate=true
 return new T.MeshStandardMaterial({map,roughness:.87,emissiveMap:map,emissive:0x777777,side:T.DoubleSide})
})
// Cross sections with front and rear portrait UVs. Height, depth, width, photo row, crop width, forward offset.
function form(parent,sections){
 const g=new T.BufferGeometry(),verts=[],uv=[],index=[]
 for(let side=0;side<2;side++){
 const first=index.length
 sections.forEach(([y,d,w,row,crop,x=0],j)=>{
 for(let i=0;i<=16;i++){
 const a=(i/16-.5+side)*pi,offset=verts.length/3
 verts.push(x+Math.cos(a)*d,y,Math.sin(a)*w)
 uv.push(.494-Math.sin(a)*crop*(side?-1:1),1-row)
 if(i&&j)index.push(offset-18,offset-1,offset,offset-18,offset,offset-17)
 }
 })
 g.addGroup(first,index.length-first,side)
 }
 g.setIndex(index);g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals()
 parent.add(new T.Mesh(g,skins))
}
function dress(bone,leg,lower){
 const h=bone.geometry.parameters.height
 const r=leg?(lower?.088:.108):(lower?.065:.081)
 const sections=lower?[.74,.79,.76,.85,.82,1,.98,1.01]:[.86,.89,.87,.96,.95,1.05,1.07,1]
 const points=sections.map((k,i)=>new T.Vector2(r*k,h*(i/7-.5)))
 bone.geometry.dispose()
 bone.geometry=new T.LatheGeometry(points,14)
 bone.geometry.parameters.height=h
 const uv=bone.geometry.attributes.uv
 for(let i=0;i<uv.count;i++){
 const t=uv.getY(i)
 const mid=leg?.38:lower?.27:.318
 uv.setXY(i,mid+.034*Math.sin(uv.getX(i)*2*pi),1-((leg?lower?.91:.68:lower?.47:.34)-t*(leg?.16:.11)))
 }
 bone.material.map=skins[1].map;bone.material.color.set(0xffffff)
 bone.material.emissiveMap=skins[1].map;bone.material.emissive.set(0x777777)
}
let power=0
function accelerating(){return !air&&!brake&&!keys.KeyS&&!keys.ArrowDown&&(forward.size>0||keys.KeyW||keys.ArrowUp||drive)}
function moveLegs(dt){
 if(doll)return
 const hard=accelerating(),pushing=hard&&v>.1
 power+=((hard?1:0)-power)*Math.min(1,dt*7)
 if(pushing)phase+=dt*(skate?4.8+power*2:Math.min(8+power*3,2*v+power*3))
 const torso=parts.torso
 torso.position.set(skate?.08*power:-.26+.2*power,skate?.96-.11*power:1.11+power*(.11+.022*Math.cos(2*phase)),skate?0:.048*power*Math.cos(phase))
 torso.rotation.z=skate?-.16-.32*power:-.46+.17*power
 if(air){
 torso.position.y-=.125
 torso.rotation.z-=.17
 }
 torso.rotation.x=tilt.rotation.x*.26
 parts.head.rotation.y=tilt.rotation.x*.8
 parts.head.rotation.z=-torso.rotation.z*.7
 for(let {arm,upper,lower,a,b,c,side} of parts.limbs){
 const k=side==='Right '?1:-1
 if(arm){
 a.set(0,.496,k*.213).applyQuaternion(torso.quaternion).add(torso.position)
 if(skate)c.set(k*.43+.14*power,1.07-.09*power+(air?.23:0)-k*tilt.rotation.x,k*.49+.12*power*Math.cos(phase))
 b.copy(a).lerp(c,.5);b.y-=.1;b.z+=k*.08
 upper[1].position.copy(a)
 }else{
 a.copy(torso.position);a.z+=k*.104
 if(!skate){
 c.x=-.09+k*.158*Math.cos(phase);c.y=.46-k*.158*Math.sin(phase)
 }else if(k<0){
 const kick=pushing?Math.max(0,Math.sin(phase)):0
 c.z=-.065-.24*kick;c.x=-.295+(.45+.32*power)*Math.sin(phase*2)*kick;c.y=.24-.148*Math.min(1,2*kick)
 }
 const delta=c.clone().sub(a),bend=Math.sqrt(Math.max(0,.477**2-delta.lengthSq()/4))
 b.copy(a).lerp(c,.5).addScaledVector(new V(-delta.y,delta.x,0).normalize(),bend)
 }
 lower[1].position.copy(c);lower[2].position.copy(b)
 for(let [bone,start,end] of [[upper[0],a,b],[lower[0],b,c]]){
 bone.position.copy(start).lerp(end,.5)
 bone.scale.y=start.distanceTo(end)/bone.geometry.parameters.height
 bone.quaternion.setFromUnitVectors(new V(0,1,0),end.clone().sub(start).normalize())
 }
 }
}
let currentRide=skate,parts,doll,mouse=0,drive=false,brake=false
function rider(){
bike.visible=!skate;deck.visible=skate;body.traverse(o=>{if(o.isMesh){o.geometry.dispose();if(!Array.isArray(o.material))o.material.dispose()}});body.clear()
let torso=group(body,skate?0:-.26,skate?.96:1.11,0);torso.rotation.z=skate?-.16:-.46
form(torso,[[-.09,.03,.055,.54,.05],[-.04,.13,.18,.51,.115],[.05,.15,.195,.478,.132],[.09,.16,.21,.46,.135],[.14,.17,.208,.433,.135],[.26,.157,.195,.35,.123],[.43,.164,.22,.25,.135],[.51,.152,.222,.205,.15],[.57,.131,.17,.18,.116],[.638,.112,.12,.145,.09],[.655,.06,.09,.134,.067]])
rod(torso,0x925e40,.078,[0,.545,0],[.03,.78,0])
// Folded hood and ribbed collar
ball(torso,0x20372f,-.128,.494,0,.089,.125,.177)
for(let k of [-1,1])ball(torso,pink,-.093,.559,k*.096,.101,.059,.094).rotation.z=.42
let head=group(torso,.025,.65,0)
parts={torso,head,limbs:[]}
form(head,[[0,.054,.045,.142,.033,.063],[.048,.128,.099,.126,.05,.018],[.113,.145,.12,.091,.066],[.164,.152,.132,.065,.074],[.19,.165,.145,.055,.075],[.24,.158,.14,.031,.069],[.277,.114,.108,.017,.047],[.296,.002,.002,.011,0]])
ball(head,0x32261f,-.089,.099,0,.071,.083,.116)
ball(head,black,-.01,.174,0,.164,.019,.146)
ball(head,0xb47552,.146,.105,0,.023,.028,.018)
for(let k of [-1,1]){
 ball(head,0xaf724f,-.004,.094,k*.122,.026,.037,.014)
 rod(head,black,.006,[.006,.19,k*.132],[.067,.012,k*.082])
 for(let j=-1;j<=1;j++)ball(head,black,-.14,.213,k*.047+j*.013,.014,.018,.009)
}
for(let k of [-1,1]){
let knee=[skate?k*.25+.12:.145,skate?.58:.79+k*.08,k*.165],foot=[skate?k*.295:-.09+k*.16,skate?.24:.46+k*.08,k*(skate?.065:.16)]
let startIndex=body.children.length
rod(body,black,.144,[torso.position.x,torso.position.y,k*.104],knee,.112)
rod(body,0x242321,.115,knee,foot,.078)
let shoe=group(body,...foot);if(skate)shoe.rotation.y=1.3
ball(shoe,white,.04,-.056,0,.173,.031,.087)
ball(shoe,0x875637,.044,-.019,0,.163,.058,.083)
ball(shoe,0x704327,-.023,.016,0,.092,.078,.081)
for(let j=0;j<3;j++)rod(shoe,white,.006,[.046+j*.023,.062-j*.011,-.049],[.046+j*.023,.062-j*.011,.049])
let shoulder=[skate?.08:-.04,skate?1.4:1.54,k*.225],elbow=[skate?k*.33:.105,skate?1.23:1.25,k*.38],hand=skate?[k*.62,1.14,k*.48]:[.46,1.18,k*.31]
rod(body,pink,.112,shoulder,elbow,.093);rod(body,pink,.094,elbow,hand,.068);const palm=group(body,...hand)
ball(palm,0xad7353,0,.011,0,.054,.055,.052)
for(let j=0;j<4;j++){
 const finger=ball(palm,0xb67b59,skate?.017:.042,-.027,(j-1.5)*.022,.016,.044-j*.003,.013)
 finger.rotation.z=skate?k*.51:-.32
}
ball(palm,0xa86c4c,-.007,-.016,-k*.046,.021,.041,.021).rotation.z=.7
let [thigh,shin,boot,sleeve,cuff,glove]=body.children.slice(startIndex)
dress(thigh,true,false);dress(shin,true,true);dress(sleeve,false,false);dress(cuff,false,true)
let side=k>0?'Right ':'Left '
let array=x=>new V(...x)
parts.limbs.push({upper:[thigh],lower:[shin,boot,ball(body,black,...knee,.092)],a:new V(torso.position.x,torso.position.y,k*.104),b:array(knee),c:array(foot),arm:false,side},
{upper:[sleeve,ball(body,pink,...shoulder,.088)],lower:[cuff,glove,ball(body,pink,...elbow,.072)],a:array(shoulder),b:array(elbow),c:array(hand),arm:true,side})
}
root.traverse(o=>{if(o.isMesh)o.castShadow=true})
}
rider()
const beacon=group()
for(let k of [-1,1]){
 const bar=box(beacon,0xffbe21,0,.39,k*.56,.22,.33,1.55)
 bar.rotation.x=-k*.62
 bar.material.emissive.setHex(0x995500)
}
const drawMap=mapView()
let goal,clock=0,replayStart=0,replayEnd=0,scored=false
function playReplay(full=false){
 state='replay';report.hidden=true;replayBar.hidden=false
 replayStart=full?0:Math.max(0,doll.highlight-.43)
 replayEnd=full?doll.film.length:Math.min(doll.film.length,replayStart+1.48)
 clock=replayStart;last=performance.now();queue()
}
function finishReplay(){
 doll.film.seek(doll.film.length)
 replayBar.hidden=true
 if(!scored){score();scored=true}
 else{state='end';report.hidden=false}
}
watch.onclick=()=>playReplay(true)
skip.onclick=finishReplay
let state='menu',keys={},angle,v,vy,floor,air,time,high=0,p=root.position,dir=new V,focus=new V
try{high=+localStorage.wipeBest||0}catch{}best.textContent=high
function reset(mode){
 mix();if(mode==="ride")enable()
phase=power=0;doll?.dispose();doll=null;drive=brake=false;mouse=0
replayBar.hidden=true;tracker.hidden=mode!=='ride';scored=false
beacon.visible=mode==='ride'
if(mode==='ride')goal=arrange()
if(currentRide!==skate){currentRide=skate;rider()}
state=mode;last=performance.now();keys={};document.body.classList.toggle('playing',mode!=='menu');queue()
menu.hidden=shade.hidden=mode!='menu';report.hidden=true;hud.hidden=mode!='ride'
p.set(crest,bank(crest).height,0);bike.rotation.x=deck.rotation.x=0;angle=v=vy=floor=time=0;air=false;tilt.rotation.set(0,0,0);root.rotation.y=0;body.rotation.set(0,0,0);body.position.set(0,0,0);bike.position.y=deck.position.y=0
floor=bank(p.x).grade;tilt.rotation.z=Math.atan(floor);dir.set(1,0,0)
cam.position.set(crest-5,p.y+6.15,.65)
}
start.disabled=false
reset('ride')
start.onclick=retry.onclick=()=>reset('ride');back.onclick=()=>reset('menu')
function crash(){
beacon.visible=false
 if(state!='ride')return
 let velocity=dir.clone().multiplyScalar(v)
 velocity.y=air?vy:v*floor+.35
 doll=fall({scene,body,parts,ride:skate?deck:bike,skate,ramps,rails,velocity,impact,spin:tilt.rotation.x*7+1.3})
 tracker.hidden=true;mix();state='crash';hud.hidden=true;time=0
}
function jump(){if(state==='ride'&&!air){air=true;vy=v*floor+(skate?2.25:1.9)
 if(p.x>=-8&&p.x<=-1)vy+=1.6*(1-(p.x+1)**2/49)}}
oncontextmenu=e=>e.preventDefault()
onmousedown=e=>{
 if(state!=='ride'||e.target.id==='audioSwitch')return
 if(e.button===0){drive=true;mouse=T.MathUtils.clamp((innerWidth/2-e.clientX)*3/innerWidth,-1,1)}
 if(e.button===2)brake=true
 if(e.button===1){e.preventDefault();crash()}
}
onmousemove=e=>{if(state==='ride'&&drive)mouse=T.MathUtils.clamp((innerWidth/2-e.clientX)*3/innerWidth,-1,1)}
onmouseup=e=>{if(!e.button){drive=false;mouse=0}if(e.button===2)brake=false}
onwheel=e=>{if(state==='ride'){e.preventDefault();if(e.deltaY<0)jump();else if(e.deltaY>0)crash()}}
onkeydown=e=>{
if(e.repeat||state==='end'&&e.target.tagName==='BUTTON'&&['Space','Enter'].includes(e.code))return
let k=e.code;keys[k]=true
if(['Space','Enter','ArrowUp','ArrowDown'].includes(k))e.preventDefault()
if(state==='replay'&&['Space','Escape','Enter'].includes(k)){finishReplay();return}
if(k=='Escape')reset('menu')
if(k=='KeyR'||k=='Enter'&&state!='ride')reset('ride')
if(state!='ride')return
if(k=='Space')jump()
if(k=='KeyF')crash()
}
onkeyup=e=>keys[e.code]=false;onblur=()=>{keys={};drive=brake=false;mouse=0}
function score(){
let points=0,entries=[...doll.hits.values()].sort((a,b)=>b.points-a.points),n=entries.length
list.innerHTML=n?'':'No significant impact'
for(let {zone,name,speed,points:val} of entries){
 points+=val
 list.insertAdjacentHTML('beforeend','<div><b>+'+val+'</b>'+name+'<br><small>'+zone+(/broken|fracture/i.test(name)&&/ (Arm|Forearm|Shin|Thigh)$/.test(zone)?' · X-ray':'')+' · '+speed.toFixed(1)+' m/s　↗</small></div>')
}
showDamage(entries)
const bonus=doll.props.some(prop=>prop.o===goal&&prop.struck)
if(bonus)points+=150
label.textContent=(points>high?'NEW BEST':'CRASH REPORT')+'　/　'+n+(n===1?' INJURY':' INJURIES')
const wrecks=doll.props.filter(prop=>prop.broken).map(({o})=>({bin:'Dumpster lid torn off',cart:'Cart smashed',table:'Table splintered',car:'Windows shattered',crate:'Crates smashed'})[o.type])
if(wrecks.length)label.textContent+=' · '+wrecks.join(' + ')
if(bonus)label.textContent+=' · TARGET +150'
best.textContent=high=Math.max(points,high);try{localStorage.wipeBest=high}catch{}
total.innerHTML=points+' <b>PTS</b>';report.hidden=false;list.scrollTop=0;state='end'
}
function force(speed,boost,braking){
 const effort=braking?0:boost?11*Math.max(0,1-speed/35):0
 return effort-.12-.002*speed*speed-(braking?13:0)
}
// Estimate the range from the lip assuming current throttle and a straight run.
function estimate(){
 let speed=v,vertical=vy,height=p.y,offset=p.x+1
 if(!air){
 const braking=brake||keys.KeyS||keys.ArrowDown,boost=accelerating()
 let grade=floor
 if(speed<0)return 0
 for(let x=p.x;x< -1;x+=.4){
 const next=Math.min(-1,x+.4),g=next>=-8?.75:bank(next).grade
 const energy=speed**2+2*(next-x)*(force(speed,boost,braking)-9.81*grade/(1+grade*grade))
 if(energy<=0)return 0
 speed=Math.sqrt(energy*(1+grade*grade)/(1+g*g));grade=g
 }
 height=5.25;vertical=speed*.75;offset=0
 }
 return Math.max(0,Math.round(offset+speed*dir.x*(vertical+Math.sqrt(vertical**2+19.62*height))/9.81))
}
function step(dt){
if(state==='ride'){
moveCarts(dt)
let steer=+(keys.KeyA||keys.ArrowLeft||false)-(keys.KeyD||keys.ArrowRight||false)
steer=steer||(Math.abs(mouse)>.12?mouse:0)
if(!air){
 const braking=brake||keys.KeyS||keys.ArrowDown
 const resistance=.12+.002*v*v+(braking?13:0)
 const effort=force(Math.abs(v),accelerating(),braking)+resistance
 const speed=v+(effort-9.81*floor/(1+floor*floor))*dt
 v=Math.sign(speed)*Math.max(0,Math.abs(speed)-resistance*dt)
 // Aim by nudging across the run. Center the bars quickly on release.
 if(p.x<=-1&&Math.abs(angle)<1.2){
 const turn=steer*Math.min(.45,8/Math.max(1,Math.abs(v)))
 angle+=(turn-angle)*(1-Math.exp(-13*dt))
 tilt.rotation.x+=(-steer*.32-tilt.rotation.x)*dt*10
 }else{
 angle+=steer*Math.sign(v)*Math.min(1.85,Math.abs(v)*.5)*dt
 tilt.rotation.x+=(-steer*.42-tilt.rotation.x)*dt*9
 }
}
for(let wheel of wheels)wheel.rotation.z-=v*dt/.36
root.rotation.y=angle;dir.set(Math.cos(angle),0,-Math.sin(angle));p.addScaledVector(dir,v*dt)
if(!air&&p.x>=crest&&p.x<=-1){
 const limit=bank(p.x).half-.36
 p.z=T.MathUtils.clamp(p.z,-limit,limit)
 if(Math.abs(p.z)>=limit&&Math.sign(dir.z)===Math.sign(p.z))angle=0
}
let y=0,slope=0
if(p.x<=-8&&p.x>=crest){
 const hill=bank(p.x)
 if(Math.abs(p.z)<=hill.half){y=hill.height;slope=hill.grade*dir.x}
}
for(let r of ramps){
let x=(p.x-r.x)*r.d
if(Math.abs(x)<=3.5&&Math.abs(p.z-r.z)<r.w/2){y=(x+3.5)*r.h/7;slope=r.h/7*r.d*dir.x}
}
if(y>p.y+.32){crash();return}
if(!air&&p.y>y+.18){air=true;vy=v*floor}
if(!air&&floor!==slope)v*=Math.hypot(1,floor)/Math.hypot(1,slope)
if(air){
p.y+=vy*dt-4.905*dt*dt;vy-=9.81*dt
if(p.y<=y&&vy<=v*slope){
 p.y=y
 const normal=(v*slope-vy)/Math.hypot(1,slope)
 if(normal>(skate?5.3:6.2)){crash();return}
 v=(v+vy*slope)/(1+slope*slope)
 air=false;vy=0
}
}else p.y=y
floor=slope
tilt.rotation.z+=((air?Math.atan2(vy,v+4):Math.atan(slope))-tilt.rotation.z)*dt*8

if(contact(p,skate)||Math.max(Math.abs(p.x),Math.abs(p.z))>123.9||rails.some(r=>Math.abs(p.x-r.x)<4.65&&Math.abs(p.z-r.z)<.31&&p.y<.85))crash()
}else if(state==='crash'){
time+=dt
if(doll.advance(dt))playReplay()
}}
function frame(now){
 pending=0
 if(state==='menu'||document.hidden||lost)return
 if(now-last<32){queue();return}
 if(now-last>60&&scale===1&&++slow>=8){scale=.7;resize()}
 let dt=Math.min(.067,(now-last)/1000);last=now
if(state==='replay'){
 clock+=dt*.35
 if(clock>=replayEnd){finishReplay();return}
 focus.copy(doll.film.seek(clock))
 const angle=.45+1.6*(clock-replayStart)/(replayEnd-replayStart)
 cam.position.set(focus.x+Math.cos(angle)*3.35,focus.y+1.56,focus.z+Math.sin(angle)*3.35)
 cam.lookAt(focus);horizon.position.set(cam.position.x,22,cam.position.z)
 progressBar.style.width=100*(clock-replayStart)/(replayEnd-replayStart)+'%'
 renderer.render(scene,cam);queue();return
}
moveLegs(dt)
if(state==="ride")bike.rotation.x=deck.rotation.x=0
for(let n=Math.ceil(dt*100);n>0;n--){step(dt/n);dt-=dt/n}
if(state==='ride'){
mix(v,air,skate)
const distance=estimate()
beacon.position.set(goal.x,3.2+.18*Math.sin(performance.now()*.005),goal.z)
drawMap(distance,p.z+(distance-p.x-1)*Math.tan(-angle),goal)
hud.innerHTML='<b>'+Math.round(Math.abs(v)*Math.hypot(1,air?0:floor)*3.6)+' KM/H</b>　'+(p.x<crest+1&&!accelerating()?'CREST · 26.4 M':air?'IN AIR':accelerating()?(skate?'POWER PUSH':'STANDING SPRINT'):skate?'SKATEBOARD':'BMX')
if(p.x< -1||air)hud.innerHTML+='<div style="margin-top:7px">EST. LANDING　'+distance+' M</div>'
}
let target=p.clone().addScaledVector(dir,-4.8);target.y=2.85+p.y+Math.min(3.3,Math.max(0,(-8-p.x)*.32))+(air?3.5:0)
if(state==='crash'||state==='end'){target.copy(doll.center).addScaledVector(dir,-3.8).add(new V(-dir.z*5,3.65,dir.x*5));target.x=T.MathUtils.clamp(target.x,-123,123);target.z=T.MathUtils.clamp(target.z,-123,123)}
if(!doll)target.add(new V(-dir.z*.65,0,dir.x*.65));cam.position.lerp(target,.47);focus.copy(p).addScaledVector(dir,p.x<-8?3:1.2);focus.y+=p.x<-8?.63:1;if(air&&!doll){focus.addScaledVector(dir,4);focus.y-=Math.min(5,p.y*.24)}if(doll)focus.copy(doll.center);cam.lookAt(focus);if(state==='end')cam.rotateY(.12)
horizon.position.set(cam.position.x,22,cam.position.z)
shadow.visible=!doll&&p.y<.1;shadow.position.set(p.x,.013,p.z);shadow.rotation.y=angle
movingShadow();renderer.render(scene,cam)
if(state!=='end')queue()
}
}
