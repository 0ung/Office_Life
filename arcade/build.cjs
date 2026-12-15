const fs=require('node:fs')
const read=f=>fs.readFileSync(f,'utf8')
const font=fs.readFileSync('Jua.ttf').toString('base64')
const spot=read('page.html')+read('draw.js')+'\n'+read('game.js')+'\n</script></html>'
const games={spot,capital:read('Capital-Quiz.html'),sunset:read('Sunset-Tower.html'),mini:read('mini.html')}
const html=read('hub.html').replace('FONTDATA',font).replace('/*CSS*/',()=>read('hub.css')).replace('/*SCRIPTS*/',()=>read('node_modules/fflate/umd/index.js')+';\n'+read('draw.js')+'\nconst sources='+JSON.stringify(games).replaceAll('<','\\u003c')+';\n'+read('hub.js'))+'<!--\n'+read('OFL.txt')+read('node_modules/fflate/LICENSE')+'-->'
fs.writeFileSync('../site/index.html',html)
