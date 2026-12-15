import test from 'node:test'
import assert from 'node:assert/strict'
import {capital} from '../api/capital.mjs'
test('capital quiz validates server-issued progress across requests',async()=>{
 const pool={execute:async(sql,args)=>{assert.equal(args[2],100);assert.equal(args[1],'구름')}}
 const call=cmd=>capital(pool,cmd,'test secret')
 let {ids,token}=await call({op:'new'})
 assert.equal(new Set(ids).size,195)
 await assert.rejects(call({op:'save',token,name:'구름'}))
 await assert.rejects(call({op:'answer',token:token+'x',idx:0,choice:ids[0]}))
 for(let idx=0;idx<4;idx++)({token}=await call({op:'answer',token,idx,choice:ids[0]}))
 const result=await call({op:'save',token,name:'구름',score:10000})
 assert.ok(result.id)
})