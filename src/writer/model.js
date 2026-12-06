import {archivedDocuments} from '../community/archive';
import {revisionStore} from '../revisionStore';
import {scenes} from '../studio/data';
export const types = ['Action','Character','Dialogue','Parenthetical','Transition','Shot'];
export const block = (type='Action', text='') => ({id:crypto.randomUUID(),type,text});
export function scene(heading='INT. NEW LOCATION - DAY') {
  return {id:crypto.randomUUID(),heading,act:1,summary:'',notes:'',blocks:[block()]};
}
export function draft(sample=false) {
  return {id:sample?'last-monsoon':crypto.randomUUID(),title:sample?'The Last Monsoon':'Untitled screenplay',author:sample?'Anika Sen':'',paper:'Letter',
    scenes:sample?scenes.map((s,i)=>({...scene(),id:s.id,act:i+1,heading:s.slug+' '+s.title.toUpperCase()+' - '+s.time.toUpperCase(),blocks:s.lines.map(t=>block('Action',t))})):[scene()]};
}
const writerStore=revisionStore('manik-writing','scripts');
export const save=writerStore.save;
export async function documents(){const saved=await writerStore.documents();const ids=new Set(saved.map(r=>r.id));return [...saved,...archivedDocuments().filter(r=>!ids.has(r.id))];}
export function download(doc,format) {
  const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
  const paragraph=(type,text)=>'<Paragraph Type="'+type+'"><Text>'+esc(text)+'</Text></Paragraph>';
  const fdx=format==='fdx';
  const text=fdx?'<?xml version="1.0" encoding="UTF-8"?><FinalDraft DocumentType="Script" Template="No" Version="1"><Content>'+doc.scenes.map(s=>paragraph('Scene Heading',s.heading)+s.blocks.map(b=>paragraph(b.type,b.text)).join('')).join('')+'</Content></FinalDraft>':
    ['Title: '+doc.title,'Author: '+doc.author,'',...doc.scenes.flatMap(s=>['.'+s.heading,'',...s.blocks.flatMap(b=>{
      if(b.type==='Character')return ['@'+b.text];
      if(b.type==='Parenthetical')return [b.text];
      return [(b.type==='Transition'?'>':b.type==='Action'?'!':'')+b.text,''];
    })])].join('\n');
  const url=URL.createObjectURL(new Blob([text],{type:fdx?'application/xml':'text/plain;charset=utf-8'}));
  const a=document.createElement('a');a.href=url;a.download=(doc.title||'Screenplay')+'.'+format;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}

export function importFDX(text, filename) {
  const xml=new DOMParser().parseFromString(text,'application/xml');
  if(xml.querySelector('parsererror')||xml.documentElement.tagName!=='FinalDraft')throw Error('Choose a valid Final Draft XML file.');
  const d=draft();d.title=filename.replace(/\.fdx$/i,'');d.scenes=[];
  let s,unsupported=0;
  for(const p of xml.querySelectorAll('FinalDraft > Content > Paragraph')){
    const type=p.getAttribute('Type');
    const value=Array.from(p.querySelectorAll('Text'),n=>n.textContent).join('');
    if(type==='Scene Heading'){
      s=scene(value);s.blocks=[];d.scenes.push(s);continue;
    }
    if(!s){s=scene('OPENING');s.blocks=[];d.scenes.push(s);}
    if(!types.includes(type))unsupported++;
    s.blocks.push(block(types.includes(type)?type:'Action',value));
  }
  if(!d.scenes.length)throw Error('This file contains no screenplay paragraphs.');
  for(const s of d.scenes)if(!s.blocks.length)s.blocks.push(block());
  return {doc:d,unsupported};
}
