import test from 'node:test';
import assert from 'node:assert/strict';
import {templates,assets,makeSet,validateSet,suggest} from '../src/setdesign/catalog.js';
import {buildObject,dispose} from '../src/setdesign/geometry.js';
import {generateSet,validateProposal} from '../server/set-ai.js';
test('all templates validate and every catalogue object builds finite geometry',()=>{assert.equal(templates.length,16);assert.equal(assets.length,38);for(const t of templates)validateSet(makeSet(t.id));for(const a of assets){const d=makeSet('blank');const o={id:'x',type:a.id,position:[0,0,0],rotation:[0,0,0],scale:[1,1,1],color:a.color,visible:true,intensity:35};const group=buildObject(o);assert.ok(group.children.length);group.traverse(n=>{if(n.geometry){n.geometry.computeBoundingBox();assert.ok(Number.isFinite(n.geometry.boundingBox.max.x))}});dispose(group)}});
test('imports reject invalid transforms, unknown assets and oversized scenes',()=>{for(const mutate of [d=>d.objects[0].position[0]=Infinity,d=>d.objects[0].type='script',d=>d.camera.lens=0,d=>d.objects.push(d.objects[0]),d=>d.room.width=400]){const d=makeSet();mutate(d);assert.throws(()=>validateSet(d))}});
test('offline brief changes location and lighting without mutating a set',()=>{const p=suggest('A hospital ward at night','noir');assert.equal(p.template,'hospital');assert.equal(p.night,true);validateProposal(p);assert.equal(suggest('A forest clearing in daylight').template,'forest')});

test('Gemini gets the supported structured-output schema and only returns validated proposals', async t => {
  const previous = process.env.GEMINI_API_KEY;
  process.env.GEMINI_API_KEY = 'test-only';
  t.after(() => {
    if (previous === undefined) delete process.env.GEMINI_API_KEY;
    else process.env.GEMINI_API_KEY = previous;
  });
  const input = {brief: 'A railway platform at night', mood: 'warm'};
  const proposal = suggest(input.brief, input.mood);
  const reply = value => ({ok: true, json: async () => ({candidates: [{content: {parts: [
    {text: 'A private reasoning part', thought: true}, {text: JSON.stringify(value)},
  ]}}]})});

  const result = await generateSet(input, async (url, options) => {
    assert.match(url, /^https:\/\/generativelanguage\.googleapis\.com\/v1beta\/models\/gemini-.+:generateContent$/);
    assert.equal(options.headers['x-goog-api-key'], 'test-only');
    const body = JSON.parse(options.body);
    const config = body.generationConfig;
    assert.equal(config.responseMimeType, 'application/json');
    assert.equal(config.responseJsonSchema.properties.lens.minimum, 12);
    assert.equal(config.responseJsonSchema.properties.lens.maximum, 200);
    assert.equal(config.responseJsonSchema.properties.palette.minItems, 3);
    assert.ok(JSON.parse(body.contents[0].parts[0].text).availableAssets.includes('lamp'));
    return reply(proposal);
  });
  assert.equal(result.template, 'station');
  assert.equal(result.engine, 'Gemini');
  const shorthand = await generateSet(input, async () => reply({...proposal, palette: ['abc', ' #234567 ', 'C0FFEE']}));
  assert.deepEqual(shorthand.palette, ['#aabbcc', '#234567', '#C0FFEE']);
  const missingPalette = await generateSet(input, async () => reply({...proposal, palette: ['blue']}));
  assert.deepEqual(missingPalette.palette, proposal.palette);
  await assert.rejects(generateSet(input, async () => reply({...proposal, lens: 250})), /invalid focal length/);
  await assert.rejects(generateSet(input, async () => reply({...proposal, additions: ['invented-asset']})), /invalid asset selection/);
  await assert.rejects(generateSet({...input, brief: '   '}, async () => assert.fail('Unexpected provider call')), {status: 400});
  await assert.rejects(generateSet(input, async () => ({
    ok: false, status: 429, json: async () => ({error: {message: 'private provider body'}}),
  })), {status: 429, message: /Gemini’s project quota/});
});
