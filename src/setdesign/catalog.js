// Original procedural assets. All dimensions are metres.
export const assets=[
 ['curtain','Curtain flat','Dressing','#7b4456'],['wall','Wall flat','Architecture','#aaa49b'],['door','Door frame','Architecture','#77624c'],['window','Window frame','Architecture','#83b1b5'],['column','Column','Architecture','#c0b8a3'],['stairs','Stair unit','Architecture','#8b8983'],['platform','Raised platform','Architecture','#777773'],['arch','Archway','Architecture','#b2a28b'],['rail','Railing','Architecture','#5b6669'],
 ['chair','Wooden chair','Furniture','#99714c'],['table','Dining table','Furniture','#956a44'],['desk','Writing desk','Furniture','#785038'],['bench','Station bench','Furniture','#786244'],['sofa','Three-seat sofa','Furniture','#748879'],['bed','Single bed','Furniture','#cfbfb0'],['shelf','Bookcase','Furniture','#85664e'],['cabinet','Storage cabinet','Furniture','#749194'],['counter','Service counter','Furniture','#ae8965'],['stool','Bar stool','Furniture','#b07c51'],
 ['actor','Actor marker','Blocking','#dd9b7c'],['camera','Camera marker','Blocking','#8bb6cc'],['flag','Lighting flag','Lighting','#23262b'],['softbox','Softbox','Lighting','#eee7da'],['lamp','Practical lamp','Lighting','#e7bb70'],['spot','Spotlight','Lighting','#ffd0a0'],['tube','Fluorescent tube','Lighting','#d1f4e6'],
 ['plant','Potted plant','Dressing','#547957'],['tree','Tree','Dressing','#55734d'],['crate','Wooden crate','Dressing','#a97f50'],['barrel','Barrel','Dressing','#82705b'],['suitcase','Suitcase','Dressing','#8a4f35'],['rug','Rug','Dressing','#995559'],['screen','Projection screen','Dressing','#e9e5d8'],['sign','Signboard','Dressing','#3f7175'],['car','Vehicle block','Dressing','#6a8d9c'],['rock','Rock','Dressing','#92918b'],['books','Book stack','Dressing','#bb705b'],['monitor','Monitor','Dressing','#3c616a']
].map(([id,name,category,color])=>({id,name,category,color}));
export const palettes={warm:['#bca385','#956e50','#eab76c'],noir:['#56646e','#394d58','#a7c9db'],pastel:['#d6c3b7','#a2b7aa','#f1d3a3'],industrial:['#829092','#565e65','#c4dbe0']};
export function item(type,x=0,z=0,rotation=0){const a=assets.find(a=>a.id===type);return {id:crypto.randomUUID(),type,name:a.name,position:[x,0,z],rotation:[0,rotation,0],scale:[1,1,1],color:a.color,visible:true,locked:false,intensity:35};}
const layouts=[
 ['station','Monsoon platform','Exterior','An open platform with a canopy rhythm, benches and a clear walking axis.', [['platform',0,0],['column',-4,-3],['column',0,-3],['column',4,-3],['bench',-3,-2],['bench',3,-2],['sign',0,-3.5],['suitcase',1,1],['actor',0,1],['lamp',-4,1]]],
 ['living','Family living room','Interior','Layer foreground furniture, performers and a practical-lit background.',[['wall',0,-4],['window',-2,-3.8],['sofa',0,-2],['table',0,.1],['chair',3,0, -90],['rug',0,0],['shelf',3,-3],['plant',-3,-2],['lamp',-2,-1],['actor',1,1]]],
 ['cafe','Corner café','Interior','A counter, window-side seating and room for a tracking approach.',[['wall',0,-4],['window',-2,-3.8],['counter',2,-2],['table',-2,0],['chair',-2,1,180],['chair',-2,-1],['stool',2,0],['plant',-4,-3],['lamp',0,-3]]],
 ['office','Detective office','Interior','A desk-led composition with layered shelves and a motivated task light.',[['wall',0,-4],['window',-2,-3.8],['desk',0,-1],['chair',0,-2],['chair',0,1,180],['shelf',3,-3],['cabinet',-3,-2],['lamp',2,-1],['books',1,0]]],
 ['bedroom','Quiet bedroom','Interior','Intimate staging with negative space at the foot of the bed.',[['wall',0,-4],['bed',-1,-1],['window',2,-3.8],['cabinet',3,-2],['chair',-3,1],['lamp',1,-1],['rug',0,1]]],
 ['classroom','School classroom','Interior','A board-facing arrangement with clear aisles for coverage.',[['wall',0,-4],['screen',0,-3.7],['desk',-2,-1],['desk',2,-1],['desk',-2,2],['desk',2,2],['chair',-2,0],['chair',2,0],['chair',-2,3],['chair',2,3],['actor',0,-2]]],
 ['hospital','Hospital ward','Interior','Two beds, a central working aisle and cool practical fixtures.',[['wall',0,-4],['bed',-2,-1],['bed',2,-1],['cabinet',0,-3],['monitor',-3,-2],['chair',3,1],['tube',0,-2],['actor',0,0]]],
 ['warehouse','Warehouse encounter','Interior','Repeated crates build depth and break up sightlines.',[['wall',0,-5],['column',-4,-3],['column',4,-3],['crate',-3,-1],['crate',3,1],['barrel',-2,2],['stairs',3,-3],['actor',0,-1],['spot',-3,3]]],
 ['street','Old city lane','Exterior','Opposing façades, a doorway and street dressing for a night encounter.',[['wall',-4,0,90],['wall',4,0,90],['door',-3.8,-1,90],['window',3.8,0,90],['sign',3,-2],['crate',-3,2],['lamp',-3,-3],['actor',0,1],['car',1,-4]]],
 ['rooftop','Rooftop at dusk','Exterior','Low parapets and isolated figures against an open horizon.',[['rail',0,-4],['rail',-4,0,90],['bench',-2,-2],['plant',3,-3],['actor',1,-1],['lamp',-3,1]]],
 ['forest','Forest clearing','Exterior','Staggered trees create depth for a two-person scene.',[['tree',-4,-4],['tree',0,-5],['tree',4,-3],['tree',-4,2],['tree',4,2],['rock',-2,-1],['plant',3,-1],['actor',0,0],['actor',2,-2]]],
 ['stage','Black-box stage','Stage','A flexible stage with flags, a screen and two controllable sources.',[['platform',0,0],['screen',0,-4],['flag',-4,0],['flag',4,0],['softbox',-3,2],['spot',3,1],['actor',0,0],['camera',0,5]]],
 ['interrogation','Interview room','Interior','A spare table, two opposing seats and an overhead practical.',[['wall',0,-4],['table',0,0],['chair',0,-1.2],['chair',0,1.2,180],['tube',0,0],['door',3,-3.8]]],
 ['cinema','Single-screen cinema','Interior','Rows of seating, a screen and a rear projection position.',[['screen',0,-4],['bench',-2,-1],['bench',2,-1],['bench',-2,1],['bench',2,1],['bench',-2,3],['bench',2,3],['camera',0,4]]],
 ['courtyard','Courtyard house','Exterior','An arch, veranda columns and a central gathering space.',[['arch',0,-4],['column',-4,-3],['column',4,-3],['bench',-3,0,90],['plant',3,-2],['tree',3,2],['table',0,0],['actor',0,2]]],
 ['blank','Empty soundstage','Stage','Start with an empty floor and build your own set.',[]]
];
export const templates=layouts.map(([id,name,category,description,layout])=>({id,name,category,description,layout}));
export function makeSet(template='station',script='last-monsoon',scene='platform'){
 const t=templates.find(t=>t.id===template)||templates[0];
 return {version:1,id:crypto.randomUUID(),name:t.name,script,scene,template:t.id,objects:t.layout.map(([type,x,z,r])=>item(type,x,z,r)),room:{width:14,depth:14,color:'#6c6861'},environment:{background:'#242c36',ambient:.8,sun:2},camera:{position:[8,6,10],target:[0,1,0],lens:35,aspect:2.39},notes:'',shots:[]};
}
export function validateSet(d){
 const number=(n,a,b)=>typeof n==='number'&&Number.isFinite(n)&&n>=a&&n<=b;
 const vector=(v,a,b)=>Array.isArray(v)&&v.length===3&&v.every(n=>number(n,a,b));
 const color=c=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c);
 if(!d||typeof d.notes!=='string'||d.notes.length>10000||typeof d.script!=='string'||typeof d.scene!=='string'||d.version!==1||typeof d.name!=='string'||d.name.length>200||!Array.isArray(d.objects)||d.objects.length>150)throw Error('Invalid set file (maximum 150 objects).');
 const ids=new Set();
 for(const o of d.objects){if(typeof o.visible!=='boolean'||typeof o.locked!=='boolean'||!assets.some(a=>a.id===o.type)||typeof o.id!=='string'||ids.has(o.id)||typeof o.name!=='string'||o.name.length>200||!vector(o.position,-100,100)||!vector(o.rotation,-360,360)||!vector(o.scale,.05,20)||!color(o.color)||!number(o.intensity,0,300))throw Error('Invalid object settings.');ids.add(o.id)}
 if(!d.room||!number(d.room.width,4,40)||!number(d.room.depth,4,40)||!color(d.room.color)||!d.environment||!color(d.environment.background)||!number(d.environment.ambient,0,3)||!number(d.environment.sun,0,8)||!d.camera||!vector(d.camera.position,-100,100)||!vector(d.camera.target,-100,100)||!number(d.camera.lens,12,200)||!number(d.camera.aspect,1,3)||!Array.isArray(d.shots)||d.shots.length>50)throw Error('Invalid room or camera.');
 for(const shot of d.shots){if(typeof shot.name!=='string'||!shot.camera||!vector(shot.camera.position,-100,100)||!vector(shot.camera.target,-100,100)||!number(shot.camera.lens,12,200)||!number(shot.camera.aspect,1,3))throw Error('Invalid saved camera.');}
 return d;
}
export function suggest(brief,mood='warm'){
 const words=brief.toLowerCase();const matches=[['station',/train|platform|rail/],['cafe',/cafe|café|coffee/],['hospital',/hospital|ward|doctor/],['classroom',/school|classroom/],['street',/street|alley|lane/],['forest',/forest|tree|woods/],['office',/office|detective/],['bedroom',/bedroom|sleep/],['warehouse',/warehouse|crate/],['rooftop',/roof/],['cinema',/cinema|theatre/],['interrogation',/interrogat|interview/],['courtyard',/courtyard/]];
 const template=matches.find(([,r])=>r.test(words))?.[0]||'living';
 const night=/night|noir|dark|mystery/.test(words),palette=palettes[mood]||palettes.warm;
 return {template,palette,summary:`Start from ${templates.find(t=>t.id===template).name.toLowerCase()}. ${night?'Build pools of practical light and preserve a darker background.':'Keep a broad key source and readable separation between foreground and background.'}`,notes:['Leave an unobstructed 1.2 m working aisle; confirm actual crew clearance on location.','Place the main performer off-centre and stage the second plane behind the eyeline.','Shoot a wide master before moving the camera to the same side of the action axis.'],additions:night?['lamp','flag']:['softbox','plant'],lens:night?50:35,night};
}
