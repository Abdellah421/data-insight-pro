import content from '../content/site-content.json';
import { SITE_URL } from '../config/site';

export interface ToolContent {
  id: string; path: string; name: string; title: string; h1: string;
  metaTitle: string; metaDescription: string; summary: string; definition: string;
  inputs: string[]; outputs: string[]; limits: string[];
  howItWorks: { t: string; d: string }[]; features: string[];
  example: { title: string; body: string };
  comparison: { caption: string; headers: string[]; rows: string[][] };
  faq: { q: string; a: string }[]; relatedGuides: string[]; relatedTools: string[];
}
export interface GuideContent {
  slug: string; title: string; metaTitle: string; description: string; readTime: string;
  intro: string;
  sections: { h2: string; paragraphs?: string[]; bullets?: string[]; steps?: { t: string; d: string }[] }[];
  faq: { q: string; a: string }[]; relatedTool: string;
}
export interface FaqItem { q: string; a: string }

export const TOOLS = content.tools as ToolContent[];
export const GUIDES = content.guides as GuideContent[];
export const FAQS = content.faqs as FaqItem[];
export const DOCS = content.docs as { id: string; title: string; body?: string[]; bullets?: string[] }[];
export const PAGES = content.pages as Record<string, { metaTitle: string; metaDescription: string; h1: string; robots?: string }>;
export const SITE = content.site;

export const toolById = (id: string) => TOOLS.find((t) => t.id === id);
export const guideBySlug = (slug: string) => GUIDES.find((g) => g.slug === slug);
export const abs = (path: string) => `${SITE_URL}${path === '/' ? '/' : path}`;

export interface PageMeta {
  path: string; title: string; description: string; robots?: string;
  type?: 'website' | 'article';
}

export function metaForPath(path: string): PageMeta {
  const tool = TOOLS.find((t) => t.path === path);
  if (tool) return { path, title: tool.metaTitle, description: tool.metaDescription };
  const guide = GUIDES.find((g) => `/guides/${g.slug}` === path);
  if (guide) return { path, title: guide.metaTitle, description: guide.description, type: 'article' };
  const page = PAGES[path];
  if (page) return { path, title: page.metaTitle, description: page.metaDescription, robots: page.robots };
  return { path, title: `Page Not Found | ${SITE.name}`, description: 'The page you requested could not be found on DataInsight Pro.', robots: 'noindex, follow' };
}

/** One canonical app entity for the whole site; tool pages reference it, they do not clone it. */
export function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: SITE.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/logo.svg`,
    email: SITE.email,
    founder: { '@type': 'Person', name: SITE.owner },
    description: `${SITE.name} is ${SITE.category.toLowerCase()}: ${SITE.valueProposition.charAt(0).toLowerCase()}${SITE.valueProposition.slice(1)}`,
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE.name,
    url: `${SITE_URL}/`,
    publisher: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  };
}

export function softwareApplicationSchema() {
  return {
    '@type': 'SoftwareApplication',
    '@id': `${SITE_URL}/#app`,
    name: SITE.name,
    url: `${SITE_URL}/`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web browser',
    description: SITE.description,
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
    // No aggregateRating/review: there are no genuine public reviews yet.
    // Adding invented ratings would violate Google policy and user rules.
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

export function faqSchema(faqs: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleSchema(guide: GuideContent) {
  return {
    '@type': 'Article',
    headline: guide.title,
    description: guide.description,
    url: abs(`/guides/${guide.slug}`),
    inLanguage: 'en',
    author: { '@type': 'Person', name: SITE.owner },
    publisher: { '@id': `${SITE_URL}/#organization` },
    mainEntityOfPage: abs(`/guides/${guide.slug}`),
  };
}

export function webPageSchema(meta: PageMeta, name: string) {
  return {
    '@type': 'WebPage',
    '@id': `${abs(meta.path)}#webpage`,
    url: abs(meta.path),
    name,
    description: meta.description,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#app` },
    inLanguage: 'en',
  };
}

export function graphSchema(nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
