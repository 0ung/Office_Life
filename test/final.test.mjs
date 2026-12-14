import test from 'node:test'
import assert from 'node:assert/strict'
import {finalJourney,scene,careerStep} from '../src/career.mjs'
import {grade,extra} from '../src/finalRules.mjs'
import {pathEnding} from '../src/paths.mjs'
test('grade thresholds',()=>{
 assert.equal([0,29,30,69,70,119,120,179,180].map(grade).join(''),'DDCCBBAAS')
})
test('four campus years with recovery and stable employers',()=>{
 let s=finalJourney('test','F',true,4)
 const topics=new Set(),names=s.names
 for(let i=0;i<4;i++){
  topics.add(scene(s)[0])
  if(i===3)assert.equal(scene(s)[2].length,4)
  s=careerStep(s,1)
 }
 assert.equal(topics.size,4)
 assert.equal(s.ph,'hire')
 assert.deepEqual(JSON.parse(JSON.stringify(s)).names,names)
 assert.ok(scene(s)[2].every(o=>o.job===4))
})
test('all third year branches and delayed meeting unlock',()=>{
 const titles=new Set()
 for(let j=0;j<5;j++)for(let n=0;n<12;n++){
  const r=()=>(n+.2)/12
  let s=finalJourney('test','M',false,j,r)
  for(const i of [0,1,1,1])s=careerStep(s,i,r)
  assert.equal(s.turn,2)
  assert.equal(s.job,j)
  titles.add(scene(s)[0])
  assert.ok(s.deck.some(k=>k===5||k===11))
  const life=s.deck.find(k=>/^life/.test(k))
  const flag=extra(s,life)[2][2].flag
  assert.equal(extra({...s,flags:[flag]},'meeting')[2].length,3)
  if(n===1)assert.equal(scene(s)[2].filter(o=>o.e.cash===300).length,1)
  s=careerStep(s,n<2?3:1,r)
  assert.ok(scene(s)[2].some(o=>o.flag==='공동 수상'))
 }
 assert.equal(titles.size,16)
})
test('senders and both letters for each profession',()=>{
 for(let job=0;job<5;job++)for(let track=0;track<2;track++){
  const [,who,body]=pathEnding({job,project:{track},journey:1,co:1,age:60,flags:['직무의 전설']})
  assert.ok(who.length<12)
  assert.ok(!body.includes('undefined'))
 }
})