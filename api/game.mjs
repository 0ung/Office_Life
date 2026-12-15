import {finalJourney,careerStep,newCareer,scene,startJourney,tryJourney} from '../src/career.mjs'
import {available} from '../src/engine.mjs'
import {create,advance,upgrade,permitted} from '../src/monthly.mjs'
import {randomUUID} from 'node:crypto'

const int=(x,max,min=0)=>Number.isInteger(x)&&x>=min&&x<=max
const profile=s=>typeof s?.name==='string'&&s.name.trim()&&s.name.length<=12&&
 ['M','F'].includes(s.gender)&&typeof s.college==='boolean'
function validMonthly(s){
 return ['daily','policy','event','review','end','search'].includes(s.ph)&&
  (s.ph!=='daily'||int(s.day,36)&&(int(s.policy,5)||s.student&&s.campusQuarterly===true&&s.policy===null&&int(s.day,24,20)))&&
  typeof s.student==='boolean'&&int(s.graduate,30,24)&&int(s.quote,21,-1)&&
  s.deck&&typeof s.deck==='object'&&!Array.isArray(s.deck)&&
  Object.values(s.deck).every(xs=>Array.isArray(xs)&&xs.length<=20&&xs.every(x=>int(x,29)))&&
  (!s.acquired||Object.values(s.acquired).every(a=>int(a?.age,59,20)&&int(a?.count,2000)))&&
  ['turnaround','crisis'].every(k=>s[k]==null||typeof s[k]==='string')
}
export function validSave(s){
 const strings=(xs,n)=>Array.isArray(xs)&&xs.length<=n&&xs.every(x=>typeof x==='string'&&x.length<=160)
 return !!(profile(s)&&int(s.age,60,20)&&int(s.m,12,1)&&int(s.job,4)&&int(s.rk,9)&&
 (s.co===null||int(s.co,6))&&(s.version===11?validMonthly(s):!s.version&&['play','study','event','review','end','search'].includes(s.ph))&&
 (s.ph!=='study'||s.age<24)&&(s.ph!=='play'||s.co!==null)&&
 (s.ph!=='event'||strings(s.event,6)&&s.event.length===(s.event[0]==='lawsuit'?5:4)+(s.event.at(-1)==='이번 달은 동료에게 맡기고 쉬겠습니다.'?1:0)&&s.event[0].length<=64)&&
 (s.ph!=='end'||typeof s.result==='string'&&s.result.length>0&&s.result.length<=64)&&
 ['hp','pro','social','stress'].every(k=>int(s[k],100))&&
 ['perf','salary','prep','years','fail'].every(k=>int(s[k],10000000))&&int(s.cash,100000000,-100000)&&
 Array.isArray(s.counts)&&s.counts.length>=6&&s.counts.length<=9&&s.counts.every(n=>n===null||int(n,2000))&&
 Array.isArray(s.traits)&&s.traits.length<=9&&s.traits.every(n=>int(n,8))&&
 strings(s.seen,100)&&strings(s.log,40)&&['note','review'].every(k=>s[k]==null||typeof s[k]==='string')&&
 (s.merit==null||int(s.merit,3)))
}
export function allowed(s,i){
 if(!int(i,6))return false
 switch(s.ph){
 case 'play':return i<6
 case 'study':return i<3
 case 'event':return i<2
 case 'search':return available(s).includes(i)
 case 'review':return i===0||s.age<59&&(i===1&&s.co!==null||i===2&&s.cash>=30000||i===3&&s.cash>=5000)
 default:return false
 }
}
function columns(s){
 return {character_name:s.name,gender:s.gender,route:s.college?'college':'direct',age:s.age,
 game_month:s.m,phase:s.ph,job_code:String(s.job),company_code:s.co===null?null:String(s.co),
 rank_no:s.rk,hp:s.hp,expertise:s.pro,social:s.social,stress:s.stress,annual_salary:s.salary,
 assets:s.cash,performance:s.perf,state_version:s.version,snapshot:JSON.stringify(s),ending_code:s.ph==='end'?s.result:null}
}
export async function play(db,user,cmd){
 const query=async(sql,values)=>(await db.query(sql,values))[0]
 const reject=status=>{throw Object.assign(new Error('request'),{status})}
 if(cmd?.op==='offer'||cmd?.op==='try'||cmd?.op==='start'||cmd?.op==='import')
  await query('INSERT INTO players(auth_subject) VALUES (?) ON DUPLICATE KEY UPDATE id=id',[user])
 const [p]=await query('SELECT id,active_run FROM players WHERE auth_subject=? FOR UPDATE',[user])
 const [row]=p?.active_run?await query('SELECT revision,snapshot FROM runs WHERE id=? AND player_id=?',[p.active_run,p.id]):[]
 const old=row?.snapshot.version===13?row.snapshot:row?upgrade(row.snapshot):null
 const current={id:p?.active_run??null,rev:row?.revision??0,state:old??null}
 if(!cmd)return current
 if(cmd.id!==current.id||cmd.rev!==current.rev)reject(409)
 if(!old){
  let s
  if(cmd.op==='offer')s=[3,0,1,1,1].reduce((state,i)=>careerStep(state,i),tryJourney())
  else if(cmd.op==='try')s=tryJourney()
  else if(cmd.op==='start'&&cmd.edition===16&&profile(cmd)&&int(cmd.job,4))s=finalJourney(cmd.name.trim(),cmd.gender,cmd.college,cmd.job,Math.random,cmd.workload===true)
  else if(cmd.op==='start'&&profile(cmd))s=(cmd.edition===15?startJourney:cmd.edition===13?newCareer:create)(cmd.name.trim(),cmd.gender,cmd.college)
  else if(cmd.op==='import'&&validSave(cmd.state))s=upgrade({...cmd.state,acquired:cmd.state.version?cmd.state.acquired:{}})
  else reject(400)
  const {insertId:id}=await query('INSERT INTO runs SET ?', {player_id:p.id,...columns(s)})
  await query('UPDATE players SET active_run=? WHERE id=?',[id,p.id])
  return {id,rev:0,state:s}
 }
 if(cmd.op==='reset'){
  await query('UPDATE players SET active_run=NULL WHERE id=?',[p.id])
  return {id:null,rev:0,state:null}
 }
 if(cmd.op!=='choose'||!Number.isInteger(cmd.choice))reject(400)
 const modern=old.version===13
 if(modern?!scene(old)[2][cmd.choice]&&!(old.ph==='story'&&cmd.choice>=100&&cmd.choice<=105):!permitted(old,cmd.choice))reject(400)
 const s=modern?careerStep(old,cmd.choice):advance(old,cmd.choice)
 const id=current.id,rev=current.rev+1
 await query('UPDATE runs SET ? WHERE id=? AND revision=?',[{...columns(s),revision:rev},id,current.rev])
 await query('INSERT INTO decisions SET ?',{
  run_id:id,revision:rev,request_id:Buffer.from(randomUUID().replaceAll('-',''),'hex'),
  month_index:(old.age-20)*12+old.m-1,kind:modern&&cmd.choice>=100?'policy':old.ph,event_code:old.ph==='event'?old.event[0]:old.ph==='daily'?'daily-'+old.day+'-'+rev:null,
  choice_code:String(cmd.choice),effects:JSON.stringify({note:modern?s.history[0]?.pick:s.note,cash:s.cash-old.cash,hp:s.hp-old.hp,stress:s.stress-old.stress})})
 if(s.ph==='review'&&old.ph!=='review'){
  await query('INSERT INTO annual_reviews SET ?',{
   run_id:id,age:s.age,grade:s.review.split('점')[0],company_code:String(old.co),
   rank_no:s.rk,annual_salary:s.salary,promoted:s.rk>old.rk})
  for(const t of s.traits.filter(x=>!old.traits.includes(x)))
   await query('INSERT INTO run_traits SET ?',{run_id:id,trait_code:String(t),acquired_age:s.age,cause:JSON.stringify({count:s.counts[t]})})
 }
 return {id,rev,state:s}
}