export const firms=['영세기업','중소기업','스타트업','중견기업','대기업','외국계','공기업']
export const jobs=['개발','기획','영업','인사','구매·조달']
const salaries=[2500,3100,3500,4000,5200,4900,3900]
const ranks='사원 대리 과장 차장 부장 팀장 상무 전무 부사장 대표이사'.split(' ')
export const title=s=>s.co===2?'프로':ranks[s.rk]
export const labels=['업무 집중','자기계발','인맥 관리','이직 준비','재테크','휴식']
export const patterns=[...labels,'저체력 야근','고스트레스 무리','충동구매']
export const traits=['워커홀릭','타고난 개발자','사내 정치의 달인','프로 이직러','창업가 기질','월급 루팡','야근 후유증','유리멘탈','지름신']
export const bonuses=['업무 성과 +2 · 체력 소모 +1','학습 전문성 +1','인맥 사회성 +1','이직 연봉 +10%','창업 성공률 +20%','스트레스 증가량 -1','휴식 회복량 −1 (최소 1)','스트레스 증가량 +1','충동구매 지출 +2만']
const stories=[
 ['금요일 배포 금지령|시연 서버만 열기','사라진 개발자 이름|커밋 기록 공개','새벽 장애 호출|당번표 만들기','막내의 테스트|시연에서 공 돌리기','퇴사자 폴더|복구 메모 찾기','롤백 버튼|긴급 복원'],
 ['기획서 88차 수정|변경 비용 산출','결재선 세 바퀴|결정권자 소집','예약된 빈 회의실|예약 규칙 개편','고객의 반전|인터뷰 다시 듣기','PPT의 두 번째 이름|공동 발표','작은 실험의 역습|시범 결과 공개'],
 ['상무 친구의 할인 요구|정가 원칙 지키기','접대냐 납기냐|물류팀 방문','반품 트럭 도착|불량 원인 확인','실적 가로채기|계약 이력 제출','지방 출장 막차|현장에 남기','도장 찍기 3분 전|독소 조항 수정'],
 ['낙하산 명단|익명 심사','막내 평가표|원본 대조','연차 승인 버튼|대체 인력 배치','한밤중 공지|예약 발송 도입','승진 명단의 빈칸|재심 요청','권고사직 서류|당사자 면담'],
 ['발주서 없는 입고|긴급 결재','대표 지인 업체|공개 입찰','최저가의 함정|유지비 비교','추석 전날 멈춘 트럭|대체 차량 섭외','단가 3% 압박|물량 보장 협상','시연 직전 불량|샘플 교체']
]
const common=['회식 3차|동료 택시 잡기','사무실 냉방 전쟁|자리 교환','점심값 폭등|도시락 모임','회의 중 잠든 동료|몰래 깨우기','워크숍 장기자랑|무대에 서기','신입의 첫 실수|함께 수습','커피 머신 고장|수리 요청','옆 팀의 지원 요청|일정 조정']
export function start(name,gender,college,random=Math.random){
 return {name,gender,college,age:20,m:1,ph:college?'study':'search',job:Math.floor(random()*5),
 co:null,rk:0,cash:600,salary:0,hp:gender==='M'?90:80,pro:15,social:gender==='F'?30:20,stress:10,perf:0,
 counts:labels.map(()=>0),traits:[],seen:[],prep:0,fail:0,years:0,log:[],married:false}
}
export const chance=(s,i)=>i===0?100:Math.max(5,Math.min(95,Math.round(32+s.pro*.4+s.social*.25+s.prep+s.fail*6+(s.college?16:0)-[0,12,20,28,50,45,38][i])))
export const available=s=>firms.map((_,i)=>i).filter(i=>s.fail>=2?i===0:s.college||s.years>=3||i<3)
export function event(s,random){
 if(s.gender==='M'&&s.age===36&&s.m===8&&random()<.12)return ['letter','가상의 비상 소집 통지서','소집을 받아들인다','연기 신청']
 if(s.called)return ['call','회사에 휴직을 신청할까?','직장 생활을 마친다 · 엔딩','복귀를 약속한다']
 if(s.co===1&&!s.dating&&!s.married&&s.age>=28&&s.age<=35&&!s.seen.includes('heir'))return ['heir','사장님 가족과의 소개팅','교제를 시작한다','거절한다']
 if(s.heir&&!s.married)return ['wedding','결혼하고 함께 회사를 떠날까?','결혼한다 · 엔딩','정중히 거절한다']
 if(s.married&&s.gender==='F'&&s.age===31&&s.m===8)return ['leave','배우자가 생계를 맡겠다고 한다','퇴사한다 · 엔딩','일을 계속한다']
 if(!s.married&&!s.dating&&s.age>=27&&s.age<=34&&s.m===3&&!s.seen.includes('date'))return ['date','소개팅 연락이 왔다','만나기','거절하기']
 if(s.dating&&!s.married&&s.age<=35&&s.m===6&&!s.seen.includes('housing'))return ['housing','청첩장보다 전세 계약서','서로의 통근 시간과 예산을 맞춘다.','각자 준비할 시간을 갖는다.']
 if(s.dating&&!s.married&&s.age<=35&&s.m===9&&s.ready&&!s.seen.includes('meeting'))return ['meeting','상견례 날짜가 잡혔다','두 사람이 원하는 예식을 의논한다.','결혼 계획을 미룬다.']
 if(s.dating&&!s.married&&s.age<=35&&s.m===11&&s.met&&!s.seen.includes('proposal'))return ['proposal','함께 살자는 고백','결혼한다','연애를 이어간다']
 if(s.married&&!s.child&&s.age>=32&&s.m===4&&!s.seen.includes('child'))return ['child','가족 계획','아이를 맞이한다','둘이 살자']
 if(s.married&&s.age>=33&&s.m===7&&!s.seen.includes('ice'))return ['ice','아이스크림 먹고 올래요?','잠깐 편의점까지 같이 다녀온다.','회식 자리에 남는다.']
 if(s.ally&&s.m===10&&!s.seen.includes('support'))return ['support','그날의 동료가 내 편에 섰다','함께 보관한 기록을 제출한다.','도와준 동료에게 감사를 전한다.']
 if(s.child&&s.age===42&&s.m===5)return ['family','아이의 운동회','연차를 쓴다','일을 마치고 간다']
 if(s.job===4&&s.m===2&&!s.seen.includes('golf'))return ['golf','협력사의 골프 초대','거절하고 신고','접대 받기 · 300만']
 if(s.bribe&&s.m===5)return ['audit'+s.age,'감사팀이 영수증을 찾았다','자진 반환 · 300만','징계 후 퇴사']
 if(s.job===4&&s.years>=1&&s.m===1&&!s.seen.includes('gift'))return ['gift','설날에 도착한 상품권','반송한다','수령 · 감사 위험']
 if(s.pendingClaim)return ['claim','정식 청구서가 왔다','인수인계 원본으로 이의를 제기한다.','보직을 내려놓고 분쟁 대응을 맡긴다.']
 if(s.misconduct)return ['investigate','감사팀이 내 결재 기록을 찾았다','부당 이득을 반환하고 징계를 받는다.','반환 후 회사를 떠난다.']
 if(s.rk>=4&&!s.seen.includes('lawsuit'))return ['lawsuit','축하드립니다, '+(s.co===2?'프로':'부장')+'님. 소장 왔습니다','전임자 결재와 인수인계 기록을 확인한다.','팀원과 고객의 피해부터 막는다.','정식 소장이 올 때까지 대응을 미룬다.']
 if(s.rk>=4&&s.m===4&&!s.seen.includes('budget'))return ['budget','이번 한 번만','개인 지출은 내 돈으로 해결한다.','회사 예산을 개인 지출에 쓴다.']
 if(s.rk>=4&&s.m===9&&!s.seen.includes('contract'))return ['contract','그 업체로 해','같은 기준으로 모든 업체를 검토한다.','지인에게 유리한 계약을 허가한다.']
 if(s.rk>=4&&!s.seen.includes('lead'))return ['lead','팀원의 실수로 손실이 났다','관리 책임을 진다','팀과 함께 경위 보고']
 if(random()>.09)return
 const pool=[...stories[s.job],...common].filter(x=>!s.seen.includes(x))
 if(pool.length){
 const id=pool[Math.floor(random()*pool.length)]
 const [text,action]=id.split('|')
 return [id,text,action+' · 성과 +12','동료와 분담 · 사회성 +4']
 }
}
function end(s,result){s.ph='end';s.result=result}
export function check(s){
 for(const k of ['hp','pro','social','stress'])s[k]=Math.max(0,Math.min(100,s[k]))
 if(!s.hp||s.stress>=100)end(s,'번아웃')
 else if(s.cash<0)end(s,'생활비 바닥')
 return s.ph==='end'
}
function retire(s){
 s.age=60
 end(s,s.co===null?'구직 중 60세':s.rk===9?'샐러리맨의 신화':s.cash>=200000?'건물주':s.cash>=120000?'파이어족':s.pro>=95?'전설의 전문가':s.counts[5]>=150?'워라밸의 달인':s.rk===2?'만년 과장':'무사히 정년퇴직')
}
export function finish(s){
 if(check(s))return
 if(s.m<12){s.m++;s.ph=s.co===null?'search':'play';return}
 if(s.co===null){if(s.age===59){retire(s);return} s.age++;s.m=1;s.ph='search';return}
 const score=s.perf+Math.floor((s.pro+s.social)/8)
 const promotion=score>=85&&s.rk<(s.college?9:7)&&++s.merit>=3
 if(promotion){s.rk++;s.merit=0}
 s.years++
 s.salary=Math.round(s.salary*(1+(score>=60?(s.college?.04:.025):0)+(promotion?.1:0)))
 if(s.version===11)s.salary=Math.min(s.salary,s.college?24000:14000)
 const best=s.counts.map((_,i)=>i).filter(i=>!s.traits.includes(i)&&s.counts[i]>=(i>=6?4:8)).sort((a,b)=>s.counts[b]-s.counts[a])[0]
 if(best!==undefined){
  s.traits.push(best)
  ;(s.acquired??={})[best]={age:s.age,count:s.counts[best]}
 }
 s.review=score+'점 · '+(promotion?'승진! '+title(s):score<32&&s.co!==6?'계약 종료':'재계약')+(best===undefined?'':' · '+patterns[best]+' '+s.counts[best]+'회 → '+traits[best])
 s.log.unshift(s.age+'세 '+s.review)
 if(score<32&&s.co!==6){s.co=null;s.salary=0}
 s.ph='review'
}
export function step(state,i,random=Math.random){
 const s=structuredClone(state)
 const has=n=>s.traits.includes(n)
 s.note=''
 switch(s.ph){
 case 'study':
  if(i===0)s.pro+=12
  if(i===1)s.social+=12
  if(i===2)s.cash+=300
  if(++s.age===24)s.ph='search'
  break
 case 'search':
  if(!available(s).includes(i))return state
  if(random()*100<chance(s,i)){
   s.co=i;s.salary=Math.round(salaries[i]*(s.college?1.1:1)*(has(3)?1.1:1))
   s.ph='play';s.fail=s.prep=s.perf=s.merit=0
   s.note='합격! 연봉 '+s.salary+'만 원'
  }else{
   s.cash-=60;s.fail++;s.note='불합격 · 생활비 -60만 · 합격률 +6%p'
   if(s.final)retire(s)
   else if(s.age===59&&s.m===12)s.final=true
   else finish(s)
  }
  break
 case 'play':{
  const income=Math.floor(s.salary/12)-160-(s.child?25:0)
  s.cash+=income
  s.hp+=[-8,-5,-4,-4,-2,23][i]
  s.stress+=i===5?-28:Math.max(0,[11,7,4,6,5][i]+(i===0&&has(0)?2:0)-(has(5)?2:0))
  s.perf+=[18+(has(0)?4:0),5,4,1,0,0][i]
  s.counts[i]++
  if(i===1)s.pro+=has(1)?6:4
  if(i===2)s.social+=has(2)?7:5
  if(i===3)s.prep=Math.min(45,s.prep+5)
  if(i===4)s.cash+=random()<.55?180:-140
  s.note=labels[i]+' · 잔액 변화 '+(s.cash-state.cash)+'만'
  if(check(s))break
  s.event=event(s,random)
  if(s.event){s.seen.push(s.event[0]);s.ph='event'}
  else finish(s)
  break
 }
 case 'event':{
  const [id]=s.event
  s.note=s.event[i+2]
  switch(id.startsWith('audit')?'audit':id){
   case 'letter':s.called=!i;break
   case 'call':s.called=false;if(!i)end(s,'징집 엔딩');break
   case 'heir':s.heir=!i;break
   case 'wedding':s.heir=false;if(!i)end(s,s.gender==='M'?'사장님 딸과 결혼':'사장님 아들과 결혼');break
   case 'leave':if(!i)end(s,'취집 엔딩');break
   case 'date':break
   case 'again':s.dating=!i;break
   case 'housing':s.ready=!i;break
   case 'meeting':s.met=!i;break
   case 'listen':s.ally=!i;break
   case 'support':if(i)s.social+=2;else s.perf+=12;break
   case 'proposal':s.married=!i;break
   case 'child':s.child=!i;break
   case 'ice':break
   case 'family':s.perf-=i?0:5;s.stress+=i?5:-10;break
   case 'golf':case 'gift':if(i){s.cash+=300;s.bribe=true;}else s.social+=4;break
   case 'audit':s.bribe=false;if(i){s.co=null;s.salary=0}else s.cash-=300;break
   case 'lawsuit':
    if(i===0){s.social+=2;s.note='전임자의 결재 기록이 확인됐다. 동료도 증언을 보탰다.'}
    else if(i===1){s.hp-=2;s.perf+=6;s.note='고객 피해를 막았다. 회사가 분쟁을 맡았다.'}
    else s.pendingClaim=true
    break
   case 'claim':s.pendingClaim=false;if(i){s.rk--;s.stress-=2}else{s.perf-=10;s.stress+=2}break
   case 'budget':case 'contract':
    if(i){s.misconduct=id;s.cash+=250}else s.pro+=1
    break
   case 'investigate':
    s.cash-=250;s.perf-=25;s.misconduct=null
    if(i){s.co=null;s.salary=0}else s.rk=Math.max(0,s.rk-1)
    break
   case 'lead':s.perf-=i?5:15;s.social+=i?2:8;break
   default:if(i){s.social+=4;s.counts[2]++}else{s.perf+=12;s.stress+=5;s.counts[0]++}
  }
  s.event=null;finish(s);break
 }
 case 'review':
  if(s.age===59){
   if(s.co!==null)retire(s)
   else{s.final=true;s.ph='search'}
   break
  }
  if(i===2&&s.cash>=30000){end(s,'자유를 선택한 날');break}
  if(i===3&&s.cash>=5000){end(s,random()<.1+(has(4)?.2:0)?'유니콘 창업자':s.pro>=65?'작은 회사 사장님':'치킨집 사장님');break}
  if(i===1){s.co=null;s.salary=0}
  s.age++;s.m=1;s.perf=0;s.ph=s.co===null?'search':'play';break
 default:return state
 }
 if(s.final&&s.co!==null)retire(s)
 check(s)
 return s
}