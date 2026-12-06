import test from 'node:test';
import assert from 'node:assert/strict';
import {templates,assets,makeSet,validateSet,suggest} from '../src/setdesign/catalog.js';
import {buildObject,dispose} from '../src/setdesign/geometry.js';
import {generateSet,validateProposal} from '../server/set-ai.js';
test('all templates validate and every catalogue object builds finite geometry',()=>{assert.equal(templates.length,16);assert.equal(assets.length,38);for(const t of templates)validateSet(makeSet(t.id));for(const a of assets){const d=makeSet('blank');const o={id:'x',type:a.id,position:[0,0,0],rotation:[0,0,0],scale:[1,1,1],color:a.color,visible:true,intensity:35};const group=buildObject(o);assert.ok(group.children.length);group.traverse(n=>{if(n.geometry){n.geometry.computeBoundingBox();assert.ok(Number.isFinite(n.geometry.boundingBox.max.x))}});dispose(group)}});
test('imports reject invalid transforms, unknown assets and oversized scenes',()=>{for(const mutate of [d=>d.objects[0].position[0]=Infinity,d=>d.objects[0].type='script',d=>d.camera.lens=0,d=>d.objects.push(d.objects[0]),d=>d.room.width=400]){const d=makeSet();mutate(d);assert.throws(()=>validateSet(d))}});
test('offline brief changes location and lighting without mutating a set',()=>{const p=suggest('A hospital ward at night','noir');assert.equal(p.template,'hospital');assert.equal(p.night,true);validateProposal(p);assert.equal(suggest('A forest clearing in daylight').template,'forest')});
test('AI rejects invalid requests and malformed provider outputs',async()=>{await assert.rejects(generateSet({brief:'x',mood:'warm'}));assert.throws(()=>validateProposal({template:'unknown'}));const previous=process.env.OPENAI_API_KEY;process.env.OPENAI_API_KEY='test-only';try{const p=suggest('A railway platform at night');const result=await generateSet({brief:'A railway platform at night',mood:'warm'},async(url,options)=>{const payload=JSON.parse(options.body);assert.equal(payload.store,false);assert.equal(payload.text.format.type,'json_schema');return {ok:true,json:async()=>({output:[{content:[{type:'output_text',text:JSON.stringify(p)}]}]})}});assert.equal(result.template,'station')}finally{if(previous===undefined)delete process.env.OPENAI_API_KEY;else process.env.OPENAI_API_KEY=previous}});

test('Gemini handles a missing OpenAI key and exhausted provider quota',async()=>{
 const previous={openai:process.env.OPENAI_API_KEY,gemini:process.env.GEMINI_API_KEY};
 process.env.GEMINI_API_KEY='test-gemini';
 const brief='A hospital ward at night',mood='noir',proposal=suggest(brief,mood);
 try{
   for(const primary of [false,true]){
     if(primary)process.env.OPENAI_API_KEY='test';else delete process.env.OPENAI_API_KEY;
     const calls=[];
     const result=await generateSet({brief,mood},async(url,options)=>{
       calls.push(url);
       if(url.includes('api.openai.com'))return {ok:false,status:429,json:async()=>({error:{code:'insufficient_quota'}})};
       assert.equal(options.headers['x-goog-api-key'],'test-gemini');
       return {ok:true,json:async()=>({candidates:[{content:{parts:[{text:JSON.stringify(proposal)}]}}]})};
     });
     assert.equal(calls.length,primary?2:1);
     assert.equal(result.engine,'Gemini');
   }
 }finally{
   for(const [key,value] of [['OPENAI_API_KEY',previous.openai],['GEMINI_API_KEY',previous.gemini]]){
     if(value===undefined)delete process.env[key];else process.env[key]=value;
   }
 }
});
