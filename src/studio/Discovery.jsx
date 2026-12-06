import {makers} from '../community/catalog';
import {useCommunity} from '../community/state';
import {Rights} from '../community/Exchange';
import React, {useEffect, useState} from 'react';
import {art, listings} from './data';
import {Back, Heading, Icon} from './ui';

const featured=['interstellar','dhurandhar','la-la-land','last-matinee'].map(id=>listings.find(f=>f.id===id));
function FeaturedScripts() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [hovered, setHovered] = useState(false);
  useEffect(() => {
    if (!playing || hovered) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex(i => (i + 1) % featured.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [playing, hovered]);
  const film = featured[index];
  return <section className="feature-reel" aria-label="Featured scripts" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} onFocusCapture={e => {if (e.target.matches(':focus-visible')) setPlaying(false);}}>
    {featured.map((item,i) => <img key={item.id} className="reel-image" data-visible={i === index} src={item.poster||art(item.id)} alt=""/>)}
    <div className="reel-copy"><p className="project-state">{film.genre} · {film.format}</p><h1>{film.title}</h1><p className="film-meta">Written by {film.writer}</p>
      <blockquote>{film.excerpt}</blockquote><div className="stage-actions"><a className="action" href={'/marketplace/' + film.id}>View script <Icon name="arrow" size={16}/></a><a className="ghost" href="#catalogue">Browse all scripts</a></div>
    </div>
    <div className="reel-picker">{featured.map((item,i) => <button type="button" key={item.id} aria-label={'Feature ' + item.title} aria-pressed={i === index} onClick={() => {setIndex(i);setPlaying(false);}}><img src={item.poster||art(item.id)} alt=""/><span>{item.title}</span></button>)}
    <button className="rotation" onClick={() => setPlaying(!playing)}>{playing ? 'Pause rotation' : 'Play rotation'}</button></div>
  </section>;
}

export function Marketplace() {
  const [format, setFormat] = useState('All scripts');
  const {state}=useCommunity();
  const [query, setQuery] = useState(new URLSearchParams(location.search).get('writer')||'');
  const result = [...state.publications,...listings].filter(f => (format === 'All scripts' || f.format === format) && [f.title, f.writer, f.genre, f.language].join(' ').toLowerCase().includes(query.trim().toLowerCase()));
  return <>
    <FeaturedScripts/><div className="section-head catalogue-head" id="catalogue"><h2>Script catalogue</h2><a className="action" href="/marketplace/publish">List a screenplay</a></div>
    <div className="catalog-controls"><div className="filters" aria-label="Script format">{['All scripts','Feature','Short'].map(label => <button key={label} aria-pressed={format === label} onClick={() => setFormat(label)}>{label}</button>)}</div>
      <label className="search"><Icon name="search" size={16}/><input type="search" aria-label="Search scripts by title, writer, genre or language" placeholder="Search scripts" value={query} onChange={e => setQuery(e.target.value)}/></label>
    </div>
    <p className="count micro" aria-live="polite">{result.length} {result.length === 1 ? 'listing' : 'listings'}</p>
    <div className="catalogue-layout"><div className="poster-grid">{result.map(f => <a className={'listing listing-' + f.id} key={f.id} href={'/marketplace/' + f.id}>
      <img loading="lazy" src={f.poster||art(f.id)} alt={f.alt}/><span className="format-tag">{f.reference?'Released film':f.format+' screenplay'}</span>
      <div className="listing-copy"><p className="card-label">{f.genre} · {f.language}</p><h2>{f.title}</h2><p>Written by {f.writer}</p>
        <div className="listing-foot"><span>{f.reference?'Released film · '+f.year:'Copyright asking price'}<strong>{f.reference?(f.script?'Screenplay available':'Film details'):f.price}</strong></span><span className="tile-launch"><Icon name="diagonal" size={18}/></span></div>
      </div></a>)}</div>
      <aside className="writer-shelf"><h3>Browse writers</h3>{[...new Map(listings.map(f=>[f.writer,f])).values()].map(f => <button key={f.writer} aria-pressed={query === f.writer} onClick={() => {setFormat('All scripts');setQuery(query === f.writer ? '' : f.writer);}}><span className="writer-initials">{f.writer.split(' ').map(part => part[0]).join('')}</span><span>{f.writer}<small>{f.language} · {f.genre}</small></span><Icon name="chevron" size={13}/></button>)}<a className="back" href="/people">All filmmakers ↗</a></aside></div>
    {!result.length && <div className="empty"><h2>No matching scripts</h2><button onClick={() => {setQuery(''); setFormat('All scripts');}}>Clear filters</button></div>}
  </>;
}
export function Listing({film}) {
  return <><Back href="/marketplace">Marketplace</Back>
    <article className={'listing-stage listing-' + film.id}>
      <img className="listing-backdrop" src={film.poster||art(film.id)} alt={film.alt}/>
      <div className="listing-story"><p className="project-state">{film.genre} · {film.format}</p><h1>{film.title}</h1>
        <p className="film-meta">Written by {film.reference?film.writer:<a href={film.owner?'/profile':'/profile/'+makers.find(m=>m.name===film.writer)?.id}>{film.writer} ↗</a>}</p><p className="stage-logline">{film.logline}</p>
      </div>
      <aside className="rights-panel">{film.reference?<><p className="card-label">RELEASED FILM · {film.year}</p><h2>Screenplay & credits</h2><dl className="rights-facts"><div><dt>Language</dt><dd>{film.language}</dd></div><div><dt>Writer</dt><dd>{film.writer}</dd></div><div><dt>Availability</dt><dd>Reference listing · rights not offered</dd></div></dl>{film.script?<a className="action" href={film.script} target="_blank" rel="noreferrer">Read published screenplay ↗</a>:<p>A verified screenplay source has not been added yet.</p>}<p><a href={film.source||film.posterSource} target="_blank" rel="noreferrer">Film source ↗</a></p><small><a href={film.posterSource} target="_blank" rel="noreferrer">Poster credit ↗</a></small></>:<><h2>Listing details</h2>
        <dl className="rights-facts"><div><dt>Language</dt><dd>{film.language}</dd></div><div><dt>Length</dt><dd>{film.pages} pages</dd></div><div><dt>Rights offered</dt><dd>Copyright assignment</dd></div></dl>
        <p className="card-label">Copyright asking price</p><strong className="asking-price">{film.price}</strong>
        <details className="accordion"><summary>Read a screenplay excerpt</summary><p className="excerpt">{film.excerpt}</p></details>
        <Rights film={film}/></>}
      </aside>
    </article></>;
}
