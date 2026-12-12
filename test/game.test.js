const test=require('node:test'), assert=require('node:assert/strict'), fs=require('node:fs')
const html=fs.readFileSync('site/index.html','utf8')
const {step,fresh,score}=Function(html.split('<script id="game">')[1].split('</script>')[0]+';return {step,fresh,score}')()
test('12 salaries, 6 events, bounded scores',()=>{
 for(let offset=0;offset<6;offset++){
  const s=fresh();s.offset=offset
  for(let i=0;i<18;i++){step(s,s.event?1:3);assert.ok(s.v.every(v=>v>=0&&v<=100))}
  assert.equal(s.m,13);assert.equal(s.cash,1440);assert.ok(score(s)<=100)
  step(s,1);assert.equal(s.log.length,18)
 }
})
test('burnout ends the run',()=>{
 const s=fresh();for(let i=0;i<20;i++)step(s,0)
 assert.equal(s.v[3],0);assert.ok(s.m<13)
})
test('promotion possible',()=>{
 const s=fresh();s.offset=0
 for(let k of [1,1,1,0,2,1,3,0,0,2,3,1,0,1,0,0,3,1])step(s,k)
 assert.equal(s.m,13);assert.ok(score(s)>=80,JSON.stringify(s.v))
})