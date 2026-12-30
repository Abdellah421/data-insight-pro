# DataInsight Pro

Free online data analysis software: analyze, clean and visualize CSV, Excel
(.xlsx, .xls — first sheet) and JSON (array of objects) files up to 10 MB,
entirely in your browser. No signup; files are never uploaded to a server.

Live: https://data-insight-pro-inky.vercel.app/

## Develop

```bash
npm install
npm run dev        # Vite dev server
npm run build      # production build + prerender of public routes
npm run build:app  # Vite build only (no prerender)
npm run preview    # preview the production build
```

## SEO architecture

Public content lives in one source of truth, `src/content/site-content.json`
(tools, guides, FAQ, docs, page metadata). React pages render from it, and
`scripts/prerender.mjs` generates static HTML per public route (unique
title/meta/canonical/OG/Twitter, JSON-LD, semantic content) plus
`sitemap.xml`, `robots.txt` and `llms.txt` at build time.

See `docs/SEO_AUDIT.md`, `docs/SEO_STRATEGY.md` and
`docs/IMPLEMENTATION_REPORT.md`.
