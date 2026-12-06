import * as T from 'three';
export function buildObject(o){
 const g=new T.Group(),base=o.color,metal='#343e46',white='#e7e3da';
 const material=c=>new T.MeshStandardMaterial({color:c,roughness:.72,metalness:c===metal?.45:0});
 function mesh(geo,p,c=base){const m=new T.Mesh(geo,material(c));m.position.set(...p);m.castShadow=true;m.receiveShadow=true;g.add(m);return m}
 const box=(w,h,d,x=0,y=h/2,z=0,c=base)=>mesh(new T.BoxGeometry(w,h,d),[x,y,z],c);
 const cyl=(r,h,x=0,y=h/2,z=0,c=base)=>mesh(new T.CylinderGeometry(r,r,h,16),[x,y,z],c);
 const ball=(r,x,y,z,c=base)=>mesh(new T.SphereGeometry(r,16,12),[x,y,z],c);
 const legs=(w,d,h)=>{for(const x of [-w/2,w/2])for(const z of [-d/2,d/2])box(.07,h,.07,x,h/2,z,metal)};
 const light=(y,power=o.intensity)=>{const l=new T.PointLight(base,power,12,2);l.position.set(0,y,0);g.add(l)};
 switch(o.type){
 case 'curtain':for(let i=0;i<16;i++)box(.14,2.7,.1,-1.2+i*.16,1.35,i%2*.08);box(2.7,.06,.06,0,2.75,0,metal);break;
 case 'wall':box(8,3,.16);break;
 case 'door':box(.15,2.5,.25,-.7);box(.15,2.5,.25,.7);box(1.55,.15,.25,0,2.5);break;
 case 'window':box(2,.1,.15,0,1);box(2,.1,.15,0,2.5);for(const x of [-1,0,1])box(.08,1.6,.15,x,1.75);break;
 case 'column':cyl(.2,3);box(.65,.15,.65);box(.65,.15,.65,0,3);break;
 case 'stairs':for(let i=0;i<6;i++)box(1.4,(i+1)*.22,.4,0,(i+1)*.11,i*.4);break;
 case 'platform':box(9,.2,5,0,-.1);break;
 case 'arch':box(.4,2,.4,-1.2);box(.4,2,.4,1.2);const arc=mesh(new T.TorusGeometry(1.2,.2,10,24,Math.PI),[0,2,0]);break;
 case 'rail':for(let i=0;i<9;i++)box(.05,1.1,.05,-2+i*.5);box(4.2,.07,.07,0,1.1);break;
 case 'chair':box(.55,.1,.55,0,.5);box(.55,.6,.08,0,.85,-.25);legs(.43,.43,.5);break;
 case 'table':box(1.8,.12,1,0,.78);legs(1.6,.8,.75);break;
 case 'desk':box(1.6,.1,.8,0,.78);box(.4,.7,.7,-.55,.35);legs(1.4,.6,.75);break;
 case 'bench':box(2.4,.1,.55,0,.5);box(2.4,.55,.08,0,.8,-.25);legs(2,.4,.5);break;
 case 'sofa':box(2.4,.35,.85,0,.4);box(2.4,.6,.2,0,.85,-.4);box(.2,.6,1,-1.2,.6);box(.2,.6,1,1.2,.6);for(let x=-.75;x<1;x+=.75)box(.7,.12,.65,x,.64,0,white);break;
 case 'bed':box(1.2,.3,2.2,0,.25);box(1.15,.18,2.1,0,.48,0,white);box(1.2,.9,.1,0,.45,-1.1);box(.8,.12,.4,0,.62,-.7,white);break;
 case 'shelf':box(.1,2,.45,-.7);box(.1,2,.45,.7);for(let i=0;i<5;i++)box(1.5,.06,.45,0,.1+i*.45);for(let i=0;i<8;i++)box(.1,.3,.3,-.55+i*.15,.72,0,i%2?white:base);break;
 case 'cabinet':box(1.2,1.8,.55);box(.03,.15,.04,-.1,.95,.3,metal);box(.03,.15,.04,.1,.95,.3,metal);break;
 case 'counter':box(2.5,1,.7);box(2.7,.08,.9,0,1.04,0,white);break;
 case 'stool':cyl(.3,.08,0,.8);legs(.3,.3,.8);break;
 case 'actor':cyl(.18,.6,0,1.1);ball(.15,0,1.58,0);for(const x of [-.12,.12])cyl(.07,.8,x,.4);for(const x of [-.27,.27])cyl(.06,.6,x,1.05);box(.05,.05,.14,0,1.58,.14,white);break;
 case 'camera':box(.4,.25,.3,0,1.4,0,metal);const lens=cyl(.1,.2,0,1.4,-.25);lens.rotation.x=Math.PI/2;legs(.55,.45,1.3);break;
 case 'flag':box(1.2,1.3,.05,0,1.7);cyl(.03,1);box(.7,.03,.5);break;
 case 'softbox':box(.9,.65,.12,0,2.2,0,white);cyl(.03,2);box(.7,.03,.5);light(2.2);break;
 case 'lamp':cyl(.03,1.7,0,.85,0,metal);cyl(.22,.06,0,.03,0,metal);mesh(new T.ConeGeometry(.35,.45,20,1,true),[0,1.8,0]);light(1.65);break;
 case 'spot':cyl(.03,2);box(.65,.03,.5);box(.3,.3,.4,0,2);light(2);break;
 case 'tube':box(1.8,.08,.12,0,2.8,0,white);light(2.7);break;
 case 'plant':cyl(.22,.4,0,.2,0,'#a77e60');for(let i=0;i<5;i++)ball(.22,Math.sin(i*2)*.18,.5+i*.1,Math.cos(i*2)*.18);break;
 case 'tree':cyl(.16,2,0,1,0,'#76614e');ball(1,0,2.4,0);ball(.7,.5,3,0);break;
 case 'crate':box(.8,.8,.8);for(const x of [-.32,.32])box(.1,.85,.85,x,.4,0,'#c0a57e');break;
 case 'barrel':cyl(.35,1);for(const y of [.2,.8])cyl(.36,.06,0,y,0,metal);break;
 case 'suitcase':box(.65,.45,.22);box(.2,.05,.05,0,.49,0,metal);break;
 case 'rug':box(3,.02,2,0,.015);break;
 case 'screen':box(4,2.3,.08,0,1.7);box(4.1,.08,.12,0,2.9,0,metal);break;
 case 'sign':box(1.8,.65,.12,0,2);cyl(.04,1.8,0,.9,0,metal);break;
 case 'car':box(1.8,.6,3.8,0,.65);box(1.5,.6,1.8,0,1.25,0);for(const x of [-.9,.9])for(const z of [-1.2,1.2]){const w=cyl(.35,.18,x,.4,z,metal);w.rotation.z=Math.PI/2}break;
 case 'rock':mesh(new T.DodecahedronGeometry(.6,0),[0,.4,0]);break;
 case 'books':for(let i=0;i<4;i++)box(.4,.08,.3,i%2*.04,.04+i*.08,0,i%2?white:base);break;
 case 'monitor':box(.7,.45,.08,0,1.3);cyl(.03,1);box(.4,.04,.3);box(.6,.35,.02,0,1.3,.05,'#182a38');break;
 }
 g.position.fromArray(o.position);g.rotation.set(...o.rotation.map(v=>T.MathUtils.degToRad(v)));g.scale.fromArray(o.scale);g.visible=o.visible;g.userData.id=o.id;g.traverse(n=>{n.userData.id=o.id});return g;
}
export function dispose(root){root.traverse(n=>{n.geometry?.dispose();if(n.material){for(const m of Array.isArray(n.material)?n.material:[n.material])m.dispose()}})}
