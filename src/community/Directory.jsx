import React,{useState} from 'react';
import {makers} from './catalog';
import {craftMembers} from './members';
import {listings} from '../studio/data';
import {Heading} from '../studio/ui';
export function Directory(){
 const [q,setQ]=useState(''),members=[...makers,...craftMembers],filtered=members.filter(m=>[m.name,m.city,m.role].join(' ').toLowerCase().includes(q.toLowerCase()));
 return <><Heading context="Filmmaker community · sample members" title="People behind the films"/><label className="search"><input aria-label="Find filmmakers" value={q} onChange={e=>setQ(e.target.value)} placeholder="Name, city or craft"/></label><p className="count micro">{filtered.length} filmmakers</p>
 <div className="study-grid">{filtered.map(m=><a className="credit" key={m.id} href={'/profile/'+m.id}><span>{m.city} · {m.role}</span><strong>{m.name}</strong><p>{m.bio}</p><small>{listings.find(f=>f.id===m.film||f.writer===m.name)?.title}</small></a>)}</div></>;
}
