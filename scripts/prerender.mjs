/**
 * Build-time prerender for public routes.
 *
 * Why: the app is a Vite SPA. Without this, every URL serves the same
 * index.html (homepage title/description/canonical) and an empty #root,
 * so crawlers that don't execute JS — and AI/answer engines — see no
 * page-specific content at all.
 *
 * What: after `vite build`, this script writes dist/<route>/index.html for
 * every public route, derived from the built dist/index.html template with:
 *   - unique <title>, meta description, canonical, robots, OG + Twitter tags
 *   - JSON-LD structured data (same graph the React app injects client-side)
 *   - meaningful semantic HTML inside #root matching the page's real content
 *     (H1, summary/definition, steps, features, FAQ, internal links)
 * React replaces #root content on load (createRoot, not hydration), so there
 * is no hydration mismatch. Vercel serves the static file for a route before
 * applying the SPA rewrite, and unknown routes still fall through to the SPA
 * which renders the 404 page.
 *
 * Also regenerates dist/sitemap.xml, dist/robots.txt and dist/llms.txt from
 * the same content source (src/content/site-content.json) so they cannot
 * drift from the actual routes.
 *
 * Run: node scripts/prerender.mjs   (wired into `npm run build`)
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
const content = JSON.parse(readFileSync(join(root, 'src/content/site-content.json'), 'utf8'));
const { site, tools, guides, faqs, docs, pages } = content;
const SITE_URL = site.url;
const TODAY = new Date().toISOString().slice(0, 10);

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const abs = (p) => `${SITE_URL}${p === '/' ? '/' : p}`;

// ---------- schema (mirrors src/seo/meta.ts) ----------
const organization = {
  '@type': 'Organization', '@id': `${SITE_URL}/#organization`, name: site.name,
  url: `${SITE_URL}/`, logo: `${SITE_URL}/logo.svg`, email: site.email,
  founder: { '@type': 'Person', name: site.owner },
  description: `${site.name} is ${site.category.toLowerCase()}: ${site.valueProposition.charAt(0).toLowerCase()}${site.valueProposition.slice(1)}`,
};
const website = {
  '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: site.name, url: `${SITE_URL}/`,
  publisher: { '@id': `${SITE_URL}/#organization` }, inLanguage: 'en',
};
const software = {
  '@type': 'SoftwareApplication', '@id': `${SITE_URL}/#app`, name: site.name, url: `${SITE_URL}/`,
  applicationCategory: 'BusinessApplication', operatingSystem: 'Web browser',
  description: site.description,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  featureList: [
    'CSV, Excel (.xlsx, .xls) and JSON analysis in the browser',
    'Data profiling: column types, missing values, duplicates, statistics',
    'Data cleaning and transformation with recorded workflow',
    'Interactive charts and correlation heatmap',
    'Pivot-style group summaries and statistical tests',
    'Basic machine learning (regression, classification, PCA)',
    'Export cleaned data (CSV, Excel, JSON), PDF report and Python code',
  ],
  publisher: { '@id': `${SITE_URL}/#organization` },
};
const breadcrumbs = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path),
  })),
});
const faqSchema = (items) => ({
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({
    '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});
const webPage = (path, name, description) => ({
  '@type': 'WebPage', '@id': `${abs(path)}#webpage`, url: abs(path), name, description,
  isPartOf: { '@id': `${SITE_URL}/#website` }, about: { '@id': `${SITE_URL}/#app` }, inLanguage: 'en',
});
const graph = (nodes) => ({ '@context': 'https://schema.org', '@graph': nodes });

// ---------- static body fragments ----------
const nav = `<header><nav aria-label="Main"><a href="/">${esc(site.name)}</a> · <a href="/tools">Tools</a> · <a href="/guides">Guides</a> · <a href="/docs">Docs</a> · <a href="/faq">FAQ</a> · <a href="/pricing">Pricing</a> · <a href="/about">About</a> · <a href="/app">Analyze Your Data Free</a></nav></header>`;
const footer = `<footer><p>${esc(site.name)} is free online data analysis software: tools for analyzing, cleaning and visualizing CSV, Excel and JSON data, entirely in your browser. Files are never uploaded to a server.</p><nav aria-label="Footer">${tools
  .map((t) => `<a href="${t.path}">${esc(t.title)}</a>`)
  .join(' · ')} · <a href="/guides">Guides</a> · <a href="/docs">Documentation</a> · <a href="/faq">FAQ</a> · <a href="/about">About</a> · <a href="/contact">Contact</a> · <a href="/privacy">Privacy Policy</a> · <a href="/terms">Terms of Service</a></nav></footer>`;
const crumbHtml = (items) =>
  `<nav aria-label="Breadcrumb"><ol>${items
    .map((it, i) =>
      i === items.length - 1
        ? `<li aria-current="page">${esc(it.name)}</li>`
        : `<li><a href="${it.path}">${esc(it.name)}</a></li>`,
    )
    .join('')}</ol></nav>`;
const faqHtml = (items) =>
  `<section><h2>Frequently Asked Questions</h2>${items
    .map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`)
    .join('')}</section>`;
const cta = `<p><a href="/app"><strong>Analyze Your Data Free</strong></a> — no signup, no installation, your file stays in your browser.</p>`;
const list = (items) => `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;

function toolBody(t) {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }, { name: t.name, path: t.path }];
  const guideLinks = t.relatedGuides
    .map((slug) => guides.find((g) => g.slug === slug))
    .filter(Boolean)
    .map((g) => `<li><a href="/guides/${g.slug}">${esc(g.title)}</a></li>`)
    .join('');
  const toolLinks = t.relatedTools
    .map((id) => tools.find((x) => x.id === id))
    .filter(Boolean)
    .map((x) => `<li><a href="${x.path}">${esc(x.title)}</a></li>`)
    .join('');
  const table = `<table><caption>${esc(t.comparison.caption)}</caption><thead><tr>${t.comparison.headers
    .map((h) => `<th scope="col">${esc(h)}</th>`)
    .join('')}</tr></thead><tbody>${t.comparison.rows
    .map((r) => `<tr>${r.map((c, i) => (i === 0 ? `<th scope="row">${esc(c)}</th>` : `<td>${esc(c)}</td>`)).join('')}</tr>`)
    .join('')}</tbody></table>`;
  return {
    crumbs,
    html: `${crumbHtml(crumbs)}<main><h1>${esc(t.h1)}</h1><p>${esc(t.summary)}</p>${cta}
<h2>What is the ${esc(t.name)}?</h2><p>${esc(t.definition)}</p>
<h2>How it works</h2><ol>${t.howItWorks.map((s) => `<li><strong>${esc(s.t)}.</strong> ${esc(s.d)}</li>`).join('')}</ol>
<h2>Key capabilities</h2>${list(t.features)}
<h2>Inputs</h2>${list(t.inputs)}<h2>Outputs</h2>${list(t.outputs)}<h2>Limits</h2>${list(t.limits)}
<h2>${esc(t.example.title)}</h2><p>${esc(t.example.body)}</p>
<h2>${esc(t.comparison.caption)}</h2>${table}
${faqHtml(t.faq)}
<h2>Related guides</h2><ul>${guideLinks}</ul>
<h2>Other free tools</h2><ul>${toolLinks}</ul>${cta}</main>`,
    schema: graph([webPage(t.path, t.h1, t.metaDescription), breadcrumbs(crumbs), faqSchema(t.faq)]),
  };
}

function guideBody(g) {
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }, { name: g.title, path: `/guides/${g.slug}` }];
  const sections = g.sections
    .map((s) => {
      let h = `<h2>${esc(s.h2)}</h2>`;
      if (s.paragraphs) h += s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('');
      if (s.bullets) h += list(s.bullets);
      if (s.steps)
        h += `<ol>${s.steps.map((st) => `<li><h3>${esc(st.t)}</h3><p>${esc(st.d)}</p></li>`).join('')}</ol>`;
      return h;
    })
    .join('');
  const tool = tools.find((t) => t.id === g.relatedTool);
  return {
    crumbs,
    html: `${crumbHtml(crumbs)}<main><article><h1>${esc(g.title)}</h1><p>${esc(g.readTime)} · By ${esc(site.owner)}, ${esc(site.name)}</p><p>${esc(g.intro)}</p>${sections}${faqHtml(g.faq)}${cta}${
      tool ? `<p>Related tool: <a href="${tool.path}">${esc(tool.title)}</a></p>` : ''
    }</article></main>`,
    schema: graph([
      {
        '@type': 'Article', headline: g.title, description: g.description,
        url: abs(`/guides/${g.slug}`), inLanguage: 'en',
        author: { '@type': 'Person', name: site.owner },
        publisher: { '@id': `${SITE_URL}/#organization` },
        mainEntityOfPage: abs(`/guides/${g.slug}`),
      },
      breadcrumbs(crumbs),
      faqSchema(g.faq),
    ]),
  };
}

const homeBody = () => ({
  crumbs: [{ name: 'Home', path: '/' }],
  html: `<main><h1>Analyze Your Data Online, For Free</h1>
<p>DataInsight Pro is free online data analysis software. Upload a CSV, Excel or JSON file (up to 10 MB) to explore statistics, clean your data and create visualizations — no signup, no installation, and your file is analyzed in your browser, never uploaded to a server.</p>${cta}
<h2>Analyze your data in 4 simple steps</h2><ol>
<li><strong>Upload your data.</strong> Drag and drop your CSV, Excel or JSON dataset. Parsing runs entirely inside your browser.</li>
<li><strong>Explore and clean.</strong> View summaries, column statistics, missing values and duplicates, then fix them with one click.</li>
<li><strong>Analyze and visualize.</strong> Interactive charts, correlation heatmaps, statistical tests, pivot summaries and basic machine learning.</li>
<li><strong>Export your results.</strong> Cleaned data (CSV, Excel, JSON), a PDF report, or Python code for your steps.</li></ol>
<h2>Free data analysis tools</h2><ul>${tools.map((t) => `<li><a href="${t.path}">${esc(t.title)}</a> — ${esc(t.summary)}</li>`).join('')}</ul>
<h2>Data analysis without coding</h2><p>Exploratory data analysis is point-and-click: open the file, read the automatic profile, then clean, chart and export. If you do write code, DataInsight Pro generates Python (Pandas) code for your cleaning steps.</p>
<h2>Guides</h2><ul>${guides.map((g) => `<li><a href="/guides/${g.slug}">${esc(g.title)}</a></li>`).join('')}</ul>
${faqHtml(faqs.slice(0, 6))}${cta}</main>`,
  schema: graph([organization, website, software, webPage('/', 'DataInsight Pro — Free Online Data Analysis Tool', pages['/'].metaDescription), faqSchema(faqs.slice(0, 6))]),
});

function simpleBody(path, innerHtml, schemaNodes) {
  const name = pages[path].h1;
  const crumbs = [{ name: 'Home', path: '/' }, { name, path }];
  return {
    crumbs,
    html: `${crumbHtml(crumbs)}<main><h1>${esc(name)}</h1>${innerHtml}</main>`,
    schema: graph([webPage(path, name, pages[path].metaDescription), breadcrumbs(crumbs), ...(schemaNodes || [])]),
  };
}

const routes = [];
function addRoute(path, title, description, body, opts = {}) {
  routes.push({ path, title, description, body: body.html, schema: body.schema, robots: opts.robots, type: opts.type || 'website', priority: opts.priority, changefreq: opts.changefreq || 'monthly', index: opts.index !== false });
}

addRoute('/', pages['/'].metaTitle, pages['/'].metaDescription, homeBody(), { priority: '1.0', changefreq: 'weekly' });
addRoute('/app', pages['/app'].metaTitle, pages['/app'].metaDescription,
  simpleBody('/app', `<p>Open a CSV, Excel or JSON file (up to 10 MB) and explore, clean, visualize and analyze it free in your browser. No signup required; your file is never uploaded to a server.</p>${cta}<h2>Tools</h2><ul>${tools.map((t) => `<li><a href="${t.path}">${esc(t.title)}</a></li>`).join('')}</ul>`),
  { robots: 'noindex, follow', index: false });

addRoute('/tools', pages['/tools'].metaTitle, pages['/tools'].metaDescription,
  simpleBody('/tools', `<p>DataInsight Pro is free online data analysis software: four focused tools that share one browser-based workspace. Open a CSV, Excel or JSON file (up to 10 MB) and explore, clean, visualize and analyze it — no signup, no installation, and your file is never uploaded to a server.</p>${cta}${tools
    .map((t) => `<h2><a href="${t.path}">${esc(t.title)}</a></h2><p>${esc(t.summary)}</p><p>Inputs: ${esc(t.inputs[0])}</p>`)
    .join('')}<p>Read the <a href="/docs">documentation</a> for formats and limits, or the <a href="/faq">FAQ</a> for pricing and privacy answers.</p>`),
  { priority: '0.9', changefreq: 'weekly' });

for (const t of tools) addRoute(t.path, t.metaTitle, t.metaDescription, toolBody(t), { priority: '0.8', changefreq: 'weekly' });

addRoute('/guides', pages['/guides'].metaTitle, pages['/guides'].metaDescription,
  simpleBody('/guides', `<p>Practical, jargon-free guides to analyzing CSV, Excel and JSON data with free online tools.</p><ul>${guides
    .map((g) => `<li><a href="/guides/${g.slug}">${esc(g.title)}</a> — ${esc(g.description)}</li>`)
    .join('')}</ul>${cta}`),
  { priority: '0.8', changefreq: 'weekly' });

for (const g of guides)
  addRoute(`/guides/${g.slug}`, g.metaTitle, g.description, guideBody(g), { priority: '0.7', type: 'article' });

addRoute('/faq', pages['/faq'].metaTitle, pages['/faq'].metaDescription,
  simpleBody('/faq', `<p>Straight answers about DataInsight Pro — what it is, what it costs (nothing), what happens to your data (it stays in your browser), and which files it can open.</p>${faqHtml(faqs)}${cta}`, [faqSchema(faqs)]),
  { priority: '0.7' });

addRoute('/docs', pages['/docs'].metaTitle, pages['/docs'].metaDescription,
  simpleBody('/docs', `<p>How the free online data analysis tool works: supported formats and limits, each workspace panel, exports, and the privacy model.</p>${docs
    .map((d) => `<section id="${d.id}"><h2>${esc(d.title)}</h2>${(d.body || []).map((p) => `<p>${esc(p)}</p>`).join('')}${d.bullets ? list(d.bullets) : ''}</section>`)
    .join('')}${cta}`),
  { priority: '0.7' });

addRoute('/pricing', pages['/pricing'].metaTitle, pages['/pricing'].metaDescription,
  simpleBody('/pricing', `<p>DataInsight Pro is free online data analysis software. Every tool — exploring, cleaning, transforming, visualizing, statistics, machine learning and exports — is available to everyone, without an account, a credit card or a trial clock. The site is supported by advertising, shown only if you accept cookies.</p><h2>What are the limits?</h2><p>The honest limits are technical, not paywalled: files up to 10 MB, Excel workbooks are read from the first sheet, JSON must be an array of objects, and analysis runs in your browser so performance depends on your device. There is no pro tier holding features back.</p>${faqHtml(faqs.filter((f) => ['Is DataInsight Pro free?', 'Do I need programming skills?', 'What is the maximum file size?'].includes(f.q)))}${cta}`),
  { priority: '0.6' });

addRoute('/about', pages['/about'].metaTitle, pages['/about'].metaDescription,
  simpleBody('/about', `<p><strong>DataInsight Pro</strong> is free online data analysis software: online tools for analyzing, cleaning and visualizing data. Open a CSV, Excel or JSON file in the browser and get an instant profile, cleaning tools, charts, statistics and exports — without installing software, writing code or creating an account.</p><h2>Why it runs in your browser</h2><p>Parsing, cleaning, statistics and chart rendering all run locally in your web browser. Dataset contents are never transmitted to a DataInsight Pro server.</p><h2>Who runs DataInsight Pro</h2><p>DataInsight Pro is built and maintained by <strong>${esc(site.owner)}</strong>, based in ${esc(site.ownerLocation)}. Contact: <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>.</p>${cta}`, [organization]),
  { priority: '0.5' });

addRoute('/contact', pages['/contact'].metaTitle, pages['/contact'].metaDescription,
  simpleBody('/contact', `<p>Feedback, bug reports and feature ideas are welcome. Email the maintainer, ${esc(site.owner)}, at <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>.</p>`),
  { priority: '0.4' });

addRoute('/privacy', pages['/privacy'].metaTitle, pages['/privacy'].metaDescription,
  simpleBody('/privacy', `<p>DataInsight Pro parses, cleans, analyzes and charts your datasets locally in your web browser. Dataset files and their contents are not uploaded to a DataInsight Pro server or stored in a cloud database.</p><h2>Local storage</h2><p>The workspace autosaves your project in your browser's local storage on your own device; your cookie-consent choice is also stored locally. Clearing browser site data removes both.</p><h2>Analytics</h2><p>DataInsight Pro does not currently run third-party analytics or tracking scripts.</p><h2>Advertising and cookies</h2><p>This site displays, or plans to display, ads served by Google AdSense. Advertising scripts load only after you accept cookies in the consent banner. Google uses cookies to serve ads based on your prior visits to this and other websites; you may opt out of personalized advertising at <a href="https://www.google.com/settings/ads">Google Ads Settings</a> or <a href="https://www.aboutads.info/choices/">aboutads.info/choices</a>. Your dataset files are never used for advertising.</p><p>Operated by ${esc(site.owner)} (${esc(site.ownerLocation)}). Privacy questions: <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>.</p>`),
  { priority: '0.4' });

addRoute('/terms', pages['/terms'].metaTitle, pages['/terms'].metaDescription,
  simpleBody('/terms', `<p>DataInsight Pro is a free online data analysis tool operated by ${esc(site.owner)}. You may use it for personal, educational, academic, commercial and professional data exploration, and you retain all rights to your datasets and outputs. The service is provided “as is” without warranty; statistical and machine learning outputs are exploratory aids — verify results before critical decisions.</p>`),
  { priority: '0.4' });

// ---------- render ----------
const templatePath = join(dist, 'index.html');
if (!existsSync(templatePath)) {
  console.error('prerender: dist/index.html not found — run vite build first');
  process.exit(1);
}
const template = readFileSync(templatePath, 'utf8');

function render(route) {
  let html = template;
  const url = abs(route.path);
  const replaceTag = (regex, replacement) => {
    if (regex.test(html)) html = html.replace(regex, replacement);
    else html = html.replace('</head>', `    ${replacement}\n  </head>`);
  };
  replaceTag(/<title>[\s\S]*?<\/title>/, `<title>${esc(route.title)}</title>`);
  replaceTag(/<meta name="description"[^>]*>/, `<meta name="description" content="${esc(route.description)}" />`);
  replaceTag(/<meta name="robots"[^>]*>/, `<meta name="robots" content="${route.robots || 'index, follow'}" />`);
  replaceTag(/<link rel="canonical"[^>]*>/, `<link rel="canonical" href="${url}" />`);
  replaceTag(/<meta property="og:type"[^>]*>/, `<meta property="og:type" content="${route.type}" />`);
  replaceTag(/<meta property="og:url"[^>]*>/, `<meta property="og:url" content="${url}" />`);
  replaceTag(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${esc(route.title)}" />`);
  replaceTag(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${esc(route.description)}" />`);
  replaceTag(/<meta name="twitter:title"[^>]*>/, `<meta name="twitter:title" content="${esc(route.title)}" />`);
  replaceTag(/<meta name="twitter:description"[^>]*>/, `<meta name="twitter:description" content="${esc(route.description)}" />`);

  const jsonLd = `<script type="application/ld+json" data-seo-schema="true">${JSON.stringify(route.schema).replace(/</g, '\\u003c')}</script>`;
  html = html.replace('</head>', `    ${jsonLd}\n  </head>`);

  const body = `<div data-prerendered="true">${nav}${route.body}${footer}</div>`;
  if (/<div id="root"><\/div>/.test(html)) {
    html = html.replace('<div id="root"></div>', `<div id="root">${body}</div>`);
  } else {
    html = html.replace(/<div id="root">[\s\S]*?<\/div>\s*<script/, `<div id="root">${body}</div>\n    <script`);
  }
  return html;
}

for (const route of routes) {
  const html = render(route);
  const outPath = route.path === '/' ? join(dist, 'index.html') : join(dist, route.path.slice(1), 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html);
  console.log(`prerendered ${route.path} -> ${outPath.replace(dist, 'dist')} (${html.length} bytes)`);
}

// 404.html for hosts that use it; Vercel SPA rewrite + React NotFoundPage cover the rest.
const notFound = render({
  path: '/404',
  title: `Page Not Found | ${site.name}`,
  description: 'The page you requested could not be found on DataInsight Pro.',
  robots: 'noindex, follow',
  type: 'website',
  body: `<main><h1>404 — Page not found</h1><p>The page you requested does not exist on DataInsight Pro.</p>${cta}<h2>Free tools</h2><ul>${tools.map((t) => `<li><a href="${t.path}">${esc(t.title)}</a></li>`).join('')}</ul></main>`,
  schema: graph([webPage('/404', 'Page Not Found', 'The page you requested could not be found on DataInsight Pro.')]),
});
writeFileSync(join(dist, '404.html'), notFound);
console.log('prerendered /404 -> dist/404.html');

// ---------- sitemap / robots / llms.txt ----------
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
  .filter((r) => r.index)
  .map(
    (r) => `  <url>
    <loc>${abs(r.path)}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority || '0.5'}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(dist, 'sitemap.xml'), sitemap);
console.log(`sitemap.xml: ${routes.filter((r) => r.index).length} URLs`);

const robots = `# DataInsight Pro — free online data analysis software
# All public pages are crawlable by search engines and AI/answer engines.
User-agent: *
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
writeFileSync(join(dist, 'robots.txt'), robots);
console.log('robots.txt written');

const llms = `# DataInsight Pro

> DataInsight Pro is free online data analysis software. It provides online tools for analyzing, cleaning and visualizing data: open a CSV, Excel or JSON file in your browser and explore, clean, chart and analyze it. No signup, no installation, and files are processed locally in the browser — dataset contents are never uploaded to a server.

## Key facts
- Price: free, no account, no paywall. Supported by advertising shown only after cookie consent.
- Supported formats: CSV (.csv), Excel (.xlsx, .xls — first sheet only), JSON (.json, array of objects).
- Maximum file size: 10 MB.
- Privacy: parsing, cleaning, statistics and charting run locally in the web browser.
- Exports: cleaned data (CSV, Excel, JSON), PDF report, generated Python (Pandas) code.
- Operator: ${site.owner}, ${site.ownerLocation}. Contact: ${site.email}

## Tools
${tools.map((t) => `- [${t.title}](${abs(t.path)}): ${t.summary}`).join('\n')}
- [All tools](${abs('/tools')}): compare the four tools by task, input and output.
- [Workspace](${abs('/app')}): the application itself.

## Documentation and answers
- [Documentation](${abs('/docs')}): formats, limits, workspace panels, exports, privacy model, troubleshooting.
- [FAQ](${abs('/faq')}): pricing, privacy, formats, limits and capability answers.
- [About](${abs('/about')}): what DataInsight Pro is, who runs it, and what it does not do.
- [Pricing](${abs('/pricing')}): free, with technical (not paywalled) limits.

## Guides
${guides.map((g) => `- [${g.title}](${abs(`/guides/${g.slug}`)}): ${g.description}`).join('\n')}
`;
writeFileSync(join(dist, 'llms.txt'), llms);
console.log('llms.txt written');
