import {readFile,readdir,writeFile} from 'node:fs/promises';
import path from 'node:path';

export function labFile(url){
 const pathname=new URL(url,'http://localhost').pathname;
 if(!/^\/labs\/[\w./-]+$/.test(pathname))return null;
 if(pathname.endsWith('.html'))return pathname.slice(1);
 if(!path.extname(pathname))return path.posix.join(pathname.slice(1),'index.html');
 return null;
}
export async function labHandler(req,res){
 res.setHeader('Cache-Control','private, no-store');
 const file=labFile(new URL(req.url,'http://localhost').searchParams.get('page')||'/');
 if(!file){res.statusCode=404;return res.end();}
 const authorization=req.headers.authorization;
 if(!authorization?.startsWith('Bearer ')){res.statusCode=401;return res.end();}
 try{
   const auth=await fetch(process.env.VITE_SUPABASE_URL+'/auth/v1/user',{
     headers:{apikey:process.env.VITE_SUPABASE_PUBLISHABLE_KEY,authorization},signal:AbortSignal.timeout(8000)
   });
   if(!auth.ok){res.statusCode=401;return res.end();}
   const html=await readFile(path.join(process.cwd(),'public',file),'utf8');
   const workshop=html.replace(/<head\b[^>]*>/i,head=>head+'<script src="/lab-navigation.js"></script>');
   res.setHeader('Content-Type','text/html; charset=utf-8');res.end(workshop);
 }catch(error){res.statusCode=error.code==='ENOENT'?404:503;res.end();}
}
export function protectedLabs(){
 return {
   name:'manik-protected-labs',
   configureServer(server){
     server.middlewares.use('/api/lab',labHandler);
     server.middlewares.use((req,res,next)=>{
       if(!labFile(req.url))return next();
       req.url='/index.html';next();
     });
   },
   configurePreviewServer(server){server.middlewares.use('/api/lab',labHandler);},
   async writeBundle({dir}){
     const shell=await readFile(path.join(dir,'index.html'));
     const base=path.join(dir,'labs');
     for(const file of await readdir(base,{recursive:true})){
       if(file.endsWith('.html'))await writeFile(path.join(base,file),shell);
     }
   }
 };
}
