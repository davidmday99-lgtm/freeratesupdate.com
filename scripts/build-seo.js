const fs = require('fs');
const path = require('path');

const SITE_ORIGIN = 'https://freeratesupdate.com';
const ROOT = path.resolve(__dirname, '..');

function chicagoDate() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Chicago',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function canonicalUrl(filePath) {
  const relative = path.relative(ROOT, filePath).replace(/\\/g, '/');
  if (relative === 'index.html') return `${SITE_ORIGIN}/`;
  if (relative === 'blog/index.html') return `${SITE_ORIGIN}/blog/`;
  return `${SITE_ORIGIN}/${relative}`;
}

function htmlFiles() {
  const rootFiles = fs.readdirSync(ROOT)
    .filter((name) => name.endsWith('.html'))
    .map((name) => path.join(ROOT, name));
  const postDir = path.join(ROOT, 'blog', 'posts');
  const posts = fs.readdirSync(postDir)
    .filter((name) => name.endsWith('.html'))
    .sort()
    .map((name) => path.join(postDir, name));
  return [...rootFiles, path.join(ROOT, 'blog', 'index.html'), ...posts];
}

function ensureCanonical(filePath) {
  const html = fs.readFileSync(filePath, 'utf8');
  if (/<link\s+[^>]*rel=["']canonical["']/i.test(html)) return false;
  const eol = html.includes('\r\n') ? '\r\n' : '\n';
  const tag = `  <link rel="canonical" href="${canonicalUrl(filePath)}" />`;
  let updated;
  if (/<\/title>/i.test(html)) {
    updated = html.replace(/<\/title>/i, (match) => `${match}${eol}${tag}`);
  } else {
    updated = html.replace(/<head>/i, (match) => `${match}${eol}${tag}`);
  }
  if (updated === html) throw new Error(`Could not add canonical to ${filePath}`);
  fs.writeFileSync(filePath, updated);
  return true;
}

function existingLastmods() {
  const sitemapPath = path.join(ROOT, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) return new Map();
  const xml = fs.readFileSync(sitemapPath, 'utf8');
  const entries = new Map();
  for (const match of xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)) {
    entries.set(match[1], match[2]);
  }
  return entries;
}

function buildSitemap(files) {
  const priorDates = existingLastmods();
  const refreshAll = process.env.SEO_REFRESH_ALL === '1';
  const today = chicagoDate();
  const sitemapFiles = files.filter((filePath) => {
    if (path.basename(filePath) === 'thank-you.html') return false;
    const html = fs.readFileSync(filePath, 'utf8');
    return !/<meta\s+[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html);
  });
  const entries = sitemapFiles.map((filePath) => {
    const loc = canonicalUrl(filePath);
    const relative = path.relative(ROOT, filePath).replace(/\\/g, '/');
    const datedPost = relative.match(/^blog\/posts\/(\d{4}-\d{2}-\d{2})-/);
    const lastmod = datedPost ? datedPost[1] : (refreshAll ? today : (priorDates.get(loc) || today));
    const priority = loc === `${SITE_ORIGIN}/` ? '1.0' :
      loc === `${SITE_ORIGIN}/mortgage-rates.html` ? '0.9' :
      loc === `${SITE_ORIGIN}/blog/` ? '0.8' :
      relative.startsWith('blog/posts/') ? '0.7' : '0.6';
    return `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
  });
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), xml);
  return entries.length;
}

function buildSeo() {
  const files = htmlFiles();
  const canonicalChanges = files.filter(ensureCanonical).length;
  const sitemapUrls = buildSitemap(files);
  console.log(`SEO build complete: ${canonicalChanges} canonicals added; ${sitemapUrls} sitemap URLs.`);
}

if (require.main === module) buildSeo();

module.exports = { buildSeo };
