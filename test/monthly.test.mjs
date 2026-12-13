import test from 'node:test'
import assert from 'node:assert/strict'
import {create,advance,upgrade,options,permitted} from '../src/monthly.mjs'
import {start} from '../src/engine.mjs'
import {validSave} from '../api/game.mjs'
import {daily,quotes} from '../src/content.mjs'

test('college takes exactly sixteen choices and goes directly to hiring',()=>{
 assert.equal(daily.length,30)
 assert.equal(quotes.length,22)
 for(const gender of ['M','F']){
  let s=create('김',gender,true,()=>0)
  const age=20
  for(let n=0;n<16;n++){
   assert.equal(s.age,age+Math.floor(n/4))
   assert.equal(s.m,1+3*(n%4))
   assert.equal(s.ph,'daily')
   assert.equal(s.policy,null)
   assert.ok(s.student&&s.campusQuarterly&&s.day>=20&&s.day<25)
   assert.ok(validSave(s))
   assert.ok(permitted(s,0))
   const old=s
   s=advance(s,0,()=>0)
   assert.notEqual(s.quote,old.quote)
   if(s.student)assert.notEqual(s.day,old.day)
  }
  assert.equal(s.age,gender==='M'?26:24)
  assert.equal(s.m,1)
  assert.equal(s.student,false)
  assert.equal(s.ph,'search')
  assert.match(s.note,/졸업/)
  assert.ok(advance(s,0,()=>0).co!==null)
 }
})
test('direct employment route starts at 22 for men and 20 for women',()=>{
 for(const [gender,age] of [['M',22],['F',20]]){
  const s=create('QA',gender,false,()=>0)
  assert.equal(s.age,age)
  assert.equal(s.student,false)
  assert.equal(s.m,1)
  assert.ok(validSave(s))
 }
})
test('male students from the old release keep academic progress on the corrected timeline',()=>{
 const old={...create('QA','M',true,()=>0),age:29,m:10,graduate:30,cash:840}
 const s=upgrade(old)
 assert.deepEqual([s.age,s.m,s.graduate,s.cash,s.day],[23,10,24,840,old.day])
 assert.equal(upgrade(s),s)
 assert.match(advance(s,0,()=>0).note,/군 복무 2년/)
 assert.equal(advance(s,0,()=>0).age,26)
 const employed={...old,student:false,co:0,ph:'daily'}
 assert.equal(upgrade(employed),employed)
})
test('existing students preserve the active card, stats and date on upgrade',()=>{
 const saved={...create('김','F',true,()=>0),campusQuarterly:undefined,m:5,policy:3,day:21}
 const s=upgrade(saved)
 assert.equal(s.m,5)
 assert.equal(s.day,21)
 assert.equal(s.cash,saved.cash)
 assert.equal(advance(s,0,()=>0).m,7)
 const policy=upgrade({...saved,ph:'policy',m:1})
 assert.equal(policy.ph,'daily')
})
test('migrate without changing date or stats',()=>{
 const old={...start('Test','M',false),ph:'play',age:23,co:0,m:7}
 const s=advance(upgrade(old),0)
 assert.equal(s.age,23)
 assert.equal(s.m,7)
 assert.equal(s.hp,old.hp)
})
test('monthly choices, December reviews, retirement',()=>{
 const r=()=>.6
 let s=create('Kim','F',false,r)
 let reviews=0,months=0
 for(let n=0;n<650&&s.ph!=='end';n++){
  let i=0
  if(s.ph==='policy')i=5
  if(s.ph==='review')reviews++
  if(s.ph==='daily'){
   months++
   if(s.co!==null&&(s.stress>70||s.hp<30))i=options(s).length-1
   assert.ok(options(s).length>1)
  }
  if(s.ph==='event'){months++;i=1}
  assert.ok(permitted(s,i))
  s=advance(s,i,r)
 }
 assert.equal(s.age,60,s.result)
 assert.equal(reviews,40)
 assert.equal(months,480)
})
test('danger always offers a safe choice',()=>{
 const s={...create('K','M',false),hp:10,stress:90,co:2,ph:'daily',day:0,policy:0}
 const t=advance(s,options(s).length-1)
 assert.ok(t.hp>10&&t.stress<90)
})
test('follow-ups consume one month and one paycheck',()=>{
 const s={...create('K','F',false),ph:'event',age:27,m:3,co:0,salary:3000,
 policy:0,event:['date','소개팅','예','아니요'],seen:['date']}
 const a=advance(s,0)
 assert.equal(a.event[0],'again')
 assert.equal(a.cash,s.cash)
 assert.equal(a.m,3)
 assert.ok(!a.dating)
 const b=advance(a,0)
 assert.equal(b.m,4)
 assert.equal(b.cash-s.cash,90)
 assert.equal(b.dating,true)
 assert.equal(b.married,false)
})
test('inherited disputes and personal misconduct are distinct',()=>{
 const s={...create('K','M',false),ph:'event',age:45,m:3,rk:4,co:2,salary:3600,
 policy:0,merit:0,event:['lawsuit','소장','기록','지원','보류'],seen:['lawsuit']}
 assert.ok(permitted(s,2))
 const a=advance(s,2)
 assert.equal(a.event[0],'claim')
 assert.ok(!a.misconduct)
 const b=advance(s,0)
 assert.equal(b.event[0],'budget')
 const c=advance(b,1)
 assert.equal(c.event[0],'investigate')
 assert.equal(c.misconduct,'budget')
 assert.equal(advance(c,0).rk,3)
})