import {publicListings} from '../cloud/listings';
import React,{createContext,useContext,useEffect,useState} from 'react';
import {revisionStore} from '../revisionStore';
const db=revisionStore('manik-community','workspace');
const Context=createContext(null);
export const useCommunity=()=>useContext(Context);
const empty={id:'stage-four',revision:0,publications:[],orders:[],learning:{},credentials:[]};
export function Community({children}){
 const [published,setPublished]=useState([]),[state,set]=useState(null),[error,fail]=useState('');
 useEffect(()=>{Promise.all([db.documents(),publicListings()]).then(([rows,published])=>{const own=rows.find(x=>x.id===empty.id)||empty;setPublished(published);set({...own,publications:own.publications.filter(p=>!p.cloud)})}).catch(e=>fail(e.message));},[]);
 async function commit(fields){
  try{const next={...state,...fields};next.publications=next.publications.filter(p=>!p.cloud);next.revision=await db.save(next,state.revision);set(next);return true;}
  catch(e){fail(e.message);return false;}
 }
 return <Context.Provider value={{state:state&&{...state,publications:[...new Map([...state.publications,...published].map(p=>[p.id,p])).values()]},commit}}>{error&&<p role="alert">{error}</p>}{state?children:!error&&<div className="boot" role="status">Opening Manik…</div>}</Context.Provider>;
}
