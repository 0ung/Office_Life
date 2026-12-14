import test from 'node:test'
import assert from 'node:assert/strict'
import {scene,newCareer,careerStep} from '../src/career.mjs'
import {invoice} from '../src/incident.mjs'
const run=(s,i)=>careerStep(s,i,()=>.5)
const begin=()=>[2,0,0,1].reduce(run,newCareer('하루','M',false,()=>0))
test('exactly one invoice error, alternate path rewards coaching',()=>{
 const s=begin()
 for(let n=0;n<27;n++){
  const current={...s,sheet:n}
  const rows=invoice(current)
  assert.equal(rows.filter(x=>x.sum!==x.qty*x.fee).length,1)
  assert.equal(run(current,n%3).caseFile,'caught')
  assert.equal(run(current,(n+1)%3).caseFile,'miss')
 }
 assert.ok(run(run(s,3),0).flags.includes('공동 수상'))
})
test('counter outcomes and visible performance promotion',()=>{
 const s={...begin(),turn:7,perf:29}
 assert.ok(careerStep(s,2,()=>0).salary>s.salary)
 assert.equal(careerStep(s,2,()=>.999).salary,s.salary)
 assert.equal(run(s,0).rk,1)
})
test('different routes, no duplicate dilemmas in one career',()=>{
 const decks=new Set()
 for(let seed=1;seed<51;seed++){
  let n=seed
  const rng=()=>((n=n*16807%2147483647)/2147483647)
  let s=newCareer('K','M',false,rng)
  decks.add(s.deck.join())
  assert.equal(new Set(s.deck).size,28)
  const seen=new Set()
  while(s.ph!=='end'){
   const [name,,opts]=scene(s)
   if(s.ph==='story'){assert.ok(!seen.has(name),name);seen.add(name)}
   s=careerStep(s,Math.floor(rng()*opts.length),rng)
   assert.ok(s.age<=60&&s.history.length<40)
  }
 }
 assert.ok(decks.size>40)
})