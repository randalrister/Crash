import * as C from 'cannon-es'
import * as T from 'three'
const cube=new T.BoxGeometry(),shard=new T.OctahedronGeometry(.65)
const materials=new Map()
function material(color){
 if(!materials.has(color))materials.set(color,new T.MeshStandardMaterial({color,roughness:color===0x9edcea?.14:.68}))
 return materials.get(color)
}
export const breakSpeed={crate:4,table:5,bin:7,car:8,cart:9}
export function shatter(prop,world,stage,debris){
 const {b,o,hit}=prop
 const type=o.type
 prop.broken=true
 if(type==='bin')o.flex.visible=false
 else if(type==='car')o.windows.visible=false
 else{
 o.mesh.visible=o.shadow.visible=false
 world.removeBody(b)
 }
 const speed=Math.min(24,hit.speed)
 function piece(color,x,y,z,d,h,w,mass,glass=false){
 if(debris.length>=48)return
 const visual=new T.Mesh(glass?shard:cube,material(color))
 visual.scale.set(d,h,w);stage.add(visual)
 const offset=new C.Vec3(x,y-o.y,z)
 const part=new C.Body({mass,shape:new C.Box(new C.Vec3(d*.47,h*.47,w*.47)),position:b.pointToWorldFrame(offset),angularDamping:.25,linearDamping:.13,collisionFilterGroup:8,collisionFilterMask:15})
 part.quaternion.copy(b.quaternion)
 const rand=()=>Math.random()-.5
 const k=glass?.46:.29
 part.velocity.set(hit.dx*.24+speed*k*rand(),1+speed*k*Math.random(),hit.dz*.22+speed*(k*rand()+.13*z))
 part.angularVelocity.set(rand()*17,rand()*16,rand()*16)
 if(type==='bin'&&mass>3)part.velocity.y+=2
 part.target=o
 world.addBody(part)
 debris.push({part,visual})
 }
 if(type==='table'){
 for(let i=-2;i<=2;i++)for(const k of [-1,1])piece(i%2?0xa15428:0xc17b43,i*.199,.82,k*.69,.183,.115,1.35,2)
 for(const k of [-1,1]){
 piece(0xbb713b,k*.81,.46,0,.35,.1,2.74,6)
 piece(0x94542d,0,.36,k*.96,1.98,.11,.13,4)
 for(const j of [-1,1])piece(0x834d2d,k*.52,.38,j*.96,.14,.76,.13,4)
 }
 }else if(type==='crate'){
 for(const j of [-1,1])for(const y of [.425,1.285]){
 for(const k of [-1,1]){
 piece(0xce8b46,k*.75,y,j*.705,.1,.79,1.35,2)
 piece(0x9b5627,0,y,j*.705+k*.63,1.38,.8,.09,1.5)
 }
 piece(0xd8a062,0,y+.39,j*.705,1.42,.08,1.2,2.5)
 }
 }else if(type==='car'){
 for(let i=0;i<22;i++)piece(i%2?0x9edcea:0x476e88,(i%2?1:-1)*.97,1.18,-1.35+(i>>1)*.24,.09,.12,.19,.12,true)
 }else if(type==='bin'){
 piece(0x20232a,0,1.61,0,1.52,.12,2.5,7)
 for(let i=0;i<6;i++)piece(i%2?0xc48945:0x364235,0,1.88,i*.37-.95,.35,.27,.29,1)
 }else{
 piece(0xbd2719,0,1.1,-.61,.81,.065,.085,1)
 piece(0x838e98,0,.31,0,.72,.06,1.18,6)
 for(const k of [-1,1]){
 for(let j=0;j<4;j++)piece(0xa8b0b7,k*.35,.49+j*.17,0,.045,.05,1.15,1)
 for(const j of [-1,1])piece(0x20232a,k*.29,.10,j*.5,.135,.18,.18,1.75)
 }
 }
}
