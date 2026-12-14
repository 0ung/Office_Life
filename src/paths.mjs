import {assignment} from './assignment.mjs'
import {firms,jobs} from './engine.mjs'
import {work,organizations} from './episodes.mjs'

const lines=[
 ['자동화','야근을 없앤 개발자','장애를 막은 기술 책임자','반복 업무를 코드로 옮긴다','직접 장애 훈련을 지휘한다','자동화 도구를 제품으로 판다','복구 훈련을 전사 표준으로 만든다','신입 개발자','선배가 남긴 도구 덕에 오늘은 팀 전체가 칼퇴했습니다.','서버가 멈췄는데 아무도 당황하지 않았어요. 훈련 때처럼 했더니 5분 만에 돌아왔거든요.'],
 ['사용자 검증','고객이 먼저 찾은 기획자','새 시장을 연 설계자','실제 사용자를 찾아간다','미공개 시장을 먼저 시험한다','불편했던 기능을 전면 재설계한다','별도 브랜드로 독립시킨다','첫 사용자','제가 남긴 한 줄이 진짜 화면이 될 줄은 몰랐어요.','그때 시장에 없던 걸 만드셨죠. 이젠 경쟁사도 다 따라 해요.'],
 ['고객망','다시 계약하는 사람들','빈 지도에 지점을 세운 사람','단골과 다년 계약을 맺는다','아무도 안 간 시장에 뛰어든다','장기 계약 수당을 확정한다','첫 지역 영업소를 맡는다','거래처 부장','직함은 몇 번이나 바뀌었는데 제 휴대폰엔 여전히 첫 계약 때 이름 그대로예요.','처음엔 지도에 점 하나였는데, 이젠 그 동네에 영업소가 셋입니다.'],
 ['인재 육성','수백 명의 첫 사수','월급표를 고친 사람','사내 멘토들을 모집한다','보상 구조를 다시 짠다','제자에게 교육원을 넘긴다','평가 이의 신청 제도를 만든다','공채 1기','저도 오늘 첫 후배를 받았어요. 그때 주신 노트를 꺼냈습니다.','이번에는 제 이야기를 들어 주더라고요. 평가표 한 장 바뀐 덕입니다.'],
 ['공급망','공장이 멈추지 않은 이유','원가의 비밀을 푼 사람','예비 공급선을 확보한다','부품 구조와 원가를 역산한다','비상 물량을 풀어 납기를 살린다','핵심 부품의 공동 특허를 맺는다','공장장','유일하게 납기를 지킨 공장이 우리였어요. 그 두 번째 계약서 한 장 덕분이었죠.','마지막에 남긴 도면 한 장으로 아직도 매달 비용을 아끼고 있습니다.']
]
const projects=[
 ['사장님의 수기 장부','첫 납품처의 재고 오류','투자 시연 중 멎은 앱','두 공장의 다른 전산망','계열사 천만 계정 이전','서울과 본사의 시간대 충돌','주민 예약창 대기열'],
 ['동네 가게의 첫 예약제','단골 한 곳만 쓰는 메뉴','무료 가입자 만 명, 결제는 0명','지점마다 다른 브랜드','그룹 통합 멤버십','한국에서만 안 팔리는 상품','어르신도 쓰는 무인 창구'],
 ['골목 밖 첫 대량 주문','매출 80%를 쥔 한 고객','첫 구독 계약서','해외 총판의 독점 요구','계열사끼리 붙은 대형 입찰','본사가 뺏어간 국내 매출','공공시설의 적자 대관'],
 ['친척 사이 첫 외부 채용','공장 반장의 퇴직 예고','창업 멤버만 가진 지분','합병 뒤 두 개의 연봉표','공채 천 명의 첫 배치','본사가 없앤 한국식 호봉','순환 발령을 거부한 직원들'],
 ['자재상과의 구두 계약','거래처가 끊은 외상 한도','시제품 딱 열 개의 단가','두 공장의 공동 발주','해외 공장 부품 독점','본사 지정 업체의 환율 할증','최저가 입찰과 지역 업체']
]
const firmsData=[
 ['단골','단골의 소개로 가게를 확장한다',{cash:1400,social:5},'독립 고객 확보','단골들이 선주문으로 첫 달 매출을 채웠다.'],
 ['거래처 신용','거래처와 독립 법인을 준비한다',{cash:1000,pro:5},'독립 고객 확보','거래처에서 새 법인의 첫 주문을 약속했다.'],
 ['보유 지분','인수 제안에 지분을 현금화한다',{cash:3200},'지분 매각','은행에서 온 입금 알림이 급여 문자보다 길었다.'],
 ['본부 지지','신설 본부장에 출마한다',{salary:680,stress:7},'본부장 선임','두 사업부에서 동시에 추천장이 왔다.'],
 ['임원 추천','이사회에서 새 조직 승인을 받는다',{salary:950,stress:9},'사내벤처 대표','명함 뒷면에 내 사업 이름이 인쇄됐다.'],
 ['본사 인맥','아시아 총괄직을 협상한다',{salary:1200,hp:-8},'아시아 총괄','서울 지사에서 본사 인사 발령을 낸 건 이번이 처음이다.'],
 ['주민 신뢰','주민 추천으로 사업을 살린다',{perf:24,stress:-14},'시민 표창','예산 심사장에 주민들이 직접 서명부를 가져왔다.']
]
export function pathInfo(s){
 const job=lines[s.job],firm=firmsData[s.co]
 return {job:job[0],resource:firm?.[0],project:s.project?.name,level:s.resources?.[s.co]||0,ability:s.ability||0}
}
const pick=(arr,r)=>arr[Math.floor(r()*arr.length)]
function shuffle(arr,r){
 const a=arr.slice()
 for(let i=a.length-1;i>0;i--){
  const n=Math.floor(r()*(i+1))
  ;[a[i],a[n]]=[a[n],a[i]]
 }
 return a
}
export function journey(s,r=Math.random){
 const w=shuffle(work[s.job].map((_,i)=>'w'+i),r)
 const f=shuffle(organizations[0].map((_,i)=>'f'+i),r)
 const mix=items=>shuffle(items,r)
 const pair=r()<.28?[2,3]:r()<.45?[0,1]:[w.pop(),f.pop()]
 const arc=pick([5,11],r)
 const deck=[
  ...mix([w.pop(),f.pop()]),...pair,
  'pitch',...mix([w.pop(),arc]),7,
  ...mix([w.pop(),f.pop(),'mission']),'test',
  ...mix([f.pop(),w.pop(),pick([6,12,13],r)]),'reward',
  16,...mix([w.pop(),f.pop(),pick([17,20],r)]),
  'return',...mix([w.pop(),f.pop(),pick([21,23],r)]),
  24,w.pop(),'legacy','last'
 ]
 return {...s,deck,journey:1,resources:Array(7).fill(0),ability:0,challenge:Math.floor(r()*6),offer:Math.floor(r()*6),pathLog:[]}
}
const option=(text,e,cost='',data={})=>({text,e,cost,...data})
const effects=[
 [{pro:6,perf:12,hp:-8},{stress:-7,hp:5}],
 [{pro:4,stress:6,perf:15},{social:6,hp:-3}],
 [{perf:14,cash:120,hp:-10},{social:3,stress:-8,hp:4}],
 [{pro:6,hp:-3},{social:6,perf:4}],
 [{perf:18,stress:9,hp:-4},{social:4,stress:-3,cash:60}],
 [{salary:160,stress:8},{social:4,stress:-6}]
]
function workplace(s,n){
 const [title,body,a,b,mode]=work[s.job][n]
 const [first,second]=effects[mode]
 const skill=lines[s.job][0]
 const options=[option(a,{...first},skill+' +1',{ability:1}),option(b,{...second})]
 if(s.ability>=2&&[1,3,5,8].includes(n)){
  const texts=['직접 만든 도구로 바로 처리한다','기존 조사 패널에게 검증을 맡긴다','오래된 고객에게 소개를 부탁한다','멘토단과 해결책을 시험한다','대체 거래망을 가동한다']
  options.push(option(texts[s.job],{perf:14,stress:-6},skill+' 2 사용',{ability:-2,reply:'앞서 쌓은 '+skill+' 덕분에 다른 팀보다 먼저 일을 마쳤다.'}))
 }
 return [title,body,options]
}
function organization(s,n){
 const [title,body,a,b]=organizations[s.co][n]
 const [currency]=firmsData[s.co]
 const e=[{cash:90,hp:-5},{perf:8,stress:4},{cash:-90,perf:10},{pro:4,hp:-5},{perf:12,stress:6},{pro:5,stress:5},{social:5,hp:-5}][s.co]
 const trade=option(a,e,currency+' +1',{points:1})
 const safe=option(b,n%2?{stress:-8,social:3}:{hp:8,stress:-3})
 return [title,body,[trade,safe]]
}
export function pathScene(s,key){
 if(key==='mission'){
  const task=assignment(s)
  return [task.title,task.body,task.actions]
 }
 if(/^w\d/.test(key))return workplace(s,Number(key.slice(1)))
 if(/^f\d/.test(key))return organization(s,Number(key.slice(1)))
 const role=lines[s.job],org=firmsData[s.co],p=s.project
 const target=(s.co+1+s.offer)%7
 const count=s.resources[s.co]
 if(key==='pitch'){
  const name=projects[s.job][s.co]
  return [name,firms[s.co]+'에서 처음으로 내 이름을 걸 수 있는 일이 생겼다. 내가 정한 방향에 따라 몇 년 뒤 평가 기준이 달라진다.',[
   option(role[3],{hp:-6,pro:5},role[0]+' +1',{ability:1,project:{name,co:s.co,track:0}}),
   option(role[4],{social:5,stress:4},org[0]+' +1',{points:1,project:{name,co:s.co,track:1}})
  ]]
 }
 if(key==='test'){
  const retained=p.co===s.co
  const [name,body]=[
   ['시연이 멈춘 순간','첫 공개 시연에서 화면이 멈췄다. 백업본을 열면 내 설계의 결함도 드러난다.'],
   ['사용자 한 명의 반란','첫 시제품의 가장 열성적인 이용자가 출시 반대 글을 썼다.'],
   ['내가 놓친 경쟁사','오랫동안 준비한 계약에 경쟁사가 막판에 끼어들었다.'],
   ['전 직원에게 간 메일','아직 초안인 제도가 전사 메일로 발송됐다. 사람들은 당장 답을 원한다.'],
   ['불량률 3퍼센트','마지막 검사에서 규격 오차가 나왔다. 교환하면 출시일을 넘긴다.']
  ][s.job]
  const handle=['백업을 열고 결함을 공개한다','반대 이유를 제품에 반영한다','경쟁 제안과 총비용을 비교한다','초안의 문제를 직접 설명한다','전량 교환을 주도한다'][s.job]
  const options=[option(handle,{hp:-8,perf:10,stress:4},'책임을 떠안는다',{resolved:true}),option('남은 일은 팀에 넘기고 한발 물러난다',{hp:10,stress:-8},'단독 주도권 포기',{resolved:false})]
  if(p.track===0&&s.ability>=2)options.push(option(role[5],{pro:5,perf:18},role[0]+' 2 사용',{ability:-2,resolved:true,flag:'전문가의 반전'}))
  if(p.track===1&&s.resources[p.co]>=2)options.push(option('당시 함께한 사람들에게 공동 대응을 요청한다',{social:6,perf:16},firmsData[p.co][0]+' 2 사용',{points:-2,source:p.co,resolved:true,flag:'동료의 반전'}))
  return [name,'「'+p.name+'」 '+(retained?'중간 점검 날이다. ':'전 직장에서 연락이 왔다. ')+body,options]
 }
 if(key==='reward'){
  const list=[option('성과를 급여에 반영한다',{salary:250,stress:4},org[0]+' 유지'),option('장기 휴가로 받는다',{hp:16,stress:-15})]
  if(count>=2)list.unshift(option(org[1],org[2],org[0]+' 2 사용',{points:-2,flag:org[3],reply:org[4]}))
  return [['단골들의 선주문','거래처의 합작 제안','우리 회사가 팔렸다','새 본부의 주인','이사회에 불려간 날','본사에서 보낸 발령장','사라질 위기의 주민 사업'][s.co],count>=2?org[0]+'을 쌓아 특별한 제안을 받았다.':'특별 제안에 필요한 '+org[0]+'이 '+(2-count)+' 부족하다. 정기 보상은 선택할 수 있다.',list]
 }
 if(key==='return'){
  const who=role[8]
  const offers=[option('지금 회사에서 후임을 키운다',{social:5,hp:7,stress:-8},'이직 제안 종료'),option(firms[target]+'에서 새 출발을 한다',{salary:Math.round(s.salary*.15),stress:7},firmsData[target][0]+' 적용',{co:target,flag:'경력 이직'})]
  if(p.resolved)offers.push(option(role[5+p.track],{perf:16,cash:800,pro:4},'완수한 프로젝트로 해금',{flag:'대표작',reply:role[9+p.track]}))
  return [who+'의 연락','「'+p.name+'」 '+(p.resolved?'위기를 끝까지 함께했던 인연이 새 제안을 가져왔다.':'당시 일을 넘겨받았던 팀에서 사람을 찾는다.'),offers]
 }
 if(key==='legacy'){
  const options=[option('사내 기록으로 남긴다',{perf:6,stress:-5}),option('내 이름 대신 팀 이름을 올린다',{social:6,hp:6},'공동의 기록',{flag:'팀의 유산'})]
  if(s.ability>=3||s.flags.includes('대표작'))options.unshift(option(role[5+p.track],{perf:20,cash:1200},'직무 결말 해금',{flag:'직무의 전설',reply:role[9+p.track]}))
  if(count>=2&&!s.flags.includes(org[3]))options.push(option(org[1],org[2],org[0]+' 2 사용',{points:-2,flag:org[3],reply:org[4]}))
  return ['내 이름으로 남길 것',p.name+'에서 시작한 일이 마지막 평가에 올랐다. '+role[0]+' 3 또는 대표작이 있으면 나만의 기록을 남길 수 있다.',options]
 }
 if(key==='last')return [[ '마지막으로 닫는 노트북','기획서의 마지막 페이지','마지막 계약서','내 이름으로 온 퇴직 통지','마지막 입고 확인서'][s.job],role[8]+'에게서 퇴직식 전에 꼭 들러 달라는 연락이 왔다.',[
  option('둘이서 조용히 마지막 인사를 나눈다',{social:3,stress:-5}),
  option('팀 전원을 불러 마지막 사진을 찍는다',{hp:3,social:2})]]
 throw new Error('Unknown career event')
}
export function applyPath(t,s,o){
 if(!s.journey)return
 if(o.project)t.project={...o.project}
 if(o.resolved!==undefined)t.project.resolved=o.resolved
 if(o.ability)t.ability+=o.ability
 if(o.points)t.resources[o.source??s.co]+=o.points
 if(o.co!=null&&o.co!==s.co)t.pathLog.push({co:o.co,age:s.age})
}
const handovers=[
 ['새벽 호출을 없앤 마지막 패치','후배가 배포 버튼을 누른 날','모두의 도구가 된 코드','두 공장이 같은 화면을 본 날','천만 명의 조용한 아침','시차를 넘겨받은 팀','줄 서지 않는 월요일'],
 ['예약장이 가득 찬 골목','마지막 단골의 첫 클릭','첫 유료 고객의 감사 편지','한 간판 아래 모인 지점들','지갑에서 사라진 회원증','서울에서 시작된 세계 표준','할머니가 혼자 뽑은 번호표'],
 ['첫 주문이 만든 상권','가장 오래된 계약서','구독자 1호의 재계약','독점 대신 넓어진 지도','혼자 따내지 않은 입찰','돌아온 한국 지사의 실적','다시 켜진 공연장 불빛'],
 ['가족 밖에서 온 첫 식구','반장님이 두고 간 작업복','마지막 입사자에게도 돌아간 몫','두 연봉표가 하나가 된 날','내가 뽑은 천 번째 동료','호봉표를 대신한 약속','발령장 뒷면에 쓴 이름'],
 ['외상 장부의 마지막 줄','다시 열린 거래 한도','열 번째 시제품이 남긴 것','두 공장이 나눈 발주서','두 번째 공급선의 기적','환율을 이긴 계약서','마을 공장에 돌아온 주문']
]
export function pathEnding(s){
 if(!s.journey||s.age!==60||!s.project)return null
 const job=lines[s.job],firm=firmsData[s.co],k=s.project.track
 const farewell=[
  '가게 문을 닫고 단골들이 다 같이 배웅하러 나왔어요.',
  '거래처에서 마지막 배송차에 꽃다발을 실어 보냈습니다.',
  '첫 사무실의 낡은 화이트보드에 다 같이 서명했어요.',
  '모든 지점에서 찍은 영상을 모아 한 편으로 만들었어요.',
  '사내 방송에 우리 팀 이름이 다 나오는 건 처음이에요.',
  '시차를 맞추느라 해외 팀은 새벽부터 접속해 있었대요.',
  '오늘은 민원 창구 대신 감사 편지함이 꽉 찼습니다.'
 ][s.co]
 if(s.flags.includes('직무의 전설'))return [job[1+k],job[8],job[9+k]+' '+farewell]
 if(s.flags.includes(firm[3]))return [firm[3]+'의 마지막 출근',firms[s.co]+' 동료',firm[4]+' 그날의 이야기는 아직도 신입 교육에서 나와요.']
 if(s.flags.includes('팀의 유산'))return [handovers[s.job][s.project.co],job[8],'「'+s.project.name+'」 기록에 제 이름도 올려 주셨죠. '+farewell]
 return [s.project.resolved?handovers[s.job][s.project.co]:job[1+k],job[8],'「'+s.project.name+'」에서 처음 같이 일하던 때가 생각나요. '+farewell]
}