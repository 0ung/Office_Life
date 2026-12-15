import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
const {outputFiles:[bundle]}=await build({
  entryPoints:['src/app.jsx'],bundle:true,write:false,minify:true,jsx:'automatic',
  define:{'process.env.NODE_ENV':'"production"'},legalComments:'inline'
})
writeFileSync('site/office-life.html',`<!doctype html>
<html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>직장인 키우기</title><style>${readFileSync('src/style.css','utf8')}${readFileSync('src/career.css','utf8')}</style></head>
<body><div id="root"></div><script>${bundle.text.replace(/<\/script/gi,'<\\/script')}</script></body></html>\n`)