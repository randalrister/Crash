import {Quaternion,Vector3} from 'three'
// Store transforms only, including the time each debris piece appears.
export function recorder(stage,props){
 const tracks=[],frames=[],seen=new Set(),center=new Vector3(),temp=new Quaternion()
 function track(obj){if(obj&&!seen.has(obj)){seen.add(obj);tracks.push(obj)}}
 for(const {o} of props){track(o.mesh);track(o.shadow);track(o.flex);track(o.windows)}
 let cursor=0
 function capture(t){
 if(frames.length&&t-frames.at(-1).t<.015)return
 stage.children.forEach(track)
 const pose=new Float32Array(tracks.length*8)
 tracks.forEach((obj,i)=>{
 const n=i*8
 obj.position.toArray(pose,n);obj.quaternion.toArray(pose,n+3);pose[n+7]=+obj.visible
 })
 frames.push({t,pose})
 }
 function seek(t){
 while(cursor&&frames[cursor].t>t)cursor--
 while(cursor+1<frames.length&&frames[cursor+1].t<=t)cursor++
 const a=frames[cursor],b=frames[cursor+1]||a
 const f=Math.max(0,Math.min(1,(t-a.t)/(b.t-a.t||1)))
 tracks.forEach((obj,i)=>{
 const n=i*8
 obj.visible=!!a.pose[n+7]
 if(!obj.visible)return
 obj.position.fromArray(a.pose,n).lerp(center.fromArray(b.pose,n),f)
 obj.quaternion.fromArray(a.pose,n+3).slerp(temp.fromArray(b.pose,n+3),f)
 })
 return center.copy(stage.children[0].position)
 }
 return {capture,seek,get length(){return frames.at(-1).t}}
}
