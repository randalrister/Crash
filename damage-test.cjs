const {chromium}=require('playwright'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await chromium.launch({executablePath:'/usr/bin/chromium',args:['--no-sandbox','--enable-unsafe-swiftshader']})
 try{
 const page=await browser.newPage({viewport:{width:1152,height:800}})
 await page.setContent(require('fs').readFileSync('index.html','utf8'))
 await page.addScriptTag({content:require('esbuild').buildSync({entryPoints:['report.js'],bundle:true,globalName:'testReport',write:false}).outputFiles[0].text})
 await page.evaluate(()=>{
 document.body.classList.add('playing');menu.hidden=true;report.hidden=false
 const data=['Right Arm','Right Knee','Left Hand','Back','Left Shin'].map(zone=>({zone,speed:7,name:zone==='Right Arm'?'Broken arm':zone}))
 list.innerHTML=data.map(d=>'<div>'+d.zone+'</div>').join('')
 testReport.showDamage(data)
 })
 assert.equal(await page.locator('.damage').count(),4)
 await page.waitForTimeout(500);await page.screenshot({path:'/tmp/body1.png'})
 await page.click('#list div');await page.screenshot({path:'/tmp/body2.png'})
 assert.equal(await page.locator('.radiograph').count(),1)
 await page.click('#scan')
 assert.equal(await page.locator('.radiograph').count(),0)
 await page.locator('#list div').nth(3).click()
 assert.equal(await page.locator('.rear .damage').count(),1)
 await page.screenshot({path:'/tmp/body3.png'})
 }finally{await browser.close()}
})()
