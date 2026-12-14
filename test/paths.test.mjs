import test from 'node:test'
import assert from 'node:assert/strict'
import {startJourney,tryJourney,careerStep,scene} from '../src/career.mjs'
import {pathEnding,pathInfo} from '../src/paths.mjs'
import {work,organizations} from '../src/episodes.mjs'
const rng=seed=>()=>((seed=seed*16807%2147483647)/2147483647)
function start(job,co,r=rng(17)){
 const college=co>2
 let s=startJourney('김사원','F',college,r)
 if(college)for(let n=0;n<4;n++)s=careerStep(s,0,r)
 const index=scene(s)[2].findIndex(o=>o.co===co)
 s.assignments[index]=job
 s=careerStep(s,index,r)
 return careerStep(s,1,r)
}
test('35 distinct job/company projects and safe progression through retirement',()=>{
 const names=new Set(),endings=new Set()
 for(let job=0;job<5;job++)for(let co=0;co<7;co++){
  let s=start(job,co)
  assert.equal(s.job,job);assert.equal(s.co,co)
  assert.equal(s.deck.length,28)
  for(let n=0;n<28;n++){
   if(n===4)names.add(scene(s)[0])
   s=careerStep(s,n===4?0:1)
  }
  assert.equal(s.age,60)
  endings.add(pathEnding(s)[0])
  assert.equal(s.result,'무사히 정년퇴직')
 }
 assert.equal(names.size,35)
 assert.equal(endings.size,35)
 assert.equal(new Set([...work.flat(),...organizations.flat()].map(x=>x[0])).size,99)
})
test('different timelines retain distinct event IDs, stats and valid endings',()=>{
 const routes=new Set()
 for(let n=1;n<=300;n++){
  const r=rng(n)
  let s=start(n%5,n%7,r)
  const seen=new Set()
  routes.add(s.deck.join(','))
  while(s.ph!=='end'){
   const [name,body,opts]=scene(s)
   assert.ok(name&&body&&opts.length>=2)
   assert.ok(!seen.has(name),name)
   seen.add(name)
   s=careerStep(s,Math.floor(r()*opts.length),r)
   for(const k of ['hp','stress','social','pro'])assert.ok(s[k]>=0&&s[k]<=100)
   assert.ok(s.ability>=0&&s.resources.every(x=>x>=0))
   assert.ok(s.turn<=28)
   if(s.ph==='end')pathEnding(s)
  }
 }
 assert.ok(routes.size>295)
})
test('the old company can help after changing employers',()=>{
 let s=start(0,2)
 s={...s,turn:4,resources:[0,0,2,0,0,0,0]}
 s=careerStep(s,1)
 s=careerStep({...s,turn:7,offer:5},1)
 assert.equal(s.co,3)
 assert.equal(pathInfo(s).level,0)
 s=careerStep({...s,turn:11},2)
 assert.equal(s.project.resolved,true)
 assert.equal(s.resources[2],1)
 assert.equal(s.resources[3],0)
 assert.equal(scene({...s,turn:20})[2].length,3)
})
test('interactive tutorial and normal careers share a playable deck',()=>{
 const s=tryJourney()
 assert.equal(scene(s)[2].length,4)
 assert.equal(careerStep(s,3).caseFile,'mentor')
})