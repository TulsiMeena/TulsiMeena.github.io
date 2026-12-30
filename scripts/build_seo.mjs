import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.resolve(__dirname, '..');

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function escapeXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function replaceBlock(html, startMarker, endMarker, replacement) {
  const startIdx = html.indexOf(startMarker);
  const endIdx = html.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1 || endIdx < startIdx) {
    throw new Error(`Missing markers: ${startMarker} .. ${endMarker}`);
  }
  return (
    html.slice(0, startIdx + startMarker.length) +
    '\n' +
    replacement +
    '\n' +
    html.slice(endIdx)
  );
}

function formatReadableDate(iso) {
  const d = new Date(`${iso}T00:00:00Z`);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  });
}

function buildSpotlightHtml(site) {
  const href = site.internal ? `${site.path}` : site.url;
  const rel = site.internal ? '' : ' target="_blank" rel="noopener noreferrer"';
  const tags = (site.tags || [])
    .map((t) => `<li>${escapeHtml(t)}</li>`)
    .join('');

  const media = site.image
    ? `<img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.title)} preview" width="1280" height="720" loading="eager">`
    : `<div class="site-swatch-art" style="height:100%;aspect-ratio:16/9;background:linear-gradient(135deg, ${escapeHtml(site.accentDark || '#1F1C18')} 0%, ${escapeHtml(site.accent || '#C94F00')} 100%);align-items:flex-end;padding:2rem;font-size:clamp(1.6rem,3vw,2.4rem)">${escapeHtml(site.shortTitle || site.title)}</div>`;

  return `        <article class="spotlight">
          <div class="spotlight-media">
            ${media}
          </div>
          <div class="spotlight-body">
            <span class="spotlight-date">Latest Release &middot; ${escapeHtml(formatReadableDate(site.date))}</span>
            <h2>${escapeHtml(site.title)}</h2>
            <p>${escapeHtml(site.description)}</p>
            <ul class="meta-list">${tags}</ul>
            <div class="btn-row">
              <a class="btn btn-primary" href="${escapeHtml(href)}"${rel}>Open Live Website &#8599;</a>
              <a class="btn btn-secondary" href="#daily">See All Releases</a>
            </div>
          </div>
        </article>`;
}

function buildArchiveCardsHtml(sites) {
  return sites
    .map((site) => {
      const href = site.internal ? `${site.path}` : site.url;
      const targetAttr = site.internal ? '' : ' target="_blank" rel="noopener noreferrer"';
      const searchBlob = [site.title, site.shortTitle, site.category, site.description, ...(site.tags || [])].join(' ');
      const visual = site.image
        ? `<img src="${escapeHtml(site.image)}" alt="${escapeHtml(site.shortTitle || site.title)} preview" width="640" height="360" loading="lazy">`
        : `<div class="site-swatch-art" style="background:linear-gradient(135deg, ${escapeHtml(site.accentDark || '#201E1B')} 0%, ${escapeHtml(site.accent || '#C94F00')} 100%)">${escapeHtml(site.shortTitle || site.title)}</div>`;

      return `          <article class="site-card" data-category="${escapeHtml(site.category)}" data-search="${escapeHtml(searchBlob)}">
            <div class="site-card-top">
              <span class="site-cat">${escapeHtml(site.category)}</span>
              <time class="site-date" datetime="${escapeHtml(site.date)}">${escapeHtml(formatReadableDate(site.date))}</time>
            </div>
            <div class="site-swatch">${visual}</div>
            <h3>${escapeHtml(site.shortTitle || site.title)}</h3>
            <p>${escapeHtml(site.description)}</p>
            <div class="site-card-foot">
              <span>${escapeHtml(site.internal ? 'Hub Release' : 'Standalone Repo')}</span>
              <a href="${escapeHtml(href)}"${targetAttr}>Visit site &#8599;</a>
            </div>
          </article>`;
    })
    .join('\n');
}

function buildEcosystemCardsHtml(projects) {
  return projects
    .map(
      (p) => `          <article class="site-card">
            <div class="site-card-top">
              <span class="site-cat">${escapeHtml(p.category)}</span>
              <span class="site-date">Live</span>
            </div>
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.description)}</p>
            <div class="site-card-foot">
              <span>tulsimeena.github.io</span>
              <a href="${escapeHtml(p.url)}" target="_blank" rel="noopener noreferrer">Open &#8599;</a>
            </div>
          </article>`
    )
    .join('\n');
}

