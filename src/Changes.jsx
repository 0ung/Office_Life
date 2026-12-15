import {useEffect,useState} from 'react'
import {clean} from './finalRules.mjs'
import {amounts} from './career.mjs'
import {grade} from './finalRules.mjs'

export function Delta({from,to,stat,label=false}){
 if(!from||!to)return null
 const diff=to[stat]-from[stat]
 if(!diff)return null
 const bad=stat==='stress'?diff>0:diff<0
 const a=grade(from.perf),b=grade(to.perf)
 if(['hp','pro','social','stress'].includes(stat))return <span className="delta17 pair17">{label?amounts[stat]+' ':''}{from[stat]} → <span className={bad?'worse17':stat==='stress'?'relief18':'better17'}>{to[stat]}</span></span>
 const value=stat==='perf'?(a===b?(bad?'하락':'상승'):a+' → '+b):
 (diff>0?'+':'')+diff.toLocaleString('ko-KR')+(['cash','salary'].includes(stat)?'만':'')
 return <span className={'delta17 '+(bad?'minus17':'plus17')}>{label?amounts[stat]+' ':''}{value}</span>
}
export function Changes({from,to}){
 if(!from||!to||!Object.keys(amounts).some(k=>from[k]!==to[k]))return null
 const quarters=to.history[0]?.quarters
 const income=quarters?Math.round(quarters*(to.salary/4-(from.policy===4?435:480))):0
 const direct=to.cash-from.cash-income
 const signed=n=>(n>0?'+':'')+n.toLocaleString('ko-KR')+'만'
 return <div className="changes17" role="status">

 <div>{Object.keys(amounts).map(k=><Delta key={k} stat={k} from={from} to={to} label/>)}</div>
 {quarters>0&&direct!==0&&<small>선택 {signed(direct)} · {quarters}분기 급여에서 생활비를 뺀 금액 {signed(income)}</small>}
 </div>
}
export function Outcome({from,to,reveal}){
 const r=to.history[0]
 const first=clean(r.pick)
 const second=clean(r.reply||r.move||r.promotion||r.change||(
  from.ph==='plan'?'오늘부터 이 방식으로 일합니다.':
  from.ph==='school'?(to.ph==='hire'?'졸업을 마치고 첫 직장을 고를 때가 왔다.':'한 학년을 마쳤다.'):
  to.ph==='end'?to.result:r.quarters+'분기가 흘렀다.'))
 const [count,set]=useState(0)
 const total=first.length+second.length
 useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){set(total+1);reveal(to);return}
  let id,n=0
  function tick(){
   set(++n)
   if(n>total){reveal(to);return}
   id=setTimeout(tick,n===first.length||n===total?500:20)
  }
  tick()
  return ()=>clearTimeout(id)
 },[to,first,second,total,reveal])
 return <div className="outcome18">
 <div><b>{first.slice(0,count)}</b><p>{second.slice(0,Math.max(0,count-first.length))}</p></div>
 {count>total&&<Changes from={from} to={to}/>}
 </div>
}