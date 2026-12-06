import {publicListings} from '../cloud/listings';
import React,{createContext,useContext,useEffect,useState} from 'react';
import {revisionStore} from '../revisionStore';
const db=revisionStore('manik-community','workspace');
const Context=createContext(null);
export const useCommunity=()=>useContext(Context);
const empty={id:'stage-four',revision:0,publications:[],orders:[],learning:{},credentials:[]};
export function Community({children}){
 const [state,set]=useState(null),[error,fail]=useState('');
 useEffect(()=>{Promise.all([db.documents(),publicListings()]).then(([rows,published])=>{const own=rows.find(x=>x.id===empty.id)||empty;set({...own,publications:[...new Map([...own.publications,...published].map(p=>[p.id,p])).values()]})}).catch(e=>fail(e.message));},[]);
 async function commit(fields){
  try{const next={...state,...fields};next.revision=await db.save(next,state.revision);set(next);return true;}
  catch(e){fail(e.message);return false;}
 }
 return <Context.Provider value={{state,commit}}>{error&&<p role="alert">{error}</p>}{state?children:!error&&<p>Opening workspace…</p>}</Context.Provider>;
}
