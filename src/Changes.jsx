import {amounts} from './career.mjs'
import {grade} from './finalRules.mjs'

export function Delta({from,to,stat,label=false}){
 if(!from||!to)return null
 const diff=to[stat]-from[stat]
 if(!diff)return null
 const bad=stat==='stress'?diff>0:diff<0
 const a=grade(from.perf),b=grade(to.perf)
 if(['hp','pro','social','stress'].includes(stat))return <span className="delta17 pair17">{label?amounts[stat]+' ':''}{from[stat]} → <span className={bad?'worse17':'better17'}>{to[stat]}</span></span>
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
 <strong>선택 결과{to.history[0]?.quarters?' · 급여와 생활비 포함':''}</strong>
 <div>{Object.keys(amounts).map(k=><Delta key={k} stat={k} from={from} to={to} label/>)}</div>
 {quarters>0&&direct!==0&&<small>선택 {signed(direct)} · {quarters}분기 급여에서 생활비를 뺀 금액 {signed(income)}</small>}
 </div>
}