const crew=[
 ['Anika Sen','Director','Direction','Blocks platform crossings with the actors before the evening unit call.'],
 ['Kabir Menon','Director of photography','Camera','Owns the night exposure tests and the 28 / 50 / 85 mm lens package.'],
 ['Leena Joseph','Production designer','Art','Matches the blue paint on the footbridge to the bench in the waiting room.'],
 ['Mukul Dhar','First assistant director','Direction','Coordinates background crossings between station announcements.'],
 ['Tara Sanyal','Leela','Cast','Available for all night interiors and dawn inserts.'],
 ['Pratik Roy','Focus puller','Camera','Measured the near mark from the carriage window.'],
 ['Naseem Patel','Costume supervisor','Wardrobe','Maintains dry and rain-treated duplicates of the marigold sari.'],
 ['Aparna Dey','Script supervisor','Continuity','Logs the watch hands, damp sleeve and suitcase latch across coverage.'],
 ['Harish Sethi','Location manager','Locations','Schedules platform access with the station liaison.'],
 ['Isha Kulkarni','Gaffer','Lighting','Tests the overhead practicals for flicker before first setup.'],
 ['Vivaan Ghosh','Sound recordist','Sound','Captures isolated whistles and room tone after the last departure.'],
 ['Rafiq Wani','Key grip','Grip','Stages the short slider beyond the yellow platform line.'],
 ['Mrinal Rao','Editor','Editorial','Builds a quiet cut around the silence after the horn.'],
 ['Pihu Thomas','Colourist','Finishing','Matches wet stone across tungsten and dawn coverage.'],
 ['Malini Bose','Property master','Art','Carries two brass watches with matching scratched cases.'],
 ['Arun Bedi','Unit production manager','Production','Maintains crew calls, transport and daily reports.']
];
const units=[
 ['platform','North platform','Old Delhi station set · Track 2','Wet-down after camera protection is installed. Keep rain off the brass watch.','20:00','train whistle','1A','Amber platform practical','Lighting','Isha Kulkarni','Match the reflected lamp beside the carriage door.'],
 ['waiting-room','Waiting room B','Station annex · West corridor','Record fluorescent hum separately. Clear the benches before the insert.','18:30','ceiling fan loop','2A','Folded timetable','Prop','Malini Bose','Circle the morning service in blue ink on both paper doubles.'],
 ['footbridge','East footbridge','Station set · East stairway','Reserve the landing for the dawn wide. Keep crew shadows behind camera.','05:10','dawn rail ambience','3A','Blue rail touch-up','Set dressing','Leena Joseph','Leave the hand-worn patch on the third upright visible.']
];
export function seedProduction(plan){
 if(plan.id!=='last-monsoon'||plan.historyEdition)return plan;
 const seed={people:crew.map(([title,role,department,notes],i)=>({id:'crew-'+i,title,role,department,notes})),locations:[],elements:[],days:[],takes:[],post:[],notes:[],sheets:[],activity:[],files:[]};
 for(const [i,[scene,title,address,notes,time,sound,shot,prop,category,lead,continuity]] of units.entries()){
 if(!plan.scenes[scene])continue;
 const date='2026-11-'+(14+i),location='loc-'+i,day='call-'+i,person=seed.people.find(p=>p.title===lead);
 seed.locations.push({id:location,title,address,notes});
 seed.days.push({id:day,scene,title:'Camera test · '+title,date,time,location,crew:'crew-1',status:'Wrapped',notes});
 seed.sheets.push({id:'sheet-'+i,scene,title:'Camera test · '+title,date,time,location:title,crew:'Kabir Menon',notes,day,heading:title,sourceRevision:0,version:1});
 seed.elements.push({id:'el-'+i,scene,title:prop,category,person:person.id,owner:person.department,notes:continuity},{id:'audio-'+i,scene,title:sound,category:'Sound',person:'crew-10',owner:'Sound',notes:'Capture a clean 60-second bed after the final camera test.'});
 seed.notes.push({id:'note-'+i,scene,title:lead+' · '+continuity});
 for(const [j,result] of ['Retake','Hold','Print'].entries())seed.takes.push({id:'test-'+i+'-'+j,scene,day,shot,title:'Camera test '+shot+' / '+(j+1),result,notes:[notes,'Action holds. Compare against the tighter coverage.',continuity][j]});
 seed.post.push({id:'grade-'+i,scene,title:title+' · test grade',owner:'Pihu Thomas',date:'2026-11-22',status:'Approved',notes:'Reference still approved for the shooting lookbook.'},{id:'sound-'+i,scene,title:sound+' · clean bed',owner:'Vivaan Ghosh',date:'2026-12-09',status:'In review',notes:'Audition the noise floor against the dialogue stem.'});
 seed.files.push({id:'memo-'+i,scene,title:'Camera test memo · '+title,asset:{name:scene+'-memo.txt',data:'data:text/plain;charset=utf-8,'+encodeURIComponent([date,title,address,notes,continuity].join('\n'))}});
 for(const [k,what] of ['Harish Sethi confirmed access','Mukul Dhar issued the unit call','Kabir Menon wrapped the lens test','Aparna Dey logged the continuity reference'].entries())seed.activity.push({id:'event-'+i+'-'+k,scene,at:date+'T'+(10+k)+':00:00+05:30',title:what+' · '+title});
 }
 const merged={...plan,historyEdition:1};
 for(const [key,values] of Object.entries(seed)){const ids=new Set(plan[key].map(v=>v.id));merged[key]=[...plan[key],...values.filter(v=>!ids.has(v.id))];}
 merged.activity.sort((a,b)=>b.at.localeCompare(a.at));return merged;
}
