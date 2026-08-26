const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const POSTS_DIR = path.join(ROOT, 'blog', 'posts');
const files = fs.readdirSync(POSTS_DIR).filter((name) => name.endsWith('.html')).sort();
const index = JSON.parse(fs.readFileSync(path.join(POSTS_DIR, 'index.json'), 'utf8'));
const indexedUrls = new Set((index.posts || []).map((post) => post.url));
const banned = /\b\d+(?:\.\d+)?%|today'?s rates|current rates|rates today|scores? as low as|guaranteed approval|instant approval|get pre-?approved|check your rate/i;
const errors = [];
let indexable = 0;
let retired = 0;

for (const filename of files) {
  const html = fs.readFileSync(path.join(POSTS_DIR, filename), 'utf8');
  const isRetired = /<meta\s+name="robots"\s+content="noindex,follow"/i.test(html);
  const url = `/blog/posts/${filename}`;
  const visible = html.replace(/<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ');
  if (banned.test(visible)) errors.push(`${filename}: banned time-sensitive/promotional pattern`);
  if (isRetired) {
    retired += 1;
    if (indexedUrls.has(url)) errors.push(`${filename}: retired URL remains in index.json`);
  } else {
    indexable += 1;
    if (!indexedUrls.has(url)) errors.push(`${filename}: source-backed URL missing from index.json`);
    if (!/Primary source links checked August 26, 2026/.test(html)) errors.push(`${filename}: missing source review date`);
  }
}

if (indexable !== 7) errors.push(`expected 7 indexable guides, found ${indexable}`);
if (retired !== files.length - 7) errors.push(`expected ${files.length - 7} retired pages, found ${retired}`);
if ((index.posts || []).length !== 7) errors.push(`expected 7 index entries, found ${(index.posts || []).length}`);

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`Content audit passed: ${indexable} source-backed guides; ${retired} retired pages.`);
