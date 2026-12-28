const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage({viewport:{width:960,height:600}})
 await page.evaluate(()=>{
 window.decoded=[];window.played=[]
 const d=AudioContext.prototype.decodeAudioData, s=AudioBufferSourceNode.prototype.start
 AudioContext.prototype.decodeAudioData=function(...args){return d.apply(this,args).then(b=>{decoded.push(b.duration);return b})}
 AudioBufferSourceNode.prototype.start=function(...args){played.push(this.buffer.duration);return s.apply(this,args)}
 })
 await page.setContent(require('fs').readFileSync('index.html','utf8'))
 await page.click('#start')
 await page.waitForFunction(()=>decoded.length===7)
 await page.keyboard.press('m')
 assert.equal(await page.getAttribute('#audioSwitch','aria-pressed'),'false')
 await page.keyboard.press('m')
 await page.waitForFunction(()=>played.length>2,null,{timeout:70000})
 console.log(await page.evaluate(()=>({decoded,played})))
 await page.screenshot({path:'/tmp/collision.png'})
 }finally{await browser.close()}
})()
