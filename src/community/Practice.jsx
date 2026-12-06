import React,{useState} from 'react';
import {art} from '../studio/data';
const settings={
 'learn-photography':['Aperture',['f/8','f/5.6','f/4'],'kite-season','Exposure sketch'],
 'camera-simulator':['Shutter',['1/60','1/125','1/500'],'last-bus','Motion study'],
 'depth-of-field':['Aperture',['f/2','f/4','f/8'],'last-monsoon','Focus study'],
 'Interactive-Camera-FOV-Simulator':['Focal length',['24 mm','35 mm','50 mm'],'waiting-room','Coverage preview'],
 '3d-director-desk':['Reverse camera',['Across axis','On axis','Same side'],'night-duty','Eyeline diagram'],
 'real-face':['Viewpoint',['Near','Middle','Far'],'contact-sheet','Perspective sketch'],
 'shadow-lamp-lab':['Key position',['Left','Front','Right'],'bells-at-six','Shadow study'],
 'openrv-web':['Lift',['Low','Neutral','High'],'radio-silence','Shadow-level preview'],
 'pixless':['Saturation',['Monochrome','Muted','Full'],'tidal-map','Palette study']
};
export function Practice({unit}){
 const [step,set]=useState(1),[label,values,img,title]=settings[unit.id],id=unit.id;
 let filter='',transform='';
 if(id==='learn-photography')filter='brightness('+[.55,.85,1.2][step]+')';
 if(id==='camera-simulator')filter='blur('+[3,1,0][step]+'px)';
 if(id==='Interactive-Camera-FOV-Simulator')transform='scale('+[1,1.46,2.08][step]+')';
 if(id==='openrv-web')filter='contrast('+[1.3,1,.65][step]+') brightness('+[.85,1,1.15][step]+')';
 if(id==='pixless')filter='saturate('+[0,.45,1][step]+')';
 return <div className="practice"><strong>{title}</strong><div className="practice-picture">
 {id==='3d-director-desk'?<div className="blocking-sketch"><span>A →</span><i style={{top:['6%','40%','72%'][step]}}>Reverse camera</i><span>← B</span></div>:id==='shadow-lamp-lab'?<div className="lamp-sketch"><i style={{boxShadow:[44,0,-44][step]+'px 15px 8px #0009'}}/></div>:id==='real-face'?<div className="depth-sketch"><i style={{transform:'scale('+[1.9,1.35,1.1][step]+')'}}>Near plane</i><i>Far plane</i></div>:<><img src={art(img)} alt={title} style={{filter,transform}}/>{id==='depth-of-field'&&<div className="focus-mask" style={{backdropFilter:'blur('+[8,3,0][step]+'px)'}}/>}</>}
 </div><label>{label} · <b>{values[step]}</b><input aria-label={label} type="range" min="0" max="2" value={step} onChange={e=>set(Number(e.target.value))}/></label><small>Illustrative study · compare positions, then try the external lab.</small></div>;
}
