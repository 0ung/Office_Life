export function invoice(s){
 const n=s.sheet??0
 const units=[12+Math.floor(n/3)%3,8+Math.floor(n/9)%3,4+Math.floor(n/3)%3]
 const fees=[5,15,25]
 const products=['기본 이용권','현장 설치','유지 보수']
 return units.map((qty,i)=>({name:products[i],qty,fee:fees[i],sum:qty*fees[i]+(i===n%3?10:0)}))
}
export const board=s=>s.ph==='story'&&s.turn===2
export const showdown=s=>s.ph==='story'&&s.turn===3&&s.caseFile
export function reviewOptions(s){
 const ally=s.flags.includes('동기의 신뢰')
 const safe=s.caseFile==='mentor'
 const found=s.caseFile==='caught'
 const options=[
 {text:'대표에게 원본 메일을 전체 회신한다',e:{cash:found?600:150,stress:12,perf:12},cost:'팀장과 정면충돌',flag:'정면 돌파',reply:'대표님이 팀장에게 답장했다. “다음부터는 작성자 이름을 지우지 마세요.”'},
 {text:'발표는 넘기고 거래처를 직접 맡는다',e:{social:5,stress:-5},cost:'보너스 포기 · 독립 기회 확보',flag:'고객 후보',reply:'거래처에서 개인 번호를 물어왔다. “다음 건은 우리끼리 해 볼까요?”'}
 ]
 if(safe||ally)options.unshift({text:safe?'지우가 보관한 수정 이력을 띄운다':'첫날 도와준 동기에게 원본을 요청한다',e:{cash:safe?900:450,perf:16,social:4},flag:'공동 수상',cost:safe?'후배의 신뢰로 해금':'동기의 신뢰로 해금',reply:safe?'“이 표 검토하는 법, 선배가 알려주셨어요.” 지우가 회의실 화면에 두 사람의 이름을 띄웠다.':'첫날 도와준 동기가 원본을 보냈다. 대표가 시상자 명단을 고쳐 읽었다.'})
 return options
}
export function auditOptions(s){
 const rows=invoice(s)
 const choices=rows.map((row,i)=>{
 const correct=row.sum!==row.qty*row.fee
 return {text:row.name+' 수정',e:correct?{cash:300,pro:5,perf:15,hp:-6}:{stress:10,perf:-2},flag:correct?'검산 성공':'반려된 견적',file:correct?'caught':'miss',reply:correct?'10만 원 차이를 잡았다. 거래처가 검수 보너스 300만 원을 보냈다.':'잘못 짚었다. '+rows[s.sheet%3].name+' 합계가 10만 원 더 컸다. 지우가 발송 직전에 고쳤다.'}
 })
 choices.push({text:'지우와 한 줄씩 다시 맞춘다',cost:'보너스는 포기 · 지우가 검토법을 배움',e:{hp:-8,social:6,perf:3},flag:'후배의 신뢰',file:'mentor',reply:'“다음엔 제가 먼저 잡을게요.” 지우가 수정 이력까지 따로 저장했다.'})
 return choices
}
export function odds(s){
 return Math.min(90,32+Math.floor(s.perf/4)+Math.floor(s.social/5)+(s.flags.includes('공동 수상')?12:0))
}
export function counter(s,level=1){
 const amount=Math.round(s.salary*(.30+.10*level))
 const success=Math.max(10,Math.min(95,odds(s)+15-level*15))
 return {text:'제안서를 돌려주고 더 부른다',cost:'성공 '+success+'% · 연봉 +'+amount+'만 / 실패 시 인상 없음, 스트레스 +18',e:{},bet:amount,success}
}