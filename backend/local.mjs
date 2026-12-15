import {createServer} from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {extname} from 'node:path';
import worker from './worker.mjs';

const origin = 'http://127.0.0.1:8789';
function limiter(limit) {
  let start = Date.now(), count = 0;
  return {limit() {
    if (Date.now() - start >= 60000) { start = Date.now(); count = 0; }
    return {success: ++count <= limit};
  }};
}
const env = {
  GEMINI_API_KEY: process.env.GEMINI_API_KEY,
  SITE_URL: origin + '/', ALLOWED_ORIGINS: origin,
  COPYRIGHT_PER_IP: limiter(5), COPYRIGHT_TOTAL: limiter(30)
};
delete process.env.GEMINI_API_KEY;
if (!env.GEMINI_API_KEY) throw new Error('Missing GEMINI_API_KEY');
const types = {'.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8',
  '.css':'text/css', '.woff2':'font/woff2', '.woff':'font/woff', '.ttf':'font/ttf', '.webp':'image/webp',
  '.png':'image/png', '.svg':'image/svg+xml', '.mp3':'audio/mpeg', '.jpg':'image/jpeg'};
const root = new URL('../', import.meta.url);
const server = createServer(async (req, res) => {
  try {
    if (req.headers.host !== '127.0.0.1:8789') return res.writeHead(403).end();
    const url = new URL(req.url, origin);
    if (url.pathname === '/api/copyright') {
      const options = {method:req.method, headers:req.headers};
      if (req.method === 'POST') Object.assign(options, {body:req, duplex:'half'});
      const response = await worker.fetch(new Request(url, options), env);
      res.writeHead(response.status, Object.fromEntries(response.headers));
      return res.end(Buffer.from(await response.arrayBuffer()));
    }
    const file = url.pathname === '/' ? 'index.html' : url.pathname.slice(1);
    const type = types[extname(file)];
    if (!type || !['HEAD','GET'].includes(req.method) ||
        !/^(?:[a-z-]+\.html|(?:js|css|assets)\/[\w/-]+\.[a-z0-9]+)$/i.test(file))
      return res.writeHead(404).end();
    const target = new URL(file, root);
    const {size} = await stat(target);
    res.setHeader('Content-Type', type);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Accept-Ranges','bytes');
    const range = /^bytes=(\d+)-(\d*)$/.exec(req.headers.range || '');
    const start = range ? Number(range[1]) : 0;
    const end = range?.[2] ? Math.min(size - 1, Number(range[2])) : size - 1;
    if (start > end) return res.writeHead(416).end();
    if (range) {
      res.statusCode = 206;
      res.setHeader('Content-Range', 'bytes ' + start + '-' + end + '/' + size);
    }
    res.setHeader('Content-Length', end - start + 1);
    if (req.method === 'HEAD') return res.end();
    createReadStream(target, {start,end}).on('error', () => res.destroy()).pipe(res);
  } catch {
    res.writeHead(404).end();
  }
});
export {server};
