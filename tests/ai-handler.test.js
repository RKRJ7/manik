import test from 'node:test';
import assert from 'node:assert/strict';
import {aiHandler} from '../server/ai-handler.js';
async function call(req){let result;const res={setHeader(){},end(text){result={status:this.statusCode,body:JSON.parse(text)}}};await aiHandler(req,res);return result;}
test('hosted AI requires authentication, rejects oversized input and enforces database quota',async()=>{
 const original=global.fetch,prior={...process.env};Object.assign(process.env,{VITE_SUPABASE_URL:'https://test.supabase.co',VITE_SUPABASE_PUBLISHABLE_KEY:'test',GEMINI_API_KEY:'test'});
 try{
 assert.equal((await call({method:'GET',headers:{}})).status,405);
 assert.equal((await call({method:'POST',headers:{}})).status,401);
 global.fetch=async()=>({ok:false,status:401});assert.equal((await call({method:'POST',headers:{authorization:'Bearer fake'},body:{}})).status,401);
 global.fetch=async url=>url.includes('/auth/')?{ok:true}:{ok:true,json:async()=>false};
 const request={method:'POST',headers:{authorization:'Bearer fake'},body:{brief:'A room at night',mood:'warm'}};
 const missingKey=process.env.GEMINI_API_KEY;
 delete process.env.GEMINI_API_KEY;
 assert.match((await call(request)).body.error,/GEMINI_API_KEY/);
 process.env.GEMINI_API_KEY=missingKey;
 assert.equal((await call(request)).status,429);
 assert.equal((await call({...request,body:{brief:'             ',mood:'warm'}})).status,400);
 assert.equal((await call({...request,body:{brief:'x'.repeat(20000),mood:'warm'}})).status,413);
 global.fetch=async url=>url.includes('/auth/')?{ok:true}:{ok:false};assert.equal((await call(request)).status,503);
 const calls=[];
 global.fetch=async url=>{
   calls.push(url);
   if(url.includes('/auth/'))return {ok:true};
   if(url.includes('/rpc/'))return {ok:true,json:async()=>true};
   return {ok:true,json:async()=>({candidates:[{content:{parts:[{text:JSON.stringify({
     template:'living',palette:['#123456','#bbaacc','#101213'],summary:'An intimate room.',notes:[],additions:[],lens:35,night:true,
   })}]}}]})};
 };
 const success=await call(request);
 assert.equal(success.status,200);
 assert.equal(success.body.engine,'Gemini');
 assert.match(calls.at(-1),/^https:\/\/generativelanguage\.googleapis\.com\//);
 assert.equal(calls.length,3);
 }finally{global.fetch=original;for(const k of ['VITE_SUPABASE_URL','VITE_SUPABASE_PUBLISHABLE_KEY','GEMINI_API_KEY'])if(prior[k]===undefined)delete process.env[k];else process.env[k]=prior[k]}
});
