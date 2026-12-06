import {seedProduction} from '../community/productionHistory';
import React,{useEffect,useState} from 'react';
import {documents,draft} from '../writer/model';
import {Back,Icon} from '../studio/ui';
import {store,uid,presets,project,sourceText,forms,labels,projectWide} from './model';
import './production.css';

const params=new URLSearchParams(location.search);
const href=(script,scene,view)=>'/studio/production?'+new URLSearchParams({script,scene,view});
export function Production({legacyScene}){
  const [data,setData]=useState(),[error,setError]=useState('');
  useEffect(()=>{Promise.all([documents(),store.documents()]).then(([scripts,plans])=>{
    const id=params.get('script')||'last-monsoon',record=scripts.find(s=>s.id===id);
    if(!record&&id!=='last-monsoon')throw Error('This screenplay is unavailable on this device.');
    const doc=record?.doc||draft(true),rev=record?.revision||0;
    setData({doc,rev,initial:seedProduction(plans.find(p=>p.id===id)||project(doc,rev))});
  }).catch(e=>setError(e.message));},[]);
  return data?<Desk {...data} legacyScene={legacyScene}/>:<p role="status">{error||'Opening production…'}</p>;
}
function Desk({doc,rev,initial,legacyScene}){
  const [plan,setPlan]=useState(initial),[edit,setEdit]=useState(null),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
  const scene=doc.scenes.find(s=>s.id===(legacyScene||params.get('scene')))||doc.scenes[0],id=scene.id;
  const view=params.get('view')==='board'?'panels':Object.hasOwn(labels,params.get('view'))?params.get('view'):'shots';
  const [archived,setArchived]=useState(false),[sheet,setSheet]=useState(null),[table,setTable]=useState(false);
  const records=plan[view].filter(x=>(projectWide.has(view)||x.scene===id)&&Boolean(x.archived)===archived);
  const source=plan.scenes[id],changed=source&&source.source!==sourceText(scene);
  const url=(v,s=id)=>href(doc.id,s,v);
  async function commit(next,description){
    setBusy(true);setMessage('');
    try{next={...next,activity:[{id:uid(),title:description,at:new Date().toISOString(),scene:id},...next.activity]};
      if(!next.scenes[id])next.scenes={...next.scenes,[id]:{source:sourceText(scene),revision:rev}};
      next.revision=await store.save(next,plan.revision);setPlan(next);setEdit(null);setMessage('Saved on this device');
    }catch(e){setMessage(e.message);}finally{setBusy(false);}
  }
  function move(record,direction){
    const rows=plan[view].slice(),a=rows.indexOf(record),b=rows.indexOf(records[records.indexOf(record)+direction]);
    [rows[a],rows[b]]=[rows[b],rows[a]];commit({...plan,[view]:rows},'Reordered '+labels[view]);
  }
  function publish(day){
    const related=(key,value)=>plan[key].find(r=>r.id===value)?.title||'Unassigned';
    const sheet={id:uid(),title:day.title,scene:id,date:day.date,time:day.time,location:related('locations',day.location),crew:related('people',day.crew),notes:day.notes,heading:scene.heading,sourceRevision:rev,day:day.id,version:1+plan.sheets.filter(x=>x.day===day.id).length};
    commit({...plan,sheets:[sheet,...plan.sheets]},'Published call sheet '+sheet.title+' v'+sheet.version);
  }
  return <><Back href="/studio">Production desk</Back><div className="section-head"><div><p className="kicker">Production workspace</p><h1>{doc.title}</h1></div><a className="back" href={'/studio/write?'+new URLSearchParams({script:doc.id,scene:id})}>Working screenplay <Icon name="diagonal"/></a></div>
    <div className="prod-layout"><aside><label>Source scene<select value={id} onChange={e=>location.assign(url(view,e.target.value))}>{doc.scenes.map((s,i)=><option key={s.id} value={s.id}>{i+1}. {s.heading}</option>)}</select></label>
    <nav aria-label="Production tools">{Object.entries(labels).map(([v,l])=><a key={v} aria-current={view===v?'page':undefined} href={url(v)}>{l}</a>)}</nav></aside>
    <section className="prod-main"><p className="kicker">{projectWide.has(view)?'Project register':scene.heading}</p><div className="section-head"><h2>{labels[view]}</h2>{forms[view]&&!edit&&<button onClick={()=>setEdit({id:uid(),scene:id})}>+ Add {({shots:'shot',panels:'panel',elements:'element',people:'person',locations:'location',days:'shoot day',takes:'take',post:'deliverable',files:'file',notes:'comment'})[view]}</button>}</div>
    {changed&&<div className="prod-warning"><strong>Screenplay changed since revision {source.revision}</strong><details><summary>Compare source text</summary>{[source.source,sourceText(scene)].map((t,i)=><section key={i}><b>{i?'Current working scene':'Reviewed scene'}</b><p>{JSON.parse(t).map(x=>Array.isArray(x)?x[1]:x).join('\n')}</p></section>)}</details><button disabled={busy} onClick={()=>commit({...plan,scenes:{...plan.scenes,[id]:{source:sourceText(scene),revision:rev}}},'Reviewed screenplay changes')}>Mark reviewed</button></div>}
    <p role="status">{message}</p>{forms[view]&&<label className="archive-toggle"><input type="checkbox" checked={archived} onChange={e=>setArchived(e.target.checked)}/> Archived records</label>}
    {edit&&<RecordForm key={edit.id} item={edit} view={view} plan={plan} busy={busy} cancel={()=>setEdit(null)} submit={r=>commit({...plan,[view]:plan[view].some(x=>x.id===r.id)?plan[view].map(x=>x.id===r.id?r:x):[...plan[view],r]},'Saved '+labels[view]+' · '+r.title)}/>}
    {!records.length&&!edit&&<p className="prod-empty">{view==='sheets'?'Publish a shoot day from Schedule to create a versioned call sheet.':view==='activity'?'Saved production changes will appear here.':'No records yet.'}</p>}
    {view==='shots'&&<div className="prod-actions view-switch"><button aria-pressed={!table} onClick={()=>setTable(false)}>Shot cards</button><button aria-pressed={table} onClick={()=>setTable(true)}>Shot list</button></div>}
    {view==='shots'&&table?<div className="shot-table"><table><caption>Scene coverage</caption><thead><tr>{['Shot','Framing','Angle','Lens','Movement','Status'].map(k=><th key={k}>{k}</th>)}</tr></thead><tbody>{records.map((r,i)=><tr key={r.id}><th><button disabled={busy||Boolean(edit)} onClick={()=>setEdit(r)}>{i+1}. {r.title}</button></th>{['frame','angle','lens','move','status'].map(k=><td key={k}>{r[k]||'—'}</td>)}</tr>)}</tbody></table></div>:
    <div className={view==='panels'?'prod-boards':'prod-records'}>{records.map((r,i)=><article key={r.id}>
      {view==='panels'&&(r.image?<img className="prod-frame" src={r.image.data} alt={r.title}/>:r.frameIndex!=null?<div className={'frame frame-'+r.frameIndex}/>:null)}
      <small>{view==='shots'?'SHOT '+(i+1):view==='panels'?'PANEL '+(i+1):view==='activity'?new Date(r.at).toLocaleString():null}</small><h3>{r.title}{r.version?' · v'+r.version:''}</h3>
      {view==='sheets'?<p>{[r.date,r.time,r.heading,r.location,r.crew,r.notes].filter(Boolean).join(' · ')}</p>:(forms[view]||[]).slice(1).map(([k,label,type])=>{
        if(!r[k]||type==='image')return null;
        if(type==='file')return <a key={k} download={r[k].name} href={r[k].data}>Download {r[k].name}</a>;
        const value=Array.isArray(plan[type])?plan[type].find(x=>x.id===r[k])?.title:r[k];
        return <div className="prod-value" key={k}><span>{label}</span> {value}</div>;
      })}
      {view==='sheets'&&<button onClick={()=>{setSheet(r);requestAnimationFrame(()=>requestAnimationFrame(()=>window.print()));}}>Print call sheet</button>}
      {view==='days'&&<details><summary>Daily report</summary><p>{r.status||'Planned'} · {plan.takes.filter(t=>t.day===r.id&&!t.archived).length} recorded takes</p>{plan.takes.filter(t=>t.day===r.id&&!t.archived).map(t=><p key={t.id}>{t.title} · {t.result} · {t.notes}</p>)}</details>}
      {forms[view]&&!edit&&<div className="prod-actions"><button disabled={busy} onClick={()=>setEdit(r)}>Edit</button><button disabled={busy} onClick={()=>commit({...plan,[view]:plan[view].map(x=>x.id===r.id?{...x,archived:!archived}:x)},(archived?'Restored ':'Archived ')+r.title)}>{archived?'Restore':'Archive'}</button>{['shots','panels'].includes(view)&&<><button disabled={busy||i===0} onClick={()=>move(r,-1)}>Earlier</button><button disabled={busy||i===records.length-1} onClick={()=>move(r,1)}>Later</button><button disabled={busy} onClick={()=>setEdit({...r,id:uid(),title:r.title+' (copy)'})}>Duplicate</button></>}{view==='days'&&<button disabled={busy||archived||!r.date||!r.time} onClick={()=>publish(r)}>Publish call sheet</button>}</div>}
    </article>)}</div>}</section></div>
    {sheet&&<section className="print-sheet"><small>MANIK · CALL SHEET · VERSION {sheet.version}</small><h1>{doc.title}</h1><h2>{sheet.title}</h2><dl>{[['Shoot date',sheet.date],['Call time',sheet.time],['Scene',sheet.heading],['Location',sheet.location],['Crew',sheet.crew],['Instructions',sheet.notes]].map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></section>}</>;
}
function RecordForm({item,view,plan,busy,cancel,submit}){
  const fields=forms[view];
  const [r,set]=useState(()=>Object.assign(Object.fromEntries(fields.filter(f=>Array.isArray(f[2])).map(([k,,v])=>[k,v[0]])),item));
  const [error,setError]=useState(''),[reading,setReading]=useState(false);
  const patch=(k,v)=>set(old=>({...old,[k]:v}));
  async function attach(file,k){
    if(!file)return;
    if(file.size>8*1024*1024||k==='image'&&!['image/jpeg','image/png','image/webp'].includes(file.type)){setError('Choose a file under 8 MB. Panels accept JPEG, PNG and WebP.');return;}
    setReading(true);setError('');
    const reader=new FileReader();reader.onload=()=>patch(k,{name:file.name,data:reader.result});reader.onerror=()=>setError('Could not read file.');reader.onloadend=()=>setReading(false);reader.readAsDataURL(file);
  }
  return <form className="prod-form" onSubmit={e=>{e.preventDefault();if(r.title?.trim())submit({...r,title:r.title.trim()});}}>
    {view==='shots'&&<label>Shot preset<select defaultValue="" onChange={e=>set(old=>({...old,...presets[e.target.value]}))}><option value="">Custom</option>{Object.keys(presets).map(v=><option key={v}>{v}</option>)}</select></label>}
    {fields.map(([k,l,t])=><label key={k}>{l}{Array.isArray(t)?<select value={r[k]} onChange={e=>patch(k,e.target.value)}>{t.map(v=><option key={v}>{v}</option>)}</select>:['shots','people','locations','days'].includes(t)?<select value={r[k]||''} required={view==='takes'&&k==='shot'} onChange={e=>patch(k,e.target.value)}><option value="">Select…</option>{plan[t].filter(x=>(!x.archived||x.id===r[k])&&(!['shots','days'].includes(t)||x.scene===r.scene)).map(x=><option key={x.id} value={x.id}>{x.title}</option>)}</select>:['image','file'].includes(t)?<input type="file" required={t==='file'&&!r[k]} accept={t==='image'?'image/jpeg,image/png,image/webp':undefined} onChange={e=>attach(e.target.files[0],k)}/>:t==='long'?<textarea required={k==='title'} value={r[k]||''} onChange={e=>patch(k,e.target.value)}/>:<input required={k==='title'||view==='days'&&['date','time'].includes(k)} type={t||'text'} value={r[k]||''} onChange={e=>patch(k,e.target.value)}/>}</label>)}
    <p role="alert">{error}</p><div><button disabled={busy||reading}>Save record</button> <button type="button" disabled={busy} onClick={cancel}>Cancel</button></div></form>;
}
