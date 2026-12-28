import {recorder} from './replay.js'
import {shatter,breakSpeed} from './debris.js'
import {sync} from './props.js'
import {crest,bank,obstacles} from './course.js'
import * as C from 'cannon-es'
import {Vector3 as V,Group} from 'three'
const vec=p=>new C.Vec3(p.x,p.y,p.z)
const table={
 Head:['Scalp bruise|Split brow|Broken nose|Concussion|Jaw fracture|Skull fracture',[5,9,22,41,64,90]],
 Back:['Back scrape|Muscle strain|Lumbar sprain|Disc injury|Spinal compression|Broken back',[4,11,20,38,72,100]],
 Chest:['Chest scrape|Bruised ribs|Strained intercostal|Cracked rib|Broken sternum|Multiple rib fractures',[4,10,17,29,55,78]],
 Hip:['Hip scrape|Hip bruise|Hip strain|Tailbone fracture|Hip dislocation|Pelvic fracture',[3,8,15,38,61,85]],
 Shoulder:['Shoulder scrape|Shoulder bruise|Shoulder sprain|Rotator cuff tear|Dislocation|Broken collarbone',[3,7,14,22,31,42]],
 Arm:['Arm scrape|Biceps bruise|Arm strain|Broken arm|Humerus fracture|Complex arm fracture',[2,6,12,25,34,49]],
 Forearm:['Forearm scrape|Forearm bruise|Forearm strain|Radius fracture|Broken forearm|Double forearm fracture',[2,6,12,26,35,51]],
 Elbow:['Elbow graze|Elbow bruise|Elbow sprain|Elbow dislocation|Elbow fracture|Shattered elbow',[3,7,13,24,32,58]],
 Hand:['Scraped palm|Jammed finger|Wrist sprain|Broken finger|Wrist fracture|Crushed hand',[2,6,11,16,26,48]],
 Thigh:['Thigh scrape|Thigh bruise|Quad strain|Muscle tear|Femur fracture|Complex femur fracture',[3,7,13,23,55,79]],
 Knee:['Grazed knee|Bruised knee|Knee sprain|Meniscus tear|Torn ACL|Shattered kneecap',[3,7,14,28,43,52]],
 Shin:['Shin scrape|Shin bruise|Calf strain|Fibula fracture|Broken leg|Complex tibia fracture',[2,6,13,30,40,64]],
 Foot:['Scuffed heel|Bruised foot|Ankle sprain|Broken toe|Broken ankle|Heel fracture',[2,5,11,16,38,49]]
}
export function diagnosis(zone,speed){
 const level=[1.35,2.7,4,5.7,8,11].filter(n=>speed>=n).length-1
 if(level<0)return
 const [names,points]=table[zone.split(' ').pop()]
 return {zone,speed,name:names.split('|')[level],points:points[level]}
}
export function fall({scene,body,parts,ride,skate,ramps,rails,velocity,spin,impact=()=>{}}){
 const world=new C.World({gravity:new C.Vec3(0,-9.81,0)})
 world.solver.iterations=16
 world.defaultContactMaterial.friction=.57
 world.defaultContactMaterial.restitution=.14
 const hits=new Map(),actors=[],stage=new Group()
 scene.add(stage)
 function solid(x,y,z,a,b,c,angle=0){
 const o=new C.Body({mass:0,shape:new C.Box(new C.Vec3(a/2,b/2,c/2)),position:new C.Vec3(x,y,z)})
 o.quaternion.setFromEuler(0,0,angle);world.addBody(o)
 }
 solid(0,-1,0,300,2,300)
 solid(crest-.74,bank(crest).height-.09,0,1.48,.18,4)
 for(let i=crest;i< -8;i++){
 const a=bank(i),b=bank(i+1),angle=Math.atan(b.height-a.height)
 solid(i+.5+.1*Math.sin(angle),(a.height+b.height)/2-.1*Math.cos(angle),0,Math.hypot(1,b.height-a.height),.2,a.half+b.half,angle)
 }
 const props=[],debris=[]
 world.allowSleep=true
 const ground=new C.Material()
 world.bodies[0].material=ground
 for(const o of obstacles){
 const mat=new C.Material()
 const friction={crate:.42,car:.92,table:.37,bin:.085,cart:.048}[o.type]
 world.addContactMaterial(new C.ContactMaterial(ground,mat,{friction,restitution:.056}))
 const b=new C.Body({mass:o.mass,position:new C.Vec3(o.x,o.y,o.z),material:mat,
 collisionFilterGroup:8,collisionFilterMask:15,linearDamping:o.type==='cart'?.16:.32,angularDamping:.42})
 for(const [x,y,z,d,h,w] of o.boxes)b.addShape(new C.Box(new C.Vec3(d/2,h/2,w/2)),new C.Vec3(x,y-o.y,z))
 b.target=o
 world.addBody(b);if(o.vz)b.velocity.z=o.vz;else b.sleep()
 const prop={b,o,rate:0,angle:0}
 props.push(prop)
 b.addEventListener('collide',({body:other,contact:c})=>{
 const speed=c.getImpactVelocityAlongNormal()
 if(speed>1.4&&other.mass!==.12)impact(o.type==='crate'?'table':o.type,speed)
 if(other.mass&&speed>2&&(other.collisionFilterGroup===2||other.collisionFilterGroup===4))prop.struck=true
 if(!prop.broken&&other.mass>=.9&&speed>breakSpeed[o.type]&&speed>(prop.hit?.speed||0)){
 prop.hit={speed,dx:other.velocity.x,dz:other.velocity.z}
 }
 if(other.mass&&o.flex&&speed>2){
 prop.rate=o.type==='car'?Math.max(-1.1,prop.rate-speed*.041):Math.min(7,prop.rate+speed*.32)
 }
 })
 }
 for(let k of [-125,125]){solid(k,3,0,1,6,251);solid(0,3,k,251,6,1)}
 for(let {x,z} of rails){solid(x,.82,z,9,.13,.13);for(let k of [-4,0,4])solid(x+k,.4,z,.12,.8,.12)}
 for(let {x,z,h,w,d} of ramps){
 const a=Math.atan2(h*d,7)
 solid(x+.1*Math.sin(a),h/2-.1*Math.cos(a),z,Math.hypot(7,h),.2,w,a)
 solid(x+d*3.45,h/2,z,.1,h,w)
 for(let j=1;j<15;j++)solid(x+d*(j*.45-3.5),h*j/32,z,.45,h*j/16,w)
 }
 body.updateWorldMatrix(true,true)
 const at=p=>body.localToWorld(p.clone()),q=body.getWorldQuaternion(body.quaternion.clone())
 function actor(objects,mass,center,samples,vehicle=false){
 const origin=at(center),visual=new Group()
 stage.add(visual);visual.position.copy(origin);visual.quaternion.copy(q)
 for(let obj of objects){
 const copy=obj.clone();if(obj===parts.torso)copy.children[obj.children.indexOf(parts.head)].visible=false
 obj.matrixWorld.decompose(copy.position,copy.quaternion,copy.scale)
 stage.add(copy);visual.attach(copy)
 }
 const b=new C.Body({mass,position:vec(origin),velocity:vec(velocity),angularDamping:.44,linearDamping:.06,collisionFilterGroup:vehicle?4:2,collisionFilterMask:vehicle?9:11,allowSleep:false})
 b.quaternion.copy(q)
 b.angularVelocity.copy(vec(new V(spin,vehicle?2:.4,vehicle?-2:-4).applyQuaternion(q)))
 if(vehicle){b.velocity.scale(.62,b.velocity);b.angularVelocity.x+=4}
 for(let [point,r,zone] of samples){
 const shape=new C.Sphere(r);shape.zone=zone
 b.addShape(shape,vec(point.clone().sub(center)))
 }
 if(!vehicle)b.addEventListener('collide',({body:other,contact:c})=>{
 if(other.mass!==0&&(!other.target||other.mass<.9))return
 const zone=c.si.zone||c.sj.zone,speed=c.getImpactVelocityAlongNormal()
 if(!other.target&&speed>2)impact("thud",speed)
 if(speed>peak){peak=speed;highlight=elapsed}
 if(speed>(hits.get(zone)?.speed||0)){let hit=diagnosis(zone,speed);if(hit)hits.set(zone,hit)}
 })
 world.addBody(b);actors.push({b,visual});return b
 }
 function joint(a,b,point,axis,limit){
 const pivot=vec(at(point)),ax=vec(axis.normalize())
 const constraint=new C.ConeTwistConstraint(a,b,{pivotA:a.pointToLocalFrame(pivot),pivotB:b.pointToLocalFrame(pivot),axisA:ax,axisB:ax,angle:limit,twistAngle:.38,collideConnected:false,maxForce:1e5})
 // Cannon generates non-unit tangent axes. Normalize before solving twist limits to prevent artificial acceleration.
 const update=constraint.update.bind(constraint)
 constraint.update=()=>{update();constraint.twistEquation.axisA.normalize();constraint.twistEquation.axisB.normalize()}
 world.addConstraint(constraint);return constraint
 }
 const {torso,head,limbs}=parts
 const local=(x,y,z)=>new V(x,y,z).applyQuaternion(torso.quaternion).add(torso.position)
 const trunk=actor([torso],28,local(0,.28,0),[[local(0,.05,0),.207,'Hip'],[local(-.074,.39,0),.184,'Back'],[local(.074,.39,0),.184,'Chest']])
 const skull=actor([head],5,local(.04,.80,0),[[local(.04,.80,0),.156,'Head']])
 joint(trunk,skull,local(0,.63,0),new V(0,1,0),.55)
 const bones=[]
 // Each long bone is two rigid halves locked until a fracture is registered.
 function segment(objects,mass,a,b,r,zone,startZone,endZone){
 const mid=a.clone().lerp(b,.5),axis=b.clone().sub(a).normalize()
 const halves=[0,1].map(i=>{
 const bone=objects[0].clone()
 bone.scale.y*=.54
 bone.position.copy(a).lerp(b,i?.75:.25)
 bone.updateMatrix()
 bone.matrixWorld.multiplyMatrices(body.matrixWorld,bone.matrix)
 const center=bone.position
 const samples=[[center,r*.89,zone]]
 if(!i)samples.push([a,r,startZone])
 if(i&&endZone)samples.push([b,r,endZone])
 const extras=i?(endZone?[objects[1]]:[]):objects.slice(endZone?2:1)
 return actor([bone,...extras],mass/2,center,samples)
 })
 const [prox,dist]=halves
 const lock=new C.LockConstraint(prox,dist,{collideConnected:false,maxForce:1e5})
 world.addConstraint(lock)
 lock.collideConnected=false
 const hinge=joint(prox,dist,mid,axis,1.18)
 world.removeConstraint(hinge)
 bones.push({zone,lock,hinge,prox,dist,broken:false})
 return halves
 }
 for(let {upper,lower,a,b,c,arm,side} of limbs){
 const r=arm?.077:.098
 const [top,upperEnd]=segment(upper,arm?2.7:8,a,b,r,side+(arm?'Arm':'Thigh'),side+(arm?'Shoulder':'Hip'))
 const [lowerStart,tip]=segment(lower,arm?2:5,b,c,r,side+(arm?'Forearm':'Shin'),side+(arm?'Elbow':'Knee'),side+(arm?'Hand':'Foot'))
 joint(trunk,top,a,b.clone().sub(a),arm?1.55:1.1)
 joint(upperEnd,lowerStart,b,c.clone().sub(a),1.12)
 }
 actor([ride],skate?3:11,new V(0,skate?.13:.45,0),skate?[-.4,0,.4].map(x=>[new V(x,.12,0),.115]):[[new V(-.63,.36,0),.35],[new V(.63,.36,0),.35],[new V(.42,1,0),.17]],true)
 body.visible=ride.visible=false
 const film=recorder(stage,props)
 film.capture(0)
 let elapsed=0,rest=0,peak=0,highlight=0
 return {hits,props,debris,bones,film,get highlight(){return highlight},center:trunk.position,dispose(){for(const {o} of props){
 o.mesh.visible=o.shadow.visible=true
 if(o.flex)o.flex.visible=true
 if(o.windows)o.windows.visible=true
 sync(o)
 }scene.remove(stage);body.visible=ride.visible=true},
 advance(dt){
 elapsed+=dt
 world.step(1/180,dt,20)
 for(const bone of bones){
 const hit=hits.get(bone.zone)
 if(bone.broken||!hit||!/fracture|broken/i.test(hit.name))continue
 bone.broken=true;world.removeConstraint(bone.lock);world.addConstraint(bone.hinge)
 const kick=Math.min(9,.6*hit.speed)*(bone.zone.startsWith('Left')?-1:1)
 bone.dist.angularVelocity.z+=kick;bone.prox.angularVelocity.z-=kick*.5
 impact('table',hit.speed*.6)
 }
 // Defer body removal until the solver has finished processing contacts.
 for(const prop of props)if(prop.hit&&!prop.broken&&debris.length<=24)shatter(prop,world,stage,debris)
 for(const {part,visual} of debris){visual.position.copy(part.position);visual.quaternion.copy(part.quaternion)}
 for(const prop of props){
 const {o,b}=prop
 sync(o,b)
 if(!o.flex)continue
 const lid=o.type==='bin'
 prop.rate-=dt*(prop.angle*(lid?48:179)+prop.rate*(lid?3:6))
 prop.angle+=prop.rate*dt
 if(lid&&prop.angle<0){
 if(prop.rate< -1)impact('bin',-prop.rate)
 prop.rate*=-.32;prop.angle=0
 }
 o.flex.rotation.z=prop.angle
 }
 for(let {b,visual} of actors){visual.position.copy(b.position);visual.quaternion.copy(b.quaternion)}
 film.capture(elapsed)
 rest=actors.slice(0,-1).every(({b})=>b.velocity.length()<.55)?rest+dt:0
 return elapsed>5.5||elapsed>1.5&&rest>.32
 }}
}
