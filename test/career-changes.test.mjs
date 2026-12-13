import test from 'node:test'
import assert from 'node:assert/strict'
import {careerChanges} from '../src/career-changes.mjs'
import {firms} from '../src/engine.mjs'

test('first hire and return to work show the actual firm and pay',()=>{
 const before={co:null,salary:0,years:0}
 const after={co:0,salary:2750}
 assert.deepEqual(careerChanges(before,after),[
  {key:'company',label:'입사',tone:'up',from:'구직 중',to:firms[0]},
  {key:'salary',label:'연봉 상승',tone:'up',from:'없음',to:'2,750만 원'}
 ])
 assert.equal(careerChanges({...before,years:5},after)[0].label,'재취업')
})

test('changing jobs while taking lower pay shows independently colored changes',()=>{
 const changes=careerChanges({co:0,salary:4000},{co:1,salary:3200})
 assert.deepEqual(changes.map(x=>[x.label,x.tone]),[['이직','up'],['연봉 하락','down']])
})

test('resignation and dismissal are distinguished',()=>{
 const after={co:null,salary:0}
 assert.equal(careerChanges({co:1,salary:3000,ph:'review'},after,{op:'choose',choice:1})[0].label,'퇴사')
 assert.equal(careerChanges({co:1,salary:3000,ph:'daily'},after,{op:'choose',choice:1})[0].label,'실직')
})

test('raise at the same company is shown alone; unrelated or unsaved changes are ignored',()=>{
 assert.deepEqual(careerChanges({co:0,salary:3000},{co:0,salary:3150}).map(x=>x.key),['salary'])
 assert.deepEqual(careerChanges({co:0,salary:3150},{co:0,salary:3150,hp:10}),[])
 assert.deepEqual(careerChanges(null,{co:0,salary:3150}),[])
 assert.deepEqual(careerChanges({co:0,salary:3150},null),[])
})