function buildJsonLd(manifest) {
  const { siteUrl, owner, dailySites, ecosystemProjects } = manifest;
  const allItems = [
    ...dailySites.map((s, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: s.title,
      url: s.url
    })),
    ...ecosystemProjects.map((p, idx) => ({
      '@type': 'ListItem',
      position: dailySites.length + idx + 1,
      name: p.title,
      url: p.url
    }))
  ];

  const graph = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#amit-meena`,
        name: owner.developer,
        jobTitle: 'Web Developer & Designer',
        email: `mailto:${owner.developerEmail}`,
        url: `${siteUrl}/`,
        sameAs: [owner.githubUrl],
        homeLocation: {
          '@type': 'Place',
          name: owner.developerLocation
        }
      },
      {
        '@type': 'Person',
        '@id': `${siteUrl}/#aman-meena`,
        name: owner.brandOwner,
        jobTitle: 'Owner & Co-founder, TECHNICAL',
        sameAs: [owner.instagramUrl, owner.whatsappUrl],
        homeLocation: {
          '@type': 'Place',
          name: owner.brandLocation
        }
      },
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#technical`,
        name: owner.brandName,
        alternateName: owner.instagramHandle,
        url: owner.instagramUrl,
        logo: `${siteUrl}/assets/technical-logo.webp`,
        founder: { '@id': `${siteUrl}/#aman-meena` },
        sameAs: [owner.instagramUrl, owner.whatsappUrl, owner.githubUrl]
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: `${siteUrl}/`,
        name: 'Amit Meena Studio · TECHNICAL',
        description:
          'Daily SEO-ready websites, interactive utilities, and web development showcases by Amit Meena with TECHNICAL (@_Technical_01), owned by Aman Meena.',
        inLanguage: 'en-IN',
        author: { '@id': `${siteUrl}/#amit-meena` },
        publisher: { '@id': `${siteUrl}/#technical` }
      },
      {
        '@type': 'ItemList',
        '@id': `${siteUrl}/#directory`,
        name: 'Published Websites & Web Tools by Amit Meena',
        numberOfItems: allItems.length,
        itemListElement: allItems
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Who develops the websites published on this hub?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'All websites, layouts, interactive utilities, and technical SEO structures on this hub are built and maintained under Web Development by Amit Meena, in partnership with the TECHNICAL brand owned by Aman Meena (@_Technical_01).'
            }
          },
          {
            '@type': 'Question',
            name: 'How are new websites published every day automatically?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'A scheduled GitHub Actions workflow runs daily, generates a unique responsive website with its own interactive tool and metadata inside the sites directory, regenerates sitemap.xml, feed.xml, and internal archive links, and commits directly to GitHub Pages.'
            }
          },
          {
            '@type': 'Question',
            name: 'Are these websites ready for Google Search indexing?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. Every page ships with semantic HTML5, unique title and description tags, canonical URLs, Open Graph previews, structured JSON-LD schema, fast static assets, robots.txt, and an automatically updated sitemap.xml. Submitting the sitemap in Google Search Console speeds up discovery and crawl tracking.'
            }
          },
          {
            '@type': 'Question',
            name: 'Are the business prices and service listings on demo sites real?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'No. Daily showcase sites are fictional portfolio demonstrations designed to demonstrate real UI patterns, calculators, and enquiry planners. Prices, timings, and sample brand names are illustrative only.'
            }
          },
          {
            '@type': 'Question',
            name: 'How can I follow updates or reach out for web development?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Follow TECHNICAL (@_Technical_01) on Instagram or join Aman Meena’s official WhatsApp channel for updates. For web development enquiries, email Amit Meena at amitda@proton.me or view the repositories on GitHub (@TulsiMeena).'
            }
          }
        ]
      }
    ]
  };

  return `  <script type="application/ld+json">\n${JSON.stringify(graph, null, 2)}\n  </script>`;
}

