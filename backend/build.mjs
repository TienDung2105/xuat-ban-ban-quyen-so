import {readFileSync, writeFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

// Read the same local data files used by the static site at build time.
function load(name, variable) {
  const source = readFileSync(new URL('../js/data/' + name + '.js', import.meta.url), 'utf8');
  return runInNewContext(source + '\n' + variable, {}, {timeout: 2000});
}
const articles = load('articles', 'articles');
const faq = load('legal-content', 'copyrightFaq');
const documents = Object.entries(articles).map(([key, item]) => ({
  key, title: item.title, tags: item.tags, excerpt: item.excerpt,
  paragraphs: item.body.map(block => typeof block === 'string' ? block :
    block.heading || block.caption || (block.table || []).map(row => row.join(' | ')).join('\n')).filter(Boolean)
}));
writeFileSync(new URL('./knowledge.generated.mjs', import.meta.url),
  'export const documents = ' + JSON.stringify(documents) + ';\n' +
  'export const faq = ' + JSON.stringify(faq) + ';\n');
console.log('Articles:', documents.length, 'FAQ:', faq.length);
