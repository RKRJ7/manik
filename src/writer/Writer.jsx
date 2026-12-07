import React,{useEffect,useRef,useState} from 'react';
import {block,documents,download,draft,importFDX,save,scene,types} from './model';
import {Icon} from '../studio/ui';
import './writer.css';

export function Writer({legacyScene}){
  const [loaded,setLoaded]=useState(null),[failure,setFailure]=useState('');
  useEffect(()=>{documents().then(list=>{
    const id=new URLSearchParams(location.search).get('script')||(legacyScene?'last-monsoon':list[0]?.id);
    const existing=list.find(x=>x.id===id);
    if(!existing)throw Error(id?'Screenplay unavailable in this account.':'Create your first story in the studio.');
    setLoaded({record:existing,list,legacyScene});
  }).catch(e=>setFailure(e.message||'Browser storage unavailable.'));},[]);
  return loaded?<Editor {...loaded}/>:<p role="status">{failure||'Opening screenplay…'} {failure&&<a href="/studio">Open studio →</a>}</p>;
}
function Editor({record,list,legacyScene}){
  const [doc,setDoc]=useState(record.doc),[history,setHistory]=useState(record.history);
  const [panel,setPanel]=useState('Scenes'),[focus,setFocus]=useState(false),[query,setQuery]=useState('');
  const [sid,setSid]=useState(legacyScene||new URLSearchParams(location.search).get('scene')||doc.scenes[0].id);
  const current=doc.scenes.find(s=>s.id===sid)||doc.scenes[0];
  const [active,setActive]=useState(current.blocks[0].id);
  const [status,setStatus]=useState('Saved to your account');
  const [label,setLabel]=useState('');
  const [find,setFind]=useState(''),[replacement,setReplacement]=useState('');
  const revision=useRef(record.revision),queue=useRef(Promise.resolve()),pending=useRef(0),failure=useRef(false);
  const undo=useRef([]),redo=useRef([]);
  function persist(next,versions){
    pending.current++;setStatus('Saving…');
    queue.current=queue.current.then(async()=>{
      try{if(!failure.current)revision.current=await save({...record,doc:next,history:versions},revision.current);}
      catch(e){failure.current=true;setStatus(e.message);}
      finally{pending.current--;if(!failure.current&&!pending.current)setStatus('Saved to your account');}
    });
  }
  useEffect(()=>{
    const leave=e=>{if(pending.current||failure.current){e.preventDefault();e.returnValue='';}};
    window.addEventListener('beforeunload',leave);return()=>window.removeEventListener('beforeunload',leave);
  },[]);
  function change(next,remember=true){
    if(remember){undo.current=[...undo.current.slice(-99),doc];redo.current=[];}
    setDoc(next);persist(next,history);
  }
  function travel(from,to){if(from.current.length){to.current.push(doc);change(from.current.pop(),false);}}
  function update(props){change({...doc,scenes:doc.scenes.map(s=>s.id===current.id?{...s,...props}:s)});}
  function editBlock(id,props){update({blocks:current.blocks.map(b=>b.id===id?{...b,...props}:b)});}
  function select(s){setSid(s.id);setActive(s.blocks[0].id);}
  function focusBlock(id,pos){requestAnimationFrame(()=>{const el=document.getElementById(id);el?.focus();if(el&&pos!=null)el.setSelectionRange(pos,pos);});}
  function keys(e,b,i){
    if(e.nativeEvent.isComposing||e.keyCode===229)return;
    if(e.key==='Enter'&&!e.shiftKey){
      e.preventDefault();const el=e.currentTarget;
      const n=block(['Character','Parenthetical'].includes(b.type)?'Dialogue':'Action',b.text.slice(el.selectionEnd));
      const rows=current.blocks.slice();rows.splice(i,1,{...b,text:b.text.slice(0,el.selectionStart)},n);update({blocks:rows});focusBlock(n.id,0);
    }else if(e.key==='Tab'&&!e.shiftKey&&!e.altKey&&!b.text){
      e.preventDefault();editBlock(b.id,{type:types[(types.indexOf(b.type)+1)%types.length]});
    }else if(e.key==='Backspace'&&!b.text&&current.blocks.length>1){
      e.preventDefault();const rows=current.blocks.filter(x=>x.id!==b.id);update({blocks:rows});focusBlock(rows[Math.max(0,i-1)].id);
    }
  }
  function move(step){const rows=doc.scenes.slice(),i=rows.indexOf(current);[rows[i],rows[i+step]]=[rows[i+step],rows[i]];change({...doc,scenes:rows});}
  const chars=[...new Set(doc.scenes.flatMap(s=>s.blocks.filter(b=>b.type==='Character'&&b.text.trim()).map(b=>b.text)))];
  const selected=current.blocks.find(b=>b.id===active)||current.blocks[0];
  const groups=['Scenes','Board','Characters','Drafts','Search','Document'];
  async function newDocument(){try{await queue.current;const d=draft();await save({id:d.id,doc:d,history:[]},0);location.assign('/studio/write?script='+d.id);}catch(e){setStatus(e.message);}}
  async function readFile(e){
    const file=e.target.files[0];e.target.value='';
    if(!file)return;
    try{
      if(file.size>10*1024*1024)throw Error('Choose an FDX file under 10 MB.');
      const result=importFDX(await file.text(),file.name);
      if(!confirm('Import '+result.doc.scenes.length+' scenes as a new screenplay? Text and element types are retained. Rich styling and production metadata are omitted. '+result.unsupported+' unrecognised paragraphs will use Action.'))return;
      const d=result.doc;await queue.current;await save({id:d.id,doc:d,history:[]},0);location.assign('/studio/write?script='+d.id);
    }catch(error){setStatus(error.message);}
  }
  return <div className={'writing'+(focus?' focused':'')} onKeyDown={e=>{
    if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='z'){e.preventDefault();if(e.shiftKey)travel(redo,undo);else travel(undo,redo);}
  }}>
    <header className="write-head">
      <div className="write-title"><small>SCREENWRITING</small><h1>{doc.title||'Untitled screenplay'}</h1></div>
      <a className="write-production" href={'/studio/production?'+new URLSearchParams({script:doc.id,scene:current.id})}>
        <Icon name="shots" size={16}/>Production plan
      </a>
      <div className="write-utilities">
        <span role="status">{status}</span>
        <button onClick={()=>setFocus(!focus)}>{focus?'Exit focus':'Focus mode'}</button>
      </div>
    </header>
    <div className="write-grid"><nav aria-label="Writing tools">{groups.map((x,i)=><button key={x} aria-pressed={panel===x} onClick={()=>setPanel(x)}><span aria-hidden="true">{['▤','▦','♙','◷','⌕','▧'][i]}</span>{x}</button>)}</nav>
    <aside className="write-side"><h2>{panel}</h2>
    {panel==='Scenes'&&<><input aria-label="Filter scenes" placeholder="Find a scene…" value={query} onChange={e=>setQuery(e.target.value)}/>{doc.scenes.map((s,i)=>s.heading.toLowerCase().includes(query.toLowerCase())&&<button className="scene-choice" key={s.id} aria-pressed={s.id===current.id} onClick={()=>select(s)}><small>SCENE {String(i+1).padStart(2,'0')}</small>{s.heading||'Untitled scene'}</button>)}<button onClick={()=>{const s=scene();change({...doc,scenes:[...doc.scenes,s]});select(s);}}>+ Add scene</button><div className="write-row"><button disabled={current===doc.scenes[0]} onClick={()=>move(-1)}>Move up</button><button disabled={current===doc.scenes.at(-1)} onClick={()=>move(1)}>Move down</button></div></>}
    {panel==='Board'&&<><label>Act<select value={current.act} onChange={e=>update({act:Number(e.target.value)})}>{[1,2,3].map(i=><option key={i}>{i}</option>)}</select></label><label>Scene synopsis<textarea value={current.summary} onChange={e=>update({summary:e.target.value})}/></label><label>Writer’s notes<textarea value={current.notes} onChange={e=>update({notes:e.target.value})}/></label></>}
    {panel==='Characters'&&<>{!chars.length&&<p>Add a Character element to track appearances here.</p>}{chars.map(c=><section key={c}><strong>{c}</strong>{doc.scenes.filter(s=>s.blocks.some(b=>b.type==='Character'&&b.text===c)).map(s=><button key={s.id} onClick={()=>select(s)}>{s.heading}</button>)}</section>)}</>}
    {panel==='Drafts'&&<><label>Checkpoint name<input value={label} onChange={e=>setLabel(e.target.value)}/></label><button disabled={!label.trim()} onClick={()=>{const h=[{id:crypto.randomUUID(),name:label,doc},...history];setHistory(h);persist(doc,h);setLabel('');}}>Save checkpoint</button>{history.map(h=><section key={h.id}><strong>{h.name}</strong><button onClick={()=>{if(confirm('Restore this checkpoint to the working draft?'))change(h.doc);}}>Restore</button></section>)}</>}
    {panel==='Search'&&<><label>Find in screenplay<input value={find} onChange={e=>setFind(e.target.value)}/></label><label>Replace with<input value={replacement} onChange={e=>setReplacement(e.target.value)}/></label>{find&&doc.scenes.filter(s=>[s.heading,...s.blocks.map(b=>b.text)].some(t=>t.includes(find))).map(s=><button key={s.id} onClick={()=>select(s)}>{s.heading}</button>)}<button disabled={!find} onClick={()=>{if(confirm('Replace all matching text in this screenplay?'))change({...doc,scenes:doc.scenes.map(s=>({...s,heading:s.heading.split(find).join(replacement),blocks:s.blocks.map(b=>({...b,text:b.text.split(find).join(replacement)}))}))});}}>Replace all</button></>}
    {panel==='Document'&&<><label>Title<input value={doc.title} onChange={e=>change({...doc,title:e.target.value})}/></label><label>Written by<input value={doc.author} onChange={e=>change({...doc,author:e.target.value})}/></label><label>Paper<select value={doc.paper} onChange={e=>change({...doc,paper:e.target.value})}><option>Letter</option><option>A4</option></select></label><button onClick={()=>window.print()}>Print / Save PDF</button>{['fdx','fountain'].map(f=><button key={f} onClick={()=>download(doc,f)}>Export {f.toUpperCase()}</button>)}<label>Import FDX as new script<input type="file" accept=".fdx" onChange={readFile}/></label><hr/><button onClick={newDocument}>New screenplay</button>{list.filter(x=>x.id!==doc.id).map(x=><a key={x.id} href={'/studio/write?script='+x.id}>{x.doc.title}</a>)}</>}
    </aside>{panel==='Board'&&!focus?<div className="beat-board">{[1,2,3].map(a=><section key={a}><h3>Act {a}</h3>{doc.scenes.filter(s=>s.act===a).map(s=><button key={s.id} aria-pressed={s.id===current.id} onClick={()=>select(s)}><small>SCENE {doc.scenes.indexOf(s)+1}</small><strong>{s.heading}</strong><p>{s.summary||s.blocks[0].text}</p></button>)}</section>)}</div>:<div className="write-canvas"><div className="write-bar"><label>Element <select value={selected.type} onChange={e=>{editBlock(selected.id,{type:e.target.value});focusBlock(selected.id);}}>{types.map(t=><option key={t}>{t}</option>)}</select></label><button disabled={!undo.current.length} onClick={()=>travel(undo,redo)}>Undo</button><button disabled={!redo.current.length} onClick={()=>travel(redo,undo)}>Redo</button></div>
    <article className="write-paper"><small>SCENE {doc.scenes.indexOf(current)+1}</small><input aria-label="Scene heading" className="slug" list="locations" value={current.heading} onChange={e=>update({heading:e.target.value})} onKeyDown={e=>{if(e.key==='Enter'&&!e.nativeEvent.isComposing)focusBlock(current.blocks[0].id);}}/><datalist id="locations">{[...new Set(doc.scenes.map(s=>s.heading))].map(h=><option key={h}>{h}</option>)}</datalist>
    {current.blocks.map((b,i)=><textarea id={b.id} key={b.id} rows={1} className={'element '+b.type} aria-label={b.type+' '+(i+1)} placeholder={b.type} spellCheck value={b.text} onFocus={()=>setActive(b.id)} onChange={e=>editBlock(b.id,{text:e.target.value})} onKeyDown={e=>keys(e,b,i)}/>)}
    {selected.type==='Character'&&chars.filter(c=>c!==selected.text&&c.toLowerCase().startsWith(selected.text.toLowerCase())).map(c=><button key={c} onClick={()=>{editBlock(selected.id,{text:c});focusBlock(selected.id);}}>{c}</button>)}
    </article><p className="write-hint">Enter adds an element · Shift + Enter inserts a line · Tab changes an empty element</p></div>}</div>
    <style>{'@page {size:'+doc.paper+';margin:1in 1in 1in 1.5in}'}</style><div className="print-script"><header><h1>{doc.title}</h1><p>Written by {doc.author}</p></header>{doc.scenes.map(s=><section key={s.id}><h3>{s.heading}</h3>{s.blocks.map(b=><p key={b.id} className={b.type}>{b.text}</p>)}</section>)}</div>
  </div>;
}
