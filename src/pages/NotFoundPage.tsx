import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, SearchX } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Seo } from '../seo/Seo';
import { TOOLS, GUIDES, metaForPath } from '../seo/meta';

export const NotFoundPage: React.FC = () => {
  const location = useLocation();
  const meta = { ...metaForPath(location.pathname), path: location.pathname, robots: 'noindex, follow' };
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-gray-900">
      <Seo meta={meta} />
      <Navbar />
      <main className="flex-1 py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SearchX className="w-14 h-14 text-blue-600 mx-auto mb-6" aria-hidden="true" />
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">404 — Page not found</h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            The page <code className="bg-gray-100 px-1.5 py-0.5 rounded text-base">{location.pathname}</code>{' '}
            does not exist on DataInsight Pro. It may have moved, or the link may contain a typo.
          </p>
          <Link
            to="/app"
            className="inline-flex items-center gap-2 px-7 py-4 rounded-xl bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/30 hover:bg-blue-700 transition"
          >
            Analyze Your Data Free <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 gap-8 text-left">
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Free tools</h2>
              <ul className="space-y-2 text-sm">
                <li><Link to="/tools" className="text-blue-700 hover:underline">All data analysis tools</Link></li>
                {TOOLS.map((t) => (
                  <li key={t.id}><Link to={t.path} className="text-blue-700 hover:underline">{t.title}</Link></li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 mb-3">Guides</h2>
              <ul className="space-y-2 text-sm">
                <li><Link to="/guides" className="text-blue-700 hover:underline">All guides</Link></li>
                {GUIDES.slice(0, 4).map((g) => (
                  <li key={g.slug}><Link to={`/guides/${g.slug}`} className="text-blue-700 hover:underline">{g.title}</Link></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default NotFoundPage;
