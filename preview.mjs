import {build} from 'esbuild'
import {readFileSync,writeFileSync} from 'node:fs'
const contents=`
import {useState} from 'react'
import {createRoot} from 'react-dom/client'
import Career from './src/Career.jsx'
import {careerStep,finalJourney,tryJourney} from './src/career.mjs'
import './src/art.js'
const key=${JSON.stringify(process.argv[2]?.endsWith('Office-Life-r16.html')?'career-r16-preview':'career-final16-preview')}
function Preview(){
 const [s,set]=useState(()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}})
 function sync(cmd){
  const state=cmd.op==='offer'?[3,0,1,1,1].reduce((x,i)=>careerStep(x,i),tryJourney()):cmd.op==='try'?tryJourney():cmd.op==='start'?finalJourney(cmd.name,cmd.gender,cmd.college,cmd.job):cmd.op==='choose'?careerStep(s,cmd.choice):null
  try{localStorage.setItem(key,JSON.stringify(state))}catch{alert('저장할 수 없는 환경입니다. 창을 닫으면 기록이 사라집니다.')}
  set(state)
 }
 return <Career s={s} sync={sync} local/>
}
createRoot(document.getElementById('root')).render(<Preview/>)`
const {outputFiles:[js]}=await build({stdin:{contents,loader:'jsx',resolveDir:process.cwd()},jsx:'automatic',bundle:true,write:false,minify:true,legalComments:'inline'})
const html=readFileSync('site/office-life.html','utf8').replace(/<script>[\s\S]*<\/script>/,()=>'<script>'+js.text+'</script>')
writeFileSync(process.argv[2]||'career-preview.html',html)