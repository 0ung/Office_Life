import {useState} from 'react'
import {invoice} from './incident.mjs'

export function Audit({s,choose}){
 const [picked,set]=useState(null)
 const rows=invoice(s)
 return <div className="audit14">
 <div className="chat14"><span>지우</span><p>선배님, 총액이 딱 10만 원 안 맞아요. 발송 전에 한 번만 봐주실래요?</p></div>
 <div className="sheet14"><div>납품 견적서 <small>단위 · 만 원</small></div>
 <div>{['항목','수량','단가','합계'].map(k=><b key={k}>{k}</b>)}</div>
 {rows.map((r,i)=><button key={i} aria-pressed={picked===i} onClick={()=>set(i)}><b>{r.name}</b><span>{r.qty}</span><span>{r.fee}</span><b>{r.sum}</b></button>)}
 </div>
 <button className="send14" disabled={picked===null} onClick={()=>choose(picked)}>{picked===null?'잘못된 행을 선택하세요':rows[picked].name+' 수정 후 전송 →'}</button>
 <small>정답 +300만 원 · 오답 스트레스 +10</small>
 <button className="teach14" onClick={()=>choose(3)}>지우와 한 줄씩 다시 맞춘다 <small>보너스 포기 · 체력 −8 · 후배의 신뢰</small></button>
 </div>
}
export function Deal({opts,choose,s}){
 const [level,set]=useState(1),bid=opts[level+2]
 return <div className="deal14">
 <div><small>희망 연봉</small><b>{(s.salary+bid.bet).toLocaleString()}만 원</b></div>
 <input type="range" aria-label="역제안 금액" min={0} max={3} value={level} onChange={e=>set(+e.target.value)}/>
 <div className="chance14"><span>인상 +{bid.bet}만</span><b>수락 확률 {bid.success}%</b></div>
 <button onClick={()=>choose(level+2)}>이 금액으로 역제안 →</button>
 <small>거절되면 기존 연봉 유지 · 스트레스 +10</small>
 </div>
}