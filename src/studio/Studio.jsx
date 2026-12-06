import {archive} from '../community/archive';
import React from 'react';
import {art, scenes, sceneUrl} from './data';
import {Back, Heading, Icon, LinkButton} from './ui';

const first = scenes[0];
const tools = [
  {name:'3D set designer',view:'sets',art:'last-monsoon',label:'Sets, cameras & AI design',icon:'board'},
  { name: 'Screenplay', view: 'screenplay', art: 'waiting-room', label: 'Source draft 03', icon: 'script' },
  { name: 'Shot plan', view: 'shots', art: 'footbridge', label: 'Camera & coverage', icon: 'shots' },
  { name: 'Storyboard', view: 'board', art: 'platform-board', label: 'Visual planning', icon: 'board' }
];

export function Studio() {
  const selected = first;
  return <>
    <div className="desk-context"><span>Studio</span><Icon name="chevron" size={12}/>Production desk</div>
    <section className="project-stage" aria-label="Current project">
      <img className="stage-image" src={art(selected.art)} alt="" fetchPriority="high"/>
      <div className="stage-copy">
        <span className="project-state"><i/>Pre-production</span>
        <h1>The Last<br/>Monsoon</h1>
        <div className="film-meta"><span>Short film</span><span>Hindi</span><span>Dir. Anika Sen</span></div>
        <p className="stage-logline">On a rain-soaked platform in Old Delhi, a woman with a pocket watch must decide whether to board the last train.</p>
        <div className="stage-actions"><a className="action" href="/studio/production">Production plan</a><LinkButton href="/studio/write">Open screenplay</LinkButton><a className="ghost" href={sceneUrl(selected, 'shots')}><Icon name="shots" size={16}/>Shot plan</a></div>
      </div>
      <aside className="scene-tray" aria-label="Open a scene">
        <div className="tray-heading"><h2>Scene registry</h2><span>{scenes.length} scenes</span></div>
        <div className="tray-list">{scenes.map(scene => <a key={scene.id} href={sceneUrl(scene)}>
          <img src={art(scene.art)} alt=""/><span><small>SC. {scene.number} · {scene.time}</small><strong>{scene.title}</strong></span>
        </a>)}</div>

      </aside>
    </section>
    <section className="tool-shelf"><div className="section-head"><h2>Project tools</h2><span className="micro">Scene {selected.number} / {selected.title}</span></div>
      <div className="tool-grid">{tools.map(tool => <a key={tool.view} href={tool.view === 'sets' ? '/studio/sets' : tool.view === 'screenplay' ? '/studio/write' : sceneUrl(selected, tool.view)} className="tool-card">
        <img src={art(tool.art)} alt=""/><span className="tile-icon"><Icon name={tool.icon}/></span>
        <div><small>{tool.label}</small><h3>{tool.name}</h3></div><span className="tile-launch"><Icon name="diagonal" size={17}/></span>
      </a>)}</div>
    </section>
    <section className="community-section"><div className="section-head"><h2>Production archive</h2><span className="micro">Completed shorts</span></div><div className="tool-grid">{archive.map(f=><a key={f.id} className="tool-card" href={'/studio/write?script='+f.id}><img src={art(f.art)} alt=""/><div><small>{f.year} · {f.role}</small><h3>{f.title}</h3></div><span className="tile-launch"><Icon name="diagonal"/></span></a>)}</div></section>
  </>;
}
const views = [['screenplay', 'Screenplay'], ['shots', 'Shot plan'], ['board', 'Storyboard']];
export function Scene({scene}) {
  const selected = new URLSearchParams(location.search).get('view');
  const view = views.some(([id]) => id === selected) ? selected : 'screenplay';
  return <>
    <Back href="/studio">Production desk</Back>
    <Heading context="Private project / Short film" title="The Last Monsoon"><span className="status"><i/>Pre-production</span></Heading>
    <div className="scene-layout"><aside className="scene-index"><img className="scene-still" src={art(scene.art)} alt=""/><p className="kicker">Scene registry</p>{scenes.map(s => <a href={sceneUrl(s, view)} aria-current={s.id === scene.id ? 'page' : undefined} key={s.id}><span className="scene-no">{s.number}</span><span><small>{s.slug} / {s.time}</small><strong>{s.title}</strong></span></a>)}</aside>
      <section className="scene-content"><div className="scene-heading"><p className="kicker">Scene {scene.number} · Source draft 03</p><h2>{scene.title}</h2></div>
        <nav className="tabs" aria-label="Scene views"><a href={'/studio/sets?scene='+scene.id}>3D set</a>{views.map(([id, label]) => <a key={id} aria-current={view === id ? 'page' : undefined} href={sceneUrl(scene, id)}>{label}</a>)}</nav>
        {view === 'screenplay' && <article className="script-page"><div className="script-stamp">THE LAST MONSOON <span>DRAFT 03</span></div><h3>{scene.slug} {scene.title.toUpperCase()} — {scene.time.toUpperCase()}</h3>{scene.lines.map(line => <p key={line}>{line}</p>)}<small>Production reference · Draft 03</small><LinkButton href={'/studio/write?scene=' + scene.id}>Edit working draft</LinkButton></article>}
      </section>
    </div>
  </>;
}
