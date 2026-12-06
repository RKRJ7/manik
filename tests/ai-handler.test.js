import test from 'node:test';
import assert from 'node:assert/strict';
import {aiHandler} from '../server/ai-handler.js';
async function call(req){let result;const res={setHeader(){},end(text){result={status:this.statusCode,body:JSON.parse(text)}}};await aiHandler(req,res);return result;}
test('hosted AI requires authentication, rejects oversized input and enforces database quota',async()=>{
 const original=global.fetch,prior={...process.env};Object.assign(process.env,{VITE_SUPABASE_URL:'https://test.supabase.co',VITE_SUPABASE_PUBLISHABLE_KEY:'test',OPENAI_API_KEY:'test'});
 try{
 assert.equal((await call({method:'GET',headers:{}})).status,405);
 assert.equal((await call({method:'POST',headers:{}})).status,401);
 global.fetch=async()=>({ok:false});assert.equal((await call({method:'POST',headers:{authorization:'Bearer fake'},body:{}})).status,401);
 global.fetch=async url=>url.includes('/auth/')?{ok:true}:{ok:true,json:async()=>false};
 const request={method:'POST',headers:{authorization:'Bearer fake'},body:{brief:'A room at night',mood:'warm'}};
 assert.equal((await call(request)).status,429);
 assert.equal((await call({...request,body:{brief:'x'.repeat(20000),mood:'warm'}})).status,400);
 global.fetch=async url=>url.includes('/auth/')?{ok:true}:{ok:false};assert.equal((await call(request)).status,503);
 }finally{global.fetch=original;for(const k of ['VITE_SUPABASE_URL','VITE_SUPABASE_PUBLISHABLE_KEY','OPENAI_API_KEY'])if(prior[k]===undefined)delete process.env[k];else process.env[k]=prior[k]}
});
