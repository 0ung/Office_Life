// Profiles are generated from the saved run, so refreshing never rerolls a task.
const cases=[
 ['지연을 일으킨 한 곳','배포 뒤 응답 시간이 가장 많이 늘어난 구간을 찾으세요.','서비스 지연 분석','모듈','배포 전','배포 후',['검색','결제','로그인'],'ms','증가 폭이 가장 컸습니다.'],
 ['누가 다음 화면으로 갔을까','방문자 중 가입을 마친 비율이 가장 높은 화면을 고르세요.','가입 실험 결과','화면','방문','가입',['사진형','목록형','영상형'],'명','가입 전환율이 가장 높았습니다.'],
 ['매출보다 중요한 것','수주 한 건만 더 받을 수 있습니다. 매출에서 비용을 뺀 이익이 가장 큰 계약은?','견적 비교','거래처','매출','비용',['여름상회','구름유통','겨울물산'],'만','남는 이익이 가장 컸습니다.'],
 ['교육 예산은 한 팀만','교육 후 이탈률이 가장 많이 줄어든 팀의 과정을 확대하세요.','시범 교육 분석','부서','교육 전','교육 후',['운영팀','지원팀','서비스팀'],'%','이탈률 하락 폭이 가장 컸습니다.'],
 ['납품 단가의 함정','같은 규격의 부품입니다. 포장 가격을 수량으로 나눴을 때 개당 가장 싼 업체는?','협력사 견적','업체','총액','수량',['한울','은성','동해'],'','개당 비용이 가장 낮았습니다.']
]
export function assignment(s){
 const [title,body,label,col,a,b,names,unit,why]=cases[s.job]
 const samples=[
  [[90,200],[200,270],[75,210],[125,215],[180,330],[110,170]],
  [[100,22],[200,38],[50,13],[300,60],[150,36],[400,68]],
  [[980,750],[720,410],[810,550],[1200,990],[640,320],[560,290]],
  [[21,13],[27,16],[12,7],[24,14],[30,16],[19,13]],
  [[96,8],[150,15],[63,7],[110,10],[200,25],[78,6]]
 ][s.job]
 const seed=s.challenge
 const rows=names.map((name,i)=>{
  const [x,y]=samples[(seed+i*(seed%2?5:1))%6]
  const score=[y-x,y/x,x-y,x-y,-x/y][s.job]
  return {name,x:x+(s.job===4?'만':unit),y:y+(s.job===4?'개':unit),score}
 })
 const winner=rows.reduce((a,b)=>a.score>b.score?a:b)
 const answer=winner.name+' · '+why
 const actions=rows.map(row=>({
  text:row.name, e:row===winner?{perf:15,pro:4,cash:400}:{stress:7},
  reply:(row===winner?'정답! 특별 수당 400만 원. ':'아쉽게도 다른 답입니다. ')+answer,
  ...(row===winner?{ability:1,flag:label+' 우수상'}:{})
 }))
 actions.push({text:'검토를 동료에게 맡긴다',cost:'이번 수당은 포기',e:{stress:-4,social:2},reply:answer})
 return {title,body,label,headers:[col,a,b],rows,actions}
}