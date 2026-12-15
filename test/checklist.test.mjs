import test from 'node:test'
import assert from 'node:assert/strict'
import {finalJourney,careerStep,scene} from '../src/career.mjs'
function at(key){
 let s=finalJourney('테스트','F',false,2)
 s=careerStep(careerStep(s,1),0)
 s.deck[0]=key
 return s
}
test('counteroffer stakes, rejection and raise without concurrent promotion',()=>{
 const s={...at(7),stress:12,perf:100}
 const offers=scene(s)[2].filter(x=>x.bet)
 assert.deepEqual(offers.map(x=>x.bet),[.3,.4,.5,.6].map(x=>Math.round(x*s.salary)))
 const yes=careerStep(s,5,()=>0),no=careerStep(s,5,()=>.99)
 assert.equal(yes.salary,s.salary+offers[3].bet)
 assert.equal(no.salary,s.salary)
 assert.equal(no.stress,30)
})
test('refusing the second round costs social points',()=>{
 const s=at('life1')
 assert.equal(careerStep(s,1).social,s.social-3)
 assert.equal(careerStep(s,2).social,s.social-2)
})
test('campus variants survive reload and graduation takes four choices',()=>{
 const names=new Set()
 for(const n of [.1,.9]){
 let s=finalJourney('테스트','F',true,1,()=>n)
 for(let i=0;i<4;i++){
  const copy=JSON.parse(JSON.stringify(s))
  assert.deepEqual(scene(s),scene(copy))
  names.add(scene(s)[0])
  s=careerStep(copy,0)
 }
 assert.equal(s.ph,'hire')
 }
 assert.equal(names.size,8)
})
test('expense requires cash and is repaid once',()=>{
 const s=at('expense')
 assert.equal(scene({...s,cash:299})[2].length,2)
 const t=careerStep(s,0)
 assert.equal(t.advance,300)
 assert.equal(t.cash,s.cash+s.salary-1920-300)
 t.deck[1]='meeting'
 const u=careerStep(t,1)
 assert.equal(u.cash,t.cash+t.salary-1920+300)
 assert.equal(u.advance,undefined)
})
test('new runs allow leave and resuming with less fatigue after moving',()=>{
 const s={...at(7),hp:21,age:45,stress:80}
 const opts=scene(s)[2]
 assert.ok(opts.some(o=>o.e.hp>0&&o.e.stress<0&&o.co==null))
 assert.ok(opts[1].e.stress<0)
 const junior=at('junior0')
 junior.turn=2
 junior.deck[2]='junior0'
 assert.match(scene(junior)[1],/^새로 들어온 후배 지우/)
})