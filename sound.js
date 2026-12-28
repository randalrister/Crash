let ctx,master,muted=false
const buffers={},loops={},last={}
const control=document.getElementById('audioSwitch')
try{muted=localStorage.crashMuted==='yes'}catch{}
function volume(){
 control.textContent=muted?'Sound off · M':'Sound on · M'
 control.setAttribute('aria-pressed',String(!muted))
 if(master)master.gain.setTargetAtTime(muted||document.hidden?0:.72,ctx.currentTime,.02)
}
function toggle(){
 muted=!muted
 try{localStorage.crashMuted=muted?'yes':'no'}catch{}
 volume();control.blur()
}
control.onclick=toggle
addEventListener('keydown',e=>{if(!e.repeat&&e.code==='KeyM')toggle()})
document.addEventListener('visibilitychange',volume)
volume()
export function enable(){
 try{
 if(ctx){ctx.resume();return}
 ctx=new AudioContext()
 master=ctx.createGain();master.connect(ctx.destination);volume()
 const data=JSON.parse(document.getElementById('sounds').textContent)
 for(const [name,content] of Object.entries(data)){
 const bytes=Uint8Array.from(atob(content),c=>c.charCodeAt(0))
 ctx.decodeAudioData(bytes.buffer).then(buffer=>{
 buffers[name]=buffer
 if(['roll','wind'].includes(name)){
 const src=ctx.createBufferSource(),gain=ctx.createGain()
 src.buffer=buffer;src.loop=true;src.loopStart=.08;src.loopEnd=buffer.duration-.09
 gain.gain.value=0;src.connect(gain);gain.connect(master);src.start()
 loops[name]={src,gain}
 }
 }).catch(()=>{})
 }
 }catch{}
}
export function mix(v=0,air=false,skate=false){
 if(!ctx)return
 const speed=Math.min(1,Math.abs(v)/27)
 for(const [name,{src,gain}] of Object.entries(loops)){
 const roll=name==='roll'
 src.playbackRate.setTargetAtTime(roll?(skate?.85:.53)+speed*.72:.68+speed*.6,ctx.currentTime,.09)
 gain.gain.setTargetAtTime(roll?(air?0:speed*(skate?.48:.28)):speed*(air?.42:.17),ctx.currentTime,.045)
 }
}
export function impact(name,speed){
 if(!buffers[name]||muted||document.hidden)return
 const t=ctx.currentTime
 if(t-(last[name]??-1)<.32||t-(last.any??-1)<.045&&name==='thud')return
 last[name]=last.any=t
 const src=ctx.createBufferSource(),gain=ctx.createGain()
 src.buffer=buffers[name];src.playbackRate.value=.88+.22*Math.random()
 gain.gain.value=Math.min(1,speed/11)*(name==='thud'?.54:.9)
 src.connect(gain);gain.connect(master);src.start()
}
