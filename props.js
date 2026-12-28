import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {obstacles} from './course.js'
const dark=0x20232a,glass=0x293e4b,metal=0xa8b0b7,red=0xd93321
function model(o,index){
 let pieces=[];const movable=[]
 function add(g,c,x,y,z){
 if(g.index)g=g.toNonIndexed()
 const col=new T.Color(c),colors=[]
 for(let i=0;i<g.attributes.position.count;i++)colors.push(...col)
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3))
 g.translate(x,y-o.y,z)
 pieces.push(g)
 }
 function box(c,x,y,z,d,h,w,r=0){add(r?new RoundedBoxGeometry(d,h,w,1,r):new T.BoxGeometry(d,h,w),c,x,y,z)}
 function wheel(x,z,r){
 const saved=pieces;if(o.type==="car")pieces=movable
 for(const [c,radius,len] of [[dark,r,.16],[metal,r*.64,.18],[dark,r*.21,.195]])
 add(new T.CylinderGeometry(radius,radius,len,16).rotateZ(Math.PI/2),c,x,r,z)
 pieces=saved
 }
 const sides=[-1,1]
 if(o.type==='crate'){
 for(const j of sides)for(const k of [0,1]){
 const z=j*.705,y=k*.86+.425
 box(0x9b5627,0,y,z,1.58,.82,1.37)
 for(const a of sides){
 for(let row=-2;row<=2;row++)box(row%2?0xc48343:0xd69b58,.795*a,y+row*.156,z,.034,.148,1.32)
 for(const edge of sides)box(0x754123,.82*a,y,z+edge*.59,.075,.84,.095)
 add(new T.BoxGeometry(.07,.092,1.34).rotateX(j*.52),0xf2b86a,.849*a,y,z)
 box(0xd8a062,.71*a,y+.42,z,.104,.04,1.36)
 }
 }
 }else if(o.type==='car'){
 const paint=[0x337094,0xe2d9c1,0xc63c29,0x34675f][index%4]
 box(paint,0,.63,0,1.86,.66,4.46,.16)
 o.windows=new T.Mesh(new RoundedBoxGeometry(1.64,.66,2.65,1,.21),new T.MeshStandardMaterial({color:glass,roughness:.24}))
 o.windows.position.set(0,1.16-o.y,-.12)
 box(dark,0,1.025,-.28,1.06,.32,1.44,.11)
 box(paint,0,1.49,-.12,1.57,.09,2.29,.042)
 for(const k of sides){
 box(dark,0,.45,k*2.2,1.77,.16,.13,.06)
 box(metal,0,.52,k*2.27,.49,.14,.02)
 box(dark,k*.819,1.19,-.17,.035,.56,.13)
 box(dark,k*.932,.48,0,.032,.075,2.14)
 box(paint,k*.976,1,1,.21,.12,.21,.05)
 for(const j of sides){
 wheel(k*.86,j*1.43,.337)
 box(j>0?0xfff4c1:red,k*.62,.73,j*2.227,.41,.15,.055)
 box(metal,k*.935,.85,j*.58,.04,.045,.21)
 box(paint,k*.789,1.16,j*1.14-.12,.064,.54,.075)
 }
 }
 }else if(o.type==='bin'){
 const green=index%2?0x206453:0x285680
 box(green,0,.835,0,1.45,1.25,2.42,.05)
 const shell=pieces;pieces=movable
 box(dark,0,1.48,0,1.55,.105,2.52,.036)
 for(let z=-1.1;z<1.2;z+=.22)box(dark,0,1.557,z,1.45,.05,.05)
 pieces=shell
 for(const k of sides){
 box(green,k*.73,1.32,0,.1,.14,2.52)
 box(0xe9e3cb,k*.732,.93,0,.03,.4,.67)
 for(let j=-2;j<=2;j++)box(0x35552f,k*.755,.93+j*.05,0,.02,.024,.43)
 for(const j of sides){
 wheel(k*.55,j*.93,.12)
 box(0xedb344,k*.74,.65,j*.98,.05,.14,.25)
 box(green,k*.74,.85,j*.69,.08,1.06,.09)
 }
 }
 }else if(o.type==='table'){
 for(let j=-2;j<=2;j++)box(j%2?0xa15428:0xc17b43,j*.199,.82,0,.188,.115,2.75)
 for(const k of sides){
 for(const j of sides){
 box(0xbb713b,k*.81+j*.094,.46,0,.175,.1,2.75)
 add(new T.BoxGeometry(.145,.92,.136).rotateZ(k*.53),0x834d2d,k*.515,.395,j*.96)
 box(metal,k*.52,.36,j*1.04,.053,.053,.02)
 }
 box(0x94542d,0,.36,k*.96,1.98,.11,.13)
 }
 }else{
 for(const k of sides){
 box(metal,k*.32,.285,0,.052,.058,1.28)
 for(const j of sides){
 wheel(k*.29,j*.5,.094)
 box(metal,k*.29,.2,j*.5,.048,.17,.07)
 box(metal,k*.34,.76,j*.56,.045,.69,.046)
 }
 box(metal,k*.32,.36,-.55,.056,.3,.05)
 for(let j=0;j<=10;j++)box(metal,k*.35,.772,j*.11-.55,.018,.6,.018)
 for(let j=0;j<=4;j++){
 box(metal,k*.35,.47+.15*j,0,.026,.024,1.14)
 box(metal,0,.47+.15*j,k*.56,.7,.025,.025)
 }
 }
 for(let i=-3;i<=3;i++)box(metal,.1*i,.46,0,.026,.03,1.1)
 box(red,0,1.11,-.61,.81,.065,.085)
 box(red,0,.83,-.39,.64,.04,.26)
 }
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.58})
 const root=new T.Group(),body=new T.Mesh(mergeGeometries(pieces),mat)
 root.add(body)
 if(o.type==='car'){o.flex=body;body.add(o.windows);root.add(new T.Mesh(mergeGeometries(movable),mat))}
 if(o.type==='bin'){
 const lid=new T.Mesh(mergeGeometries(movable),mat)
 o.flex=new T.Group();o.flex.position.set(.75,1.48-o.y,0)
 lid.position.copy(o.flex.position).multiplyScalar(-1)
 root.add(o.flex);o.flex.add(lid)
 }
 return root
}
export function populate(scene){
 obstacles.forEach((o,i)=>{
 o.mesh=model(o,i);scene.add(o.mesh)
 o.mesh.position.set(o.x,o.y,o.z)
 const [,,,d,,w]=o.boxes[0]
 o.shadow=new T.Mesh(new T.PlaneGeometry(d+.24,w+.18),new T.MeshBasicMaterial({transparent:true,opacity:.3,color:0x171622,depthWrite:false}))
 o.shadow.rotation.x=-Math.PI/2;o.shadow.position.set(o.x,.026,o.z);scene.add(o.shadow)
 })
}
export function sync(o,b){
 if(b){
 o.mesh.position.copy(b.position);o.mesh.quaternion.copy(b.quaternion)
 }else{
 o.mesh.position.set(o.x,o.y,o.z);o.mesh.quaternion.identity();if(o.flex)o.flex.rotation.z=0
 }
 o.shadow.position.set(o.mesh.position.x,.026,o.mesh.position.z)
 o.shadow.rotation.z=o.mesh.rotation.y
 o.shadow.material.opacity=.3/(1+Math.max(0,o.mesh.position.y-o.y))
}
