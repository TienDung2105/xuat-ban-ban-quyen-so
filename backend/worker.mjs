import {askGemini} from './gemini.mjs';

async function readQuestion(request) {
  if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type') || '') || !request.body) return null;
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let size = 0;
  let raw = '';
  try {
    while (true) {
      const {done, value} = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        await reader.cancel();
        return null;
      }
      raw += decoder.decode(value, {stream: true});
    }
    const body = JSON.parse(raw + decoder.decode());
    const question = typeof body?.question === 'string' ? body.question.trim() : '';
    if (!question || question.length > 300 || !['vi', 'en'].includes(body.language)) return null;
    const previous = typeof body.previous === 'string' ? body.previous.trim().slice(0, 300) : '';
    return {question, previous, language: body.language};
  } catch {
    return null;
  }
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname !== '/api/copyright') return new Response(null, {status: 404});
    const origin = request.headers.get('Origin');
    const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((value) => value.trim()).filter(Boolean);
    const headers = {'Cache-Control': 'no-store', 'Vary': 'Origin'};
    if (!origin || !allowed.includes(origin)) return Response.json({error: 'origin'}, {status: 403, headers});
    headers['Access-Control-Allow-Origin'] = origin;
    headers['Access-Control-Allow-Methods'] = 'POST, OPTIONS';
    headers['Access-Control-Allow-Headers'] = 'Content-Type';
    if (request.method === 'OPTIONS') return new Response(null, {status: 204, headers});
    if (request.method !== 'POST') return Response.json({error: 'method'}, {status: 405, headers});
    const input = await readQuestion(request);
    if (!input) return Response.json({error: 'question'}, {status: 400, headers});
    if (!env.GEMINI_API_KEY || !env.SITE_URL || !env.COPYRIGHT_PER_IP || !env.COPYRIGHT_TOTAL) {
      return Response.json({error: 'unavailable'}, {status: 503, headers});
    }
    try {
      const address = request.headers.get('CF-Connecting-IP') || 'local';
      if (!(await env.COPYRIGHT_PER_IP.limit({key: address})).success ||
          !(await env.COPYRIGHT_TOTAL.limit({key: 'copyright'})).success) {
        return Response.json({error: 'rate_limit'}, {status: 429, headers: {...headers, 'Retry-After': '60'}});
      }
      const siteUrl = env.VERCEL_SITE_URL && new URL(env.VERCEL_SITE_URL).origin === origin
        ? env.VERCEL_SITE_URL : env.SITE_URL;
      const answer = await askGemini(input, {...env, SITE_URL: siteUrl});
      if (answer === null) return Response.json({error: 'rate_limit'}, {status: 429, headers});
      return Response.json(answer, {headers});
    } catch {
      return Response.json({error: 'unavailable'}, {status: 502, headers});
    }
  },
};
