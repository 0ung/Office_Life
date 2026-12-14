import test from 'node:test'
import assert from 'node:assert/strict'
import {effects} from '../src/rules.mjs'
import {tryJourney,scene,careerStep} from '../src/career.mjs'
test('professional and stress thresholds affect performance',()=>{
 const s={...tryJourney(),pro:49,policy:0}
 for(const [stress,result] of [[69,17],[70,14],[90,12]]){
  assert.equal(effects({...s,stress},{e:{perf:10}},0).e.perf,result)
 }
})
test('transfer preview agrees with actual salary and policy changes do not consume time',()=>{
 const s=[3,0,1,1,1].reduce((s,i)=>careerStep(s,i),tryJourney())
 const t=careerStep(s,103)
 assert.equal(t.turn,s.turn)
 const move=scene(t)[2][1]
 const result=careerStep(t,1)
 assert.equal(result.salary,t.salary+move.e.salary)
 assert.equal(result.co,move.co)
 assert.equal(result.policy,3)
 assert.equal(move.e.salary,Math.round(t.salary*.2)+Math.round(t.salary*(8+Math.floor(t.social/10))/100))
})