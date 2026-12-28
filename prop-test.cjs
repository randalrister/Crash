const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage()
 const html=require('fs').readFileSync('template','utf8').replace('AUDIO_DATA','{}')
 const code=require('fs').readFileSync('game.js','utf8').replace('goal=arrange()', 'goal=obstacles[0]').replace('moveCarts(dt)','').replace('start.disabled=false',`
 window.check=(mode,turn)=>{
 reset('ride')
 let launch=0,flight=0;keys.KeyW=mode===2
 for(let i=0;i<1100&&state==='ride';i++){
 if(mode===1)keys.KeyW=p.x>-26.5;const steering=p.x>=-33&&p.x< (turn===2?-14:-22)
 keys.ArrowLeft=steering&&turn===-1
 keys.ArrowRight=steering&&turn>=1
 step(.01)
 if(air)flight+=.01;if(air)launch=Math.max(launch,p.y)
 }
 const o=contact(p,skate)
 let distance=0,rotation=0
 const sim=doll;const prop=doll.props.find(item=>item.o===o)
 const initial=prop.b.position.clone()
 let events=0
 prop.b.addEventListener('collide',e=>{if(e.body.mass)events++})
 for(let i=0;i<100&&state==='crash';i++){
 step(.025)
 distance=Math.max(distance,initial.distanceTo(prop.b.position))
 rotation=Math.max(rotation,1-Math.abs(prop.b.quaternion.w))
 }
 reset('menu')
 return {fractures:sim.bones.filter(b=>b.broken).length,film:sim.film.length,broken:prop.broken,count:sim.debris.length,type:o.type,events,distance,rotation,reset:o.mesh.position.x===o.x}
 }
 start.disabled=false`)
 const js=require('esbuild').buildSync({stdin:{contents:code,resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text
 await page.setContent(html.replace('GAME',()=>js))
 for(const [mode,turn] of [[0,0],[1,0],[2,0],[2,1],[0,2]]){
 const r=await page.evaluate(([m,t])=>{start.click();return window.check(m,t)},[mode,turn])
 console.log(r)
 assert(r.events>0&&r.reset&&r.broken&&r.count>0)
 }
 }finally{await browser.close()}
})()
