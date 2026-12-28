import {fall} from './physics.js'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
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
const scene=new T.Scene,cam=new T.PerspectiveCamera(44,1,.03,230),renderer=new T.WebGLRenderer({antialias:false,powerPreference:"low-power",alpha:true}),V=T.Vector3,pi=Math.PI,rand=Math.random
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
scene.fog=new T.FogExp2(0xffaaa1,.014)
scene.add(new T.HemisphereLight(0xffeeee,0xbc9bee,1.85))
let sun=new T.DirectionalLight(0xffda9a,2.1);sun.position.set(6,5,-4);scene.add(sun)
const black=0x171629,white=0xfff5ea,lime=0xcaff10,pink=0xff365c,steel=0x514c69
function put(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
function group(p=scene,x=0,y=0,z=0){return put(p,new T.Group,x,y,z)}
function mesh(p,g,c,x,y,z){return put(p,new T.Mesh(g,new T.MeshStandardMaterial({color:c,flatShading:false,roughness:c===steel?.36:.7,metalness:c===steel?.45:0})),x,y,z)}
function box(p,c,x,y,z,a,b,d){return mesh(p,new T.BoxGeometry(a,b,d),c,x,y,z)}
function ball(p,c,x,y,z,a,b=a,d=a){let o=mesh(p,new T.SphereGeometry(1,16,10),c,x,y,z);o.scale.set(a,b,d);return o}
function rod(p,c,r,a,b,t=r){let u=new V(...a),v=new V(...b),m=u.clone().lerp(v,.5),o=mesh(p,new T.CylinderGeometry(t,r,u.distanceTo(v),10),c,...m);o.quaternion.setFromUnitVectors(new V(0,1,0),v.sub(u).normalize());return o}
function ring(p,c,x,y,z,r,w){return mesh(p,new T.TorusGeometry(r,w,9,40),c,x,y,z)}
let disk=ball(scene,white,13,8,-62,7);disk.material=new T.MeshBasicMaterial({color:0xffedac,fog:false})
const concrete=document.createElement('canvas')
concrete.width=concrete.height=512
const ctx=concrete.getContext('2d')
ctx.fillStyle='#dfdedc';ctx.fillRect(0,0,512,512)
for(let j=0;j<42000;j++){
 ctx.fillStyle=rand()<.5?'#221e371b':'#ffffff67'
 ctx.fillRect(rand()*512,rand()*512,rand()*2,rand()*2)
}
for(let i=0;i<22;i++){
 ctx.strokeStyle='#342b4012';ctx.lineWidth=rand()*4
 ctx.beginPath();ctx.arc(rand()*512,rand()*512,90+rand()*350,1,1+rand()*2);ctx.stroke()
}
const grain=new T.CanvasTexture(concrete)
grain.wrapS=grain.wrapT=T.RepeatWrapping;grain.repeat.set(17,17);grain.anisotropy=1
let pad=box(scene,0xb5acb2,0,-.11,0,85,.2,85)
pad.material.map=grain;pad.receiveShadow=true
for(let j=-40;j<=40;j+=5){box(scene,0x726883,j,0,0,.018,.003,80);box(scene,0x726883,0,0,j,80,.003,.018)}
let rails=[],ramps=[]
for(let i=0;i<4;i++){
 let side=group();side.rotation.y=i*pi/2
 box(side,steel,0,.48,-40,81,1,1);box(side,pink,0,1,-40,81,.1,1)
 for(let j=-40;j<40;j+=4){
 let h=3+rand()*13
 let block=box(side,0x564678,j,h/2-1,-57-rand()*9,4,h,6)
let windows=document.createElement('canvas');windows.width=64;windows.height=192
let g=windows.getContext('2d');g.fillStyle='#494766';g.fillRect(0,0,64,192)
for(let row=4;row<190;row+=12)for(let col=3;col<60;col+=10){
g.fillStyle=rand()<.14?'#f6b47e':'#30314f';g.fillRect(col,row,6,7)}
block.material.color.set(0xffffff);block.material.map=new T.CanvasTexture(windows);block.material.map.colorSpace=T.SRGBColorSpace
 if(j%16)continue
 let palm=group(side,j,0,-42),y=8+rand()*5
 rod(palm,black,.32,[0,0,0],[1,y,0],.14)
 for(let k=0;k<10;k++){let leaf=group(palm,1,y,0);leaf.rotation.y=k*2.4;leaf.rotation.z=rand()*.6
 rod(leaf,0x253353,.09,[0,0,0],[1.9,.5,0],.52);rod(leaf,0x253353,.52,[1.9,.5,0],[3.6,-1,0],.02)}
 }
}
function ramp(x,z,h,w,d=1){
 let p=group(scene,x,0,z);if(d<0)p.rotation.y=pi
 let l=7,angle=Math.atan(h/l),len=Math.hypot(l,h)
 ramps.push({x,z,h,w,d})
 let s=new T.Shape;s.moveTo(-3.5,0);s.lineTo(3.5,h);s.lineTo(3.5,0)
 mesh(p,new T.ExtrudeGeometry(s,{depth:w,bevelEnabled:false}),steel,0,0,-w/2)
 let top=group(p,0,h/2,0);top.rotation.z=angle
 box(top,0x433e60,0,0,0,len,.04,w).receiveShadow=true
 for(let k of [-1,1]){
 box(top,pink,0,.025,k*(w/2-.13),len,.02,.25)
 for(let j=-1;j<=1;j++)box(top,lime,j*.95,.03,k*.54,.23,.02,1.32).rotation.y=-k*.57
 }
 box(top,white,len/2,.05,0,.11,.11,w)
}
ramp(-8,0,4,7);ramp(19,0,6,9,-1)
for(let k of [-1,1]){ramp(-19,k*17,6,10);ramp(8,k*18,3,7);ramp(29,k*25,5,9,-1);ramp(-30,k*29,4,6,-1)
for(let [x,z] of [[3,k*7],[-10,k*26],[26,k*11]]){
rails.push({x,z});box(scene,pink,x,.82,z,9,.13,.13)
for(let a of [-4,0,4])box(scene,black,x+a,.4,z,.12,.8,.12)
}}
// Batch unmoving park geometry once, leaving the rider and sky separate.
scene.updateMatrixWorld(true)
const batches=new Map()
scene.traverse(o=>{
 if(!o.isMesh||o===disk||o.material.map)return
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
let currentRide=skate,parts,doll,mouse=0,drive=false,brake=false
function rider(){
bike.visible=!skate;deck.visible=skate;body.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose()}});body.clear()
let torso=group(body,skate?0:-.26,skate?.96:1.11,0);torso.rotation.z=skate?-.16:-.46
rod(torso,pink,.224,[0,0,0],[0,.55,0],.255)
rod(torso,black,.231,[0,-.009,0],[0,.081,0]);ball(torso,black,0,0,0,.202,.13,.213)
ball(torso,pink,-.14,.52,0,.19,.14,.26)
rod(torso,0xac593c,.106,[0,.48,0],[.038,.73,0])
let head=group(torso)
parts={torso,head,limbs:[]}
ball(head,0xb76c49,.04,.79,0,.173,.221,.166)
ball(head,black,.03,.875,0,.204,.185,.198)
ball(head,lime,.03,.923,0,.21,.16,.206).material.roughness=.27
ball(head,black,.166,.81,0,.067,.063,.164)
for(let k of [-1,1]){
 ball(head,0xc17f59,.008,.765,k*.163,.032,.048,.019)
 rod(head,black,.011,[.02,.85,k*.183],[.1,.61,k*.087])
 for(let j of [-1,0,1])ball(head,black,.04+j*.07,1.032,k*.126,.026,.012,.014)
 ball(torso,0xbf163b,-.092,.52,k*.13,.157,.121,.112)
}
for(let k of [-1,1]){
let knee=[skate?k*.25+.12:.145,skate?.58:.79+k*.08,k*.165],foot=[skate?k*.295:-.09+k*.16,skate?.24:.46+k*.08,k*(skate?.065:.16)]
let startIndex=body.children.length
rod(body,black,.144,[torso.position.x,torso.position.y,k*.104],knee,.112)
rod(body,0x302e48,.115,knee,foot,.078)
let shoe=group(body,...foot);if(skate)shoe.rotation.y=1.3
box(shoe,white,.04,-.062,0,.31,.045,.16);box(shoe,black,.04,0,0,.3,.105,.15);box(shoe,lime,.04,0,0,.13,.035,.16)
let shoulder=[skate?.08:-.04,skate?1.4:1.54,k*.225],elbow=[skate?k*.33:.105,skate?1.23:1.25,k*.38],hand=skate?[k*.62,1.14,k*.48]:[.46,1.18,k*.31]
rod(body,pink,.112,shoulder,elbow,.093);rod(body,pink,.094,elbow,hand,.068);ball(body,black,...hand,.084)
let [thigh,shin,boot,sleeve,cuff,glove]=body.children.slice(startIndex)
let side=k>0?'Right ':'Left '
let array=x=>new V(...x)
parts.limbs.push({upper:[thigh],lower:[shin,boot,ball(body,black,...knee,.111)],a:new V(torso.position.x,torso.position.y,k*.104),b:array(knee),c:array(foot),arm:false,side},
{upper:[sleeve,ball(body,pink,...shoulder,.11)],lower:[cuff,glove,ball(body,pink,...elbow,.092)],a:array(shoulder),b:array(elbow),c:array(hand),arm:true,side})
}
root.traverse(o=>{if(o.isMesh)o.castShadow=true})
}
rider()
let state='menu',keys={},angle,v,vy,floor,air,time,high=0,p=root.position,dir=new V,focus=new V
try{high=+localStorage.wipeBest||0}catch{}best.textContent=high
function reset(mode){
doll?.dispose();doll=null;drive=brake=false;mouse=0
if(currentRide!==skate){currentRide=skate;rider()}
state=mode;last=performance.now();keys={};document.body.classList.toggle('playing',mode!=='menu');queue()
menu.hidden=shade.hidden=mode!='menu';report.hidden=true;hud.hidden=mode!='ride'
p.set(-30,0,0);bike.rotation.x=deck.rotation.x=0;angle=v=vy=floor=time=0;air=false;tilt.rotation.set(0,0,0);root.rotation.y=0;body.rotation.set(0,0,0);body.position.set(0,0,0);bike.position.y=deck.position.y=0
cam.position.set(-35,2.55,0)
}
start.disabled=false
reset('ride')
start.onclick=retry.onclick=()=>reset('ride');back.onclick=()=>reset('menu')
function crash(){
 if(state!='ride')return
 let velocity=dir.clone().multiplyScalar(v)
 velocity.y=air?vy:Math.min(4,v*floor)+.8
 doll=fall({scene,body,parts,ride:skate?deck:bike,skate,ramps,rails,velocity,spin:tilt.rotation.x*7+1.3})
 state='crash';hud.hidden=true;time=0
}
function jump(){if(state==='ride'&&!air){air=true;vy=skate?7:6}}
oncontextmenu=e=>e.preventDefault()
onmousedown=e=>{
 if(state!=='ride')return
 if(e.button===0){drive=true;mouse=T.MathUtils.clamp((innerWidth/2-e.clientX)*3/innerWidth,-1,1)}
 if(e.button===2)brake=true
 if(e.button===1){e.preventDefault();crash()}
}
onmousemove=e=>{if(state==='ride'&&drive)mouse=T.MathUtils.clamp((innerWidth/2-e.clientX)*3/innerWidth,-1,1)}
onmouseup=e=>{if(!e.button){drive=false;mouse=0}if(e.button===2)brake=false}
onwheel=e=>{if(state==='ride'){e.preventDefault();if(e.deltaY<0)jump();else if(e.deltaY>0)crash()}}
onkeydown=e=>{
if(e.repeat)return
let k=e.code;keys[k]=true
if(['Space','Enter','ArrowUp','ArrowDown'].includes(k))e.preventDefault()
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
 points+=val;list.innerHTML+='<div><b>+'+val+'</b>'+name+'<br><small>'+zone+' · '+speed.toFixed(1)+' m/s</small></div>'
}
label.textContent=(points>high?'NEW BEST':'CRASH REPORT')+'　/　'+n+(n===1?' INJURY':' INJURIES')
best.textContent=high=Math.max(points,high);try{localStorage.wipeBest=high}catch{}
total.innerHTML=points+' <b>PTS</b>';report.hidden=false;list.scrollTop=0;state='end'
}
function step(dt){
if(state==='ride'){
let steer=+(keys.KeyA||keys.ArrowLeft||false)-(keys.KeyD||keys.ArrowRight||false)
steer=steer||(Math.abs(mouse)>.12?mouse:0)
angle+=steer*dt*(air?.65:skate?2.45:2)
v=T.MathUtils.clamp(v+dt*(air?0:brake||keys.KeyS||keys.ArrowDown?-20:drive||keys.KeyW||keys.ArrowUp?skate?10:12:-2),0,skate?18:22)
for(let wheel of wheels)wheel.rotation.z-=v*dt/.36
root.rotation.y=angle;dir.set(Math.cos(angle),0,-Math.sin(angle));p.addScaledVector(dir,v*dt)
let y=0,slope=0
for(let r of ramps){
let x=(p.x-r.x)*r.d
if(Math.abs(x)<=3.5&&Math.abs(p.z-r.z)<r.w/2){y=(x+3.5)*r.h/7;slope=r.h/7*r.d*dir.x}
}
if(y>p.y+.32){crash();return}
if(!air&&p.y>y+.18){air=true;vy=v*Math.max(0,floor)}
if(air){
vy-=12*dt;p.y+=vy*dt
if(p.y<=y&&vy<=0){p.y=y;if(vy<-10){crash();return}air=false;vy=0}
}else p.y=y
floor=slope
tilt.rotation.z+=((air?Math.atan2(vy,v+4):Math.atan(slope))-tilt.rotation.z)*dt*8
tilt.rotation.x+=(steer*.24-tilt.rotation.x)*dt*7
if(Math.max(Math.abs(p.x),Math.abs(p.z))>38.9||rails.some(r=>Math.abs(p.x-r.x)<4.65&&Math.abs(p.z-r.z)<.31&&p.y<.85))crash()
hud.innerHTML='<b>'+Math.round(v*3.6)+' KM/H</b>　'+(air?'AIRBORNE　•　F TO BAIL':skate?'SKATEBOARD':'BMX')
}else if(state==='crash'){
time+=dt
if(doll.advance(dt*(time<1?.68:1)))score()
}}
function frame(now){
 pending=0
 if(state==='menu'||document.hidden||lost)return
 if(now-last<32){queue();return}
 if(now-last>60&&scale===1&&++slow>=8){scale=.7;resize()}
 let dt=Math.min(.067,(now-last)/1000);last=now
if(state==="ride")bike.rotation.x=deck.rotation.x=0
for(let n=Math.ceil(dt*100);n>0;n--){step(dt/n);dt-=dt/n}
let target=p.clone().addScaledVector(dir,-5.4);target.y=2.7+p.y*.78
if(state==='crash'||state==='end'){target.copy(doll.center).addScaledVector(dir,-2.4).add(new V(-dir.z*3,1.52,dir.x*3));target.x=T.MathUtils.clamp(target.x,-38,38);target.z=T.MathUtils.clamp(target.z,-38,38)}
cam.position.lerp(target,.17);focus.copy(p).addScaledVector(dir,1.2);focus.y+=1;if(doll)focus.copy(doll.center);cam.lookAt(focus);if(state==='end')cam.rotateY(.12)
disk.position.set(64,10,-22)
shadow.visible=!doll&&p.y<.1;shadow.position.set(p.x,.013,p.z);shadow.rotation.y=angle
renderer.render(scene,cam)
if(state!=='end')queue()
}
}
