import {employers,policies,modifiers} from './rules.mjs'
import {firms,jobs,title} from './engine.mjs'
import {pathInfo} from './paths.mjs'
import {plans} from './career.mjs'
const money=x=>x.toLocaleString('ko-KR')+'만'
export function BusinessCard({s}){
 const employed=s.co!=null,school=s.ph==='school'
 const company=employed?(s.names?.[s.co]||employers[s.co]):school?'대학교 '+(s.age-s.origin+1)+'학년':s.ph==='hire'?'첫 직장 선택':'나의 첫 명함'
 const since=employed?s.pathLog?.at(-1)?.age:null
 const role=s.job===4?'구매':jobs[s.job]
 return <div className="businessCard16" aria-label="내 명함">
 <div className="cardCompany16"><i aria-hidden="true"/><span>{company}</span><small>{employed?firms[s.co]:school?'재학 중':'입사 준비'}</small></div>
 <strong className="cardName16">{s.name||'이름을 입력하세요'}</strong>
 <div className="cardRole16"><span>{role} <b>{employed?title(s):'지원자'}</b></span>{since!=null&&<small>현 직장 {s.age-since+1}년 차</small>}</div>
 </div>
}
export function Stats({s}){
 const m=modifiers(s)
 return <details className="guide16">
 <summary>내 능력치가 어디에 쓰이나요?</summary>
 <p><b>체력 {s.hp}</b> · 10 이하 위험, 0이면 번아웃</p>
 <p><b>전문성 {s.pro}</b> · 높을수록 성과가 더 빨리 쌓입니다.</p>
 <p><b>사회성 {s.social}</b> · 이직 시 현재 연봉의 {m.raise}% 추가, 역제안 확률 계산에 +{m.talk}%p<br/>10점마다 연봉 1%, 5점마다 협상 확률 1%p가 붙어요. 최종 확률에는 상한이 있어요.</p>
 <p><b>스트레스 {s.stress}</b> · {m.fatigue?'성과 획득 감소':'현재 감점 없음'}<br/>70부터 불리하고 90부터 더 크게 줄어듭니다. 100이면 번아웃입니다.</p>
 <p>전문성·사회성이 80 이상이면 같은 방식으로 연속 성장할 수 없어요. 90 이상에서 활용 기회를 넘기면 연말에 3점 감소합니다.</p>
 </details>
}
export function Move({s,o,choose,events}){
 const next={...s,co:o.co}
 const a=pathInfo(s),b=pathInfo(next)
 const pay=s.salary+o.e.salary
 return <section className="move16"><strong>이직 제안 · {jobs[s.job]} 직무 유지</strong>
 <div className="offers16">{[s,next].map((v,i)=><div key={i}>
 <small>{i?'제안받은 곳':'현 직장'} · {firms[v.co]}</small>
 <b>{(s.names||employers)[v.co]}</b>
 <span>{money(i?pay:s.salary)} 원</span>
 <small>{i?b.resource:a.resource} {i?b.level:a.level}</small>
 </div>)}</div>
 <p>{o.notes?.join(' · ')}</p>
 <p>전 직장의 {a.resource} 기록은 남고 새 회사에서는 {b.resource} 점수를 쌓아요. 일하는 방식은 유지됩니다.</p>
 <button {...events} onClick={choose}>이직 확정 · {(s.names||employers)[o.co]} · 연봉 +{money(o.e.salary)}{o.e.stress?' / 스트레스 +'+o.e.stress:''}</button>
 {s.stress+o.e.stress>=100&&<strong className="loss">⚠ 이직하면 번아웃으로 종료됩니다.</strong>}
 </section>
}
export function Plans({s,choose}){
 return <><p>하나만 적용됩니다. 변경해도 시간은 흐르지 않아요.</p>{plans.map((v,i)=><button key={i} className="option13" aria-pressed={s.policy===i} onClick={()=>choose(100+i)}><div>{s.policy===i?'✓ 적용 중 · ':''}{v}<small>{policies[i]}</small></div></button>)}</>
}