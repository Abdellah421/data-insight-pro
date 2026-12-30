# DataInsight Pro — SEO / AEO / GEO / AIO / SXO Strategy

Date: 2026-12-30. Priorities are qualitative judgment from search-intent fit and
competitor page patterns — no search-volume numbers are claimed.

## Entity (GEO/AIO) — one consistent identity everywhere

- Brand: **DataInsight Pro**
- Category: **Online Data Analysis Software**
- Value proposition: **Free online tools for analyzing, cleaning and visualizing data.**
- Differentiator that is actually true: breadth in one browser tool
  (explore → clean → transform → visualize → stats/ML → PDF/Python export)
  with files never uploaded, no signup. Privacy/no-signup alone is table stakes
  among competitors (Ulkaa, CleanCSV, xplor.me, AutoAnalyst all claim it);
  explicit limits + methodology + breadth are the differentiators.
- One canonical app entity in schema (`/#app`), referenced by pages, not cloned.
  No ratings/reviews in schema: there are no genuine public reviews, and Google
  requires a real `aggregateRating`/`review` for SoftwareApplication rich
  results. Inventing them would violate policy.
- FAQPage schema is included as accurate machine-readable description for
  answer/AI engines. Google ended FAQ rich results for sites like this
  (restricted Aug 2023; reported fully removed in 2026) — expect no FAQ stars.

## Keyword-to-page map

| Intent cluster | Priority | Owner page | Notes |
|---|---|---|---|
| free online data analysis tool / analyze data online free | High | `/` | Homepage owns category; `/app` is product surface (noindex), `/tools` is the hub |
| online CSV analyzer / analyze CSV online | High | `/tools/csv-analyzer` | Guide `analyze-csv-online` stays how-to, links to tool |
| Excel data analysis online / XLSX analyzer | High | `/tools/excel-analyzer` | Surface ".xlsx/.xls, first sheet only, no Excel needed" |
| data visualization tool / charts from CSV online | High | `/tools/data-visualizer` | Guide `excel-charts` owns chart-choice how-to |
| CSV cleaner online / clean data online | High | `/tools/data-cleaner` | Guides `clean-data-online`, `remove-duplicates` are tutorials, not transactional |
| data analysis without coding / no-code analysis | Med-High | `/` section + `/faq` | Position as point-and-click, never as "AI chat" (ML ≠ AI analyst) |
| analyze CSV without uploading / browser-only | Med-High | `/` + `/privacy` + `/docs` | Trust support, no thin standalone page |
| free data tools online (hub intent) | Med | `/tools` | Comparison table by task/input/output |
| how to analyze CSV / clean data / CSV vs Excel | Med | `/guides/*` | Informational; each ends with one tool CTA |
| pivot table online / correlation analysis online | Med | existing guides | Dedicated tool pages only if deep-linked presets are built |
| JSON analyzer online | Med | future `/tools/json-analyzer` | Only with JSON-specific content (array shape, errors, examples); a CSV-page clone would cannibalize |
| is DataInsight Pro free / pricing | Med | `/pricing` + `/faq` | Say exactly what is free; no future-tier ambiguity |
| documentation / how to use DataInsight Pro | Med | `/docs` | Product-operation queries; guides own concepts |
| product questions (formats, limits, privacy) | Med | `/faq` | Full answers once; tool pages keep short task FAQs |

Cannibalization rules: tool page = "do it now", guide = "learn how/why";
distinct titles/H1s/intros. FAQ answers marked up once per page context,
short versions on tools, canonical full set on `/faq`.

## Page architecture

`/` category + value prop + tools + no-code definition + guides + FAQ →
`/tools` hub → 4 tool pages (definition, how-it-works, capabilities,
inputs/outputs/limits, worked example, honest comparison table, FAQ,
related guides/tools) → `/app` workspace (noindex).
`/guides` index → 7 guides (steps, checklists, FAQ, tool CTA, prev/next).
`/docs` documentation index (formats/limits, panels, exports, privacy,
troubleshooting). `/faq` 12 product answers. `/pricing`, `/about`,
`/contact`, `/privacy`, `/terms`. Real 404 with tool/guide links.

## Internal linking

Nav: Tools / Guides / Docs / FAQ / Pricing / About + CTA. Footer: all tools,
guides, docs, FAQ, legal, contact. Tool pages ↔ related guides + other tools.
Guides → related tool + prev/next. Homepage → tools, guides, FAQ, docs.
Breadcrumbs (visible + BreadcrumbList schema) on every subpage.

## Rendering strategy (the CSR fix)

Build-time prerender, no framework migration: `scripts/prerender.mjs` runs
after `vite build` and writes `dist/<route>/index.html` for all 22 public
routes with unique title/meta/canonical/robots/OG/Twitter, JSON-LD, and
semantic HTML content matching the React page (same source:
`src/content/site-content.json`). React replaces `#root` on load (no
hydration). Vercel serves the static file before the SPA rewrite; unknown
routes fall through to the SPA 404 page (client sets noindex + title).
Sitemap (21 indexable URLs, `/app` excluded), robots.txt and llms.txt are
generated from the same content source at build time.

## SXO

Above-the-fold value prop + "Analyze Your Data Free" CTA on home/tools;
honest limits next to claims; upload panel states format/size/privacy before
the dropzone; sample dataset for zero-risk trial; FAQ answers always in DOM
(`<details>`); no popups; AdSlot/consent behavior unchanged.

## Measurement

1. Google Search Console (see IMPLEMENTATION_REPORT.md for steps): verify
   property, submit sitemap, request indexing for `/`, `/tools`, 4 tool
   pages, `/guides`, `/faq`, `/docs`. Watch impressions/CTR per landing page
   and queries per tool page; fix cannibalization if a guide outranks its tool.
2. Bing Webmaster Tools: import from GSC, submit same sitemap.
3. Product analytics: hook exists (`src/utils/analytics.ts`) but is OFF.
   Enable only with an owner-controlled endpoint
   (`VITE_ANALYTICS_ENDPOINT`), after updating the Privacy Policy and checking
   consent requirements. Events: page views, CTA clicks, upload start by
   format, analysis completion, exports — never dataset contents.
4. AdSense: reapply only after the new pages are indexed and the site has
   some real usage; content depth + crawlability were the likely refusal
   drivers. Keep ads consent-gated as today.

## Content roadmap (quality over quantity)

- Next guide candidates (only with real depth): "What is exploratory data
  analysis?", "How to handle missing values", "Descriptive statistics
  explained with an example dataset".
- `/tools/json-analyzer` if JSON-specific content + examples are written.
- Deep-link presets (e.g. `/app?tool=duplicates`) before creating any
  single-task landing pages (pivot/correlation/duplicates).
- Collect genuine user reviews before ever adding rating schema.
