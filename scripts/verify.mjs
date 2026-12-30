import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

function assert(cond, msg) {
  if (!cond) {
    console.error(`FAIL: ${msg}`);
    process.exitCode = 1;
  }
}

const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'sites', 'manifest.json'), 'utf8'));
assert(Array.isArray(manifest.dailySites) && manifest.dailySites.length > 0, 'manifest.dailySites must not be empty');

// Required SEO discovery files
for (const file of ['index.html', 'sitemap.xml', 'feed.xml', 'robots.txt', 'llms.txt', 'site.webmanifest', '404.html']) {
  assert(fs.existsSync(path.join(ROOT, file)), `Missing root file: ${file}`);
}

const titles = new Set();
const canonicals = new Set();

function checkHtml(filePath, label) {
  const html = fs.readFileSync(filePath, 'utf8');
  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const descMatch = html.match(/<meta\s+name="description"\s+content="([^"]+)"/i);
  const canonMatch = html.match(/<link\s+rel="canonical"\s+href="([^"]+)"/i);
  const ldMatches = [...html.matchAll(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/gi)];

  assert(Boolean(titleMatch), `${label}: missing <title>`);
  assert(Boolean(descMatch), `${label}: missing meta description`);
  assert(Boolean(canonMatch), `${label}: missing canonical URL`);
  assert(ldMatches.length > 0, `${label}: missing JSON-LD`);
  assert(html.includes('Amit Meena'), `${label}: missing Amit Meena attribution`);
  assert(html.includes('Aman Meena'), `${label}: missing Aman Meena attribution`);
  assert(html.includes('_Technical_01'), `${label}: missing @_Technical_01 reference`);

  if (titleMatch) {
    assert(!titles.has(titleMatch[1]), `${label}: duplicate <title> "${titleMatch[1]}"`);
    titles.add(titleMatch[1]);
  }
  if (canonMatch) {
    assert(!canonicals.has(canonMatch[1]), `${label}: duplicate canonical "${canonMatch[1]}"`);
    canonicals.add(canonMatch[1]);
  }

  for (const m of ldMatches) {
    try {
      JSON.parse(m[1].trim());
    } catch (e) {
      assert(false, `${label}: invalid JSON-LD (${e.message})`);
    }
  }

  // Verify local relative asset refs exist
  const dir = path.dirname(filePath);
  const refs = [...html.matchAll(/(?:src|href)="([^"#?:]+)"/gi)].map((m) => m[1]);
  for (const ref of refs) {
    if (ref.startsWith('http') || ref.startsWith('mailto:') || ref.startsWith('/')) continue;
    const target = path.resolve(dir, ref);
    assert(fs.existsSync(target), `${label}: broken local reference "${ref}"`);
  }
}

checkHtml(path.join(ROOT, 'index.html'), 'index.html');

for (const site of manifest.dailySites) {
  if (site.internal) {
    const p = path.join(ROOT, site.path, 'index.html');
    assert(fs.existsSync(p), `Missing internal site: ${p}`);
    if (fs.existsSync(p)) checkHtml(p, site.slug);
  }
}

const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
assert(sitemap.includes('<urlset') && sitemap.includes('</urlset>'), 'sitemap.xml invalid wrapper');
assert(sitemap.includes('https://tulsimeena.github.io/'), 'sitemap.xml missing root URL');
assert(sitemap.includes('<lastmod>'), 'sitemap.xml missing <lastmod>');

const feed = fs.readFileSync(path.join(ROOT, 'feed.xml'), 'utf8');
assert(feed.includes('<rss version="2.0"') && feed.includes('</rss>'), 'feed.xml invalid wrapper');

const robots = fs.readFileSync(path.join(ROOT, 'robots.txt'), 'utf8');
assert(robots.includes('Sitemap: https://tulsimeena.github.io/sitemap.xml'), 'robots.txt missing Sitemap');

if (!process.exitCode) {
  console.log(`PASS: Verified ${titles.size} HTML pages, JSON-LD graphs, local assets, sitemap.xml, feed.xml, and robots.txt.`);
}
