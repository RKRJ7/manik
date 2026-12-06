import {useEffect,useState} from 'react';
import {supabase} from './client';
export function displayName(user){const name=user?.user_metadata?.display_name?.trim();return name||user?.email?.split('@')[0]||'Guest filmmaker';}
export function initials(name){return name.trim().split(/\s+/).slice(0,2).map(s=>s[0]).join('').toUpperCase();}
export function useIdentity(){const [identity,setIdentity]=useState({user:null,loading:!!supabase});useEffect(()=>{if(!supabase)return;let alive=true;supabase.auth.getSession().then(({data})=>{if(alive)setIdentity({user:data.session?.user||null,loading:false})});const {data}=supabase.auth.onAuthStateChange((event,session)=>setIdentity({user:session?.user||null,loading:false}));return()=>{alive=false;data.subscription.unsubscribe()}},[]);return {...identity,name:displayName(identity.user)};}
