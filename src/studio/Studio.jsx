import React,{useEffect,useState} from 'react';
import {useIdentity} from '../cloud/identity';
import {documents,draft,save} from '../writer/model';
import {Heading,LinkButton} from './ui';

export function Studio(){
 const {name}=useIdentity();
 const [stories,setStories]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 useEffect(()=>{documents().then(setStories).catch(e=>setError(e.message));},[]);
 async function createStory(event){
   event.preventDefault();
   const title=new FormData(event.currentTarget).get('title').trim();
   if(!title||busy)return;
   setBusy(true);setError('');
   try{
     const doc={...draft(),title,author:name};
     await save({id:doc.id,doc,history:[]},0);
     location.assign('/studio/write?script='+doc.id);
   }catch(e){setBusy(false);setError(e.message);}
 }
 return <>
   <Heading context={name+' · Production desk'} title="Your stories"/>
   <section className="project-stage story-stage">
     <img className="stage-image" src="/assets/studio/waiting-room.jpg" alt=""/>
     <div className="stage-copy"><h2>Start a new story</h2>
       <form id="new-story" className="story-form" onSubmit={createStory}>
         <label>Story title<input name="title" placeholder="Working title" required pattern=".*\S.*" maxLength={200}/></label>
         <button className="action" disabled={busy}>{busy?'Creating…':'Create story'}</button>
       </form>
     </div>
   </section>
   {error&&<p role="alert">{error}</p>}
   <section className="community-section"><h2>Your screenplays</h2>
   {stories?.length===0&&<p>Your first screenplay will appear here.</p>}
   {!stories&&!error&&<p role="status">Loading your stories…</p>}
   <div className="story-grid">{stories?.map(({doc})=>{
     const query='?'+new URLSearchParams({script:doc.id});
     return <article className="credit" key={doc.id}><small>{doc.scenes.length} {doc.scenes.length===1?'scene':'scenes'}</small>
       <h3>{doc.title}</h3><p>{doc.author}</p><div className="stage-actions"><LinkButton href={'/studio/write'+query}>Open screenplay</LinkButton>
       <a href={'/studio/production'+query}>Production plan</a><a href={'/studio/sets'+query}>Set designer</a></div></article>;
   })}</div></section>
 </>;
}
