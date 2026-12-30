import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { SITE_URL } from '../config/site';
import type { PageMeta } from './meta';
import { SITE } from './meta';

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    const m = selector.match(/\[(name|property)="([^"]+)"\]/);
    if (m) el.setAttribute(m[1], m[2]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

/**
 * Applies per-route title/meta/canonical/OG/Twitter/robots + JSON-LD on the
 * client. The same values are prerendered into static HTML at build time
 * (scripts/prerender.mjs) so crawlers that do not run JS see them too.
 */
export const Seo: React.FC<{ meta: PageMeta; schema?: object }> = ({ meta, schema }) => {
  useEffect(() => {
    const url = `${SITE_URL}${meta.path === '/' ? '/' : meta.path}`;
    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[name="robots"]', 'content', meta.robots || 'index, follow');
    setMeta('meta[property="og:type"]', 'content', meta.type || 'website');
    setMeta('meta[property="og:site_name"]', 'content', SITE.name);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;

    const prev = document.head.querySelector('script[data-seo-schema]');
    if (prev) prev.remove();
    if (schema) {
      const s = document.createElement('script');
      s.type = 'application/ld+json';
      s.setAttribute('data-seo-schema', 'true');
      s.textContent = JSON.stringify(schema);
      document.head.appendChild(s);
    }
  }, [meta, schema]);

  return null;
};

export const Breadcrumbs: React.FC<{ items: { name: string; path: string }[] }> = ({ items }) => (
  <nav aria-label="Breadcrumb" className="mb-6">
    <ol className="flex flex-wrap items-center gap-1 text-sm text-gray-500">
      {items.map((item, i) => (
        <li key={item.path} className="flex items-center gap-1">
          {i > 0 && <ChevronRight className="w-4 h-4 text-gray-300" aria-hidden="true" />}
          {i === items.length - 1 ? (
            <span aria-current="page" className="font-medium text-gray-700">{item.name}</span>
          ) : (
            <Link to={item.path} className="hover:text-blue-700 hover:underline">{item.name}</Link>
          )}
        </li>
      ))}
    </ol>
  </nav>
);

/** FAQ rendered with native <details> so answers are always in the DOM (AEO + no-JS). */
export const FaqSection: React.FC<{ faqs: { q: string; a: string }[]; heading?: string }> = ({
  faqs,
  heading = 'Frequently Asked Questions',
}) => (
  <section aria-label={heading}>
    <h2 className="text-2xl font-bold text-gray-900 mb-6">{heading}</h2>
    <div className="space-y-3">
      {faqs.map((f) => (
        <details key={f.q} className="group rounded-xl border border-gray-200 bg-white">
          <summary className="cursor-pointer list-none px-5 py-4 font-semibold text-gray-900 marker:hidden [&::-webkit-details-marker]:hidden">
            {f.q}
          </summary>
          <p className="px-5 pb-5 text-sm leading-relaxed text-gray-600">{f.a}</p>
        </details>
      ))}
    </div>
  </section>
);
