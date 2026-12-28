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
 result.routes=[]
 for(const turn of [0,-1,1]){
 reset('ride')
 let launch=0
 for(let i=0;i<1100&&state==='ride';i++){
 const steering=p.x>=-34&&p.x< -31
 keys.ArrowLeft=steering&&turn===-1
 keys.ArrowRight=steering&&turn===1
 step(.01)
 if(air)launch=Math.max(launch,p.y)
 }
 result.routes.push([state,p.x,p.z,launch])
 }
 reset('menu');return result
 }
 start.disabled=false`)
 const js=require('esbuild').buildSync({stdin:{contents:code,resolveDir:process.cwd()},bundle:true,write:false}).outputFiles[0].text
 await page.setContent(html.replace('GAME',()=>js))
 for(const id of ['bmx','board']){
 const r=await page.evaluate(i=>{document.getElementById(i).click();start.click();return window.check()},id)
 console.log(id,r)
 const [center,left,right]=r.routes;assert(center[3]>2.35&&center[1]>0);assert(left[1]<-20&&left[2]<-1.6&&right[1]<-17&&right[2]>1.6)
 assert(r.sprint>r.speed && (id==="board"?r.pose<.9:r.pose>1.18))
 assert(r.speed>3&&r.speed<5.5&&r.speed===r.v&&r.air&&r.angle===0&&r.z===0)
 }
 }finally{await browser.close()}
})()
