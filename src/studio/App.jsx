import {Identity} from '../cloud/identity';
import {supabase} from '../cloud/client';
import {Account,SignInScreen} from '../cloud/Account';
import {craftMembers} from '../community/members';
import {Directory} from '../community/Directory';
import React,{lazy,Suspense} from 'react';
const SetDesigner=lazy(()=>import('../setdesign/SetDesigner').then(m=>({default:m.SetDesigner})));
import {createRoot} from 'react-dom/client';
import {Shell, Heading, LinkButton} from './ui';
import {Studio} from './Studio';
import {Marketplace, Listing} from './Discovery';
import {Community,useCommunity} from '../community/state';
import {AcademyHome,Workshop} from '../community/Academy';
import {tracks} from '../community/labs';
import {makers} from '../community/catalog';
import {Portfolio,Publish,PurchasedScreenplay} from '../community/Exchange';
import '../community/community.css';
import {listings} from './data';
import './studio.css';
import {Production} from '../production/Production';
import {Writer} from '../writer/Writer';

function resolvePage(path,publications=[]) {
  switch (path) {
    case '/account': return ['Account','Account',<Account/>];
    case '/studio/sets': return ['Studio','Set designer',<Suspense fallback={<p>Loading set designer…</p>}><SetDesigner/></Suspense>];
    case '/studio/production': return ['Studio','Production planning',<Production/>];
    case '/studio/write': return ['Studio','Screenwriting',<Writer/>];
    case '/studio': return ['Studio', 'Production desk', <Studio/>];
    case '/marketplace/publish': return ['Marketplace','List a screenplay',<Publish/>];
    case '/marketplace': return ['Marketplace', 'Marketplace', <Marketplace/>];
    case '/academy': return ['Academy', 'Academy', <AcademyHome/>];
    case '/people': return ['Profile','Filmmaker directory',<Directory/>];
    case '/profile': return ['Profile', 'Your profile', <Portfolio/>];
  }
  if(path.startsWith('/studio/scenes/')){
    const scene=decodeURIComponent(path.slice('/studio/scenes/'.length));
    const view=new URLSearchParams(location.search).get('view');
    return ['Studio','Scene',['shots','board'].includes(view)?<Production legacyScene={scene}/>:<Writer legacyScene={scene}/>];
  }
  const track=tracks.find(t=>path==='/academy/'+t.id);
  if(track)return ['Academy',track.title,<Workshop track={track}/>];
  const maker=[...makers,...craftMembers].find(m=>path==='/profile/'+m.id);
  if(maker)return ['Profile',maker.name,<Portfolio maker={maker}/>];
  const screenplay = path.match(/^\/marketplace\/([\w-]+)\/screenplay$/);
  if (screenplay) return ['Marketplace', 'Purchased screenplay', <PurchasedScreenplay listingId={screenplay[1]}/>];
  const film = [...publications,...listings].find(f => path === '/marketplace/' + f.id);
  if (film) return ['Marketplace', film.title, <Listing film={film}/>];
  return ['', 'Page unavailable', <><Heading context="Page unavailable" title="This page couldn’t be found"/><LinkButton href="/studio">Return to the studio</LinkButton></>];
}

const path=location.pathname.replace(/\/+$/, '');
function Page({publications}){
 const [section,title,page]=resolvePage(path,publications);
 return <Shell section={section} title={title}>{page}</Shell>;
}
function CommunityPage(){return <Page publications={useCommunity().state.publications}/>;}
function Lab({token}){
 const [error,setError]=React.useState('');
 React.useEffect(()=>{
   const controller=new AbortController();
   fetch('/api/lab?'+new URLSearchParams({page:location.pathname}),{
     headers:{Authorization:'Bearer '+token},signal:controller.signal
   }).then(async response=>{
     if(!response.ok)throw Error('This workshop could not be opened.');
     const html=await response.text();
     if(!controller.signal.aborted){document.open();document.write(html);document.close();}
   }).catch(e=>{if(!controller.signal.aborted)setError(e.message)});
   return ()=>controller.abort();
 },[token]);
 return <div className="boot" role="status">{error||'Opening workshop…'}</div>;
}
function Workspace(){
 const [session,setSession]=React.useState(undefined);
 React.useEffect(()=>{
   if(!supabase){setSession(null);return;}
   const {data}=supabase.auth.onAuthStateChange((event,next)=>{
     if(event==='PASSWORD_RECOVERY'&&!location.search.includes('reset=1')){
       location.replace('/account?reset=1');return;
     }
     setSession(next);
   });
   return ()=>data.subscription.unsubscribe();
 },[]);
 if(session===undefined)return <div className="boot" role="status">Opening Manik…</div>;
 if(!session?.user)return <SignInScreen/>;
 if(path==='/account'&&new URLSearchParams(location.search).get('reset')==='1')return <Identity.Provider value={session.user}><SignInScreen/></Identity.Provider>;
 if(path.startsWith('/labs/'))return <Lab token={session.access_token}/>;
 return <Identity.Provider key={session.user.id} value={session.user}>{/^\/(academy|profile|marketplace)(\/|$)/.test(path)?<Community><CommunityPage/></Community>:<Page/>}</Identity.Provider>;
}
createRoot(document.getElementById('root')).render(<Workspace/>);
