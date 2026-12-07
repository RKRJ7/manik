import React,{useState} from 'react';
import {supabase} from './client';
import {revisionStore} from '../revisionStore';
import {useIdentity} from './identity';
import {Heading} from '../studio/ui';
import './account.css';

export function SignInScreen(){
 const [paused,setPaused]=useState(false);
 return <main className="work auth-page" data-theme="dark" data-paused={paused}>
   <div className="auth-scene" aria-hidden="true"/>
   <a className="brand auth-brand" href="/" aria-label="Manik home">MANIK</a>
   <Account/>
   <button className="auth-motion" type="button" onClick={()=>setPaused(value=>!value)}>
     {paused?'Play background':'Pause background'}
   </button>
 </main>;
}

export function Account(){
 const {user}=useIdentity();
 const [mode,setMode]=useState('signin'),[message,setMessage]=useState(''),[busy,setBusy]=useState(false);
 const updating=new URLSearchParams(location.search).get('reset')==='1';
 async function submit(event){
   event.preventDefault();
   setBusy(true);
   setMessage('');
   const form=new FormData(event.currentTarget);
   const email=form.get('email'),password=form.get('password');
   try{
     let result;
     if(updating) result=await supabase.auth.updateUser({password});
     else if(mode==='reset') result=await supabase.auth.resetPasswordForEmail(email,{redirectTo:location.origin+'/account?reset=1'});
     else if(mode==='signup') result=await supabase.auth.signUp({email,password,options:{data:{display_name:form.get('name')},emailRedirectTo:location.origin+'/account'}});
     else result=await supabase.auth.signInWithPassword({email,password});
     if(result.error) throw result.error;
     if(updating || result.data?.session){
       if(location.pathname==='/account') location.replace('/studio');
     }else{
       setMessage(mode==='reset'?'Check your email for the password reset link.':'Check your email for the confirmation link.');
     }
   }catch(error){
     setMessage(error.message);
   }finally{
     setBusy(false);
   }
 }
 async function saveProfile(e){e.preventDefault();setBusy(true);setMessage('');try{const data=Object.fromEntries(new FormData(e.currentTarget));const {data:result,error}=await supabase.auth.updateUser({data});if(error)throw error;setMessage('Profile saved.')}catch(e){setMessage(e.message)}finally{setBusy(false)}}
 async function migrate(){if(!confirm('Copy this device’s drafts, plans, sets and learning records into your account? Existing cloud records will be kept.'))return;setBusy(true);try{let count=0;for(const [name,collection] of [['manik-writing','scripts'],['manik-production','plans'],['manik-sets','sets'],['manik-community','workspace']]){const store=revisionStore(name,collection),local=await store.localDocuments(),cloud=await store.documents(),ids=new Set(cloud.map(r=>r.id));for(const record of local){if(ids.has(record.id))continue;await store.save(record,0);count++}}setMessage(`Imported ${count} records. Local originals were retained.`)}catch(e){setMessage(e.message)}finally{setBusy(false)}}
 if(!supabase)return <section className="auth-card"><h1>Account setup pending</h1><p>Configure Supabase to enable cloud accounts.</p></section>;
 if(user&&!updating)return <><Heading title="Your account" context="Your films, across devices"/><section className="credit community-form account-settings"><p>{user.email}</p><form className="community-form" onSubmit={saveProfile}>{[['display_name','Display name',100],['role','Filmmaking role',100],['city','City',100],['bio','About your work',1500]].map(([field,label,max])=><label key={field}>{label}{field==='bio'?<textarea name={field} maxLength={max} defaultValue={user.user_metadata?.[field]||''}/>:<input name={field} required={field==='display_name'} maxLength={max} defaultValue={user.user_metadata?.[field]||''}/>}</label>)}<button disabled={busy}>Save profile</button></form><p>Scripts, production plans, sets and learning progress are saved privately to your account. You can import older drafts from this browser.</p><button disabled={busy} onClick={migrate}>Import this device’s guest workspace</button><button disabled={busy} onClick={async()=>{const {error}=await supabase.auth.signOut();if(error)setMessage(error.message);else location.assign('/account')}}>Sign out</button><p role="status">{message}</p></section></>;

 const title=updating?'Choose a new password':mode==='signup'?'Create your account':mode==='reset'?'Reset your password':'Welcome to Manik';
 const action=updating?'Save new password':mode==='signup'?'Create account':mode==='reset'?'Send reset link':'Sign in';
 function changeMode(next){
   setMode(next);
   setMessage('');
 }
 return <section className="auth-card" aria-labelledby="auth-title">
   <header>
     <h1 id="auth-title">{title}</h1>
     <p>{mode==='signin'&&!updating?'Sign in to your filmmaking workspace.':mode==='reset'?'We’ll email a link to reset your password.':updating?'Use at least 10 characters.':'Start saving your stories across devices.'}</p>
   </header>
   <form className="auth-form" onSubmit={submit}>
     {!updating&&<label>Email<input name="email" type="email" autoComplete="email" required/></label>}
     {!updating&&mode==='signup'&&<label>Your name<input name="name" autoComplete="name" required maxLength={100}/></label>}
     {(updating||mode!=='reset')&&<label>{updating?'New password':'Password'}<input name="password" type="password" minLength={mode==='signin'&&!updating?1:10} autoComplete={mode==='signin'&&!updating?'current-password':'new-password'} required/></label>}
     {!updating&&mode==='signin'&&<button type="button" className="auth-text auth-forgot" disabled={busy} onClick={()=>changeMode('reset')}>Forgot password?</button>}
     <button className="auth-primary" disabled={busy}>{busy?'Please wait…':action}</button>
   </form>
   {message&&<p className="auth-message" role="status">{message}</p>}
   {!updating&&<footer>{mode==='signin'?<>New to Manik? <button type="button" className="auth-text" disabled={busy} onClick={()=>changeMode('signup')}>Create account</button></>:<button type="button" className="auth-text" disabled={busy} onClick={()=>changeMode('signin')}>Back to sign in</button>}</footer>}
 </section>;
}
export function AccountLink(){return <a href="/account" style={{fontSize:12}}>Account</a>}
