const fs=require('fs'),read=fs.readFileSync
let html=read('template','utf8').replace('BIKEIMAGE',read('bmx.jpg').toString('base64')).replace('DECKIMAGE',read('board.jpg').toString('base64'))
for(let [key,font,w] of [['ANTON','anton',400],['BARLOW','barlow-condensed',700]])html=html.replace(key,read('node_modules/@fontsource/'+font+'/files/'+font+'-latin-'+w+'-normal.woff2'.replace('','')).toString('base64'))
fs.writeFileSync('index.html',html.replace('GAME',()=>require('esbuild').buildSync({entryPoints:['game.js'],bundle:true,minify:true,write:false}).outputFiles[0].text))
for(let lib of ['cannon-es','three','@fontsource/anton','@fontsource/barlow-condensed'])fs.appendFileSync('index.html','\n<!-- '+lib+'\n'+read('node_modules/'+lib+'/LICENSE','utf8')+' -->')
