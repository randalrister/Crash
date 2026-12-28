// Coordinates are percentages of the aligned studio portraits.
const areas={
 Head:[50,9,9,6],Chest:[50,26,10,6],Back:[50,30,15,10],
 Hip:[37,49,7,4],Shoulder:[35,20,7,4],Arm:[31,28,6,5],
 Forearm:[27,40,5,4],Elbow:[26,36,6,5],Hand:[26,51,6,6],Thigh:[37,59,7,6],
 Knee:[38,70,7,4.8],Shin:[36,78,6,5],Foot:[34,95,8,4]
}
export function showDamage(entries){
 const portrait=document.getElementById('markers'),toggle=document.getElementById('turn')
 const injuries=entries.map(({zone,speed,name})=>{
  const [u,y,w,h]=areas[zone.split(' ').pop()]
  const x=zone==='Hip'?50:zone.startsWith('Left')?100-u:u
  return {x,y:zone==='Hip'?40:y,w,h,rear:zone==='Back',speed,name,zone}
 })
 let rear=false,active=-1,film=true
 const scans={Forearm:[27,40,6,6],Arm:[32,28,8,9],Thigh:[39,56,8,9],Shin:[36,76,8,8]}
 const fractures=injuries.map(({zone,name})=>/broken|fracture/i.test(name)&&scans[zone.split(' ').pop()])
 const scan=document.getElementById('scan')
 scan.onclick=()=>{film=!film;display()}
 function display(){
  portrait.replaceChildren()
  scan.hidden=rear||!fractures.some(Boolean)
  scan.textContent=film?'Show skin':'Show X-ray'
  const base=rear?'rear':'front'
  portrait.style.backgroundImage='url('+document.getElementById(base).src+')'
  injuries.forEach(({x,y,w,h,speed,rear:backSide,name,zone},i)=>{
   if(backSide!==rear)return
   const layer=document.createElement('div')
   layer.className='damage'
   layer.style.maskImage='radial-gradient(ellipse '+w+'% '+h+'% at '+x+'% '+y+'%,black 52%,transparent 100%)'
   layer.style.opacity=Math.min(1,.58+speed*.08)
   portrait.append(layer)
   if(film&&fractures[i]){
    const [u,v,r,s]=fractures[i]
    const mid=zone.startsWith('Left')?100-u:u
    const patch=document.createElement('div')
    patch.className='radiograph'
    patch.style.maskImage='radial-gradient(ellipse '+r+'% '+s+'% at '+mid+'% '+v+'%,black 56%,transparent 100%)'
    portrait.append(patch)
   }
   const area=document.createElement('button')
   area.className='spot';area.title=zone+' · '+name
   area.setAttribute('aria-label',area.title)
   Object.assign(area.style,{left:x+'%',top:y+'%',width:w*2+'%',height:h*2+'%'})
   area.onclick=e=>{e.stopPropagation();select(i);list.children[i].scrollIntoView({block:'nearest'})}
   portrait.append(area)
  })
  portrait.classList.toggle('rear',rear)
  const hit=injuries[active]
  portrait.style.transform=hit?'scale(3.25) translate('+(50-hit.x)+'%,'+(50-hit.y)+'%)':'none'
  toggle.textContent=hit?'Full body':rear?'View front':'View back'+(entries.some(e=>e.zone==='Back')?' • injured':'')
  Array.from(list.children).forEach((el,i)=>el.classList.toggle('selected',i===active))
 }
 function select(i){if(fractures[i])film=true;rear=injuries[i].rear;active=active===i?-1:i;display()}
 toggle.onclick=()=>{if(active<0)rear=!rear;active=-1;display()}
 portrait.onclick=()=>{active=-1;display()}
 injuries.forEach((hit,i)=>{
  const row=list.children[i];row.tabIndex=0;row.setAttribute('role','button')
  row.onclick=()=>select(i)
  row.onkeydown=e=>{if(['Enter','Space'].includes(e.code)){e.preventDefault();e.stopPropagation();select(i)}}
 })
 display()
}
