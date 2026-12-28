const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage()
 const html=require('fs').readFileSync('template','utf8')
 const code=require('fs').readFileSync('game.js','utf8').replace('goal=arrange()', 'goal=obstacles[0]').replace('moveCarts(dt)','').replace('start.disabled=false',`
 window.check=()=>{
 reset('ride');keys.ArrowUp=true
 for(let i=0;i<100;i++)step(.01)
 const speed=v; jump();keys.ArrowLeft=true;keys.ArrowDown=true
 for(let i=0;i<15;i++)step(.01)
 const result={speed,v,angle,air,z:p.z}
 for(const code of ['KeyW','ArrowUp']){
 window.dispatchEvent(new KeyboardEvent('keydown',{code,key:code}))
 reset('ride')
 result.start=[p.x,p.y]

 for(let i=0;i<100;i++){step(.01);moveLegs(.01)}
 result[code]=v;result.pose=parts.torso.position.y
 window.dispatchEvent(new KeyboardEvent('keyup',{code,key:code}))
 if(accelerating())throw Error('Accelerator stuck')
 }
 result.routes=[]
 for(const mode of [0,1,2])for(const turn of [0,-1,1]){
 reset('ride')
 let launch=0,flight=0;keys.KeyW=mode===2
 for(let i=0;i<1100&&state==='ride';i++){
 if(mode===1)keys.KeyW=p.x>-26.5;const steering=p.x>=-33&&p.x< -22
 keys.ArrowLeft=steering&&turn===-1
 keys.ArrowRight=steering&&turn===1
 step(.01)
 if(air)flight+=.01;if(air)launch=Math.max(launch,p.y)
 }
 result.routes.push([state,p.x,p.z,launch,!!contact(p,skate),flight])
 }
 reset('menu');return result
 }
 start.disabled=false`)
 const js=require('esbuild').buildSync({stdin:{contents:code,resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text
 await page.setContent(html.replace('GAME',()=>js))
 for(const id of ['bmx','board']){
 const r=await page.evaluate(i=>{document.getElementById(i).click();start.click();return window.check()},id)
 console.log(id,r.routes.map(a=>[a[1].toFixed(1),a[2].toFixed(1),a[4]]))
 assert.deepEqual(r.start,[-68,26.4])
 assert(r.KeyW===r.ArrowUp&&r.KeyW===r.speed&&r.speed===r.v&&r.air&&r.angle===0&&r.z===0)
 r.routes.forEach(([state,x,z,peak,hit,time],i)=>{
 assert(state==='crash'&&hit&&peak>10&&time>2.4&&Math.abs(x-[36,64,94][Math.floor(i/3)])<2)
 assert(Math.sign(z)===[0,-1,1][i%3])
 })
 }
 }finally{await browser.close()}
})()
