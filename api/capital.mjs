import {createHmac,randomUUID,randomInt} from 'node:crypto'
import ids from './capital-ids.mjs'
const mix=a=>{
 for(let i=a.length-1;i>0;i--){const j=randomInt(i+1);[a[i],a[j]]=[a[j],a[i]]}
 return a
}
const fail=()=>{throw Object.assign(new Error('quiz'),{status:400})}
export async function capital(pool,cmd,secret=process.env.CAPITAL_SIGNING_KEY){
 const sign=s=>createHmac('sha256',secret).update('capital-v1:'+s).digest('base64url')
 function pack(s){
  const encoded=Buffer.from(JSON.stringify(s)).toString('base64url')
  return encoded+'.'+sign(encoded)
 }
 if(cmd.op==='scores'){
  const [rows]=await pool.query('SELECT id,nickname AS name,score FROM capital_scores ORDER BY score DESC, created_at ASC LIMIT 100')
  return rows
 }
 if(cmd.op==='new'){
  const first=mix('KR JP CN US FR GB DE IT ES AU CA VN TH EG IN BR RU MX GR TR'.split(' ')).slice(0,5)
  const deck=first.concat(mix(ids.filter(x=>!first.includes(x))))
  return {ids:deck,token:pack({deck,id:randomUUID(),time:Date.now(),idx:0,lives:3,score:0})}
 }
 const [raw,sig]=String(cmd.token||'').split('.')
 if(!sig||sig!==sign(raw))fail()
 const s=JSON.parse(Buffer.from(raw,'base64url'))
 if(Date.now()-s.time>86400000)fail()
 const done=s.lives===0||s.idx===ids.length
 if(cmd.op==='answer'&&!done&&cmd.idx===s.idx&&ids.includes(cmd.choice)){
  if(cmd.choice===s.deck[s.idx])s.score+=100
  else s.lives--
  s.idx++
  return {token:pack(s)}
 }
 if(cmd.op==='save'&&done&&typeof cmd.name==='string'){
  const name=cmd.name.trim()
  if(!name||name.length>12||/[\u0000-\u001f]/.test(name))fail()
  await pool.execute('INSERT INTO capital_scores (id,nickname,score) VALUES (?,?,?) ON DUPLICATE KEY UPDATE id=id',[s.id,name,s.score])
  return {id:s.id}
 }
 fail()
}