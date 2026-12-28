const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage()
 const html=require('fs').readFileSync('template','utf8')
 const code=require('fs').readFileSync('game.js','utf8').replace('start.disabled=false',`
 window.check=()=>{
 reset('ride');keys.ArrowUp=true
 for(let i=0;i<100;i++)step(.01)
 const speed=v; jump();keys.ArrowLeft=true;keys.ArrowDown=true
 for(let i=0;i<15;i++)step(.01)
 const result={speed,v,angle,air,z:p.z}
 reset('ride'); keys.ShiftLeft=true
 for(let i=0;i<100;i++){step(.01);moveLegs(.01)}
 result.sprint=v;result.pose=parts.torso.position.y
 reset('menu');return result
 }
 start.disabled=false`)
 const js=require('esbuild').buildSync({stdin:{contents:code,resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text
 await page.setContent(html.replace('GAME',()=>js))
 for(const id of ['bmx','board']){
 const r=await page.evaluate(i=>{document.getElementById(i).click();start.click();return window.check()},id)
 console.log(id,r)
 assert(r.sprint>1.65*r.speed && (id==="board"?r.pose<.9:r.pose>1.18))
 assert(r.speed>1&&r.speed<2.1&&r.speed===r.v&&r.air&&r.angle===0&&r.z===0)
 }
 }finally{await browser.close()}
})()
