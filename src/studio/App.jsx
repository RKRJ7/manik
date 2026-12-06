import {Account} from '../cloud/Account';
import {craftMembers} from '../community/members';
import {Directory} from '../community/Directory';
import React,{lazy,Suspense} from 'react';
const SetDesigner=lazy(()=>import('../setdesign/SetDesigner').then(m=>({default:m.SetDesigner})));
import {createRoot} from 'react-dom/client';
import {Shell, Heading, LinkButton} from './ui';
import {Scene, Studio} from './Studio';
import {Marketplace, Listing} from './Discovery';
import {Community,useCommunity} from '../community/state';
import {AcademyHome,Workshop} from '../community/Academy';
import {tracks} from '../community/labs';
import {makers} from '../community/catalog';
import {Portfolio,Publish} from '../community/Exchange';
import '../community/community.css';
import {scenes, listings} from './data';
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
  const scene = scenes.find(s => path === '/studio/scenes/' + s.id);
  if(scene && ['shots','board'].includes(new URLSearchParams(location.search).get('view')))return ['Studio','Production planning',<Production legacyScene={scene.id}/>];
  if (scene) return ['Studio', scene.title, <Scene scene={scene}/>];
  const track=tracks.find(t=>path==='/academy/'+t.id);
  if(track)return ['Academy',track.title,<Workshop track={track}/>];
  const maker=[...makers,...craftMembers].find(m=>path==='/profile/'+m.id);
  if(maker)return ['Profile',maker.name,<Portfolio maker={maker}/>];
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
createRoot(document.getElementById('root')).render(/^\/(academy|profile|marketplace)(\/|$)/.test(path)?<Community><CommunityPage/></Community>:<Page/>);
