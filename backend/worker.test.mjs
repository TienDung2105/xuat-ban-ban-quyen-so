import test from 'node:test';
import assert from 'node:assert/strict';
import worker from './worker.mjs';
import {documents, faq} from './knowledge.generated.mjs';
import {retrieve} from './gemini.mjs';

const origin = 'https://tiendung2105.github.io';
const limiter = {limit: async () => ({success:true})};
const env = {SITE_URL:origin+'/xuat-ban-ban-quyen-so/', ALLOWED_ORIGINS:origin, GEMINI_API_KEY:'test-value',
  COPYRIGHT_PER_IP:limiter, COPYRIGHT_TOTAL:limiter};
const call = (question='DRM là gì?', from=origin, config=env) => worker.fetch(new Request('https://example.org/api/copyright', {
  method:'POST', headers:{Origin:from,'Content-Type':'application/json'},
  body:JSON.stringify({question,previous:'Sách điện tử',language:'vi'})
}), config);
const result = ids => Response.json({candidates:[{finishReason:'STOP',
  content:{parts:[{text:JSON.stringify({answer:'Một câu trả lời',ids})}]}}]});

test('article and FAQ index', () => {
  assert.equal(documents.length,47);
  assert.equal(faq.length,14);
  assert.match(retrieve('ChatGPT viet sach thi ai giu quyen','','vi')[0].path,/ai-viet-sach/);
  assert.match(retrieve('Còn chi phí thì sao?', 'DRM', 'vi').map(d=>d.path).join(','),/bai=drm/);
});
test('general questions reach Gemini without requiring a matching article', async t => {
  const mock = t.mock.method(globalThis, 'fetch', async () => result([]));
  for (const question of ['5 điều Bác Hồ dạy', '2 + 2']) {
    const response = await worker.fetch(new Request('https://example.org/api/copyright', {
      method:'POST', headers:{Origin:origin, 'Content-Type':'application/json'},
      body:JSON.stringify({question, language:'vi'})
    }), env);
    const data = await response.json();
    assert.equal(data.generalAnswer, 'Một câu trả lời');
    assert.deepEqual(data.sources, []);
    const payload = JSON.parse(mock.mock.calls.at(-1).arguments[1].body);
    assert.equal(JSON.parse(payload.contents[0].parts[0].text).question, question);
  }
  assert.equal(mock.mock.calls.length, 2);
});
test('reject unknown origins, large questions, missing secrets and throttled requests', async () => {
  assert.equal((await call('DRM','https://example.org')).status,403);
  assert.equal((await call('x'.repeat(301))).status,400);
  assert.equal((await call('DRM',origin,{...env,GEMINI_API_KEY:''})).status,503);
  assert.equal((await call('DRM',origin,{...env,COPYRIGHT_TOTAL:{limit:()=>({success:false})}})).status,429);
});
test('Gemini request, article citations and failures', async t => {
  const request = t.mock.method(globalThis,'fetch',async()=>result([1]));
  const response = await call();
  const [url, init] = request.mock.calls[0].arguments;
  assert.match(url,/generativelanguage.googleapis.com.*gemini-3.1-flash-lite:generateContent$/);
  assert.equal(init.headers['x-goog-api-key'],env.GEMINI_API_KEY);
  assert.ok(!init.body.includes(env.GEMINI_API_KEY));
  assert.match(init.body,/Sách điện tử/);
  const answer = await response.json();
  assert.equal(answer.sources[0].url,env.SITE_URL+'chuyen-muc.html?bai=drm');
  assert.equal(answer.passages[0][0].ref,1);
  request.mock.mockImplementation(async()=>result([999]));
  assert.deepEqual((await (await call()).json()).sources,[]);
  request.mock.mockImplementation(async()=>new Response(null,{status:429}));
  assert.equal((await call()).status,429);
  request.mock.mockImplementation(async()=>{throw Error('offline')});
  assert.equal((await call()).status,502);
});
