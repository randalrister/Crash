import * as T from 'three'
const scene=new T.Scene,cam=new T.PerspectiveCamera(44,1,.03,230),renderer=new T.WebGLRenderer({antialias:true,alpha:true}),V=T.Vector3,pi=Math.PI,rand=Math.random
document.body.prepend(renderer.domElement)
onresize=()=>{renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()};onresize()
scene.fog=new T.FogExp2(0xffaaa1,.014)
scene.add(new T.HemisphereLight(0xffeeee,0xbc9bee,1.85))
let sun=new T.DirectionalLight(0xffda9a,2.1);sun.position.set(6,5,-4);scene.add(sun)
const black=0x171629,white=0xfff5ea,lime=0xcaff10,pink=0xff365c,steel=0x514c69
function put(p,o,x,y,z){p.add(o);o.position.set(x,y,z);return o}
function group(p=scene,x=0,y=0,z=0){return put(p,new T.Group,x,y,z)}
function mesh(p,g,c,x,y,z){return put(p,new T.Mesh(g,new T.MeshStandardMaterial({color:c,flatShading:true})),x,y,z)}
function box(p,c,x,y,z,a,b,d){return mesh(p,new T.BoxGeometry(a,b,d),c,x,y,z)}
function ball(p,c,x,y,z,a,b=a,d=a){let o=mesh(p,new T.SphereGeometry(1,12,9),c,x,y,z);o.scale.set(a,b,d);return o}
function rod(p,c,r,a,b,t=r){let u=new V(...a),v=new V(...b),m=u.clone().lerp(v,.5),o=mesh(p,new T.CylinderGeometry(t,r,u.distanceTo(v),10),c,...m);o.quaternion.setFromUnitVectors(new V(0,1,0),v.sub(u).normalize());return o}
function ring(p,c,x,y,z,r,w){return mesh(p,new T.TorusGeometry(r,w,9,40),c,x,y,z)}
let disk=ball(scene,white,13,8,-62,7);disk.material=new T.MeshBasicMaterial({color:0xffedac,fog:false})
box(scene,0x998ca3,0,-.11,0,85,.2,85)
for(let j=-40;j<=40;j+=5){box(scene,0x726883,j,0,0,.018,.003,80);box(scene,0x726883,0,0,j,80,.003,.018)}
let rails=[],ramps=[]
for(let i=0;i<4;i++){
 let side=group();side.rotation.y=i*pi/2
 box(side,steel,0,.48,-40,81,1,1);box(side,pink,0,1,-40,81,.1,1)
 for(let j=-40;j<40;j+=4){
 let h=3+rand()*13
 box(side,0x564678,j,h/2-1,-57-rand()*9,4,h,6)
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
 box(top,0x433e60,0,0,0,len,.04,w)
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
let root=group(),tilt=group(root),bike=group(tilt),deck=group(tilt),body=group(tilt),shadow=ball(scene,0x211939,0,.008,0,1.25,.012,.44)
shadow.material.transparent=true;shadow.material.opacity=.44
for(let x of [-.63,.63]){
 ring(bike,black,x,.36,0,.31,.055);ring(bike,steel,x,.36,0,.26,.018)
 for(let i=0;i<10;i++){let a=i*pi/10;box(bike,steel,x,.36,0,.51,.009,.009).rotation.z=a}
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
let skate=false
function rider(){
bike.visible=!skate;deck.visible=skate;body.clear()
let torso=group(body,skate?0:-.26,skate?.96:1.11,0);torso.rotation.z=skate?-.16:-.46
rod(torso,pink,.224,[0,0,0],[0,.55,0],.255)
rod(torso,black,.23,[0,0,0],[0,.08,0])
ball(torso,pink,-.14,.52,0,.19,.14,.26)
ball(torso,0xca7650,.04,.79,0,.2,.22,.19)
ball(torso,black,.03,.875,0,.237,.2,.228)
ball(torso,lime,.03,.93,0,.24,.17,.235)
box(torso,black,.195,.81,0,.13,.092,.33)
for(let k of [-1,1]){
let knee=[skate?k*.25+.12:.145,skate?.58:.79+k*.08,k*.165],foot=[skate?k*.295:-.09+k*.16,skate?.24:.46+k*.08,k*(skate?.065:.16)]
rod(body,black,.144,[torso.position.x,torso.position.y,k*.104],knee,.112)
rod(body,0x302e48,.115,knee,foot,.078)
let shoe=group(body,...foot);if(skate)shoe.rotation.y=1.3
box(shoe,white,.04,-.062,0,.31,.045,.16);box(shoe,black,.04,0,0,.3,.105,.15);box(shoe,lime,.04,0,0,.13,.035,.16)
let shoulder=[skate?.08:-.04,skate?1.4:1.54,k*.225],elbow=[skate?k*.33:.105,skate?1.23:1.25,k*.38],hand=skate?[k*.62,1.14,k*.48]:[.46,1.18,k*.31]
rod(body,pink,.112,shoulder,elbow,.093);rod(body,pink,.094,elbow,hand,.068);ball(body,black,...hand,.084)
}}
rider()
const injuries=[
'Grass burn|Scraped palm|Bruised shin|Split lip|Black eye|Stubbed toe|Grazed knee|Bruised elbow|Bloody nose|Road rash|Bruised hip|Split eyebrow',
'Jammed finger|Chipped tooth|Sprained thumb|Twisted ankle|Pulled hamstring|Wrist sprain|Neck strain|Broken toe|Broken finger|Bruised rib|Torn calf muscle|Sprained knee',
'Broken nose|Knocked-out tooth|Dislocated elbow|Broken arm|Fractured wrist|Dislocated shoulder|Broken hand|Cracked rib|Torn biceps|Broken foot|Whiplash|Torn meniscus',
'Broken collarbone|Broken ankle|Broken jaw|Broken leg|Concussion|Shattered kneecap|Torn ACL|Fractured heel|Broken shoulder blade|Broken tailbone|Cracked cheekbone|Torn Achilles',
'Fractured sternum|Dislocated hip|Crushed wrist|Fractured eye socket|Torn rotator cuff|Multiple broken ribs|Fractured femur|Ruptured tendon|Crushed ankle|Shattered elbow',
'Fractured pelvis|Skull fracture|Collapsed lung|Broken back|Spinal compression|Crushed vertebra|Complex spinal fracture|Shattered hip'
].map(s=>s.split('|'))
let state='menu',keys={},angle,v,vy,floor,air,time,impact,high=0,p=root.position,dir=new V,focus=new V
try{high=+localStorage.wipeBest||0}catch{}best.textContent=high
function reset(mode){
state=mode;keys={};menu.hidden=shade.hidden=mode!='menu';report.hidden=true;hud.hidden=mode!='ride'
p.set(-30,0,0);bike.rotation.x=deck.rotation.x=0;angle=v=vy=floor=time=0;air=false;tilt.rotation.set(0,0,0);root.rotation.y=0;body.rotation.set(0,0,0);body.position.set(0,0,0);bike.position.y=deck.position.y=0
cam.position.set(-35,2.55,0)
}
reset('menu')
bmx.onclick=board.onclick=e=>{skate=e.currentTarget===board;board.classList.toggle('on',skate);bmx.classList.toggle('on',!skate);rider()}
start.onclick=retry.onclick=()=>reset('ride');back.onclick=()=>reset('menu')
function crash(power){if(state!='ride')return;impact=power;state='crash';hud.hidden=true;time=0;vy=Math.max(3,vy*.45);v*=.58}
onkeydown=e=>{
if(e.repeat)return
let k=e.code;keys[k]=true
if(['Space','Enter','ArrowUp','ArrowDown'].includes(k))e.preventDefault()
if(k=='Escape')reset('menu')
if(k=='KeyR'||k=='Enter'&&state!='ride')reset('ride')
if(state!='ride')return
if(k=='Space'&&!air){air=true;vy=skate?7:6}
if(k=='KeyF'&&(v>1||air))crash(v+Math.sqrt(38*p.y)+Math.abs(vy)*.4)
}
onkeyup=e=>keys[e.code]=false;onblur=()=>keys={}
function score(){
let points=0,used=new Set,n=Math.min(11,1+Math.floor(impact/4))
list.innerHTML=''
while(used.size<n){
let tier=Math.min(5,Math.floor(rand()*(1+impact/6.7))),row=injuries[tier],i=Math.floor(rand()*row.length),name=row[i]
if(used.has(name))continue
used.add(name)
let val=[2,9,22,37,55,85][tier]+(tier===5?5*i:i)
points+=val;list.innerHTML+='<div>'+name+'<b>+'+val+'</b></div>'
}
label.textContent=(points>high?'NEW BEST':'CRASH REPORT')+'　/　'+n+(n===1?' INJURY':' INJURIES')
best.textContent=high=Math.max(points,high);try{localStorage.wipeBest=high}catch{}
total.innerHTML=points+' <b>PTS</b>';report.hidden=false;state='end'
}
function step(dt){
if(state==='ride'){
let steer=+(keys.KeyA||keys.ArrowLeft||false)-(keys.KeyD||keys.ArrowRight||false)
angle+=steer*dt*(air?.65:skate?2.45:2)
v=T.MathUtils.clamp(v+dt*(air?0:keys.KeyS||keys.ArrowDown?-20:keys.KeyW||keys.ArrowUp?skate?10:12:-2),0,skate?18:22)
root.rotation.y=angle;dir.set(Math.cos(angle),0,-Math.sin(angle));p.addScaledVector(dir,v*dt)
let y=0,slope=0
for(let r of ramps){
let x=(p.x-r.x)*r.d
if(Math.abs(x)<=3.5&&Math.abs(p.z-r.z)<r.w/2){y=(x+3.5)*r.h/7;slope=r.h/7*r.d*dir.x}
}
if(y>p.y+.32){crash(v+7);return}
if(!air&&p.y>y+.18){air=true;vy=v*Math.max(0,floor)}
if(air){
vy-=19*dt;p.y+=vy*dt
if(p.y<=y&&vy<=0){air=false;p.y=y;if(vy<-10)crash(v*.8-vy*1.35);vy=0}
}else p.y=y
floor=slope
tilt.rotation.z+=((air?Math.atan2(vy,v+4):Math.atan(slope))-tilt.rotation.z)*dt*8
tilt.rotation.x+=(steer*.24-tilt.rotation.x)*dt*7
if(Math.max(Math.abs(p.x),Math.abs(p.z))>38.9||rails.some(r=>Math.abs(p.x-r.x)<4.65&&Math.abs(p.z-r.z)<.31&&p.y<.85))crash(v*1.35+4)
hud.innerHTML='<b>'+Math.round(v*3.6)+' KM/H</b>　'+(air?'AIRBORNE　•　F TO BAIL':skate?'SKATEBOARD':'BMX')
}else if(state==='crash'){
time+=dt;v*=Math.exp(-1.45*dt);p.addScaledVector(dir,v*dt);vy-=19*dt;p.y+=vy*dt
if(p.y<0){p.y=0;vy=-vy*.28}
tilt.rotation.set(0,0,0)
body.position.x=Math.min(time*2,1.8);body.position.y=.97*Math.min(1,time*3)
body.rotation.z=-Math.min(1,time/1.25)*2.5*pi
bike.rotation.x=deck.rotation.x=Math.min(time*3,1.5)
bike.position.y=deck.position.y=.14*Math.min(time*3,1)
if(time>2.15&&p.y<.1)score()
}}
let last=performance.now()
function frame(now){
let dt=Math.min(.085,(now-last)/1000);last=now
if(state==='menu'){
bike.rotation.x=deck.rotation.x=0
let dist=Math.max(4.3,6.65/cam.aspect)
cam.position.set(-30+dist*.23,1.08+dist*.12,dist*.97)
cam.lookAt(-30-dist*cam.aspect*.175,1.07,0)
disk.position.set(-35,8,-62)
}else{
if(state==="ride")bike.rotation.x=deck.rotation.x=0
for(let n=Math.ceil(dt*100);n>0;n--){step(dt/n);dt-=dt/n}
let target=p.clone().addScaledVector(dir,-5.4);target.y=2.7+p.y*.78
if(state==='crash'||state==='end'){target.copy(p).add(new V(1,2.2,5));target.y=2.2+p.y}
cam.position.lerp(target,.17);focus.copy(p).addScaledVector(dir,1.2);focus.y+=1;cam.lookAt(focus)
disk.position.set(64,10,-22)
}
shadow.position.set(p.x,.013,p.z);shadow.rotation.y=angle
renderer.render(scene,cam);requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
