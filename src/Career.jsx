import {Changes,Delta} from './Changes.jsx'
import {careerStep} from './career.mjs'
import {grade,clean} from './finalRules.mjs'
import {Archive,Previous,remember} from './Archive.jsx'
import {Stats,BusinessCard,Move,Plans} from './Guide.jsx'
import {policies,modifiers,employers} from './rules.mjs'
import {assignment} from './assignment.mjs'
import {pathInfo} from './paths.mjs'
import Finale from './Finale.jsx'
import {Audit,Deal} from './Challenge.jsx'
import {useState,useEffect,useRef} from 'react'
import {office} from './officeArt.mjs'
import {plans,ageAt,scene,amounts} from './career.mjs'
import {title,firms,jobs} from './engine.mjs'

const fmt=n=>n.toLocaleString('ko-KR')
function Office({s}){
 const ref=useRef()
 useEffect(()=>office(ref.current,s),[s])
 return <canvas ref={ref} width="320" height="126" aria-label="노을 지는 도심을 배경으로 일하는 직장인"/>
}
function Icon({school}){
 return <svg aria-hidden="true" viewBox="0 0 32 32" width="38" height="38" fill="none" stroke="#172446" strokeWidth="2.2" strokeLinejoin="round">
 {school?<><path fill="#a8ceff" d="M7 14v9q9 7 18 0v-9"/><path fill="#77acff" d="M2 12l14-7 14 7-14 7z"/><path d="M29 12v11"/></>:<><rect x="11" y="5" width="10" height="9" rx="2"/><rect x="3" y="10" width="26" height="17" rx="2" fill="#ffbe58"/><path d="M3 17l13 3 13-3"/><path fill="white" d="M14 17h4v5h-4z"/></>}</svg>
}
function Entry({sync,local,large,L}){
 const [job,J]=useState(0)
 const [name,N]=useState(''),[g,G]=useState('M')
 const input=useRef()
 function begin(college){
 if(!name.trim()){input.current.focus();input.current.reportValidity();return}
 sync({op:'start',edition:16,job,name:name.trim(),gender:g,college})
 }
 return <section className="enroll">
 <div className="intro"><div><em>나의 첫 출근</em><h2>이번 생은<br/><mark>정년까지!</mark></h2><p>첫 직장부터 60세까지,<br/>당신의 선택이 커리어를 만듭니다.</p></div><Office s={{gender:g}}/></div>
 <div className="entryForm">
 {<button className="try14" onClick={()=>sync({op:'offer'})}>▶ 이직 제안부터 체험하기<small>잔류 · 이직 · 현 직장과 연봉 재협상</small></button>}
 <div className="fields"><label>이름<input ref={input} placeholder="이름을 입력하세요" maxLength="12" required pattern=".*\S.*" value={name} onChange={e=>N(e.target.value)}/></label>
 <div>성별<div className="sex">{['남성','여성'].map((x,i)=><button key={x} aria-pressed={(g==='M')===!i} onClick={()=>G(i?'F':'M')}>{x}</button>)}</div></div></div>
 <div className="entryCard17"><BusinessCard s={{name:name.trim(),job}}/><div><h3>지원 직무</h3><div className="jobs16">{jobs.map((x,i)=><button key={x} aria-pressed={job===i} onClick={()=>J(i)}>{i===4?"구매":x}</button>)}</div></div></div><h3>어떤 길로 시작할까요?</h3>
 <div className="routes">{[false,true].map(c=><button key={String(c)} onClick={()=>begin(c)}>
 <div><b>{c?'대학 진학':'바로 취업'}</b><small>{ageAt(g,c)}세 구직</small></div>
 <p>{c?'4년 동안 역량을 쌓고 높은 연봉에 도전해요.':'먼저 월급을 모으고 작은 사업을 시험해요.'}</p>
 <span>{c?'넓은 채용 기회 · 높은 초봉':'초기 자산 1,200만 · 현장 경험'} <b>→</b></span>
 </button>)}</div><Archive large={large} L={L}/></div></section>
}
function Profile({s,from,preview}){
 return <section className="profile13"><div className="profileHead16"><Office s={s}/><BusinessCard s={s}/></div>
 <div className="info13"><div className="fin">{[['자산',s.cash],['연봉',s.salary],['성과',s.perf]].map(([k,v],i)=><div key={k}>{k}<b>{i===2?grade(v):fmt(v)}{i!==2?'만':''}</b></div>)}</div>
 <div className={"meters"+(preview?" forecast17":"")}>{['hp','pro','social','stress'].map((k,i)=>{
 const risk=k==='stress'?s[k]>=90:k==='hp'&&s[k]<=10
 const target=preview||s
 const start=preview?s:from
 return <div key={k} style={{color:["#007451","#2455bb","#803aab","#c03b26"][i]}}><div className={risk?'loss':''}>{amounts[k]}{risk?' ⚠ 위험':''}<b>{start&&start[k]!==target[k]?<Delta stat={k} from={start} to={target}/>:s[k]}</b></div>
 <div className="track"><div style={{width:s[k]+'%',background:['#119578','#366be0','#9658c5','#e45c50'][i]}}/>{preview&&s[k]!==target[k]&&<i style={{left:Math.min(s[k],target[k])+'%',width:Math.abs(s[k]-target[k])+'%'}}/>}</div></div>
 })}</div>{preview&&<div className="hint17">빗금 · 선택 시 예상 변화</div>}{s.journey&&s.ph==='story'&&<Stats s={s}/>}{s.ph==='story'&&s.rk<9&&<div className="goal14">성과 등급　D → C → B → A → S</div>}</div></section>
}
function Choice({o,i,s,choose,show}){
 const hovered=useRef(false)
 const predict=()=>{if(matchMedia('(min-width:821px)').matches&&!o.risk&&!o.bet&&['story','school'].includes(s.ph))show(careerStep(s,i))}
 const clear=()=>{hovered.current=false;show(null)}
 const events={onPointerMove:e=>{if(e.pointerType==='mouse'&&!hovered.current){hovered.current=true;predict()}},onPointerLeave:clear,onFocus:e=>{if(e.target.matches(":focus-visible"))predict()},onBlur:clear}
 if(s.journey&&s.ph==='story'&&o.co!=null&&s.co!==o.co)return <Move events={events} s={s} o={o} choose={()=>choose(i)}/>
 return <button {...events} className={"option13 "+(o.risk?"bold14":o.flag==="공동 수상"?"ally14":"")} onClick={()=>choose(i)}>
 <div><b>{o.text}</b>
 <div className="impacts">{Object.entries(o.e).map(([k,v])=>k==='perf'?<span key={k} className={v<0?'loss':'gain'}>{grade(s.perf)!==grade(s.perf+v)?'성과 '+grade(s.perf)+' → '+grade(s.perf+v):v>0?'성과 상승':v<0?'성과 하락':''}</span>:v?<span key={k} className={(k==='stress'?v>0:v<0)?'loss':'gain'}>{amounts[k]} {v>0?'+':''}{fmt(v)}{['cash','salary'].includes(k)?'만':''}</span>:null)}
 {s.ph==='story'&&i===0&&o.flag==='승진'&&<span className="gain">승진</span>}{o.cost&&<small>{o.cost}</small>}
 {o.e.hp<0&&s.hp+o.e.hp<=10&&<span className="loss">⚠ 체력 위험</span>}
 {o.e.stress>0&&s.stress+o.e.stress>=90&&<span className="loss">⚠ 스트레스 위험</span>}</div>{o.notes?.length>0&&<small className="why16">{o.notes.join(" · ")}</small>}</div>
 </button>
}
function Moment({r}){
 return <div className="moment"><b>{r.age}세 · {r.name}</b>{r.company&&<small>{r.move||r.company} · {r.policy}</small>}<p>{r.pick}</p>{r.change&&<strong>{r.change}</strong>}<span className="gain">{clean(r.gain)}</span> · {clean(r.loss)}</div>
}
export default function Career({s,sync,busy,local=false}){
 const [panel,P]=useState(''),[large,L]=useState(()=>{try{return localStorage.getItem('office-big')==='true'}catch{return false}})
 const [name,body,opts]=s?scene(s):[]
 const last=s?.history[0]
 const [before,saveBefore]=useState(null)
 const [preview,update]=useState(null)
 const show=update
 const from=before&&s&&before.history.length+1===s.history.length?before:null
 const choose=choice=>{saveBefore(choice<100?s:null);update(null);P('');sync({op:'choose',choice})}
 const reset=()=>{saveBefore(null);update(null);P('');sync({op:'reset'})}
 const toggle=x=>{update(null);P(panel===x?'':x)}
 const playing=s?.ph==='story'
 const audit=playing&&s.deck?.[s.turn]===2
 const path=playing&&s.journey?pathInfo(s):null
 const quiz=playing&&s.deck?.[s.turn]==='quiz'
 const task=quiz?assignment({...s,challenge:(s.challenge+3)%6}):playing&&s.deck?.[s.turn]==='mission'?assignment(s):null
 useEffect(()=>{if(s)remember('특성도감',s.flags)},[s])
 useEffect(()=>{try{localStorage.setItem('office-big',String(large))}catch{}},[large])
 const negotiation=opts?.some(x=>x.bet)
 const mode=panel==='방침'
 const menu=['기록','도감','설정']
 return <div id="career" className={large?'large':''} inert={busy} aria-busy={busy}>
 <div className="mast"><h1><span className="logo13"><Icon/></span>직장인 키우기</h1>
 {s?<div className="menu">{menu.map(x=><button key={x} aria-pressed={x===panel} onClick={()=>toggle(x)}>{x}</button>)}</div>:<span className="target">목표 · 60세 정년퇴직</span>}</div>
 {!s?<Entry sync={sync} local={local} large={large} L={L}/>:s.ph==='end'&&!panel?<><Changes from={from} to={s}/><Finale s={s} reset={reset} review={()=>P('기록')}/></>:<>
 <div className="timeline"><b>{s.age}세 · {1+(s.m-1)/3}분기</b><progress value={s.age-s.origin+(s.m-1)/12} max={60-s.origin}/><span>60세</span></div>
 <div className={'play13 '+(playing?'compact':'')}><div><Profile s={s} from={from} preview={preview}/>
 {path&&<div className="path15">
 <div><b>{path.job} · {path.ability}</b><b>{path.resource} · {path.level}</b></div>
 {path.project&&<p>대표 과제 · {path.project}</p>}
 </div>}
 {path&&<button className="way16" aria-expanded={mode} onClick={()=>toggle('방침')}><span>일하는 방식 · {plans[s.policy]} <b>{mode?'닫기':'변경 ›'}</b></span><small>{policies[s.policy]}</small></button>}
 {playing&&!path&&<button className="policy13" onClick={()=>toggle('방침')}><span>현재 방침</span><b>{plans[s.policy]}</b><small>변경 ›</small></button>}
 </div>
 <section className="decision">
 {panel?<><button className="back13" onClick={()=>P('')}>← 돌아가기</button><h2>{mode?'일하는 방식':panel}</h2>
 {panel==='기록'&&path&&<div className="moment"><b>근무 이력</b>{s.pathLog.map((v,i)=><p key={i}>{v.age}세 · {(s.names||employers)[v.co]} {i===s.pathLog.length-1?'(현재)':''}</p>)}</div>}
 {panel==='기록'&&(s.history.length?s.history.map((r,i)=><Moment key={i} r={r}/>):'아직 선택 기록이 없습니다.')}
 {panel==='도감'&&<><p>이번 인생에서 얻은 경험과 인연</p>{s.pathLog?.map((v,i)=><p key={i}>{v.age}세 · {firms[v.co]} {jobs[s.job]}</p>)}{s.flags.length?[...new Set(s.flags)].map(f=><div key={f} className="moment">◆ {f}</div>):<p>선택을 통해 인연과 경험을 쌓아 보세요.</p>}</>}
 {panel==='설정'&&<><button className="option13" onClick={()=>L(!large)}>글자 크기 · {large?'크게':'보통'} ↔</button><p>초기화하면 지금까지의 진행이 지워집니다.</p><button className="option13 loss" onClick={()=>confirm('이번 인생을 초기화할까요?')&&reset()}>게임 초기화</button></>}
 {mode&&path&&<Plans s={s} choose={choose}/>}
 {mode&&!path&&plans.map((v,i)=><button key={i} className="option13" aria-pressed={s.policy===i} onClick={()=>choose(100+i)}>{v}</button>)}
 </>:<div key={s.history.length} className="reveal13">
 <Changes from={from} to={s}/>{last&&<Previous r={last}/>}
 <em>{{school:'대학 생활',hire:'채용 결과',plan:'입사 첫날',story:path?jobs[s.job]+' · '+firms[s.co]:'커리어 선택',end:'인생 결산'}[s.ph]}{playing?'  /  '+(s.age-ageAt(s.gender,s.college)+1)+'년 차':''}</em>
 <h2 className={playing?"minor16":""}>{name}</h2><p className={playing?"lead16":""}>{body}</p>
 {task?<div className="sheet14 test15"><div>{task.label}<small>정답 +{quiz?300:400}만 · 오답 스트레스 +7</small></div>
 <div>{task.headers.map(x=><b key={x}>{x}</b>)}</div>
 {task.rows.map((row,i)=><button key={row.name} onClick={()=>choose(i)}><b>{row.name}</b><span>{row.x}</span><b>{row.y}</b></button>)}
 {opts.slice(3).map((o,i)=><button className="skip15" key={i} onClick={()=>choose(i+3)}>{o.text}</button>)}
 </div>:audit?<Audit s={s} choose={choose}/>:<>
 {playing&&s.deck?.[s.turn]===3&&s.caseFile&&<div className="chat14"><span>팀장</span><p>발표는 내가 할게. 자넨 뒤에서 화면 좀 넘겨 줘.</p></div>}
 {opts.map((o,i)=>o.co!=null&&!o.bet&&<Choice key={i} {...{o,i,s,choose,show}}/>)}
 {opts.map((o,i)=>o.co==null&&!o.bet&&<Choice key={i} {...{o,i,s,choose,show}}/>)}
 {negotiation&&<details className="guide16"><summary>현 직장에 연봉 역제안하기 · 이직 안 함</summary>
 {path&&<small>현재 사회성 {s.social} · 역제안 확률 계산에 +{modifiers(s).talk}%p 반영</small>}
 <Deal opts={opts} choose={choose} s={s}/></details>}</>}
 {s.ph==='end'&&<><p>연봉 {fmt(s.salary)}만 원 · 자산 {fmt(s.cash)}만 원</p>{s.peak&&<><h3>가장 큰 갈림길</h3><Moment r={s.peak}/></>}<button className="option13" onClick={reset}>새 인생 시작 →</button></>}
 </div>}
 </section></div>
 <div className="save13">{busy?'저장 중…':local?'✓ 이 기기에 저장됨':'✓ 서버에 저장됨'}</div>
 </>}
 </div>
}