import {generateSet} from './set-ai.js';
export async function aiHandler(req,res){
 res.setHeader('Content-Type','application/json');res.setHeader('Cache-Control','no-store');
 const reply=(code,value)=>{res.statusCode=code;res.end(JSON.stringify(value))};
 if(req.method!=='POST')return reply(405,{error:'Use POST.'});
 try{
 const base=process.env.VITE_SUPABASE_URL,key=process.env.VITE_SUPABASE_PUBLISHABLE_KEY,token=req.headers.authorization;
 if(!base||!key)return reply(503,{error:'Supabase authentication is not configured on the server.'});
 if(!token?.startsWith('Bearer '))return reply(401,{error:'Sign in to your Manik account to use hosted suggestions.'});
 const headers={apikey:key,Authorization:token,'Content-Type':'application/json'};
 const auth=await fetch(base+'/auth/v1/user',{headers,signal:AbortSignal.timeout(10000)});
 if(!auth.ok)return reply(401,{error:'Your session expired. Sign in again.'});
 let body=req.body;if(!body){let raw='';for await(const chunk of req){raw+=chunk;if(Buffer.byteLength(raw)>16000)return reply(413,{error:'Request too large.'})}body=JSON.parse(raw)}else if(typeof body==='string')body=JSON.parse(body);
 if(JSON.stringify(body).length>16000||typeof body?.brief!=='string'||body.brief.length<10||body.brief.length>3000||!['warm','noir','pastel','industrial'].includes(body.mood))return reply(400,{error:'Enter a brief of 10–3000 characters and a valid palette.'});
 if(!process.env.OPENAI_API_KEY&&!process.env.GEMINI_API_KEY)return reply(503,{error:'Hosted AI is not configured on the server.'});
 const quota=await fetch(base+'/rest/v1/rpc/consume_ai_request',{method:'POST',headers,body:'{}',signal:AbortSignal.timeout(10000)});
 if(!quota.ok)return reply(503,{error:'AI quota storage is unavailable. Apply the Supabase migration.'});
 if(await quota.json()!==true)return reply(429,{error:'Your daily limit of 20 AI design requests has been reached.'});
 reply(200,await generateSet(body));
 }catch(e){reply(e.status||502,{error:e.name==='TimeoutError'?'The request timed out. Try again.':e instanceof SyntaxError?'Invalid request or provider response.':e.message})}
}
