import {supabase,cloudUser,cloudError} from './client';
const prefix='manik-storage:';
export async function uploadWorkspaceAsset(blob, ownerId){
 const digest=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
 const hash=Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
 const path=ownerId+'/'+hash;
 const {error}=await supabase.storage.from('workspace-assets').upload(path,blob,{contentType:blob.type||'application/octet-stream',upsert:false});
 if(error&&!/already exists|duplicate/i.test(error.message))throw cloudError(error);
 return path;
}
// Binary content lives in private Storage; JSON stores durable paths, never expiring URLs.
async function pack(value,user){
 if(typeof value==='string'&&value.startsWith('data:')){
 const blob=await(await fetch(value)).blob();if(blob.size>8*1024*1024)throw Error('Attachments must be under 8 MB.');
 return prefix+await uploadWorkspaceAsset(blob,user);
 }
 if(Array.isArray(value))return Promise.all(value.map(v=>pack(v,user)));
 if(value&&typeof value==='object')return Object.fromEntries(await Promise.all(Object.entries(value).map(async([k,v])=>[k,await pack(v,user)])));
 return value;
}
async function unpack(value){
 if(typeof value==='string'&&value.startsWith(prefix)){const {data,error}=await supabase.storage.from('workspace-assets').download(value.slice(prefix.length));if(error)throw cloudError(error);return new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=()=>reject(Error('Could not read cloud attachment.'));r.readAsDataURL(data)});}
 if(Array.isArray(value))return Promise.all(value.map(unpack));
 if(value&&typeof value==='object')return Object.fromEntries(await Promise.all(Object.entries(value).map(async([k,v])=>[k,await unpack(v)])));
 return value;
}
export async function readCloud(namespace){const user=await cloudUser();if(!user)throw Error('Sign in to access your workspace.');const {data,error}=await supabase.from('workspace_records').select('id,payload,revision').eq('owner_id',user.id).eq('namespace',namespace);if(error)throw cloudError(error);return Promise.all(data.map(async r=>({...await unpack(r.payload),id:r.id,revision:r.revision})));}
export async function saveCloud(namespace,record,expected){const user=await cloudUser();if(!user)throw Error('Sign in to access your workspace.');const {revision,...payload}=record;const packed=await pack(payload,user.id);const {data,error}=await supabase.rpc('save_workspace_record',{p_namespace:namespace,p_id:record.id,p_payload:packed,p_expected:expected});if(error)throw cloudError(error);return data;}
