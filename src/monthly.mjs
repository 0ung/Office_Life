import {start,step,finish,event,check,labels,available} from './engine.mjs'
import {daily,quotes} from './content.mjs'

export const directions=['현장 과제와 성과 기회','실무 학습과 문제 해결','동료와 협업할 기회','면접 준비와 채용 정보','자산 관리와 지출 절약','업무 조절과 체력 회복']
const company=[
 ['대표와 단둘이','대표가 다음 달 급여를 정하기 전에 맡고 싶은 일을 묻는다.','추가 업무와 수당을 협상한다.'],
 ['사장님 옆자리','거래처가 사무실에 찾아왔다. 사장님이 급히 견적서를 부탁한다.','계산식을 고쳐서 직접 설명한다.'],
 ['스톡옵션 설명회','공동 창업자가 저녁에 보상 조건을 설명한다. 미리 받은 계약서가 있다.','조건을 따져 보고 보상안을 제안한다.'],
 ['두 부서의 마감','본부장이 두 팀의 실적을 하나로 묶어 달라고 한다.','기준을 통일해 실적표를 다시 만든다.'],
 ['임원 보고 10분 전','임원 비서실에서 자료를 한 장으로 줄여 달라는 연락이 왔다.','핵심 지표를 뽑아 한 장으로 만든다.'],
 ['본사와의 시차','해외 본사가 오늘 밤에 회의를 열자고 한다.','시차를 감수하고 직접 발표한다.'],
 ['순환 발령','인사팀이 새 지사에 갈 사람을 오늘까지 찾는다.','새 지사의 초기 운영을 맡는다.']
]
const clamp=x=>Math.min(100,Math.max(0,x))
const pick=(xs,r)=>xs[Math.floor(r()*xs.length)]
const area=s=>s.student?'campus':s.co===null?'hunt':'office'
export const COLLEGE_ENTRY_AGE=20
export const COLLEGE_YEARS=4
export const serviceYears=gender=>gender==='M'?2:0
export const firstJobAge=(gender,college)=>COLLEGE_ENTRY_AGE+(college?COLLEGE_YEARS:0)+serviceYears(gender)
export function upgrade(old,r=()=>0){
 if(old.version===11){
  // Preserve the academic year and quarter of students from the previous release.
  if(old.student&&old.gender==='M'&&old.graduate===30&&old.age>=26&&old.age<30)
   old={...old,age:old.age-6,graduate:COLLEGE_ENTRY_AGE+COLLEGE_YEARS}
  if(!old.student||old.campusQuarterly||!['daily','policy'].includes(old.ph))return old
  const s={...old,deck:{...old.deck,campus:[...(old.deck.campus??[])]},campusQuarterly:true,policy:null}
  if(s.ph!=='daily')month(s,r)
  return s
 }
 const s={...old,version:11,student:old.ph==='study',graduate:COLLEGE_ENTRY_AGE+COLLEGE_YEARS,policy:null,deck:{},quote:-1}
 if(s.student)s.ph='policy'
 else if(['play','search'].includes(old.ph)&&!old.final)s.ph='policy'
 return upgrade(s,r)
}
export function create(name,gender,college,r=Math.random){
 const first=start(name,gender,college,r)
 first.age=college?COLLEGE_ENTRY_AGE:firstJobAge(gender,false)
 const s=upgrade(first,r)
 s.quote=Math.floor(r()*quotes.length)
 return s
}
function pattern(e){
 if(e.pro)return 1
 if(e.social)return 2
 if(e.cash)return 4
 if(e.hp>0||e.stress<0)return 5
 return 0
}
function month(s,r){
 if(s.ph==='end'||s.ph==='review'||s.final)return
 if(!s.student&&s.policy==null){s.ph='policy';return}
 const group=area(s)
 if(group==='office'){
  const special=event(s,r)
  if(special){
   if((s.hp<=10||s.stress>=90)&&!['claim','investigate','call','wedding'].includes(special[0]))special.push('이번 달은 동료에게 맡기고 쉬겠습니다.')
   s.event=special;s.seen.push(special[0]);s.ph='event';return
  }
 }
 s.ph='daily'
 const [lo,hi]=group==='office'?[0,20]:group==='campus'?[20,25]:[25,30]
 const deck=s.deck[group]??=[]
 if(deck.length>=hi-lo)deck.length=0
 const choices=daily.map((_,i)=>i).filter(i=>i>=lo&&i<hi&&!deck.includes(i)&&i!==s.last)
 const match=choices.filter(i=>daily[i].slice(4).some(e=>pattern(e)===s.policy))
 const id=pick(match.length&&r()<.45?match:choices,r)
 if(group==='office'&&s.m===6&&!s.seen.includes('firm'+s.co)){
  s.day=30+s.co;s.seen.push('firm'+s.co)
 }else{
  deck.push(id);s.day=id;s.last=id
 }
}
export function scenario(s){
 if(s.day<30)return daily[s.day]
 const [title,body,a]=company[s.day-30]
 return [title,body,a,'동료에게 업무를 나누자고 제안한다.',{pro:2,hp:-2,perf:5,cash:20},{social:1}]
}
export function options(s){
 const [, ,a,b,x,y]=scenario(s)
 const choices=[[a,x],[b,y]]
 if(s.co!==null&&s.m%3!==0){
  const focus=[
   ['남은 시간에 밀린 업무까지 마무리한다.',{perf:11,hp:-2,stress:2}],
   ['비슷한 사례를 찾아 해결 과정을 기록한다.',{pro:1,stress:1,perf:5}],
   ['동료에게 의견을 묻고 함께 정리한다.',{social:1,perf:4}],
   ['이번 경험을 이직용 경력서에 적는다.',{prep:3,stress:1}],
   ['오늘 지출을 정리하고 고정비를 줄인다.',{cash:5}],
   ['남은 일은 내일로 미루고 충분히 쉰다.',{hp:s.age<35?3:s.age<50?2:1,stress:-1}]
  ][s.policy]
  choices.push(focus)
 }
 if(s.hp<=10||s.stress>=90)choices.push(['무리하지 않고 잠시 쉰다.',{hp:1,stress:-2}])
 return choices.map(([text,base],i)=>{
  const e={...base}
  let kind=i===2&&s.co!==null&&s.m%3!==0?s.policy:pattern(e)
  if(s.co!==null){
   if(i===0&&s.day<20&&kind!==5){e.perf=9;kind=0}
   if(i===1&&kind!==5)e.perf=5
   if(s.traits.includes(6)&&e.hp>1)e.hp--
   if(s.traits.includes(7)&&e.stress>0)e.stress++
   if(s.traits.includes(8)&&s.day===14&&i===1)e.cash-=2
   if(e.pro&&e.hp<0)e.pro=Math.min(-e.hp,s.age<35?1:s.age<50?2:3)
   if(s.traits.includes(0)&&kind===0){e.perf=(e.perf||0)+2;e.hp=(e.hp||0)-1}
   if(s.traits.includes(1)&&e.pro)e.pro=Math.min(2,e.pro+1)
   if(s.traits.includes(2)&&e.social)e.social=Math.min(2,e.social+1)
   if(s.traits.includes(5)&&e.stress>0)e.stress--
   e.cash=(e.cash||0)+Math.floor(s.salary/12)-160-(s.child?25:0)
  }
  for(const k of ['hp','stress','pro','social'])if(e[k])e[k]=clamp(s[k]+e[k])-s[k]
  if(e.prep)e.prep=Math.min(45-s.prep,e.prep)
  return {text,e,kind}
 })
}
function next(s,r){
 if(s.ph==='end'||s.ph==='review'||s.final)return
 if(s.m===1)s.policy=null
 month(s,r)
}
export function advance(old,i,r=Math.random){
 let s=structuredClone(old)
 const before=s.ph
 s.note=''
 if(before==='policy'){
  s.policy=i
  month(s,r)
 }else if(before==='daily'){
  const {text,e,kind}=options(s)[i]
  for(const [k,v] of Object.entries(e))s[k]+=v
  if(old.hp<=30&&e.hp<0&&e.perf)s.counts[6]=(s.counts[6]||0)+1
  if(old.stress>=70&&e.stress>0)s.counts[7]=(s.counts[7]||0)+1
  if(old.day===14&&i===1)s.counts[8]=(s.counts[8]||0)+1
  s.counts[kind]++
  s.note=scenario(s)[0]+' · '+text
  if(!check(s)){
   if(s.student){
    s.m=1+3*Math.ceil(s.m/3)
    if(s.m>12){
     s.age++;s.m=1
     if(s.age>=s.graduate){
      s.student=false;s.policy=null;s.ph='search'
      const service=serviceYears(s.gender)
      s.age+=service
      s.note+=service?' · 졸업 후 군 복무 2년을 마쳤습니다. 이제 첫 직장을 고르세요.':' · 졸업! 채용 공고에서 첫 직장을 골라보세요.'
     }
    }
    if(s.student)month(s,r)
   }else if(s.co===null)s.ph='search'
   else{finish(s);next(s,r)}
  }
 }else{
  if(before==='event'&&s.event[i+2]==='이번 달은 동료에게 맡기고 쉬겠습니다.'){
   s.event=null
   s.cash+=Math.floor(s.salary/12)-160-(s.child?25:0)
   s.hp++;s.stress-=2;s.counts[5]++
   s.note='동료와 일정을 조정하고 휴식을 취했다.'
   finish(s);next(s,r)
  }else{
  if(before==='event'){
   const id=s.event[0]
   const follow={
    date:['again','주말엔 회사 말고 뭘 하세요?','다음 주에 다시 만나자고 제안한다.','오늘은 여기서 인사한다.'],
    ice:['listen','제 계약이 끝나면 여긴 못 오는 거겠죠?','답을 재촉하지 않고 이야기를 듣는다.','편의점에서 회식 자리로 돌아간다.']
   }[id]
   if(!i&&follow&&!s.seen.includes(follow[0])){
    s.event=follow;s.seen.push(follow[0])
    s.quote=(old.quote+1+Math.floor(r()*(quotes.length-1)))%quotes.length
    return s
   }
   if(id.includes('|'))s.counts[i?2:0]++
   if(s.co!==null)s.cash+=Math.floor(s.salary/12)-160-(s.child?25:0)
  }
  s=step(s,i,r)
  if(before==='search'&&s.ph==='play'){
   s.perf=Math.max(0,(s.m-1)*6)
   finish(s)
  }
  if(before==='review'&&s.ph!=='review')s.policy=null
  if(before==='event'&&s.policy===null&&s.ph!=='review'&&s.ph!=='end')s.ph='policy'
  next(s,r)
  }
 }
 if(before!=='policy'&&(s.hp<=10||s.stress>=90))s.crisis=old.age+'세 '+old.m+'월 · '+(s.hp<=10?'체력':'스트레스')+' 위험'
 if(s.crisis&&!s.turnaround&&s.hp>10&&s.stress<90)s.turnaround=s.note
 s.quote=(old.quote+1+Math.floor(r()*(quotes.length-1)))%quotes.length
 return s
}
export function permitted(s,i){
 if(!Number.isInteger(i)||i<0)return false
 if(s.ph==='daily')return i<options(s).length
 if(s.ph==='policy')return i<labels.length
 if(s.ph==='event')return i<s.event.length-2
 if(s.ph==='search')return available(s).includes(i)
 return s.ph==='review'&&(i===0||s.age<59&&(i===1&&s.co!==null||i===2&&s.cash>=30000||i===3&&s.cash>=5000))
}