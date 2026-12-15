import {readFileSync} from 'node:fs'
import http from 'node:http'
import {randomBytes,createHash} from 'node:crypto'
import mysql from 'mysql2/promise'
import {play} from './game.mjs'
import {capital} from './capital.mjs'

const pool=mysql.createPool({
 host:process.env.DB_HOST,user:'office_api',password:process.env.DB_PASSWORD,database:'office_life',
 ssl:{ca:readFileSync('/etc/office-db-ca.pem'),rejectUnauthorized:true},charset:'utf8mb4',connectionLimit:5,queueLimit:32,connectTimeout:4000
})
const cookie='__Host-office'
http.createServer(async(req,res)=>{
 res.setHeader('Cache-Control','private, no-store')
 res.setHeader('Content-Type','application/json; charset=utf-8')
 const reply=(status,data)=>{res.writeHead(status);res.end(JSON.stringify(data))}
 const quiz=req.url==='/api/capital'
 if((!quiz&&req.url!=='/api/game')||req.headers['x-office']!=='1')return reply(404,{})
 const read=req.method==='GET'
 if(!read&&(req.method!=='POST'||req.headers['content-type']!=='application/json'||
 !['https://koreastatus.com','https://www.koreastatus.com'].includes(req.headers.origin)))return reply(403,{})
 let token=req.headers.cookie?.match(/(?:^|; )__Host-office=([a-f0-9]{64})(?:;|$)/)?.[1]
 if(!token&&!quiz){
  if(!read)return reply(401,{})
  token=randomBytes(32).toString('hex')
 }
 if(read&&!quiz)res.setHeader('Set-Cookie',cookie+'='+token+'; Path=/; Secure; HttpOnly; SameSite=Lax; Max-Age=31536000')
 let cmd,db
 try{
  if(!read){
   let body=''
   req.setEncoding('utf8')
   for await(const chunk of req){body+=chunk;if(body.length>32768)return reply(413,{})}
   try{cmd=JSON.parse(body)}catch{return reply(400,{})}
   if(typeof cmd?.op!=='string')return reply(400,{})
  }
  if(quiz)return reply(200,await capital(pool,read?{op:'scores'}:cmd))
  db=await pool.getConnection()
  await db.beginTransaction()
  const result=await play(db,createHash('sha256').update(token).digest(),cmd)
  await db.commit()
  reply(200,result)
 }catch(e){
  if(db)await db.rollback().catch(()=>db.destroy())
  if(!e.status)console.error(e.code||e.name)
  reply(e.status||503,{})
 }finally{db?.release()}
}).listen(3100,'127.0.0.1')
