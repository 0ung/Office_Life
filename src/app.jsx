import Career from './Career.jsx'
import {useState,useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {draw} from './art.js'
import {patterns,available,labels,firms,jobs,title,chance,traits,bonuses} from './engine.mjs'

const key='office-monthly-v1'
const bars=[['hp','체력','#008365'],['pro','전문성','#265ce3'],['social','사회성','#9050c6'],['stress','스트레스','#d53a43']]
const paths=[
 'M3 7h18v13H3z M8 7V4h8v3 M3 12h18 M11 12v2h2v-2',
 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 'M9 12a4 4 0 1 0 0-8 4 4 0 1 0 0 8 M2 20q0-6 7-6t7 6 M16 5q6 3 0 6 M18 14q4 1 4 6',
 'M16 10a6 6 0 1 1-12 0 6 6 0 1 1 12 0 M15 15l6 6',
 'M3 20h18 M4 15l6-6 4 4 7-9 M15 4h6v6',
 'M3 8h14v7q0 5-7 5t-7-5z M17 9h2a3 3 0 0 1 0 6h-2 M7 3v2 M12 3v2'
]
import {directions,options,scenario,advance,firstJobAge,COLLEGE_ENTRY_AGE,COLLEGE_YEARS} from './monthly.mjs'
import {quotes} from './content.mjs'
import {careerChanges} from './career-changes.mjs'
function Effects({s,next}){
 const changes=[...bars,['perf','성과'],['prep','합격률'],['cash','자산']].filter(([k])=>next[k]!==s[k])
 return <small className="effects">{changes.map(([k,label])=>{
 const v=next[k]-s[k]
 return <b key={k} className={(k==='stress'?v>0:v<0)?'bad':'good'}>{label} {v>0?'+':''}{v}{k==='cash'?'만':k==='prep'?'%p':''}</b>
 })}{!changes.length&&'수치 변화 없음'}
 {next.hp<=10&&next.hp<s.hp&&<b className="bad">⚠ 체력 위험</b>}
 {next.stress>=90&&next.stress>s.stress&&<b className="bad">⚠ 스트레스 위험</b>}</small>
}
function load(){
 try{return JSON.parse(localStorage.getItem(key))}catch{return null}
}
async function request(cmd){
 const res=await fetch('/api/game',{
  method:cmd?'POST':'GET',cache:'no-store',signal:AbortSignal.timeout(15000),
  headers:{'X-Office':'1','Content-Type':'application/json'},
  body:cmd?JSON.stringify(cmd):undefined
 })
 if(!res.ok)throw Object.assign(new Error(),{status:res.status})
 return res.json()
}
function App(){
 const [panel,P]=useState('')
 const [big,resize]=useState(()=>{try{return localStorage.getItem('large')==='true'}catch{return false}})
 const [game,setGame]=useState(null)
 const s=game?.state
 const [name,N]=useState('')
 const [gender,G]=useState('M')
 const [busy,B]=useState(true)
 const [error,E]=useState('')
 const [notice,notify]=useState('')
 const [legacy,L]=useState(null)
 const [career,setCareer]=useState([])
 function accept(data,action){
  setCareer(action?.op==='choose'?careerChanges(s,data.state,action):[])
  P('')
  setGame(data)
  try{localStorage.setItem(key,JSON.stringify(data.state?.version===13?null:data.state))}catch{}
 }
 async function sync(cmd){
  B(true);E('');notify('')
  try{
   const data=await request(cmd&&{...cmd,id:game.id,rev:game.rev})
   const prev=!cmd&&!data.state&&load()
   if(prev?.name){setGame(data);L(prev)}
   else{L(null);accept(data,cmd)}
  }catch(e){
   if(e.status===409){
    try{accept(await request());L(null);notify('다른 탭에서 진행한 최신 기록을 불러왔습니다.')}
    catch{E('최신 기록을 다시 불러와 주세요.')}
   }else E(e.status===401?'저장을 위해 브라우저 쿠키를 허용해 주세요.':
    e.status===400?'저장 형식을 확인해 주세요.':'서버에 연결할 수 없습니다. 마지막 저장을 확인해 주세요.')
  }finally{B(false)}
 }
 useEffect(()=>{sync()},[])
 useEffect(()=>{if(document.querySelector('main canvas'))draw(s||{m:1})},[s])
 const begin=college=>sync({op:'start',name:name.trim(),gender,college})
 const button=(i,text,hint)=><button key={i} onClick={()=>sync({op:'choose',choice:i})}>{text}{hint&&<small>{hint}</small>}</button>
 const phase=s?.ph
 const employed=s&&s.co!==null
 const campusQuarter=s?.student&&s.campusQuarterly
 const quarter=Math.ceil((s?.m??1)/3)
 const schoolYear=campusQuarter?s.age-(s.graduate-COLLEGE_YEARS)+1:null
 const reset=()=>sync({op:'reset'})
 const choose=choice=>sync({op:'choose',choice})
 if(game&&!error&&!legacy&&(!s||s.version===13))return <Career s={s} sync={sync} busy={busy}/>
 return <main style={{fontSize:big?'19px':'16px'}} className={s?"playing":"start"} aria-busy={busy} inert={busy}>
 <aside><canvas width="200" height="60" aria-label="도시가 내려다보이는 사무실"/></aside>
 <header><h1>직장인 키우기</h1><span id="date">{s?s.age+'세 · '+(campusQuarter?quarter+'분기':s.m+'월'):'NEW GAME'}</span></header>
 {notice&&<p className="hl">{notice}</p>}
 {error?<><p role="alert" className="hl">{error}</p><button onClick={()=>sync()}>서버 기록 다시 확인</button></>:!game?<p className="hl">저장 기록 확인 중…</p>:legacy?<><section className="quest"><h2>이전 게임을 이어갈까요?</h2><p>{legacy.name} · {legacy.age}세 {legacy.m}월</p><p>같은 브라우저에서 이어할 수 있도록 서버에 저장합니다.</p></section><button onClick={()=>sync({op:'import',state:legacy})}>서버에 저장하고 이어하기</button><button onClick={()=>{if(confirm('기기 기록을 지우고 새로 시작할까요?')){L(null);accept(game)}}}>새로 시작</button></>:<>
 {!s?<><section className="quest"><strong>직장 생활 시뮬레이션</strong><h2>이번 생은 정년까지!</h2><p>연초에 방침을 정하고 매달 찾아오는 사건에 대응하세요. 60세에 직장이 있으면 성공입니다.</p>
 <div id="profile"><label>이름<input maxLength={12} placeholder="이름 입력" value={name} onChange={e=>N(e.target.value)}/></label>
 <label>성별<select value={gender} onChange={e=>G(e.target.value)}><option value="M">남성</option><option value="F">여성</option></select></label>
 <output>{gender==='M'?'체력':'사회성'} +10 · 직무는 자동 배정</output></div></section>
 <button className="primary" disabled={!name.trim()} onClick={()=>begin(false)}>바로 취업<small>{gender==='M'?'군 복무 2년 · ':''}{firstJobAge(gender,false)}세 구직 시작 · 첫 지원처 3종</small></button>
 <button disabled={!name.trim()} onClick={()=>begin(true)}>대학 진학<small>{COLLEGE_ENTRY_AGE}세 입학 · 대학 {COLLEGE_YEARS}년{gender==='M'?' + 군 복무 2년':''} · {firstJobAge(gender,true)}세 구직 시작</small></button></>:<>
 <section id="top"><div id="info"><div className="row"><strong>{s.name} · {employed?firms[s.co]+' '+title(s):s.student?'대학생':'구직 중'}</strong>{jobs[s.job]}</div>
 <div className="money"><span>자산<b>{s.cash.toLocaleString()}만</b></span><span>연봉<b>{s.salary.toLocaleString()}만</b></span><span>성과<b>{s.perf}</b></span></div></div>
 <div className="career-updates" aria-live="polite" aria-atomic="true">{career.map(({key,label,from,to,tone})=><div key={key} className={'career-update '+tone}><span>{label}</span><strong>{from} → {to}</strong></div>)}</div>
 <div id="stats">{bars.map(([k,l,c])=><div key={k} className={(k==="hp"&&s.hp<=10||k==="stress"&&s.stress>=90)?"danger":""}><div className="row">{l}{(k==="hp"&&s.hp<=10||k==="stress"&&s.stress>=90)&&" ⚠ 위험"}<b>{s[k]}</b></div><i style={{'--c':c,'--v':s[k]+'%',mask:'repeating-linear-gradient(90deg,black 0 calc(10% - 2px),transparent calc(10% - 2px) 10%)'}}/></div>)}</div></section>
 <nav>{['특성 도감','연도별 기록','설정'].map(x=><button key={x} aria-pressed={x===panel} onClick={()=>P(x===panel?'':x)}>{x}</button>)}</nav>
 <article>
 {panel?<section className="panel"><button onClick={()=>P('')}>← 진행 화면으로</button><h2>{panel}</h2>
 {panel==='특성 도감'&&(!s.traits.length?<p>아직 얻은 특성이 없어요. 매달의 선택이 쌓이면 연말이나 진급 때 특성이 생겨요.</p>:[...s.traits].reverse().map((i,n)=>{
 const a=s.acquired?.[i]
 return <div className="entry" key={i}><strong>{!n&&'새로 획득 · '}{traits[i]} · {i===0?'혼합':i>=6?'부정':'긍정'}</strong><p>{bonuses[i]}</p>{a&&<small>{a.age}세 12월 · {patterns[i]} 관련 선택 {a.count}회</small>}</div>
 }))}
 {panel==='연도별 기록'&&(s.log.length?s.log.map(x=><p className="entry" key={x}>{x}</p>):<p>첫 연말 심사 후 기록이 남습니다.</p>)}
 {panel==='설정'&&<><button aria-pressed={big} onClick={()=>{resize(!big);try{localStorage.setItem('large',String(!big))}catch{}}}>글자 크기 · {big?'크게':'보통'} ↔</button><p>초기화하면 이번 인생을 더 이상 이어갈 수 없습니다.</p><button className="bad" onClick={()=>confirm('현재 진행을 초기화할까요?')&&reset()}>게임 초기화</button></>}
 </section>:<>
 {s.note&&<div id="note" aria-live="polite">{s.note}</div>}
 <section id="scene" className={phase}>
 {phase==='policy'&&<><div className="quest"><strong>{s.age}세 · 방침 선택</strong><h2>올해는 어디에 집중할까요?</h2><p>한 해 동안 관련 기회가 늘어납니다. 월은 넘어가지 않아요.</p></div>
 {labels.map((x,i)=><button key={x} onClick={()=>choose(i)}><span><svg viewBox="0 0 24 24" aria-hidden="true"><path d={paths[i]}/></svg>{x}</span><small>{directions[i]}</small></button>)}</>}
 {phase==='daily'&&<><div className="quest"><strong>{campusQuarter?schoolYear+'학년 · '+quarter+'분기':(s.student?'대학 생활':employed?'직장 생활':'구직 생활')+' · '+labels[s.policy]}</strong><h2>{scenario(s)[0]}</h2><p>{scenario(s)[1]}</p></div>
 {options(s).map(({text},i)=><button key={i} onClick={()=>choose(i)}>{text}<Effects s={s} next={advance(s,i,()=>.5)}/></button>)}</>}
 {phase==='search'&&<><div className="quest"><h2>{s.final?'마지막 면접':'채용 공고'}</h2></div>{available(s).map(i=>button(i,firms[i],chance(s,i)+'% 합격'))}</>}
 {phase==='event'&&<><div className="quest"><strong>돌발 사건</strong><h2>{s.event[1]}</h2><p>{({ice:'회식이 길어집니다. 배우자의 연락을 받은 직후, 계약직 동료가 둘이 잠깐 나가자고 합니다.',date:'친구가 이번 토요일에 사람 한 명을 소개해 주겠다고 합니다.',lawsuit:'전임자가 넘긴 거래에 손해배상 요구가 들어왔습니다. 윗선은 지금 책임자가 누구냐고 묻습니다.',budget:'법인카드 정산 마감일입니다. 개인 영수증 한 장이 섞여 있습니다.',contract:'지인이 회사에 불리한 조건을 제시하고 개인 보상을 약속했습니다.',investigate:'전임자 사건과 별개로 직접 승인한 거래에 대한 책임을 묻고 있습니다.'})[s.event[0]]}</p></div>{s.event.slice(2).map((_,i)=><button key={i} onClick={()=>choose(i)}>{s.event[i+2]}<Effects s={s} next={advance(s,i,()=>.5)}/></button>)}</>}
 {phase==='review'&&<><div className="quest"><h2>연말 인사평가</h2>{s.review}</div>
 {button(0,s.age===59?employed?'정년퇴직':'마지막 면접':employed?'계속 근무':'구직 시작')}
 {s.age<59&&employed&&button(1,'퇴사 후 이직 도전')}
 {s.age<59&&s.cash>=30000&&button(2,'조기 은퇴 · 엔딩')}
 {s.age<59&&s.cash>=5000&&button(3,'창업 · 엔딩')}</>}
 {phase==='end'&&<><div className="quest"><strong>{s.age===60&&employed?'정년 성공':'인생 결산'}</strong><h2>{s.result}</h2>{s.years}년 근무 · 자산 {s.cash}만 원{s.crisis&&<p>{s.crisis}</p>}{s.turnaround&&<p>반전 · {s.turnaround}</p>}</div><button onClick={reset}>새 인생 시작</button></>}
 </section>
 <footer>{busy?'저장 중…':'✓ 서버 저장 완료'}{s.married?' · 기혼':''}{s.child?' · 자녀 있음':''}</footer>
 <blockquote>{quotes[s.quote]}</blockquote></>}</article></>}</>}
 </main>
}
createRoot(document.getElementById('root')).render(<App/>)