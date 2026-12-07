import {generateSet, validateSetRequest} from './set-ai.js';

const maxRequestBytes = 16_000;

export async function aiHandler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  const reply = (code, value) => {
    res.statusCode = code;
    res.end(JSON.stringify(value));
  };
  if (req.method !== 'POST') return reply(405, {error: 'Use POST.'});

  try {
    const base = process.env.VITE_SUPABASE_URL;
    const key = process.env.VITE_SUPABASE_PUBLISHABLE_KEY;
    const token = req.headers.authorization;
    if (!base || !key) return reply(503, {error: 'Supabase authentication is not configured on the server.'});
    if (typeof token !== 'string' || !token.startsWith('Bearer ')) {
      return reply(401, {error: 'Sign in to your Manik account to use Gemini.'});
    }

    const headers = {apikey: key, Authorization: token, 'Content-Type': 'application/json'};
    const auth = await fetch(base+'/auth/v1/user', {headers, signal: AbortSignal.timeout(10000)});
    if ([400, 401, 403].includes(auth.status)) return reply(401, {error: 'Your session expired. Sign in again.'});
    if (!auth.ok) return reply(503, {error: 'Could not verify your session with Supabase. Try again.'});

    let body = req.body;
    if (body === undefined) {
      let raw = '';
      for await (const chunk of req) {
        raw += chunk;
        if (Buffer.byteLength(raw) > maxRequestBytes) return reply(413, {error: 'Request too large.'});
      }
      body = raw;
    }
    if (typeof body === 'string') {
      if (Buffer.byteLength(body) > maxRequestBytes) return reply(413, {error: 'Request too large.'});
      try {
        body = JSON.parse(body);
      } catch {
        return reply(400, {error: 'Invalid request JSON.'});
      }
    }
    if (Buffer.byteLength(JSON.stringify(body)) > maxRequestBytes) return reply(413, {error: 'Request too large.'});
    validateSetRequest(body);
    if (!process.env.GEMINI_API_KEY?.trim()) {
      return reply(503, {error: 'Gemini is not configured. Set GEMINI_API_KEY on the server.'});
    }

    const quota = await fetch(base+'/rest/v1/rpc/consume_ai_request', {
      method: 'POST', headers, body: '{}', signal: AbortSignal.timeout(10000),
    });
    if (!quota.ok) return reply(503, {error: 'AI quota storage is unavailable. Check the Supabase migration.'});
    if (await quota.json() !== true) return reply(429, {error: 'Your Manik limit of 20 AI design requests per day has been reached.'});

    return reply(200, await generateSet(body));
  } catch (error) {
    if (error.status) return reply(error.status, {error: error.message});
    if (error.name === 'TimeoutError') return reply(504, {error: 'The request timed out. Try again or use offline design rules.'});
    console.warn('Manik set-design request failed', {type: error.name});
    return reply(502, {error: 'The set-design service could not complete the request. Try again or use offline design rules.'});
  }
}
