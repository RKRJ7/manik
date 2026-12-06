import {useIdentity,initials} from '../cloud/identity';
import {AccountLink} from '../cloud/Account';
import React, {useEffect, useState} from 'react';

const icons = {
  arrow: 'M5 12h14m-6-6 6 6-6 6',
  diagonal: 'M6 18 18 6M7 6h11v11',
  chevron: 'm9 5 7 7-7 7',
  back: 'm15 5-7 7 7 7',
  sun: 'M12 3v2m0 14v2M3 12h2m14 0h2M5.6 5.6 7 7m10 10 1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  moon: 'M20.5 14A8.5 8.5 0 0 1 10 3.5 8.7 8.7 0 1 0 20.5 14Z',
  script: 'M6 3h9l3 3v15H6z M14 3v5h4M9 12h6m-6 4h5',
  board: 'M3 5h18v14H3zM8 5v14M16 5v14M3 9h5m8 5h5',
  shots: 'M3 8h13v11H3zM16 11l5-3v10l-5-3M3 8l-1-4 14-2 1 4z',
  search: 'M16 10a6 6 0 1 1-12 0 6 6 0 0 1 12 0Zm-2 5 6 6',
  plus: 'M12 5v14M5 12h14',
  check: 'm4 12 5 5L20 6'
};
export function Icon({name, size = 18}) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]}/></svg>;
}
const sections = [['/studio', 'Studio'], ['/marketplace', 'Marketplace'], ['/academy', 'Academy']];
function initialTheme() {
  try {
    const saved = localStorage.getItem('manik.theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch { /* Use the default palette when storage is unavailable. */ }
  return 'dark';
}
export function Shell({section, title, children}) {
  const [theme, setTheme] = useState(initialTheme);
  const {name}=useIdentity();
  useEffect(() => {
    document.title = title + ' · manik';
    document.documentElement.style.colorScheme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'light' ? '#faf7f4' : '#100f12';
  }, [theme, title]);
  function toggleTheme() {
    const next = theme === 'light' ? 'dark' : 'light';
    setTheme(next);
    try { localStorage.setItem('manik.theme', next); } catch { /* Current page still updates. */ }
  }
  return <div className="work" data-theme={theme}>
    <a className="skip-link" href="#content">Skip to content</a>
    <header className="mast"><div className="mast-inner">
      <a className="brand" href="/" aria-label="manik homepage">MANIK<span>FILMMAKING, TOGETHER.</span></a>
      <nav aria-label="Workspace">{sections.map(([url, label]) => <a key={url} href={url} aria-current={label === section ? 'location' : undefined}>{label}</a>)}</nav>
      <div className="utilities"><AccountLink/><button className="theme" onClick={toggleTheme} aria-label={'Switch to ' + (theme === 'light' ? 'dark' : 'light') + ' mode'} title={'Switch to ' + (theme === 'light' ? 'dark' : 'light') + ' mode'}><Icon name={theme === 'light' ? 'moon' : 'sun'}/></button><a className="avatar" href="/profile" aria-label={name+', filmmaker profile'} aria-current={section === 'Profile' ? 'page' : undefined}>{initials(name)}</a></div>
    </div></header>
    <main id="content" className="wrap">{children}</main>
    <footer className="foot"><a href="/">MANIK</a><span>Design preview · Sample records</span><a href="/people">Community</a><a href="/profile">Filmmaker profile <Icon name="diagonal" size={14}/></a></footer>
  </div>;
}
export function Heading({context, title, children}) {
  return <div className="page-head"><div><p className="kicker">{context}</p><h1>{title}</h1></div>{children}</div>;
}
export function Back({href, children}) {
  return <a className="back" href={href}><Icon name="back" size={13}/>{children}</a>;
}
export function LinkButton({href, children}) {
  return <a className="action" href={href}>{children}<Icon name="arrow" size={16}/></a>;
}