function buildSitemapXml(manifest) {
  const { siteUrl, dailySites, ecosystemProjects } = manifest;
  const latestDate = dailySites.map((s) => s.date).sort().reverse()[0] || '2026-12-30';
  const urls = [
    { loc: `${siteUrl}/`, lastmod: latestDate, changefreq: 'daily', priority: '1.0' },
    ...dailySites.map((s) => ({
      loc: s.url,
      lastmod: s.date,
      changefreq: 'monthly',
      priority: s.internal ? '0.9' : '0.8'
    })),
    ...ecosystemProjects.map((p) => ({
      loc: p.url,
      lastmod: latestDate,
      changefreq: 'monthly',
      priority: '0.7'
    }))
  ];

  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${escapeXml(u.lastmod)}</lastmod>
    <changefreq>${escapeXml(u.changefreq)}</changefreq>
    <priority>${escapeXml(u.priority)}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

function buildFeedXml(manifest) {
  const { siteUrl, owner, dailySites } = manifest;
  const items = dailySites
    .slice(0, 30)
    .map((s) => {
      const pubDate = new Date(`${s.date}T03:30:00Z`).toUTCString();
      return `    <item>
      <title>${escapeXml(s.title)}</title>
      <link>${escapeXml(s.url)}</link>
      <guid isPermaLink="true">${escapeXml(s.url)}</guid>
      <pubDate>${escapeXml(pubDate)}</pubDate>
      <category>${escapeXml(s.category)}</category>
      <author>${escapeXml(owner.developerEmail)} (${escapeXml(owner.developer)})</author>
      <description>${escapeXml(s.description)}</description>
    </item>`;
    })
    .join('\n');

  const lastBuild = new Date(
    `${dailySites[0]?.date || '2026-12-30'}T03:30:00Z`
  ).toUTCString();

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Amit Meena Studio · Daily SEO Websites</title>
    <link>${escapeXml(siteUrl)}/</link>
    <description>Daily published websites engineered by Amit Meena with TECHNICAL (@_Technical_01), owner Aman Meena.</description>
    <language>en-in</language>
    <lastBuildDate>${escapeXml(lastBuild)}</lastBuildDate>
    <atom:link href="${escapeXml(siteUrl)}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

function buildRobotsTxt(manifest) {
  return `User-agent: *
Allow: /

Sitemap: ${manifest.siteUrl}/sitemap.xml
`;
}

function buildLlmsTxt(manifest) {
  const { siteUrl, owner, dailySites, ecosystemProjects } = manifest;
  const dailyLines = dailySites
    .map((s) => `- [${s.title}](${s.url}): ${s.description} (${s.date})`)
    .join('\n');
  const ecoLines = ecosystemProjects
    .map((p) => `- [${p.title}](${p.url}): ${p.description}`)
    .join('\n');

  return `# Amit Meena Studio · TECHNICAL

> Daily collection of responsive, accessible, SEO-structured static websites built by ${owner.developer} (${owner.developerLocation}) with ${owner.brandName} (${owner.instagramHandle}), owned by ${owner.brandOwner}.

## Key Contacts & Channels
- Developer: ${owner.developer} (${owner.developerEmail})
- GitHub: ${owner.githubUrl}
- Brand & Instagram: ${owner.brandName} — ${owner.instagramHandle} (${owner.instagramUrl})
- Owner: ${owner.brandOwner} (${owner.brandLocation})
- WhatsApp Channel: ${owner.whatsappUrl}

## Daily Published Websites
${dailyLines}

## Ecosystem Platforms
${ecoLines}

## Discovery
- Sitemap: ${siteUrl}/sitemap.xml
- RSS Feed: ${siteUrl}/feed.xml
`;
}

export function buildSeo() {
  const manifestPath = path.join(ROOT, 'sites', 'manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));

  // Sort daily sites newest first (internal featured entries preferred on ties)
  manifest.dailySites.sort((a, b) => {
    if (b.date !== a.date) return b.date.localeCompare(a.date);
    return Number(Boolean(b.internal)) - Number(Boolean(a.internal));
  });

  const indexPath = path.join(ROOT, 'index.html');
  let html = fs.readFileSync(indexPath, 'utf8');

  html = replaceBlock(html, '<!-- JSONLD_START -->', '<!-- JSONLD_END -->', buildJsonLd(manifest));
  html = replaceBlock(
    html,
    '<!-- SPOTLIGHT_START -->',
    '<!-- SPOTLIGHT_END -->',
    buildSpotlightHtml(manifest.dailySites[0])
  );
  html = replaceBlock(
    html,
    '<!-- DAILY_ARCHIVE_START -->',
    '<!-- DAILY_ARCHIVE_END -->',
    buildArchiveCardsHtml(manifest.dailySites)
  );
  html = replaceBlock(
    html,
    '<!-- ECOSYSTEM_START -->',
    '<!-- ECOSYSTEM_END -->',
    buildEcosystemCardsHtml(manifest.ecosystemProjects)
  );

  fs.writeFileSync(indexPath, html, 'utf8');
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), buildSitemapXml(manifest), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'feed.xml'), buildFeedXml(manifest), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), buildRobotsTxt(manifest), 'utf8');
  fs.writeFileSync(path.join(ROOT, 'llms.txt'), buildLlmsTxt(manifest), 'utf8');

  console.log(
    `SEO build complete: ${manifest.dailySites.length} daily sites, ${manifest.ecosystemProjects.length} ecosystem links.`
  );
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  buildSeo();
}
