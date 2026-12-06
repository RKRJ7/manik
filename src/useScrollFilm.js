import {useEffect,useState} from 'react';
import {clamp,sourceProgress} from './cues';
// One persistent, paused video; one in-flight seek. Native scrolling stays native.
export function useScrollFilm(section,video,staticMode){
 const [progress,setProgress]=useState(0);
 useEffect(()=>{
  const film=video.current;
  let target=0,current=0,raf=0,inFlight=false,disposed=false,previous=performance.now();
  const schedule=()=>{if(!raf&&!disposed)raf=requestAnimationFrame(tick);};
  function read(){const el=section.current;if(!el)return;target=staticMode?0:clamp(-el.getBoundingClientRect().top/Math.max(1,el.offsetHeight-innerHeight));schedule();}
  function tick(now){raf=0;if(disposed)return;
   const dt=Math.min(64,Math.max(1,now-previous));previous=now;
   current+=(target-current)*(1-Math.exp(-dt/55));
   if(Math.abs(target-current)<.00003)current=target;
   setProgress(current);
   if(!staticMode&&film?.readyState>=1&&Number.isFinite(film.duration)&&!inFlight){
    const position=Math.min(sourceProgress(current)*film.duration,Math.max(0,film.duration-1/24));
    if(Math.abs(film.currentTime-position)>.019){inFlight=true;film.currentTime=position;}
   }
   if(current!==target)schedule();
  }
  function settled(){inFlight=false;schedule();}
  film?.pause();
  film?.addEventListener('seeked',settled);film?.addEventListener('loadedmetadata',read);film?.addEventListener('loadeddata',read);
  window.addEventListener('scroll',read,{passive:true});window.addEventListener('resize',read);
  read();
  return()=>{disposed=true;cancelAnimationFrame(raf);film?.removeEventListener('seeked',settled);film?.removeEventListener('loadedmetadata',read);film?.removeEventListener('loadeddata',read);window.removeEventListener('scroll',read);window.removeEventListener('resize',read);};
 },[section,video,staticMode]);
 return progress;
}
