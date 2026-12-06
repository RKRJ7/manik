import {useIdentity,displayName} from '../cloud/identity';
import {cloudUser} from '../cloud/client';
import {publishListing} from '../cloud/listings';
import {listings,ranks} from '../studio/data';
import {archive} from './archive';
import React,{useEffect,useState} from 'react';
import {documents,draft,download} from '../writer/model';
import {Back,Heading,LinkButton} from '../studio/ui';
import {useCommunity} from './state';
export function Publish(){
 const {state,commit}=useCommunity(),[scripts,setScripts]=useState([]),[error,setError]=useState(''),[poster,setPoster]=useState(''),[busy,setBusy]=useState(false);
 useEffect(()=>{documents().then(rows=>setScripts([...(rows.some(s=>s.id==='last-monsoon')?[]:[draft(true)]),...rows.map(s=>s.doc)])).catch(()=>setError('Unable to read saved screenplays.'));},[]);
 async function publish(e){
 e.preventDefault();if(!poster||busy)return;setBusy(true);
 const fields=Object.fromEntries(new FormData(e.currentTarget)),user=await cloudUser(),doc=scripts.find(d=>d.id===fields.script),id=crypto.randomUUID();
 const record={id,title:doc.title,writer:user?displayName(user):doc.author||'Guest filmmaker',owner:user?.id||'anika',genre:fields.genre.trim(),language:fields.language.trim(),format:fields.format,pages:Number(fields.pages),price:'₹'+Number(fields.price).toLocaleString('en-IN'),poster,alt:'Poster for '+doc.title,logline:fields.logline.trim(),excerpt:fields.excerpt.trim(),snapshot:structuredClone(doc)};
 try{if(user)await publishListing(record);if(await commit({publications:[...state.publications,record]}))location.assign('/marketplace/'+id);else setBusy(false);}catch(e){setError(e.message);setBusy(false);}
 }
 return <><Back href="/marketplace">Marketplace</Back><Heading context="Writer’s desk" title="List a screenplay"/><form className="community-form credit publish" onSubmit={publish}><p>Publish a poster, credits and excerpt to the catalogue. Signed-in publication is public; the complete screenplay and later edits stay private.</p><label>Working screenplay<select required name="script">{scripts.map(d=><option key={d.id} value={d.id}>{d.title}</option>)}</select></label><label>Poster image<input type="file" required accept="image/jpeg,image/png,image/webp" onChange={async e=>{setPoster('');setError('');const f=e.target.files[0];if(!f)return;if(f.size>4000000||!['image/jpeg','image/png','image/webp'].includes(f.type)){setError('Choose a JPEG, PNG or WebP under 4 MB.');return;}const reader=new FileReader();reader.onload=()=>setPoster(reader.result);reader.onerror=()=>setError('Could not read the poster.');reader.readAsDataURL(f);}}/></label>
 {['Genre','Language','Pages','Price'].map(k=><label key={k}>{k}{k==='Price'?' (INR)':''}<input name={k.toLowerCase()} required type={['Pages','Price'].includes(k)?'number':'text'} min="1"/></label>)}<label>Format<select name="format"><option>Short</option><option>Feature</option></select></label>{['Logline','Excerpt'].map(k=><label key={k}>{k}<textarea required name={k.toLowerCase()}/></label>)}<label><span><input required type="checkbox"/> I control the rights to this screenplay and poster.</span></label><p role="alert">{error}</p><button disabled={!poster||busy||!scripts.length}>Publish listing</button></form></>;
}
export function Rights({film}){
 const {state,commit}=useCommunity(),[confirm,setConfirm]=useState(false),[consent,setConsent]=useState(false);
 const {name:buyer}=useIdentity();
 if(film.cloud)return <p className="receipt">Published by an independent writer. Rights checkout is not enabled for live listings.</p>;
 const sale=state.orders.find(o=>o.listing===film.id);
 async function purchase(){
 if(!consent||sale)return;
 const order={id:crypto.randomUUID(),listing:film.id,title:film.title,writer:film.writer,buyer,price:film.price,at:new Date().toISOString(),terms:'Exclusive screenplay copyright assignment · worldwide · all languages · simulation',snapshot:film.snapshot||null,excerpt:film.excerpt};
 await commit({orders:[order,...state.orders]});
 }
 if(sale)return <section className="receipt"><strong>Demo assignment recorded</strong><p>{sale.buyer} · {sale.price}</p><small>{sale.terms}</small><small>Receipt {sale.id.slice(0,8)} · {new Date(sale.at).toLocaleDateString()}</small>{sale.snapshot&&<button onClick={()=>download(sale.snapshot,'fdx')}>Download purchased snapshot</button>}</section>;
 return <div className="receipt">{confirm?<><strong>Review demo assignment</strong><p>{film.writer} → {buyer}</p><p>{film.price} · Exclusive · Worldwide · All languages</p><label><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)}/> Accept the simulated assignment terms</label><button disabled={!consent} onClick={purchase}>Confirm demo purchase</button><button onClick={()=>setConfirm(false)}>Cancel</button></>:<button onClick={()=>setConfirm(true)}>Review rights purchase</button>}<small>Local simulation. No payment or legal transfer.</small></div>;
}
export function Portfolio({maker}){
 const {state}=useCommunity();
 const {user,name:accountName,loading}=useIdentity();
 const mine=!maker,name=maker?.name||accountName,credits=maker?.credits||[];
 const profile=user?.user_metadata||{};
 useEffect(()=>{if(mine)document.title=name+' · manik'},[mine,name]);
 const [certificate,setCertificate]=useState(null);
 const badges=mine?state.credentials:[];
 const rank=maker?.rank??Math.max(Math.min(2,badges.length),Math.min(6,Math.floor(credits.length/3)));
 if(mine&&loading)return <p>Loading your profile…</p>;
 return <><Back href="/people">Filmmaker directory</Back><Heading context="Filmmaker portfolio" title={name}/><div className="profile-layout"><section><div className="profile-hero"><span className="large-avatar">{name.split(' ').map(n=>n[0]).join('')}</span><div><p className="card-label">{maker?.role||profile.role||'Filmmaker'}</p><h2>{maker?.city||profile.city||'Add your location'}</h2></div></div><p className="member-bio">{maker?.bio||profile.bio||'Tell other filmmakers about your work. Add a bio in your account settings.'}</p><h2>Selected credits</h2>{!credits.length&&<p>No film credits added yet.</p>}{mine&&<p><a href="/account">Edit your profile →</a></p>}{credits.map(c=><div className="credit" key={c.title}><small>{c.year} · {c.role}</small><strong>{c.title}</strong></div>)}{maker?.film&&<LinkButton href={'/marketplace/'+maker.film}>{listings.find(f=>f.id===maker.film)?.title}</LinkButton>}{maker&&!maker.film&&<LinkButton href={'/marketplace?writer='+encodeURIComponent(name)}>Browse screenplays</LinkButton>}
 {mine&&<><h2 className="community-section">Rights ledger</h2>{state.orders.length?state.orders.map(o=><div className="credit" key={o.id}><small>{o.buyer===name?'Acquired':'Sold'} · {o.price}</small><a href={'/marketplace/'+o.listing}>{o.title} →</a></div>):<p>Demo purchases and sales appear here.</p>}</>}</section>
 <aside className="rank-panel"><p className="kicker">Filmmaker rank</p><h2>{ranks[rank]}</h2><p className="rank-copy">Certificates contribute up to Practitioner. Higher ranks reflect completed work and experience.</p><ol className="ranks">{ranks.map((name,i)=><li className={i===rank?'current':''} key={name}><span className="rank-number">{i+1}</span>{name}</li>)}</ol>{mine&&<><h3 className="community-section">Credentials</h3>{badges.map(c=><details className="accordion" key={c.id}><summary>{c.title}</summary><p>{c.issuer}<br/>{name} · {new Date(c.date).toLocaleDateString()}<br/>Record {c.id.slice(0,12)}</p><button onClick={()=>{setCertificate(c);requestAnimationFrame(()=>requestAnimationFrame(()=>window.print()));}}>Print certificate</button></details>)}<LinkButton href="/academy">Open academy</LinkButton></>}</aside></div>{certificate&&<article className="credential-print"><small>{certificate.issuer}</small><h1>Certificate of completion</h1><p>Awarded to</p><h2>{name}</h2><p>for completing {certificate.title}</p><p>Issued {new Date(certificate.date).toLocaleDateString()} · Local demonstration credential</p><small>{certificate.id}</small></article>}</>;
}
