import test from 'node:test'
import assert from 'node:assert/strict'
import {allowed,validSave} from '../api/game.mjs'
import {start,step} from '../src/engine.mjs'

test('validate imports across a full career',()=>{
 let s=start('Tester','F',false,()=>0)
 for(let i=0;i<700;i++){
  assert.ok(validSave(s),s.ph+' '+s.age)
  if(s.ph==='end')break
  const choice=s.ph==='play'&&s.m%3===0?5:s.event?.[0]==='leave'?1:0
  assert.ok(allowed(s,choice))
  s=step(s,choice,()=>0)
 }
 assert.equal(s.age,60)
 assert.equal(allowed(s,0),false)
})
test('reject invalid commands, locked actions and corrupt saves',()=>{
 const s=start('K','M',false)
 for(const n of [6,7,-1,'0',null,1.5])assert.equal(allowed(s,n),false)
 assert.equal(allowed({...s,ph:'review'},3),false)
 assert.equal(validSave({...s,hp:101}),false)
 assert.equal(validSave({...s,ph:'event'}),false)
})