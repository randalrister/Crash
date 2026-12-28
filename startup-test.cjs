const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage({viewport:{width:3840,height:2160}})
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 await page.evaluate(()=>{
 window.glCalls=0; window.framesRequested=0
 const get=HTMLCanvasElement.prototype.getContext,raf=requestAnimationFrame
 HTMLCanvasElement.prototype.getContext=function(type,...args){
 if(type.includes('webgl'))window.glCalls++
 return get.call(this,type,...args)
 }
 window.requestAnimationFrame=f=>{window.framesRequested++;return raf(f)}
 })
 await page.setContent(require('fs').readFileSync('index.html','utf8'))
 await page.evaluate(()=>{board.click();bmx.click()})
 await page.waitForTimeout(800)
 assert.deepEqual(await page.evaluate(()=>[glCalls,framesRequested]),[0,0])
 await page.evaluate(()=>start.click())
 await page.waitForTimeout(1200)
 const pixels=await page.evaluate(()=>document.querySelector('canvas').width*document.querySelector('canvas').height)
 assert(pixels<=518400&&pixels>0)
 await page.keyboard.press('Escape')
 await page.waitForTimeout(300)
 const count=await page.evaluate(()=>framesRequested)
 await page.waitForTimeout(400)
 assert.equal(await page.evaluate(()=>framesRequested),count)
 assert.deepEqual(errors,[])
 console.log('Menu idle, no WebGL on load. Pixel count:',pixels,'Frames requested:',count)
 }finally{await browser.close()}
})()
