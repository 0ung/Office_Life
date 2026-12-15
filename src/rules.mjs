export const employers=['동네상사','한빛산업','모먼트랩','다온정밀','청명그룹','노스랩','도시공사']
export const policies=[
 '큰 실적을 내는 선택에 성과 보너스',
 '전문성을 올리는 선택에 전문성 +1',
 '사회성을 올리는 선택에 사회성 +1',
 '이직 제안에 현재 연봉의 8% 추가',
 '분기 생활비 480만 → 435만 원',
 '체력을 회복하는 선택에 체력 +3'
]
export function modifiers(s){
 return {work:Math.floor(s.pro/10),raise:Math.floor(s.social/10),talk:Math.floor(s.social/5),fatigue:s.stress>=90?5:s.stress>=70?3:0}
}
export function effects(s,o,index){
 const e={...o.e},notes=[]
 const {work,raise,fatigue}=modifiers(s)
 const plan=s.policy
 if(e.perf>0){
  const base=e.perf,focus=base>=10&&plan===0?3:0
  e.perf=Math.max(0,base+work+focus-fatigue)
  notes.push(['전문성 보너스'.repeat(work?1:0),focus?'업무 집중 보너스':'',fatigue?'스트레스 감점':''].filter(Boolean).join(' · ')||'성과 상승')
 }
 for(const [k,n,label] of [['pro',1,'자기계발'],['social',2,'인맥 관리'],['hp',5,'휴식']]){
  if(!(e[k]>0))continue
  if(k!=='hp'&&s[k]>=80&&s.skills[k]===index){
   e[k]=0;notes.push((k==='pro'?'전문성':'사회성')+' 80 이상 · 같은 선택 위치 반복으로 성장 정지')
  }else if(plan===n){
   const bonus=Math.max(0,Math.min(n===5?3:1,100-s[k]-e[k]))
   if(bonus){e[k]+=bonus;notes.push(label+' 보너스 +'+bonus+' 포함')}
  }
 }
 if(o.co!=null&&o.co!==s.co){
  const extra=plan===3?8:0
  e.salary=(e.salary||0)+Math.round(s.salary*(raise+extra)/100)
  notes.push('기본 인상 '+o.e.salary+'만 + 사회성 '+raise+'%'+(extra?' + 이직 준비 8%':''))
 }
 if(s.workload&&s.age>=30&&!o.bet){
  if(o.co!=null&&o.co!==s.co){
   e.stress=(e.stress||0)-16
   e.hp=(e.hp||0)+6
  }else if(!(e.hp>0)){
   e.hp=(e.hp||0)-(s.age>=45?9:6)
  }
 }
 for(const k of ['hp','pro','social','stress'])if(e[k])e[k]=Math.max(-s[k],Math.min(100-s[k],e[k]))
 return {...o,e,notes}
}