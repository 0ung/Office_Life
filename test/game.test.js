const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs')
const html=fs.readFileSync('site/index.html','utf8')
const engine=html.split('<script id="game">')[1].split('function B(')[0]
function run(body){
 const math=Object.create(Math);math.random=()=>.8
 const mem=new Map()
 Function('Math','assert','localStorage',engine+';s.ch.tr=[];start([3,3600]);'+body)(math,assert,{getItem:k=>mem.get(k),setItem:(k,v)=>mem.set(k,v)})
}
test('quarterly payroll and year-end review',()=>run(`
 const before=s.cash;s.debt=100;act(5)
 assert.equal(s.cash,before+324);assert.equal(s.debt,40);assert.equal(s.m,2)
 for(let i=1;i<4;i++)act(5)
 assert.equal(s.ph,'review');fy();assert.equal(s.age,26);assert.equal(s.m,1)
`))
test('role bonuses, default for existing saves and safe names',()=>run(`
 assert.equal(job().name,'개발');assert.equal(safeName('<a>'),'&lt;a&gt;')
 for(let i=0;i<jobs.length;i++){
  const j=jobs[i],k=Object.keys(j.bonus)[0]
  start([3,3600]);s.ch.role=(i+1)%3;act(j.action);const base=s[k]
  start([3,3600]);s.ch.role=i;act(j.action);assert.equal(s[k],base+2)
 }
 save();assert.equal(JSON.parse(localStorage.getItem(SK)).ch.role,2)
`))
test('promotion, retirement and recorded ending',()=>run(`
 s.perf=100;s.pro=100;s.boss=100;review();assert.equal(s.rk,1)
 s.age=59;fy();assert.equal(s.ph,'end');assert.equal(hist()[0][2],60)
`))
test('burnout ends career',()=>run("s.hp=1;act(0);assert.equal(s.end,'burn')"))
test('event resolves without double advancing',()=>run("Math.random=()=>0;act(5);assert.equal(s.ph,'event');pick(0);assert.equal(s.m,2)"))

test('layoff, failed interview and new job',()=>run(`
 s.rv={lay:true,g:4};s.cash=900;afterReview();assert.equal(s.ph,'search')
 const initial=odds(0);s.age=52;assert.ok(odds(0)<initial);assert.ok(odds(1)>odds(0))
 search(0);assert.equal(s.cash,810);assert.equal(s.m,2)
 Math.random=()=>0;search(1);assert.equal(s.ph,'play');assert.equal(s.sal,2880)
`))
test('final layoff and early exit are not wins',()=>run(`
 s.age=59;s.rv={lay:true,g:3};afterReview();assert.equal(s.end,'out');assert.equal(s.won,false)
 s.age=42;fin('retire');assert.equal(s.end,'early');assert.equal(s.won,false)
`))
test('140 quarters to retirement',()=>run(`
 s.co=6;for(let i=0;i<35;i++){for(let q=0;q<4;q++)act(5);afterReview();if(s.ph==='milestone')decide(0)}
 assert.equal(s.turns,140);assert.equal(s.age,60);assert.equal(s.won,true)
`))

test('first review leads directly to year two, without consuming a quarter',()=>run(`
 for(let i=0;i<4;i++)act(5)
 afterReview();assert.equal(s.age,26);assert.equal(s.ph,'milestone');decide(1)
 assert.equal(s.ph,'play');assert.equal(s.m,1);assert.equal(s.turns,4);assert.equal(s.records.length,1)
`))
test('finished legacy year continues in the second year',()=>run(`
 legacy={m:13,cash:1440,v:[70,65,45,60]};resumeLegacy()
 assert.equal(s.age,26);assert.equal(s.pro,65);assert.equal(s.cash,1440);assert.equal(s.turns,4)
`))

test('two failed interviews leave a guaranteed fallback',()=>run(`
 s.ch.cash=200;markets();Math.random=()=>.999
 assert.ok(hiring(4)<hiring(1));applyTo(4);applyTo(4);assert.equal(s.ch.cash,140)
 applyTo(5);applyTo(1);assert.equal(s.rejected.length,2);assert.equal(s.ch.cash,80)
 applyTo(0);assert.equal(s.ph,'offers');assert.equal(s.of[0][0],0)
`))
test('unique events across a lifetime and no back-to-back draws',()=>run(`
 Math.random=()=>0;const ids=new Set()
 for(let q=1;q<=140;q++){
  s.turns=q;s.age=25+Math.floor((q-1)/4);s.m=(q-1)%4+1
  if(!drawEvent())continue
  assert.ok(!ids.has(s.ev));ids.add(s.ev);assert.equal(drawEvent(),false)
 }
 assert.ok(ids.size>20)
`))
test('mentoring unlocks a later story, not an immediate repeat',()=>run(`
 s.ev=junior;s.turns=3;s.ph='event';pick(0);assert.equal(s.pending[0].id,favor)
 s.turns=s.pending[0].turn;assert.ok(drawEvent());assert.equal(s.ev,favor)
`))
test('preview keeps state intact and company workload matters',()=>run(`
 const saved=JSON.stringify(s);preview(()=>baseAction(0));assert.equal(JSON.stringify(s),saved)
 start([4,4500]);baseAction(0);const stress=s.st;start([1,3100]);baseAction(0);assert.ok(s.st<stress)
`))
