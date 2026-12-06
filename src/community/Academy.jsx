
import {SchoolPath} from './school';
import React,{useState,useEffect} from 'react';
import {art} from '../studio/data';
import {Heading,Back,LinkButton} from '../studio/ui';
import {tracks,labs} from './labs';
import {useCommunity} from './state';
export function AcademyHome(){
 const {state}=useCommunity();
 return <><Heading context="Workshops & film studies" title="Academy"/><div className="lab-grid">{tracks.map(t=>{
 const passed=labs.filter(l=>l.track===t.id&&state.learning[l.id]).length;
 return <article className="course" key={t.id}><div className="course-art"><img src={art(t.art)} alt=""/><div><p className="card-label">MANIK WORKSHOP</p><h2>{t.title}</h2></div></div><div className="course-body"><p>{t.brief}</p><p className="lab-count">{passed} / 3 practicals completed</p><LinkButton href={'/academy/'+t.id}>{passed?'Revisit workshop':'Start workshop'}</LinkButton></div></article>})}</div>
 <SchoolPath/></>;
}
function HostedLab({unit}){
 const [expanded,setExpanded]=useState(false),[reload,setReload]=useState(0);
 const local=['learn-photography','depth-of-field','Interactive-Camera-FOV-Simulator','real-face','pixless'].includes(unit.id);
 const url=local?'/labs/'+unit.id+'/index.html':unit.url;
 useEffect(()=>{if(!expanded)return;const handler=e=>{if(e.key==='Escape')setExpanded(false)};document.addEventListener('keydown',handler);const old=document.body.style.overflow;document.body.style.overflow='hidden';return()=>{document.body.style.overflow=old;document.removeEventListener('keydown',handler)}},[expanded]);
 return <section className={'full-lab'+(expanded?' expanded':'')}><header><div><strong>{unit.tool}</strong><small>{local?'Integrated application':'Hosted by the original creator'}</small></div><div><button onClick={()=>setReload(n=>n+1)}>Reload</button><button onClick={()=>setExpanded(!expanded)}>{expanded?'Exit expanded view':'Expand workspace'}</button><a href={url} target="_blank" rel="noreferrer">Open separately ↗</a></div></header><iframe key={reload} title={unit.tool} src={url} allow="camera; fullscreen" allowFullScreen referrerPolicy="no-referrer"/><footer>Created by <a href={'https://github.com/'+unit.repo} target="_blank" rel="noreferrer">{unit.repo}</a>{local&&<> · <a href={'/labs/'+unit.id+'/'+(unit.id==='depth-of-field'?'LICENSE.txt':'LICENSE')} target="_blank" rel="noreferrer">License</a></>}<span>If the workspace does not load, use Open separately.</span></footer></section>;
}
export function Workshop({track}){
 const {state,commit}=useCommunity(),units=labs.filter(l=>l.track===track.id);
 const [index,setIndex]=useState(Math.max(0,units.findIndex(l=>!state.learning[l.id]))),[answer,setAnswer]=useState(''),[note,setNote]=useState(''),[message,setMessage]=useState('');
 const unit=units[index],done=state.learning[unit.id],certificate=state.credentials.find(c=>c.track===track.id);
 async function assess(e){
 e.preventDefault();if(Number(answer)!==unit.correct){setMessage('Try the comparison again and reconsider the variable you changed.');return;}
 const learning={...state.learning,[unit.id]:{note:note.trim(),date:new Date().toISOString()}};
 const credentials=[...state.credentials];
 if(units.every(l=>learning[l.id])&&!certificate)credentials.push({id:crypto.randomUUID(),track:track.id,title:track.title,date:new Date().toISOString(),issuer:'manik Academy'});
 if(await commit({learning,credentials}))setMessage('Practical completed.');
 }
 return <><Back href="/academy">Academy</Back><Heading context="Manik cinematography workshop" title={track.title}/><HostedLab key={unit.id} unit={unit}/><div className="profile-layout"><section className="credit lab-lesson"><p className="kicker">Practical {index+1} of {units.length}</p><h2>{unit.title}</h2><p>{unit.brief}</p><a href={unit.url} target="_blank" rel="noreferrer">{unit.tool==='Pixless'?'Explore the project':'Open external lab'} ↗</a><small>Lab credit · <a href={'https://github.com/'+unit.repo} target="_blank" rel="noreferrer">{unit.repo}</a></small>
 {done?<div className="set-note"><strong>Completed practical</strong><p>{done.note}</p></div>:<form className="community-form" onSubmit={assess}><label>Field notes<textarea required minLength={24} value={note} onChange={e=>setNote(e.target.value)} placeholder="Record the setting you changed and what you observed."/></label><label>{unit.question}<select required value={answer} onChange={e=>setAnswer(e.target.value)}><option value="">Choose your answer</option>{unit.answers.map((a,i)=><option key={a} value={i}>{a}</option>)}</select></label><button>Submit practical</button></form>}<p role="status">{message}</p></section>
 <aside className="rank-panel"><h2>Workshop outline</h2>{units.map((l,i)=><button className="unit" aria-pressed={index===i} key={l.id} onClick={()=>{setIndex(i);setNote('');setAnswer('');setMessage('');}}>{state.learning[l.id]?'✓ ':''}{l.title}</button>)}<p>Complete three knowledge checks and submit a field note for each to earn a device-local completion certificate.</p>{certificate&&<LinkButton href="/profile">View certificate</LinkButton>}</aside></div></>;
}
