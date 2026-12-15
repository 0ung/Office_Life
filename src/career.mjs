import {prepare,extra,grade} from './finalRules.mjs'
export function finalJourney(name,g,c,j,r=Math.random,workload=true){return prepare(startJourney(name,g,c,r),j,r,workload)}
import {effects,policies,employers} from './rules.mjs'
import {journey,pathScene,applyPath,pathInfo} from './paths.mjs'
import {jobs} from './engine.mjs'
import {auditOptions,reviewOptions,counter} from './incident.mjs'
import {route,special} from './routes.mjs'
import {start,firms,title} from './engine.mjs'
export const plans=['업무 집중','자기계발','인맥 관리','이직 준비','재테크','휴식']
export const collegeTopics=[
 ['낯선 캠퍼스','첫 학기 시간표에 빈 오후가 생겼다.'],
 ['두 개의 지원서','연구실과 학생회가 같은 시간에 면접을 잡았다.'],
 ['여름방학의 초대','산학 프로젝트에 참여할 수 있는 마지막 여름이다.'],
 ['졸업까지 한 걸음','졸업 전에 이력서에 남길 마지막 한 줄을 정해야 한다.']
]
const dilemmas=[
 ['첫 출근, 첫 부탁','동기 보고서 숫자가 틀렸다. 내 것도 마감 직전이다.','동기와 함께 숫자를 맞춘다','내 보고서부터 검토한다'],
 ['기분파 상사','어제 승인한 팀장 “내가 언제 그렇게 하랬죠?”','승인 메일을 꺼내 근거를 설명한다','이번엔 넘기고 수정 시간을 번다'],
 ['3년 차, 첫 후배','오늘 보낼 자료인데 신입 파일이 온통 빨간 줄이다.','내가 직접 다시 만든다','퇴근을 늦추고 검토법을 가르친다'],
 ['거래처의 명함','거래처가 명함을 내민다. “밖에서도 같이 일하죠.”','주말에 첫 고객을 만나 본다','본업의 납품 품질을 높인다'],
 ['내 이름이 빠진 발표','발표자 명단에 나만 없다. 제출까지 한 시간.','변경 이력으로 기여도를 증명한다','팀원들의 공동 발표를 제안한다'],
 ['작은 주문 한 건','첫 개인 주문이 왔다. 장비부터 사야 한다.','퇴사 전 소량 납품을 시험한다','안정적인 월급을 지키고 제안을 닫는다'],
 ['빈자리 하나','팀장 자리가 났다. 당분간 저녁은 없다.','프로젝트 리더에 지원한다','지금 팀에서 후배를 돕는다'],
 ['승진 자리와 외부 제안','승진 면담 전날, 경쟁사가 연봉을 불렀다. 답은 오늘까지.','남아서 새 역할을 맡는다','새 회사에서 다시 시작한다'],
 ['금요일 오후 다섯 시','내일 시연인데 문제가 터졌다. “밤새 누가 전화 받죠?”','직접 시연을 복구한다','고객과 시연 일정을 조율한다'],
 ['한 팀이 된 두 부서','일하는 법이 정반대인 두 팀이 합쳐졌다.','새 작업 표준을 만든다','두 팀의 합의점을 찾는다'],
 ['월요일 아침의 진단서','“한 달은 야근 줄이세요.” 하필 실적 마감이다.','대형 계약을 끝까지 책임진다','업무량을 줄이고 회복한다'],
 ['소문보다 빠른 전화','업계 선배 “나랑 회사 차릴래?”','비용을 내고 유료 시제품을 만든다','지금 회사의 고객망을 넓힌다'],
 ['해외 지사 파견','본사에서 1년 파견을 제안했다. 집을 떠나 새 시장으로 간다.','낯선 시장에 도전한다','국내 핵심 고객을 지킨다'],
 ['돌아온 후배','옛 후배가 옆 부서 책임자로 돌아왔다.','내 방식대로 신규 사업을 설계한다','두 부서에 공동 목표를 제안한다'],
 ['가족 모임과 결산','가족 저녁 모임에 온 문자. “결산 다시 부탁해요.”','결산을 직접 마무리한다','일정을 조정하고 가족과 저녁을 먹는다'],
 ['계약서의 작은 글씨','도장 찍기 직전 손해 볼 조항이 보인다. 다음 계약도 걸렸다.','조항 수정을 요구한다','장기 거래 조건으로 재협상한다'],
 ['사업자등록증 앞에서','창업비에 반년 생활비까지 필요하다. 창업하면 정년 도전은 끝이다.','회사를 떠나 창업한다','남아서 차기 사업을 맡는다'],
 ['인사팀의 제안','조직 개편이다. 책임자와 전문위원 중 하나를 골라야 한다.','전문위원으로 난제를 맡는다','조직을 이끌며 승진에 도전한다'],
 ['늦깎이 수강생','마지막 장기 연수다. 후배에게 양보할 수도 있다.','신기술 과정을 이수한다','후배를 추천하고 멘토가 된다'],
 ['회의실의 빈 의자','동료가 지쳐 휴직했다. 남은 일을 누가 맡을까?','핵심 업무를 직접 맡는다','팀과 업무 범위를 다시 정한다'],
 ['두 번째 스카우트','옛 거래처가 나를 부른다. 지금 팀도 붙잡는다.','지금 팀의 후임을 키운다','연봉을 올려 이직한다'],
 ['주말에 울린 전화','장애 대응과 이직 면접이 같은 시각이다.','면접을 포기하고 현장을 지킨다','대응을 넘기고 면접을 본다'],
 ['나만 아는 노하우','“하시는 일 전부 매뉴얼로 남겨 주세요.”','내 이름을 건 기술서를 만든다','팀이 직접 해보도록 교육한다'],
 ['임원실의 불빛','늦은 밤 임원실로 불려 갔다. 더 큰 책임에 더 큰 보상이다.','마지막 승진 기회를 잡는다','전문가 역할을 유지한다'],
 ['인생 후반전','내 시간이 더 소중해졌다. 모은 돈으로 충분할까?','조기 은퇴를 선택한다','정년까지 함께 가기로 한다'],
 ['마지막 대형 프로젝트','마지막 수주전이다. 뛰어들면 당분간 못 쉰다.','마지막 수주를 이끈다','후배에게 발표를 맡긴다'],
 ['책상 정리','내일 후임이 온다. 서랍엔 옛 제안서와 명함이 가득하다.','핵심 자료를 복원한다','거래처에 후임을 소개한다'],
 ['마지막 출근길','정년 전 마지막 분기. “팀에 뭘 남기고 싶으세요?”','오래 미룬 문제를 해결한다','동료들에게 감사 인사를 전한다']
]
export const ageAt=(gender,college)=>(gender==='M'?22:20)+(college?4:0)
export function newCareer(name,gender,college,r=Math.random){
 const age=ageAt(gender,false)
 return {...start(name,gender,college,r),version:13,deck:route(r),sheet:Math.floor(r()*27),age,origin:age,ph:college?'school':'hire',turn:0,policy:null,flags:[],history:[],skills:{},miss:{},cash:college?600:1200}
}
const money=n=>n.toLocaleString('ko-KR')+'만'
export const amounts={hp:'체력',stress:'스트레스',pro:'전문성',social:'사회성',cash:'자산',perf:'성과',salary:'연봉'}
export function startJourney(name,gender,college,r=Math.random){
 const s=journey(newCareer(name,gender,college,r),r)
 const offsets=[0,1,2,3,4]
 for(let i=4;i>0;i--){
  const j=Math.floor(r()*(i+1))
  ;[offsets[i],offsets[j]]=[offsets[j],offsets[i]]
 }
 s.assignments=offsets
 return s
}
export function tryJourney(r=Math.random){
 const s=startJourney('김하루','M',false,r)
 s.deck.splice(2,2,2,3)
 return [2,0,0,1].reduce((state,i)=>careerStep(state,i,r),s)
}
const roles=[['동네상사',0,2700],['한빛산업',1,3200],['모먼트랩',2,3500],['청명그룹',4,5100],['도시공사',6,4000]]
export function scene(s){
 const [name,body,choices]=rawScene(s)
 if(!s.journey)return [name,body,choices]
 if(s.ph==='plan')return [name,'하나를 정하면 계속 적용됩니다. 진행 중에도 시간 소모 없이 바꿀 수 있어요.',choices.map((o,i)=>({...o,cost:policies[i]}))]
 if(s.ph!=='story')return [name,body,choices]
 if(s.workload&&(s.hp<=25||s.stress>=78)&&!choices.some(o=>o.e.hp>0&&o.e.stress<0)&&s.deck[s.turn]!==2){
  const rest={text:'이번 일은 넘기고 연차를 쓴다',e:{hp:13,stress:-16},reply:'알람을 끄고 푹 잤다. 밀린 일은 팀에서 나눠 맡았다.'}
  if(s.deck[s.turn]==='pitch')rest.project={...choices[0].project}
  if(s.deck[s.turn]==='test')rest.resolved=false
  choices.push(rest)
 }
 const intro=s.turn===2?'새로 들어온 후배 지우와 처음 일하는 날이다. ':''
 return [name,intro+body,choices.map((o,i)=>effects(s,o,i))]
}
function rawScene(s){
 const option=(text,e={},cost='',flag='')=>({text,e,cost,flag})
 if(s.ph==='school'&&s.names){
  const year=s.age-s.origin
  const campus=extra(s,'school')
  if(!s.campus?.[year])return campus
  const actions=['전공 실습에 집중한다','아르바이트로 목돈을 모은다','동아리와 팀 활동에 참여한다']
  return [...collegeTopics[year],campus[2].map((o,i)=>({...o,text:actions[i]||o.text}))]
 }
 if(s.ph==='school'){
 const [name,body]=collegeTopics[s.age-s.origin]
 return [name,body,[option('전공 실습에 집중한다',{pro:7,hp:-4}),option('동아리와 팀 활동에 참여한다',{social:7,stress:4}),option('아르바이트로 목돈을 모은다',{cash:250,hp:-6})]]
 }
 if(s.ph==='hire'&&s.journey){
  const offers=s.college?[roles[2],['다온정밀',3,4100],roles[3],['노스랩',5,4800],roles[4]]:roles.slice(0,3)
  return ['첫 번째 출근지','회사별 연봉과 쌓을 수 있는 경험을 비교하세요.',offers.map(([name,co,salary],i)=>{
   const job=s.assignments[i],info=pathInfo({...s,job,co})
   return {...option((s.names?.[co]||name)+' · '+jobs[job],{salary},firms[co]+' · '+info.job+' / '+info.resource),co,job}
  })]
 }
 if(s.ph==='hire')return ['첫 번째 출근지','최종 합격한 회사에서 한 곳을 고르세요. 입사 후에도 이직할 기회가 있습니다.',roles.filter((_,i)=>s.college?i>=2:i<3).map(([company,co,salary])=>({...option(company+' · '+firms[co],{salary},['대표와 직접 협상','거래처 경험','스톡옵션 기회','','순환 근무','','안정적인 고용'][co]||'높은 연봉 성장'),co}))]
 if(s.ph==='plan')return ['일하는 방식을 정하세요','입사 후에도 방침을 바꿀 수 있어요. 방침 변경으로 시간이 흐르지 않습니다.',plans.map((x,i)=>option(x,{},['책임을 맡을 때 성과 증가','난제 해결 시 전문성 보너스','관계 조율 시 사회성 보너스','이직 연봉 협상 우대','생활비 절약','휴식 시 추가 회복'][i]))]
 if(s.ph==='end')return [s.result,'',[]]
 const j=s.deck?.[s.turn]??s.turn,has=f=>s.flags.includes(f)
 if(typeof j==='string'){
  const [name,body,options]=extra(s,j)||pathScene(s,j)
  if((s.hp<=10||s.stress>=90)&&!options.some(o=>o.e.hp>0&&o.e.stress<0)){
   const recovering=option('동료에게 도움을 청하고 회복한다',{hp:9,stress:-14},'이번 성과 포기')
   if(j==='pitch')recovering.project={...options[0].project}
   if(j==='test')recovering.resolved=false
   options.push(recovering)
  }
  return [name,body,options]
 }
 if(j===2&&s.deck)return ['딱 한 줄이 틀렸다','지우가 만든 견적서입니다. 수량 × 단가와 맞지 않는 합계를 눌러 고치세요.',auditOptions(s)]
 if(j===3&&s.caseFile)return ['내 이름을 지운 사람','지난번 지우와 따낸 계약이 팀장 단독 성과로 올라왔다. 대표가 수상자를 부르기 직전이다.',reviewOptions(s)]
 if(j===18&&has('공동 수상'))return ['지우에게서 스카우트가 왔다','그날 공동 수상한 지우가 이제 다른 회사의 본부장이다. “선배님, 이번엔 제가 모셔도 될까요?”',[
  {...option('지우의 팀에 합류한다',{salary:1250,stress:8},'지금 팀과 작별','다시 만난 지우'),co:s.co===5?4:5},
  option('함께 일할 후배를 대신 추천한다',{social:8,stress:-8},'연봉 인상 포기','추천인')]]
 if(j===22&&has('시험 납품'))return ['첫 주문서가 돌아왔다','예전에 시험 납품했던 고객이 그때의 제품을 정식으로 사고 싶어 한다.',[
  option('제품 판권을 넘긴다',{cash:2800},'추가 수익 포기','판권 계약'),
  option('이름을 남기고 공동 개발한다',{pro:8,perf:20,hp:-8},'저녁 시간 반납','공동 개발자')]]
 if(j===25&&has('협상의 달인'))return ['몸값의 대가','고액 연봉자 중 한 명만 남긴다는 소문이 돈다. 먼저 올라온 제안서에 내 이름이 있다.',[
  option('삭감 대신 성과로 증명한다',{hp:-10,perf:18,stress:10},'추가 실적 책임','승부사'),
  option('연봉 일부를 반납하고 주 4일제로 바꾼다',{salary:-400,stress:-20,hp:15},'','주 4일제')]]
 if(j===26&&s.perf>=150)return ['명예의 전당','기록을 확인한 인사팀이 올해의 공로상에 당신을 추천했다. 한 명만 무대에 오를 수 있다.',[
  option('수상 소감에 내 팀 전원의 이름을 넣는다',{social:4,cash:500},'','공로상'),
  option('시상대를 다음 세대에 내어 준다',{stress:-12},'포상금 양보','후배들의 스승')]]
 if(j>=30){
  const [head,desc,actions]=special(s,j)
  if(s.hp<=10||s.stress>=90)actions.push(option('업무를 넘기고 회복한다',{hp:5,stress:-12},'수당 포기'))
  return [head,desc,actions]
 }
 let [name,body,a,b]=dilemmas[j]
 const rest=option('이번 기회는 넘기고 충분히 쉰다',{hp:s.age<35?17:s.age<50?13:9,stress:-16},'이번 실적 포기')
 let list=[option(a,{pro:5,hp:-9,stress:7,perf:12}),option(b,{social:5,hp:-4,stress:-4,perf:5}),rest]
 if(j===0)list=[option(a,{social:5,hp:-5},'내 자료 검토 시간 감소','동기의 신뢰'),option(b,{pro:4,perf:8},'동료를 도울 기회 포기')]
 if(j===1){
 list=[option(a,{pro:4,stress:9,perf:10}),option(b,{stress:-5},'기존 기획안 포기')]
 if(has('동기의 신뢰')){body+=' 첫날 도와준 동기가 함께 가겠다고 한다.';list.push(option('동기와 함께 면담을 요청한다',{social:4,perf:8,stress:-3},'동기의 신뢰로 해금'))}
 }
 if(j===2)list=[list[0],option(b,{social:6,hp:-8,perf:3},'개인 실적 감소','후배의 신뢰'),option('후배에게 맡기고 중간 점검한다',{pro:2,stress:5},'결과를 기다려야 함','위임 경험')]
 if(j===3)list=[option(a,{cash:-50,social:4,hp:-6},'주말 반납','고객 후보'),option(b,{pro:5,perf:8},'첫 외부 제안 종료')]
 if(j===5||j===11){
 if((s.college&&j===5&&!has('고객 후보'))||s.cash<1200||has('시험 납품')){
 if(j===11){name='시제품의 첫 리뷰';body='첫 고객이 별점 한 개를 남겼다. 공개 답글을 쓰기 전 동업자가 연락해 왔다.';list=[option('전액 환불을 제안한다',{cash:-60,social:5,stress:-5}),option('개선판을 만들어 직접 전달한다',{pro:5,hp:-7,perf:8})]}
 else{name='새 고객의 조건';body='납품 실적을 쌓을 기회가 생겼다. 고객과의 장기 계약도 가능하다.'
 list=[option('납품 책임자로 나선다',{pro:4,hp:-8,perf:12}),option('고객과 정기 미팅을 잡는다',{social:4,stress:4},'','고객 후보'),rest]}
 }else list=[option(a,{cash:-600,hp:-9,pro:3},'초기 비용 지출','시험 납품'),option(b,{stress:-6},'이번 주문 종료')]
 }
 if([7,20,21].includes(j)){
 const co=s.journey?(s.co+1+(s.offer+s.turn)%6)%7:s.co===3?5:3
 if(s.journey)b+=' · '+firms[co]
 list=[option(a,{perf:15,hp:-10,stress:8,salary:450},'외부 제안 종료','승진'),{...option(b,{salary:Math.round(s.salary*(!s.journey&&s.policy===3?.28:.2)),stress:10},'기존 팀과 작별','이직'),co},rest]
 }
 if([8,13,21].includes(j)&&has('후배의 신뢰')){
 body+=' 3년 차에 가르친 후배가 지원을 자청했다.'
 list[2]=option('후배와 역할을 나눈다',{social:4,stress:-10,hp:4},'개인 성과 대신 팀 성과','팀의 신뢰')
 }
 if([10,14,19].includes(j))list=[list[0],option(b,{hp:12,stress:-12},'이번 실적 포기')]
 if(j===16){
 if(s.journey){
  name=['퇴근 후 만든 프로그램','시제품에서 독립 브랜드로','첫 대리점의 열쇠','채용 대행 의뢰서','내 이름을 건 유통사'][s.job]
  a=['독립 개발자로 유료 서비스를 연다','직접 제품을 출시한다','내 영업소를 차린다','인재 소개 회사를 세운다','공동 구매 사업을 시작한다'][s.job]
  b=['사내 기술 책임자로 남는다','다음 제품을 맡는다','팀의 핵심 고객을 지킨다','직원 교육을 맡는다','공장의 공급망을 지킨다'][s.job]
 }
 const price=has('독립 고객 확보')?1200:has('시험 납품')?2500:4500
 if(has('독립 고객 확보'))body='이전에 확보한 고객이 첫 주문을 약속했다. 초기비용이 1,200만 원으로 줄었다.'
 list=[option(b,{perf:10,stress:4},'독립 기회 종료'),rest]
 if(s.cash>=price+960)list.unshift(option(a,{cash:-price},'급여 종료 · 엔딩','창업'))
 else body+=' 준비 자금 '+money(price+960)+' 원이 부족해 이번에는 회사를 유지해야 한다.'
 }
 if(j===17||j===23)list[j===17?1:0]=option(j===17?b:a,{salary:800,stress:12,hp:-8},'관리 책임 증가','승진')
 if([7,17,20,23].includes(j)&&s.deck)list.splice(2,1,...[0,1,2,3].map(level=>counter(s,level)))
 if(j===24)list=[option(a,{},'급여 종료 · 엔딩','은퇴'),option(b,{stress:-8,social:3})]
 if(j===27)list=list.slice(0,2)
 if((s.hp<=10||s.stress>=90)&&!list.some(o=>o.e.hp>0&&o.e.stress<0))list.push(rest)
 return [name,body,list.map(o=>{
 const e={...o.e}
 if(s.journey)return o
 if(s.policy===0&&e.perf>=10)e.perf+=3
 if(s.policy===5&&e.hp>0)e.hp+=3
 for(const k of ['social','pro'])if(e[k]){
 if(s[k]>=80&&s.skills[k]===list.indexOf(o))e[k]=0
 else if(s.policy===(k==='pro'?1:2))e[k]++
 }
 for(const k of ['hp','stress','social','pro'])if(e[k])e[k]=Math.max(-s[k],Math.min(100-s[k],e[k]))
 return {...o,e}
 })]
}
export function careerStep(s,i,r=Math.random){
 if(s.ph==='end')return s
 if(i>=100&&i<106&&s.ph==='story')return {...s,policy:i-100}
 const [name,,list]=scene(s),o=list[i]
 if(!o)return s
 const t=structuredClone(s)
 if(s.advance){
  o.e.cash=(o.e.cash||0)+s.advance
  o.reply=[o.reply,'출장비 300만 원을 돌려받았다.'].filter(Boolean).join(' ')
  delete t.advance
 }
 if(o.advance)t.advance=300
 if(o.file)t.caseFile=o.file
 if(o.bet||o.risk){
  const ok=r()*100<(o.risk?.chance??o.success)
  if(ok){
   if(o.bet)o.e.salary=o.bet
   else o.e.cash=(s.advance||0)+o.risk.stake
   o.reply=o.bet?'“그 금액에 맞춰 드리겠습니다.” 새 연봉 계약서가 도착했다.':'승부가 통했다. 특별 성과급이 입금됐다!'
   o.flag=o.bet?'협상의 달인':'특별 성과급'
  }else{
   o.e.stress=o.bet?18:12
   o.reply=o.bet?'“올해는 여기까지죠.” 인상안이 철회됐다.':'결과가 기대에 못 미쳤다. 다음 보고는 내가 맡는다.'
  }
  o.cost=ok?'확정 보상 대신 도전':'확정 보상 포기'
 }
 if(s.ph==='story'&&o.flag==='동기의 신뢰')o.reply='“이 빚은 꼭 갚을게.” 동기가 어제 회의 녹취를 보내왔다.'
 if(s.ph==='story'&&s.deck?.[s.turn]===1&&i===2)o.reply='“그때 분명히 승인하셨잖아요.” 동기가 녹취를 틀자 회의실이 조용해졌다.'
 for(const [k,v] of Object.entries(o.e))t[k]+=v
 for(const k of ['hp','stress','pro','social'])t[k]=Math.min(100,Math.max(0,t[k]))
 if(o.co!=null)t.co=o.co
 if(o.flag)t.flags.push(o.flag)
 if(o.job!=null)t.job=o.job
 applyPath(t,s,o)
 const gain=Object.entries(o.e).filter(([k,v])=>k==='stress'?v<0:v>0).map(([k,v])=>amounts[k]+' '+(v>0?'+':'')+v).join(' · ')
 const loss=Object.entries(o.e).filter(([k,v])=>k==='stress'?v>0:v<0).map(([k,v])=>amounts[k]+' '+(v>0?'+':'')+v).join(' · ')
 const record={reply:o.reply||'',age:s.age,name,pick:o.text,gain:gain||o.flag||'현재 생활 유지',loss:[loss,o.cost].filter(Boolean).join(' · ')||'다른 기회 포기',delta:[gain,loss].filter(Boolean).join(' · '),weight:Math.abs(o.e.salary||0)+Math.abs(o.e.cash||0)+(o.flag?100:0)}
 t.history.unshift(record)
 if(s.ph==='school'){t.age++;if(t.age===ageAt(s.gender,true))t.ph='hire'}
 else if(s.ph==='hire')t.ph='plan'
 else if(s.ph==='plan'){t.ph='story';t.policy=i}
 else{
 if(!t.peak||record.weight>t.peak.weight)t.peak=record
 if(o.flag==='승진')t.rk=Math.min(9,t.rk+1)
 if(!o.bet&&t.perf>=30*((t.meritRank||0)+1)&&t.rk<9&&t.hp>0&&t.stress<100&& !['은퇴','창업'].includes(o.flag)){
  t.meritRank=(t.meritRank||0)+1
  if(t.rk===s.rk)t.rk++
  t.salary+=300
  record.reply=(record.reply?record.reply+' ':'')+'성과 '+t.meritRank*30+' 달성! 연봉 300만 원 추가 인상.'
 }
 const finish=result=>{t.result=result;t.ph='end';if(o.flag==='창업'||o.flag==='은퇴'){t.co=null;t.salary=0;t.peak=record}}
 if(t.hp<=0||t.stress>=100)finish('번아웃')
 else if(o.flag==='창업')finish(s.journey?['내 이름으로 출시한 첫 서비스','진열대 위의 내 브랜드','첫 영업소의 불을 켰다','인재를 잇는 회사','작은 창고에서 시작한 유통사'][s.job]:s.flags.includes('독립 고객 확보')?'첫 고객과 세운 회사':s.flags.includes('시험 납품')?'작은 회사 사장님':'나의 첫 창업')
 else if(o.flag==='은퇴')finish('자유를 선택한 날')
 else{
 const from=ageAt(s.gender,s.college),q=s.turn<3?(s.turn+1)*4:12+Math.floor((s.turn-2)*((60-from)*4-12)/25)
 const elapsed=q-(s.age-from)*4-(s.m-1)/3
 t.age=from+Math.floor(q/4);t.m=q%4*3+1;t.turn++
 t.cash+=Math.round(elapsed*(t.salary/4-(s.policy===4?435:480)))
 record.quarters=elapsed
 for(const k of ['pro','social']){
 if(Object.hasOwn(o.e,k)&&o.e[k]>=0){t.skills[k]=i;t.miss[k]=false}
 else if(t[k]>=90&&list.some(x=>x.e[k]>0)){t.miss[k]=true}
 if(t.age>s.age&&t.miss[k]){t[k]-=3;t.miss[k]=false}
 }
 if(t.cash<0)finish('생활비 바닥')
 else if(t.age===60)finish('무사히 정년퇴직')
 }
 }
 record.pay=t.salary
 if(t.rk>s.rk)record.promotion=t.co===2?'프로 책임 등급 '+(t.rk+1):title(s)+' → '+title(t)
 if(s.journey&&s.ph==='story'){
  record.before=grade(s.perf);record.after=grade(t.perf)
  const companies=s.names||employers
  record.company=companies[s.co];record.policy=plans[s.policy]
  record.notes=o.notes
  if(s.co!==t.co&&t.co!=null)record.move=companies[s.co]+' → '+companies[t.co]
 }
 if(t.salary!==s.salary&&t.co!==null)record.change=(s.co===null?'첫 연봉':(s.co===t.co?'':firms[s.co]+' ')+money(s.salary)+' →')+' '+(s.co===t.co?'':firms[t.co]+' ')+money(t.salary)+' 원'
 return t
}