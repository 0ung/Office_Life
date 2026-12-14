import {pathEnding} from './paths.mjs'
import {useEffect,useRef} from 'react'
import {title,jobs,firms} from './engine.mjs'
function sunset(canvas,s){
 const ctx=canvas.getContext('2d')
 const ink='#171c40',glow='#ffce7b',white='#fff4c0'
 const p=(x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
 const sky=ctx.createLinearGradient(0,0,0,109)
 ;['#343875','#8d639c','#f7867a','#ffcb75'].forEach((c,i)=>sky.addColorStop(i/3,c))
 p(0,0,352,140,sky)
 for(let i=0;i<72;i++)p((i*131)%352,(i*71)%53,1,1,i%2?white:'#dfa0ac')
 for(let j=-23;j<=23;j++){
  const w=Math.round(Math.sqrt(540-j*j))
  p(204-w,62+j,w*2,1,white)
 }
 for(let i=0;i<23;i++){
  const x=i*59%352,y=24+i*43%48
  p(x,y,28,1,'#ffb898');p(x+7,y-2,12,2,'#ffb898')
 }
 for(let z=0;z<2;z++)for(let i=0;i<40;i++){
  const x=i*10-z*5,h=6+(i*13+z*15)%31+Math.floor(Math.abs(x-204)/7),y=97-h+z*14
  const c=z?'#383360':'#825279'
  p(x,y,9,h,c)
  if(i%4===0)p(x+3,y-4,2,4,c)
  for(let a=1;a<8;a+=3)for(let b=2;b<97-y;b+=4)if((b+a+i)%5<2)p(x+a,y+b,2,1,z?glow:'#e79480')
 }
 p(0,95,352,27,'#584784')
 for(let i=0;i<400;i++){
 const x=(i*103)%353
 p(x,96+i*17%25,i%7+1,1,Math.abs(x-204)<32?glow:['#9771a3','#48417b','#f79688'][i%3])
 }
 for(let i=0;i<18;i++){p(i*21,107,2,15,ink);p(i*21,106,2,1,glow)}
 p(0,108,352,2,ink);p(0,119,352,2,ink)
 p(0,122,352,18,ink);p(0,124,352,1,'#664465')
 for(const x of [35,310]){
  p(x,51,3,72,ink);p(x-6,51,15,3,ink);p(x-4,54,11,10,glow);p(x-2,54,7,8,white);p(x-6,64,15,3,ink)
 }
 for(let i=0;i<8;i++){p(i*4,113-i%3*4,6,12,ink);p(347-i*4,112-i%4*4,7,16,ink)}
 // Last commute
 p(150,71,18,17,ink);p(153,68,12,4,ink);p(151,72,2,10,'#bc90a0')
 p(154,87,11,4,glow);p(147,90,24,20,ink);p(150,89,18,2,white)
 p(150,109,7,15,ink);p(161,109,7,15,ink);p(149,92,2,13,'#76587d')
 p(170,104,6,8,ink);p(170,108,16,12,ink);p(171,109,14,2,'#a16567')
 if(s.gender==='F')p(148,77,21,15,ink)
 if(s.flags.includes('후배의 신뢰')){p(124,84,14,14,ink);p(126,82,10,3,ink);p(122,98,18,25,ink);p(126,98,10,2,glow)}
}
const money=n=>Math.floor(n/10000)>0?Math.floor(n/10000)+'억 '+(n%10000?(n%10000).toLocaleString()+'만':'')+' 원':n.toLocaleString()+'만 원'
export default function Finale({s,reset,review}){
 const ref=useRef()
 useEffect(()=>sunset(ref.current,s),[s])
 const has=f=>s.flags.includes(f)
 const retired=s.age===60&&s.co!==null
 const junior=has('후배의 신뢰')
 const status=retired? has('다시 만난 지우')?'내 후배가 내 상사가 됐다':has('공로상')?'명예의 전당에 남은 이름':has('주 4일제')?'금요일을 되찾은 사람':has('판권 계약')?'첫 주문이 만든 두 번째 월급':s.rk===9?'사원증을 반납한 대표님':junior?'둘이 걷는 마지막 퇴근길':has('협상의 달인')?'내 몸값은 내가 정했다':s.perf>=180?'회사의 전설이 퇴근합니다':s.pro>=80?'마지막까지 현역':s.social>=75?'내 송별회엔 빈자리가 없었다':'내일은 알람이 없다':s.result
 const quote=has('다시 만난 지우')?['지우 본부장','제 첫 출근 날엔 선배가 저를 기다려 주셨죠. 선배의 마지막 출근 날엔 제가 먼저 와 있고 싶었어요.']:junior?['후배 지우','그날 견적서, 선배가 혼자 고쳤으면 전 아직도 숫자가 무서웠을 거예요. 오늘은 제가 집까지 모셔다드릴게요.']:has('동기의 신뢰')?['입사 동기 민서','첫날 내 보고서 같이 고쳐 준 거 기억해? 내일 점심은 회사 앞 말고 바닷가에서 먹자.']:has('창업')?['첫 고객','대표님, 첫 주문서 보냈습니다. 이제 제 전화 직접 받으시는 거죠?']:['미래의 나',retired?'매일 같은 시간에 지나던 다리인데 오늘 처음으로 노을을 끝까지 봤다.':'잠시 멈추고 나니 내가 놓쳤던 것들이 보이기 시작했다.']
 const ending=pathEnding(s)
 const top=s.peak
 return <section className="final14"><div className="portrait14"><canvas ref={ref} width="352" height="140" aria-label="강변 노을 아래 마지막 퇴근길"/>
 <div><small>{retired?'정년퇴직 성공':s.age+'세 · 인생 결산'}</small><h2>{ending?.[0]||status}</h2><p>{s.name} · {s.co===null?s.result:firms[s.co]+' '+jobs[s.job]+' '+title(s)}</p></div></div>
 <div className="totals14">{[['최종 자산',money(s.cash)],['최고 연봉',money(Math.max(s.salary,...s.history.map(r=>r.pay||0)))],['누적 성과',s.perf+'점']].map(([k,v])=><div key={k}>{k}<b>{v}</b></div>)}</div>
 <div className="story14"><div><strong>✉  {ending?.[1]||quote[0]}의 편지</strong><p>“{ending?.[2]||quote[1]}”</p></div>
 {top&&<div><strong>{top.age}세 · {top.name}</strong><p>{top.pick}</p><b className="gain">{top.change||top.gain}</b><p className="loss">{top.loss}</p></div>}</div>
 <div className="again14"><button onClick={review}>내 선택 돌아보기</button><button onClick={reset}>다른 인생 살기 →</button></div>
 </section>
}