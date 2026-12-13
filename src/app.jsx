import {useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {draw} from './art.js'
import {start,step,available,labels,firms,jobs,title,chance,traits,bonuses} from './engine.mjs'

const key='office-monthly-v1'
const bars=[['hp','체력','#50b888'],['pro','전문성','#72bfff'],['social','사회성','#ffc148'],['stress','스트레스','#ff6960']]
function load(){
 try{return JSON.parse(localStorage.getItem(key))}catch{return null}
}
function App(){
 const [s,set]=useState(load)
 const [name,N]=useState('')
 const [gender,G]=useState('M')
 const [error,E]=useState(false)
 useEffect(()=>{
  draw(s||{m:1})
  try{localStorage.setItem(key,JSON.stringify(s))}catch{E(true)}
 },[s])
 const begin=c=>set(start(name.trim(),gender,c))
 const button=(i,text,hint)=><button key={i} onClick={()=>set(step(s,i))}>{text}{hint&&<small>{hint}</small>}</button>
 const phase=s?.ph
 const employed=s&&s.co!==null
 const reset=()=>set(null)
 return <main>
 <canvas width="200" height="60" aria-label="도시가 내려다보이는 사무실"/>
 <header><h1>직장인 키우기</h1><span id="date">{s?s.age+'세 · '+s.m+'월':'NEW GAME'}</span></header>
 {error&&<p role="alert" className="hl">저장 공간을 확인하세요. 자동 저장 실패</p>}
 {!s?<><section className="quest"><strong>20세 → 60세</strong><h2>이번 생은 정년까지!</h2><p>매달 한 가지 행동을 골라 체력과 스트레스를 관리하세요. 60세에 직장이 있으면 성공입니다.</p>
 <div id="profile"><label>이름<input maxLength={12} placeholder="이름 입력" value={name} onChange={e=>N(e.target.value)}/></label>
 <label>성별<select value={gender} onChange={e=>G(e.target.value)}><option value="M">남성</option><option value="F">여성</option></select></label>
 <output>{gender==='M'?'체력':'사회성'} +10 · 직무는 자동 배정</output></div></section>
 <button className="primary" disabled={!name.trim()} onClick={()=>begin(false)}>바로 취업<small>20세부터 월급 · 첫 지원처 3종</small></button>
 <button disabled={!name.trim()} onClick={()=>begin(true)}>대학 진학<small>4년간 역량 성장 · 첫 지원처 7종</small></button></>:<>
 <section id="top"><div id="info"><div className="row"><strong>{s.name} · {employed?firms[s.co]+' '+title(s):phase==='study'?'대학생':'구직 중'}</strong>{jobs[s.job]}</div>
 <small>자산 {s.cash.toLocaleString()}만 · 연봉 {s.salary.toLocaleString()}만 · 성과 {s.perf}</small></div>
 <div id="stats">{bars.map(([k,l,c])=><div key={k}><div className="row">{l}<b>{s[k]}</b></div><i style={{'--c':c,'--v':s[k]+'%',mask:'repeating-linear-gradient(90deg,black 0 calc(10% - 2px),transparent calc(10% - 2px) 10%)'}}/></div>)}</div></section>
 {s.note&&<div id="note" aria-live="polite">{s.note}</div>}
 <section id="scene" className={phase}>
 {phase==='study'&&<><div className="quest"><h2>대학 {s.age-19}학년</h2>올해는 어디에 집중할까?</div>{['전공 공부 · 전문성 +12','동아리 · 사회성 +12','아르바이트 · 300만'].map((x,i)=>button(i,x))}</>}
 {phase==='search'&&<><div className="quest"><h2>{s.final?'마지막 면접':'채용 공고'}</h2>불합격 시 생활비 60만 원 차감</div>{available(s).map(i=>button(i,firms[i],chance(s,i)+'% 합격'))}</>}
 {phase==='play'&&<><div className="quest"><h2>이번 달은?</h2><p>연말 평가 85점 이상 3회로 승진 · 체력 0 또는 스트레스 100이면 번아웃</p></div>
 {labels.map((x,i)=>button(i,x,['성과 ↑↑ 체력 -8','전문성 ↑ 체력 -5','사회성 ↑ 체력 -4','합격률 ↑ 체력 -4','+180만 / -140만','체력 +23 스트레스 -28'][i]))}</>}
 {phase==='event'&&<><div className="quest"><strong>돌발 사건</strong><h2>{s.event[1]}</h2></div>{button(0,s.event[2])}{button(1,s.event[3])}</>}
 {phase==='review'&&<><div className="quest"><h2>연말 인사평가</h2>{s.review}</div>
 {button(0,s.age===59?employed?'정년퇴직':'마지막 면접':employed?'계속 근무':'구직 시작')}
 {s.age<59&&employed&&button(1,'퇴사 후 이직 도전')}
 {s.age<59&&s.cash>=30000&&button(2,'조기 은퇴 · 엔딩')}
 {s.age<59&&s.cash>=5000&&button(3,'창업 · 엔딩')}</>}
 {phase==='end'&&<><div className="quest"><strong>{s.age===60&&employed?'정년 성공':'인생 결산'}</strong><h2>{s.result}</h2>{s.years}년 근무 · 자산 {s.cash}만 원</div><button onClick={reset}>새 인생 시작</button></>}
 </section>
 <details><summary>특성 {s.traits.length}개 · 연도별 기록 {s.married?'· 기혼':''}{s.child?' · 자녀 있음':''}</summary>{s.traits.map(i=><p key={i}>{traits[i]} · {bonuses[i]}</p>)}<div id="years">{s.log.map(x=><p key={x}>{x}</p>)}</div></details>
 <footer>{error?'저장 실패':'이 기기에 자동 저장'}<button onClick={()=>confirm('이번 인생을 지울까요?')&&reset()}>초기화</button></footer></>}
 </main>
}
createRoot(document.getElementById('root')).render(<App/>)