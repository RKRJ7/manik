import React,{useState} from 'react';
import {useCommunity} from './state';
export function SchoolPath(){
 const {state,commit}=useCommunity(),[note,setNote]=useState(''),[review,setReview]=useState(false);
 const request=state.schoolRequest,awarded=state.credentials.find(c=>c.track==='institute-light');
 async function submit(e){e.preventDefault();await commit({schoolRequest:{note:note.trim(),status:'Submitted',date:new Date().toISOString()}});}
 async function decide(approve){await commit({schoolRequest:{...request,status:approve?'Awarded':'Revise'},...(approve?{credentials:[...state.credentials,{id:crypto.randomUUID(),title:'Practical lighting breakdown',issuer:'Estuary Film Workshop · sample institute',track:'institute-light',date:new Date().toISOString()}]}:{})});setReview(false);}
 return <section className="community-section credit school-path"><small>Sample institute pathway · local reviewer simulation</small><h2>Practical lighting breakdown</h2><p>Estuary Film Workshop assesses a scene plan directly. Identify a motivated key, describe the fill and explain how you will match the reverse angle.</p>
 {awarded?<a href="/profile">View school-issued award →</a>:request?.status==='Submitted'?<><p>Portfolio submitted for institute review.</p><button onClick={()=>setReview(!review)}>Open demo reviewer desk</button>{review&&<div><blockquote>{request.note}</blockquote><p>Review all three criteria before awarding.</p><button onClick={()=>decide(false)}>Request revision</button> <button onClick={()=>decide(true)}>Issue sample institute award</button></div>}</>:<form className="community-form" onSubmit={submit}>{request?.status==='Revise'&&<p>Revision requested. Revisit the key, fill and reverse angle.</p>}<label>Lighting plan<textarea required minLength={60} value={note} onChange={e=>setNote(e.target.value)}/></label><button>Submit to sample institute</button></form>}</section>;
}
