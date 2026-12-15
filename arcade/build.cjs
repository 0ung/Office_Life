const fs=require('node:fs')
const read=f=>fs.readFileSync(f,'utf8')
const font=fs.readFileSync('Jua.ttf').toString('base64')
const oceanArt='data:image/webp;base64,'+fs.readFileSync('nyam.webp').toString('base64')
const games={nyam:read('nyam.html'),capital:read('Capital-Quiz.html'),sunset:read('Sunset-Tower.html')}
const html=read('hub.html').replace('FONTDATA',font).replace('/*CSS*/',()=>read('hub.css')).replace('/*SCRIPTS*/',()=>read('node_modules/fflate/umd/index.js')+';\n'+read('draw.js')+'\nconst oceanArt='+JSON.stringify(oceanArt)+';const sources='+JSON.stringify(games).replaceAll('<','\\u003c')+';\n'+read('hub.js'))+'<!--\n'+read('OFL.txt')+read('node_modules/fflate/LICENSE')+'-->'
fs.writeFileSync('../site/index.html',html)
