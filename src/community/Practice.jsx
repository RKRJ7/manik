import React, {useEffect, useRef, useState} from 'react';
import {art} from '../studio/data';

function Choices({label, options, selected, onChange}) {
  return <div className="practice-choices" role="group" aria-label={label}>
    {options.map((option,index)=><button key={option} type="button" aria-pressed={selected===index}
      onClick={()=>onChange(index)}>{option}</button>)}
  </div>;
}

function MotionStudy() {
  const [shutter,setShutter]=useState(1),[paused,setPaused]=useState(false);
  return <>
    <div className="motion-study" data-paused={paused} aria-label="A car moving across the frame">
      <div className="motion-car" style={{'--smear':[15,7,0][shutter]+'px'}}><i/><i/></div>
    </div>
    <div className="practice-controls">
      <Choices label="Shutter speed" options={['1/60 s','1/125 s','1/500 s']} selected={shutter} onChange={setShutter}/>
      <button type="button" className="practice-pause" onClick={()=>setPaused(value=>!value)}>{paused?'Play motion':'Pause motion'}</button>
    </div>
  </>;
}

function EyelineStudy() {
  const [position,setPosition]=useState(0);
  const options=['Same side','On axis','Across axis'];
  const directions=['A faces right · B faces left','A faces right · B looks into the lens','A and B both face right'];
  return <>
    <div className="eyeline-study" role="img" aria-label={'Camera diagram. Reverse is '+options[position].toLowerCase()+'. '+directions[position]}>
      <div className="eyeline-axis"/>
      <span className="eyeline-actor actor-a">A →</span><span className="eyeline-actor actor-b">← B</span>
      <span className="eyeline-camera camera-a">Camera A</span>
      <span className="eyeline-camera camera-b" style={{top:[77,50,24][position]+'%'}}>Camera B</span>
    </div>
    <div className="practice-controls">
      <Choices label="Reverse camera" options={options} selected={position} onChange={setPosition}/>
      <p role="status">{directions[position]}</p>
    </div>
  </>;
}

function LightingStudy() {
  const [side,setSide]=useState(1);
  const options=['Key left','Key center','Key right'];
  return <>
    <div className="lighting-study" role="img" aria-label={'Lamp and cast shadow with '+options[side].toLowerCase()}>
      <div className="study-lamp" style={{left:[23,50,77][side]+'%'}}/>
      <div className="study-shadow" style={{transform:'rotate('+[-44,0,44][side]+'deg)'}}/>
      <div className="study-subject"/>
    </div>
    <div className="practice-controls"><Choices label="Key light position" options={options} selected={side} onChange={setSide}/></div>
  </>;
}

function WaveformStudy() {
  const frames=['radio-silence','contact-sheet'];
  const [frame,setFrame]=useState(0),[lift,setLift]=useState(0);
  const preview=useRef(null),waveform=useRef(null);

  useEffect(()=>{
    const image=new Image();
    image.onload=()=>{
      const canvas=preview.current,graph=waveform.current;
      const context=canvas.getContext('2d',{willReadFrequently:true});
      const scope=graph.getContext('2d');
      const {width,height}=canvas;
      const scale=Math.max(width/image.width,height/image.height);
      const w=image.width*scale,h=image.height*scale;
      context.drawImage(image,(width-w)/2,(height-h)/2,w,h);
      const pixels=context.getImageData(0,0,width,height);
      scope.clearRect(0,0,graph.width,graph.height);
      scope.fillStyle='#96ffc429';
      for(let y=0;y<height;y++){
        for(let x=0;x<width;x++){
          const offset=(y*width+x)*4;
          for(let channel=0;channel<3;channel++){
            const value=pixels.data[offset+channel];
            pixels.data[offset+channel]=value+lift*(1-value/255);
          }
          const luminance=(.2126*pixels.data[offset]+.7152*pixels.data[offset+1]+.0722*pixels.data[offset+2])/255;
          scope.fillRect(x,(1-luminance)*(graph.height-1),1,1);
        }
      }
      context.putImageData(pixels,0,0);
    };
    image.src=art(frames[frame]);
    return ()=>{image.onload=null;};
  },[frame,lift]);

  return <>
    <div className="waveform-study">
      <figure><canvas ref={preview} width={240} height={135} role="img" aria-label={'Graded frame '+(frame?'B':'A')}/><figcaption>Frame {frame?'B':'A'}</figcaption></figure>
      <figure><canvas ref={waveform} width={240} height={135} role="img" aria-label="Luminance waveform, black at the bottom and white at the top"/><figcaption>Luminance waveform</figcaption></figure>
    </div>
    <div className="practice-controls">
      <Choices label="Source frame" options={['Frame A','Frame B']} selected={frame} onChange={setFrame}/>
      <div className="lift-control">
        <label htmlFor="workshop-lift">Shadow lift</label>
        <input id="workshop-lift" type="range" min="-35" max="45" value={lift} onChange={event=>setLift(Number(event.target.value))}/>
        <span aria-hidden="true">{lift}</span>
      </div>
    </div>
  </>;
}

const studies={
  'camera-simulator': MotionStudy,
  '3d-director-desk': EyelineStudy,
  'shadow-lamp-lab': LightingStudy,
  'openrv-web': WaveformStudy,
};

export function Practice({unit}) {
  const Study=studies[unit.id];
  return <section className="practice-lab" aria-label={unit.title}><header><strong>{unit.title}</strong></header><Study/></section>;
}
