import React,{useEffect,useState} from 'react';
import {useIdentity} from '../cloud/identity';
import {documents,draft,save} from '../writer/model';
import {posterTypes, storyPosterUrls, uploadStoryPoster} from '../cloud/storyPosters';
import {archive} from '../community/archive';
import {art} from './data';
import {Heading,Icon,LinkButton} from './ui';

const samplePosters = {
  ...Object.fromEntries(archive.map(story => [story.id, story.art])),
  'last-monsoon': 'last-monsoon',
  'projectionists-letter': 'last-matinee',
};

function StoryCard({record, posterUrl, onSave}) {
  const {doc} = record;
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState('');
  const sample = samplePosters[doc.id] || (/^The Projectionist.s Letter$/i.test(doc.title) ? 'last-matinee' : '');
  const fallback = sample ? art(sample) : '';
  const query = '?' + new URLSearchParams({script:doc.id});

  async function changePoster(event) {
    const file = event.target.files[0];
    event.target.value = '';
    if (!file) return;
    setUploading(true);
    setMessage('');
    try {
      await onSave(record, file);
      setMessage('Poster saved.');
    } catch (error) {
      setMessage(error.message);
    } finally {
      setUploading(false);
    }
  }

  return <article className="story-card">
    <a className="story-poster" href={'/studio/write'+query} aria-label={'Open '+doc.title}>
      <Icon name="script" size={38}/>
      {(posterUrl || fallback) && <img key={posterUrl || fallback} src={posterUrl || fallback} alt="" loading="lazy"
        onError={event => {event.currentTarget.hidden = true;}}/>}
    </a>
    <div className="story-card-body">
      <div className="story-card-title">
        <p className="micro">{doc.scenes.length} {doc.scenes.length===1?'scene':'scenes'}</p>
        <h3>{doc.title}</h3>
        {doc.author && <p>{doc.author}</p>}
      </div>
      <LinkButton href={'/studio/write'+query}>Open screenplay</LinkButton>
      <div className="story-tools">
        <a href={'/studio/production'+query}><Icon name="shots" size={16}/>Production plan</a>
        <a href={'/studio/sets'+query}><Icon name="board" size={16}/>Set designer</a>
        <label className="story-upload">
          <Icon name="plus" size={16}/>{uploading?'Uploading…':record.posterPath?'Change poster':'Upload poster'}
          <input type="file" accept={posterTypes} disabled={uploading}
            aria-label={(record.posterPath?'Change':'Upload')+' poster for '+doc.title} onChange={changePoster}/>
        </label>
      </div>
      {message && <p className="micro" role="status">{message}</p>}
    </div>
  </article>;
}

export function Studio(){
 const {name}=useIdentity();
 const [stories,setStories]=useState(null),[error,setError]=useState(''),[busy,setBusy]=useState(false);
 const [posters,setPosters]=useState({}),[posterError,setPosterError]=useState('');
 useEffect(()=>{
   documents().then(rows=>{
     setStories(rows);
     const paths=[...new Set(rows.map(row=>row.posterPath).filter(Boolean))];
     return storyPosterUrls(paths).then(urls=>setPosters(current=>({...urls,...current}))).catch(e=>setPosterError(e.message));
   }).catch(e=>setError(e.message));
 },[]);

 async function changeStoryPoster(record, file) {
   const posterPath = await uploadStoryPoster(file);
   const next = {...record, posterPath};
   const urls = await storyPosterUrls([posterPath]);
   if (!urls[posterPath]) throw Error('Could not load the uploaded poster. Please try again.');
   next.revision = await save(next, record.revision);
   setStories(rows => rows.map(row => row.id === next.id ? next : row));
   setPosters(current => ({...current, ...urls}));
 }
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
   {posterError && <p role="status">Could not load story posters. {posterError}</p>}
   <div className="story-grid">{stories?.map(record=><StoryCard key={record.id} record={record}
     posterUrl={posters[record.posterPath]} onSave={changeStoryPoster}/>)}</div></section>
 </>;
}
