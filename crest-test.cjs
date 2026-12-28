const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
 const p=await browser.newPage({viewport:{width:960,height:600}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.setContent(require('fs').readFileSync('index.html','utf8'))
 for(const ride of ['bmx','board']){
 await p.click('#'+ride);await p.click('#start')
 await p.waitForFunction(()=>hud.innerText.includes('CREST'))
 await p.screenshot({path:'/tmp/'+ride+'-crest.png'})
 for(const key of ['KeyW','ArrowUp']){
 await p.keyboard.down(key);await p.keyboard.press('KeyR')
 await p.waitForFunction(()=>/SPRINT|POWER PUSH/.test(hud.innerText))
 console.log(ride,key,await p.innerText('#hud'))
 await p.keyboard.up(key)
 await p.waitForFunction(()=>!/SPRINT|POWER PUSH/.test(hud.innerText))
 }
 await p.mouse.move(480,300);await p.mouse.down();await p.waitForFunction(()=>/SPRINT|POWER PUSH/.test(hud.innerText));await p.mouse.up()
 await p.keyboard.press('Escape')
 }
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})()
