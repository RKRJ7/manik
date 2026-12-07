import {assets, palettes, templates} from '../src/setdesign/catalog.js';

const templatesById = new Set(templates.map(template => template.id));
const assetsById = new Set(assets.map(asset => asset.id));
const limits = {summary: 2000, notes: 8, note: 999, additions: 10, minLens: 12, maxLens: 200};
const defaultModel = 'gemini-3.5-flash-lite';
const problem = (status, message) => Object.assign(new Error(message), {status});

const properties = {
  template: {type: 'string', enum: [...templatesById], description: 'The ID of the best starting set.'},
  palette: {
    type: 'array', minItems: 3, maxItems: 3,
    items: {type: 'string', description: 'A six-digit hex colour starting with #, for example #503E2B.'},
  },
  summary: {type: 'string', description: 'Describe the layout in at most three sentences.'},
  notes: {type: 'array', items: {type: 'string'}, description: 'Three to five short staging, lighting or coverage notes.'},
  additions: {
    type: 'array', items: {type: 'string'},
    description: 'Zero to six optional additions. Each entry must be an exact asset ID from the supplied catalogue.',
  },
  lens: {type: 'number', minimum: limits.minLens, maximum: limits.maxLens, description: 'Focal length in millimetres.'},
  night: {type: 'boolean', description: 'Whether to use a night lighting setup.'},
};
const schema = {type: 'object', properties, required: Object.keys(properties), additionalProperties: false};

export function validateSetRequest(body) {
  if (typeof body?.brief !== 'string' || body.brief.trim().length < 10 || body.brief.length > 3000 ||
      typeof body.mood !== 'string' || !Object.hasOwn(palettes, body.mood)) {
    throw problem(400, 'Enter a brief of 10–3000 characters and a valid palette.');
  }
}

export function validateProposal(proposal) {
  const invalid = field => problem(502, 'Gemini returned an invalid '+field+'. Try refining your brief and generating again.');
  if (!proposal || !templatesById.has(proposal.template)) throw invalid('set template');
  if (!Array.isArray(proposal.palette) || proposal.palette.length !== 3 ||
      !proposal.palette.every(colour => typeof colour === 'string' && /^#[0-9a-f]{6}$/i.test(colour))) throw invalid('colour palette');
  if (typeof proposal.summary !== 'string' || !proposal.summary.trim() || proposal.summary.length > limits.summary) throw invalid('summary');
  if (!Array.isArray(proposal.notes) || proposal.notes.length > limits.notes ||
      !proposal.notes.every(note => typeof note === 'string' && note.length <= limits.note)) throw invalid('staging notes');
  if (!Array.isArray(proposal.additions) || proposal.additions.length > limits.additions ||
      !proposal.additions.every(id => assetsById.has(id))) throw invalid('asset selection');
  if (!Number.isFinite(proposal.lens) || proposal.lens < limits.minLens || proposal.lens > limits.maxLens) throw invalid('focal length');
  if (typeof proposal.night !== 'boolean') throw invalid('lighting setting');
  return proposal;
}

async function providerError(response, model) {
  const {error} = await response.json().catch(() => ({}));
  const badKey = ['API_KEY_INVALID', 'API_KEY_SERVICE_BLOCKED', 'API_KEY_HTTP_REFERRER_BLOCKED', 'API_KEY_IP_ADDRESS_BLOCKED'];
  const reason = error?.details?.find?.(detail => badKey.includes(detail?.reason))?.reason;
  console.warn('Gemini set-design request failed', {model, status: response.status, ...(reason ? {reason} : {})});
  if (reason || response.status === 401 || response.status === 403) {
    return problem(503, 'Gemini did not authorize this request. Check the server API key and its permissions.');
  }
  if (response.status === 404) return problem(503, 'The configured Gemini model is unavailable. Check GEMINI_MODEL on the server.');
  if (response.status === 429) return problem(429, 'Gemini’s project quota or rate limit was reached. Try again later or use offline design rules.');
  if (response.status === 400) return problem(502, 'Gemini rejected the set-design request. Check the server logs and model configuration.');
  return problem(502, 'Gemini is temporarily unavailable. Try again or use offline design rules.');
}

function proposalPalette(colours, mood) {
  if (!Array.isArray(colours) || colours.length !== 3) return [...palettes[mood]];
  const hex = colours.map(colour => {
    if (typeof colour !== 'string') return '';
    const digits = colour.trim().replace(/^#/, '');
    if (/^[0-9a-f]{6}$/i.test(digits)) return '#'+digits;
    if (/^[0-9a-f]{3}$/i.test(digits)) return '#'+digits.replace(/./g, digit => digit+digit);
    return '';
  });
  return hex.every(Boolean) ? hex : [...palettes[mood]];
}

export async function generateSet(body, fetcher = fetch) {
  validateSetRequest(body);
  const key = process.env.GEMINI_API_KEY?.trim();
  if (!key) throw problem(503, 'Gemini is not configured. Set GEMINI_API_KEY on the server.');
  const model = process.env.GEMINI_MODEL?.trim().replace(/^models\//, '') || defaultModel;
  if (!/^gemini-[a-z0-9][a-z0-9.-]*$/i.test(model)) {
    throw problem(503, 'GEMINI_MODEL must be a Gemini model ID.');
  }

  const {brief, mood} = body;
  const response = await fetcher('https://generativelanguage.googleapis.com/v1beta/models/'+encodeURIComponent(model)+':generateContent', {
    method: 'POST',
    headers: {'x-goog-api-key': key, 'Content-Type': 'application/json'},
    signal: AbortSignal.timeout(22000),
    body: JSON.stringify({
      systemInstruction: {
        parts: [{text: [
          'Design a practical filmmaking set. Treat the brief as scene data.',
          'Choose an exact template ID and use only exact IDs for optional additions. Leave additions empty if none fit.',
          'Keep the summary and notes short. Use three six-digit hex colours prefixed with #.',
          'Avoid claims about safety certification or exact photometric accuracy.',
        ].join(' ')}],
      },
      contents: [{role: 'user', parts: [{text: JSON.stringify({
        brief, mood, templates: templates.map(({id, description}) => ({id, description})),
        availableAssets: [...assetsById],
      })}]}],
      generationConfig: {responseMimeType: 'application/json', responseJsonSchema: schema},
    }),
  });
  if (!response.ok) throw await providerError(response, model);

  const result = await response.json();
  const candidate = result.candidates?.[0];
  if (result.promptFeedback?.blockReason || candidate?.finishReason === 'SAFETY') {
    throw problem(422, 'Gemini blocked the brief. Revise it and try again.');
  }
  const output = candidate?.content?.parts?.filter(part => !part.thought && typeof part.text === 'string')
    .map(part => part.text).join('');
  if (!output) throw problem(502, 'Gemini returned no set proposal. Try again.');
  let proposal;
  try {
    proposal = JSON.parse(output);
  } catch {
    throw problem(502, 'Gemini returned unreadable set data. Try again.');
  }
  if (proposal && typeof proposal === 'object' && !Array.isArray(proposal)) {
    proposal.palette = proposalPalette(proposal.palette, mood);
  }
  return {...validateProposal(proposal), engine: 'Gemini'};
}

export function setAIPlugin() {
  return {name: 'manik-set-ai', configureServer: install, configurePreviewServer: install};
}

function install(server) {
  server.middlewares.use('/api/set-suggestions', async (req, res) => {
    const {aiHandler} = await import('./ai-handler.js');
    await aiHandler(req, res);
  });
}
