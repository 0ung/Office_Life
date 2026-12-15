import {useState} from 'react'
import {clean} from './finalRules.mjs'
export function remember(type,entries){
 try{const key='office-final-'+type
 const set=new Set(JSON.parse(localStorage.getItem(key)||'[]'))
 for(const item of entries)set.add(item)
 localStorage.setItem(key,JSON.stringify([...set]))}catch{}
}
export function Archive({large,L}){
 const [tab,T]=useState('')
 let list=[]
 try{list=JSON.parse(localStorage.getItem('office-final-'+tab)||'[]')}catch{}
 return <><nav className="archive">{['엔딩도감','특성도감','설정'].map(x=><button key={x} aria-pressed={tab===x} onClick={()=>T(tab===x?'':x)}>{x}</button>)}</nav>
 {tab&&<div className="moment">{tab==='설정'?<button onClick={()=>L(!large)}>글자 크기 · {large?'크게':'보통'} ↔</button>:<><strong>이 기기의 {tab}</strong>{list.length?list.map(x=><p key={x}>◆ {x}</p>):<p>아직 수집한 기록이 없습니다.</p>}</>}</div>}</>
}
export function Previous({r}){
 const grade=r.before&&r.before!==r.after?'성과 '+r.before+' → '+r.after:''
 const summary=r.move||r.promotion||r.change||grade||r.reply||r.pick||r.delta
 return <details className="previous"><summary>{r.quarters?'지난 '+r.quarters+'분기 · ':''}{clean(summary)}</summary>
 <p>{r.pick}</p>
 {[r.reply,r.change,grade,r.delta].filter(x=>x&&x!==summary).map((x,i)=><p key={i}>{x===r.delta?'선택 자체의 효과 · ':''}{clean(x)}</p>)}</details>
}