# DataInsight Pro — SEO / AEO / GEO / AIO / SXO Audit

Date: 2026-12-30. Site: https://data-insight-pro-inky.vercel.app/
Stack verified in repo: React 18 + TypeScript + Vite 5 + Tailwind 3 + Chart.js,
react-router-dom 7, papaparse, xlsx (SheetJS), jspdf, firebase (Auth only).

## Verified product facts (from code, used everywhere in content)

- Parsing/analysis is 100% client-side: `src/utils/parsers.ts` (PapaParse CSV,
  dynamic `import('xlsx')`, `JSON.parse`), no Firestore/Storage calls anywhere.
  Firebase is used only for optional Auth (`src/config/firebase.ts`,
  `src/context/AuthContext.tsx`) — and no public page actually mounted it.
- Formats: `.csv`, `.xlsx`, `.xls`, `.json` (`src/utils/processUploadedFile.ts`).
  Excel = **first sheet only** (`workbook.SheetNames[0]`). JSON must be an
  **array of objects** (nested objects are not flattened). CSV = comma-separated
  with header row; no TSV/custom-delimiter UI exists.
- Max file size: **10 MB** (`MAX_UPLOAD_BYTES`). No verified row-count limit.
- Workspace panels: Upload, Explorer, Cleaning, Transformation, Analysis,
  Visualization, Advanced Analytics (PCA etc.), ML. Exports: CSV/XLSX/JSON,
  PDF report, Python code, project save/load. Workspace autosaves to
  localStorage. Sample dataset exists (fictional sales CSV).
- Free, no signup required to use `/app`. AdSense via `AdSlot.tsx` +
  `public/ads.txt`, scripts only after cookie consent (`CookieConsent.tsx`).

## Critical

1. **Every route served the homepage's metadata.** `index.html` hard-coded the
   homepage title/description and `<link rel="canonical" href=".../">`. No page
   updated title/meta/canonical at runtime — `ToolPage` even defined `metaDesc`
   per tool and never used it. Result: all tool/guide/static pages canonicalized
   to the homepage and shared one title/description. This alone can keep the
   whole site out of search results except `/`.
2. **Empty `#root` for non-JS crawlers.** Pure CSR: AI/answer engines and
   crawlers that don't render JS saw no H1, no content, no links on any page.
3. **Soft 404s everywhere.** `path="*"` redirected to `/`; unknown tool IDs
   silently rendered the CSV analyzer; unknown guide slugs redirected to
   `/guides`. No real 404 page, no noindex handling.
4. **Unsupported claims in public copy** (trust + AdSense risk):
   TSV/custom delimiters, "50,000+ rows instantly", "multiple sheets are
   supported" (guide), "flattens structured key-value pairs" (JSON),
   "enterprise-grade", "data privacy is guaranteed", pricing page advertising a
   future paid "Pro Plan / Premium AI" (contradicts free positioning),
   About claiming owner is a "data engineering graduate" (unverified),
   contact form that faked success with `alert()` and sent nothing,
   privacy page claiming analytics tracking that does not exist.

## High

5. No structured data at all (no Organization/WebSite/SoftwareApplication/
   BreadcrumbList/Article/FAQ schema).
6. No `/tools` index, no `/faq`, no documentation page — entity and capability
   information was scattered and inconsistent ("platform", "engine", "app").
7. FAQ answers on the homepage were conditionally rendered (absent from DOM
   until clicked) — invisible to answer engines.
8. Heading hierarchy broken on landing (eyebrow `<h2>` + title in `<p>`),
   footer headings `<h4>` with no h2/h3 context, tool/guide pages had no
   breadcrumbs and thin content (2 FAQs, no inputs/outputs/limits/example).
9. Sitemap listed `/app` (the app surface) and was hand-maintained (drift
   risk); lastmod stale (2026-10-08).
10. Landing bundle included Firebase Auth SDK via `AuthProvider` although no
    page uses auth: main chunk 429.67 kB (gzip 115.23 kB).

## Medium

11. Internal linking: nav linked to homepage anchors instead of real pages;
    guides linked only prev/next; tool pages didn't link to guides/other tools.
12. No `llms.txt`; robots.txt allowed everything (good) but was minimal.
13. Font loading: Inter in 7 weights. No code-splitting for public pages
    (ToolPage/Guides/StaticPages in main bundle).
14. `/app` indexable and in sitemap, competing with `/` for category intent.
15. Contact form inputs had no labels/`htmlFor`; mobile menu button lacked
    `aria-expanded`; upload error had no `role="alert"`.

## Low

16. Meta author was the brand, not the person. OG image exists (1200×630
    declared). No `<img>` content images exist on public pages (icons only),
    so alt-text surface is minimal. Pre-existing TypeScript errors (63) in
    workspace/pdf code — build script is `vite build` only, so they don't
    block deploys, but they should be cleaned up separately.

## Performance baseline (measured, `npm run build` before changes)

- Main chunk `index-*.js`: 429.67 kB (gzip 115.23 kB)
- Workspace chunk: 566.99 kB (gzip 182.62 kB), lazy-loaded
- CSS: 49.13 kB (gzip 8.29 kB); dist total 2.7 MB
- No Lighthouse available in the sandbox — no scores are claimed anywhere.
