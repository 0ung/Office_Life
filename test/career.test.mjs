import test from 'node:test'
import assert from 'node:assert/strict'
import {newCareer,careerStep,scene} from '../src/career.mjs'

test('age, graduation and 30–34 choices to retirement',()=>{
 for(const gender of ['F','M'])for(const college of [false,true]){
  let s=newCareer('직장인',gender,college)
  for(let n=0;n<(college?4:0);n++)s=careerStep(s,1)
  assert.equal(s.age,(gender==='M'?22:20)+(college?4:0))
  assert.equal(s.ph,'hire')
  s=careerStep(careerStep(s,0),2)
  assert.equal(s.policy,2)
  assert.equal(careerStep(s,105).age,s.age)
  for(let j=0;j<28;j++)s=careerStep(s,1)
  assert.equal(s.age,60)
  assert.equal(s.result,'무사히 정년퇴직')
  assert.equal(s.history.length,college?34:30)
  assert.ok(s.peak.gain&&s.peak.loss)
 }
})
test('earlier choices unlock help and policy changes have no time cost',()=>{
 const s=careerStep(careerStep(newCareer('Kim','M',false,()=>0),0),0)
 const a=careerStep(s,0),b=careerStep(s,1)
 assert.equal(scene(a)[2].length,3)
 assert.equal(scene(b)[2].length,2)
 assert.equal(careerStep(a,105).turn,a.turn)
 assert.equal(careerStep(a,105).history.length,a.history.length)
 assert.equal(careerStep(a,105).policy,5)
})
test('preview gains agree with office stats, overwork can end the run',()=>{
 let s=careerStep(careerStep(newCareer('K','F',false,()=>0),0),1)
 s=careerStep(s,0)
 const action=scene(s)[2][0]
 assert.equal(careerStep(s,0).pro,s.pro+action.e.pro)
 assert.equal(careerStep({...s,stress:98},0).result,'번아웃')
})