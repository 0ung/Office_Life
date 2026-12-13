const test=require('node:test'),assert=require('node:assert/strict')
const engine=import('../src/engine.mjs')
test('direct and graduate markets, interview fallback',async()=>{
 const {start,step,available}=await engine
 let s=start('Kim','F',true)
 for(let i=0;i<4;i++)s=step(s,0)
 assert.equal(s.age,24)
 assert.equal(available(s).length,7)
 s=start('Kim','M',false)
 assert.equal(available(s).length,3)
 for(let i=0;i<2;i++)s=step(s,1,()=>.99)
 assert.deepEqual(available(s),[0])
 assert.equal(s.cash,480)
})
test('December event precedes review and one trait',async()=>{
 const {start,step}=await engine
 const s=step(start('Kim','F',false),0)
 s.m=12;s.counts[0]=7;s.counts[1]=8
 const a=step(s,0,()=>0)
 assert.equal(a.ph,'event')
 const b=step(a,0)
 assert.equal(b.ph,'review')
 assert.equal(b.traits.length,1)
 assert.equal(b.perf,30)
})
test('480 months to retirement without duplicate events',async()=>{
 const {start,step}=await engine
 let s=step(start('Kim','F',false,()=>.99),0),n=0
 for(let j=0;j<700&&s.ph!=='end';j++){
  if(s.ph==='play')n++
  s=step(s,s.ph==='event'&&s.event[0]==='leave'?1:s.ph==='play'&&s.m%3===0?5:0,()=>0)
 }
 assert.equal(n,480)
 assert.equal(s.age,60)
 assert.equal(s.rk,7)
 assert.equal(new Set(s.seen).size,s.seen.length)
})
test('final interview and burnout',async()=>{
 const {start,step}=await engine
 const s={...start('K','M',true),age:59,m:12,ph:'review'}
 const a=step(s,0)
 assert.equal(step(a,4,()=>.99).result,'구직 중 60세')
 assert.equal(step(a,0).age,60)
 assert.equal(step({...s,ph:'play',co:1,hp:1},0).result,'번아웃')
})
test('optional retirement requires explicit acceptance',async()=>{
 const {start,step}=await engine
 const s={...start('K','F',false),age:31,m:8,co:0,married:true,ph:'play',salary:3000}
 const a=step(s,5)
 assert.equal(step(a,0).result,'취집 엔딩')
 assert.equal(step(a,1).ph,'play')
})