# Amit Meena Studio · TECHNICAL (`TulsiMeena.github.io`)

Flagship web development hub and **automated daily website publisher** built for **GitHub Pages** (`https://tulsimeena.github.io/`).

## Brand & Ownership Details
- **Web Design & Development:** Amit Meena (`amitda@proton.me` · Rajasthan, India · GitHub: [@TulsiMeena](https://github.com/TulsiMeena))
- **Official Brand / Instagram Channel:** **TECHNICAL** — [`@_Technical_01`](https://www.instagram.com/_Technical_01/)
- **Owner & Co-founder:** Aman Meena (Jaipur & Karauli, Rajasthan, India)
- **WhatsApp Channel:** [TECHNICAL Official Channel](https://whatsapp.com/channel/0029VaDFCbF9hXFDBUx8fe3E)

> The `TECHNICAL` logo (`assets/technical-logo.webp`) is supplied by its owner, Aman Meena, for attribution on this hub and generated showcase pages. It is not licensed for third-party reuse.

## How Daily Automatic Publishing Works
1. **Scheduled GitHub Actions Workflow** (`.github/workflows/daily-publish.yml`) runs every day at **03:30 UTC (09:00 AM IST)** — and can also be triggered manually via **Actions → Daily Website Publish → Run workflow**.
2. `scripts/generate_daily.mjs` creates a brand-new responsive site under `sites/YYYY-MM-DD-<slug>/` with:
   - Unique curated palette, SVG editorial hero artwork, category filter, live search, interactive ₹ plan estimator, copyable enquiry brief, and FAQ accordion.
   - Zero required API keys — rotates across 19 built-in Indian business, editorial, hospitality, and tool niches cleanly.
   - **Optional AI Mode:** Add a `GEMINI_API_KEY` secret in **Settings → Secrets and variables → Actions** to generate fresh custom niches/copy every day via Gemini (falls back safely to the built-in template library if unset or unavailable).
3. `scripts/build_seo.mjs` automatically updates:
   - Static HTML spotlight, daily archive grid, ecosystem grid, and `@graph` JSON-LD in `index.html`
   - `sitemap.xml` (with ISO `<lastmod>` dates)
   - `feed.xml` (RSS 2.0)
   - `robots.txt`
   - `llms.txt`
4. `scripts/verify.mjs` validates titles, meta descriptions, canonicals, JSON-LD syntax, local assets, attribution, and XML structure before committing to `main`.

## Google Search Indexing Setup
All technical SEO foundations are already in place, and GitHub Pages supports Google indexing directly. To ensure fast discovery and monitor rankings:
1. Open [Google Search Console](https://search.google.com/search-console/).
2. Add property URL prefix: `https://tulsimeena.github.io/`.
3. Verify ownership using the HTML tag method (uncomment the `<meta name="google-site-verification" ...>` line in `index.html` and paste your code).
4. Submit sitemap URL: `https://tulsimeena.github.io/sitemap.xml`.

## Run Locally
```bash
node scripts/build_seo.mjs
node scripts/verify.mjs
python3 -m http.server 8000
```
To test generating a future daily site:
```bash
node scripts/generate_daily.mjs --date=2026-12-31
node scripts/verify.mjs
```

## Notes
- Daily showcase pages are fictional portfolio demonstrations; sample INR prices and service names are illustrative only.
- Original site code is published for portfolio showcase; no third-party tracking scripts or external databases are required.
