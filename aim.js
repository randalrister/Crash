import {obstacles,ranges} from './course.js'
const names={crate:'Crates',car:'Car',cart:'Cart',table:'Table',bin:'Dumpster'}
let previous
export function arrange(){
 for(let i=0;i<3;i++){
 const order=obstacles.slice(i*5,i*5+5)
 for(let j=4;j>0;j--){
 const k=Math.floor(Math.random()*(j+1));[order[j],order[k]]=[order[k],order[j]]
 }
 order.forEach((o,j)=>{
 o.x=ranges[i]+(Math.random()-.5)*(i===2?17:12)
 o.z=o.home=(j-2)*5+(i%2?1:-1)*(1.2+Math.random()*.95)
 o.phase=Math.random()*6.28
 o.vz=0
 o.mesh.position.set(o.x,o.y,o.z)
 o.shadow.position.set(o.x,.026,o.z)
 })
 }
 const choices=obstacles.filter(o=>o!==previous&&Math.abs(o.z)<10&&o.x<99)
 previous=choices[Math.floor(Math.random()*choices.length)]
 return previous
}
export function moveCarts(dt){
 for(const o of obstacles)if(o.type==='cart'){
 o.phase+=dt*1.8
 o.z=o.home+1.7*Math.sin(o.phase);o.vz=3.06*Math.cos(o.phase)
 o.mesh.position.z=o.shadow.position.z=o.z
 }
}
export function mapView(){
 const dots=obstacles.map(o=>{
 const dot=document.createElement('span')
 dot.className='targetDot'
 dot.title=names[o.type]
 radar.append(dot)
 return dot
 })
 return (range,z,goal)=>{
 const left=z=>50+Math.min(48,Math.max(-48,z*3.25))+'%'
 const top=r=>98-Math.min(94,Math.max(0,(r-20)*1.04))+'%'
 obstacles.forEach((o,i)=>{
 const dot=dots[i]
 dot.style.left=left(o.z);dot.style.top=top(o.x+1);dot.style.width=o.boxes[0][5]*3.25+'%'
 dot.classList.toggle('gold',o===goal)
 })
 reticle.style.left=left(z);reticle.style.top=top(range)
 mission.textContent='+'+150+'  /  '+names[goal.type]+'  ·  '+Math.round(goal.x+1)+' m'
 }
}
