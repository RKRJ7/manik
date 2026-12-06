import {revisionStore} from '../revisionStore';
import {scenes} from '../studio/data';
export const store=revisionStore('manik-production','plans');
export const uid=()=>crypto.randomUUID();
export const presets={
  'Establishing wide':{frame:'Wide',lens:'28 mm',move:'Slow push-in'},
  'Medium profile':{frame:'Medium',lens:'50 mm',move:'Locked off'},
  'Detail insert':{frame:'Close-up',lens:'85 mm',move:'Static'}
};
export function sourceText(s){return JSON.stringify([s.heading,...s.blocks.map(b=>[b.type,b.text])]);}
export function project(doc,revision){
  const plan={id:doc.id,revision:0,scenes:{},shots:[],panels:[],elements:[],people:[],locations:[],days:[],sheets:[],takes:[],post:[],files:[],notes:[],activity:[]};
  for(const s of doc.scenes){
    const sample=doc.id==='last-monsoon'&&scenes.find(x=>x.id===s.id);
    plan.scenes[s.id]=sample?{source:JSON.stringify([sample.slug+' '+sample.title.toUpperCase()+' - '+sample.time.toUpperCase(),...sample.lines.map(t=>['Action',t])]),revision:0}:{source:sourceText(s),revision};
    for(const [i,shot] of (sample?.shots||[]).entries()){
      plan.shots.push({...shot,scene:s.id,status:'Planned',angle:'Eye level'});
      if(s.id==='platform')plan.panels.push({id:uid(),scene:s.id,shot:shot.id,title:shot.title,notes:shot.action,frameIndex:i});
    }
  }
  return plan;
}
export const forms={
  shots:[['title','Shot name'],['frame','Framing'],['angle','Angle'],['lens','Lens'],['move','Movement'],['action','Action & lighting','long'],['status','Status',['Planned','Ready','Captured']]],
  panels:[['title','Panel title'],['shot','Linked shot','shots'],['notes','Action & continuity','long'],['image','Reference image','image']],
  elements:[['title','Element'],['category','Category',['Cast','Prop','Set dressing','Wardrobe','Makeup','Vehicle','Equipment','Sound','VFX','Other']],['person','Assigned person','people'],['owner','Department'],['notes','Preparation notes','long']],
  people:[['title','Name'],['role','Role or character'],['department','Department'],['notes','Availability','long']],
  locations:[['title','Location name'],['address','Address'],['notes','Access & permit notes','long']],
  days:[['title','Shoot day'],['date','Date','date'],['time','Call time','time'],['location','Location','locations'],['crew','Crew call','people'],['status','Day status',['Planned','Shooting','Wrapped']],['notes','Instructions','long']],
  takes:[['title','Take label'],['shot','Shot','shots'],['day','Shoot day','days'],['result','Result',['Print','Hold','Retake']],['notes','Continuity & report','long']],
  post:[['title','Deliverable'],['owner','Owner'],['date','Due date','date'],['status','Review status',['Planned','In progress','In review','Approved','Delivered']],['notes','Delivery notes','long']],
  files:[['title','File name'],['asset','Attachment','file']],
  notes:[['title','Comment','long']]
};
export const labels={shots:'Shot plan',panels:'Storyboard',elements:'Breakdown',people:'Cast & crew',locations:'Locations',days:'Schedule',sheets:'Call sheets',takes:'Takes',post:'Post-production',files:'Files',notes:'Comments',activity:'Activity'};
export const projectWide=new Set(['people','locations','sheets','activity']);
