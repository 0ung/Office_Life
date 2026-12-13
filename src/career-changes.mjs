import {firms} from './engine.mjs'

export function careerChanges(before, after, action) {
 if (!before || !after) return []
 const changes=[]
 if (before.co!==after.co) {
  const company=s=>s.co==null?'구직 중':firms[s.co]
  const from=company(before), to=company(after)
  const resigned=before.ph==='review'&&action?.op==='choose'&&action.choice===1
  if (from&&to) changes.push({
   key:'company',
   label:after.co==null?(resigned?'퇴사':'실직'):before.co==null?(before.years>0?'재취업':'입사'):'이직',
   from,to,tone:after.co==null?'down':'up'
  })
 }
 if (Number.isFinite(before.salary)&&Number.isFinite(after.salary)&&before.salary!==after.salary) {
  const format=n=>n===0?'없음':n.toLocaleString('ko-KR')+'만 원'
  changes.push({
   key:'salary', label:after.salary>before.salary?'연봉 상승':'연봉 하락',
   from:format(before.salary),to:format(after.salary),tone:after.salary>before.salary?'up':'down'
  })
 }
 return changes
}
