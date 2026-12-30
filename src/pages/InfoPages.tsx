import React from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, FileSpreadsheet, Filter, BarChart2, ArrowRight, ShieldCheck, Sparkles,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Seo, Breadcrumbs, FaqSection } from '../seo/Seo';
import {
  TOOLS, FAQS, DOCS, metaForPath, graphSchema, breadcrumbSchema, faqSchema, webPageSchema,
} from '../seo/meta';

const ICONS: Record<string, React.ReactNode> = {
  'csv-analyzer': <FileText className="w-6 h-6 text-green-600" aria-hidden="true" />,
  'excel-analyzer': <FileSpreadsheet className="w-6 h-6 text-emerald-600" aria-hidden="true" />,
  'data-cleaner': <Filter className="w-6 h-6 text-blue-600" aria-hidden="true" />,
  'data-visualizer': <BarChart2 className="w-6 h-6 text-purple-600" aria-hidden="true" />,
};

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-gray-900">
      <Navbar />
      <main className="flex-1 py-12">{children}</main>
      <Footer />
    </div>
  );
}

export const ToolsIndexPage: React.FC = () => {
  const meta = metaForPath('/tools');
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }];
  return (
    <Shell>
      <Seo meta={meta} schema={graphSchema([webPageSchema(meta, 'Free Data Analysis Tools'), breadcrumbSchema(crumbs)])} />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs} />
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Free Data Analysis Tools</h1>
        <p className="text-lg text-gray-600 max-w-3xl leading-relaxed mb-4">
          DataInsight Pro is free online data analysis software: four focused tools that share one
          browser-based workspace. Open a CSV, Excel or JSON file (up to 10 MB) and explore, clean,
          visualize and analyze it — no signup, no installation, and your file is never uploaded to
          a server.
        </p>
        <p className="mb-10">
          <Link
            to="/app"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 text-white font-bold shadow-lg shadow-blue-600/30 hover:bg-blue-700 transition"
          >
            <Sparkles className="w-5 h-5 text-amber-300" aria-hidden="true" />
            Analyze Your Data Free
            <ArrowRight className="w-5 h-5" aria-hidden="true" />
          </Link>
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-14">
          {TOOLS.map((t) => (
            <article key={t.id} className="rounded-2xl border border-gray-200 bg-white p-6 flex flex-col">
              <div className="w-12 h-12 rounded-xl bg-slate-50 border border-gray-200 flex items-center justify-center mb-4">
                {ICONS[t.id]}
              </div>
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                <Link to={t.path} className="hover:text-blue-700">{t.title}</Link>
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed flex-1">{t.summary}</p>
              <p className="mt-4 text-xs font-semibold text-gray-500">
                Inputs: {t.inputs[0]}
              </p>
              <Link to={t.path} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline">
                How the {t.name} works <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">Which tool do I need?</h2>
        <div className="overflow-x-auto mb-12">
          <table className="w-full min-w-[560px] border-collapse text-sm bg-white">
            <thead>
              <tr>
                {['Your task', 'Tool', 'What you get'].map((h) => (
                  <th key={h} scope="col" className="border border-gray-200 bg-slate-100 px-4 py-3 text-left font-bold text-gray-900">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {[
                ['Understand a CSV export', 'CSV Analyzer', 'Column profile, statistics, missing values, duplicates'],
                ['Analyze a spreadsheet without Excel', 'Excel Analyzer', 'First-sheet profile, cleaning, charts, conversion to CSV'],
                ['Fix duplicates, blanks and outliers', 'Data Cleaner', 'Cleaned dataset + Python code for your steps'],
                ['Present the data as charts', 'Data Visualizer', 'Bar/line/scatter/pie charts, heatmap, PDF report'],
              ].map((row) => (
                <tr key={row[0]}>
                  <th scope="row" className="border border-gray-200 bg-slate-50 px-4 py-3 text-left font-semibold text-gray-900">{row[0]}</th>
                  <td className="border border-gray-200 px-4 py-3">
                    <Link
                      to={TOOLS.find((t) => t.name === row[1])?.path || '/tools'}
                      className="text-blue-700 font-medium hover:underline"
                    >
                      {row[1]}
                    </Link>
                  </td>
                  <td className="border border-gray-200 px-4 py-3 text-gray-700">{row[2]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="flex items-start gap-2 text-sm text-gray-600">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" aria-hidden="true" />
          <span>
            Every tool runs locally in your browser: files are parsed on your device and dataset
            contents are not sent to a server. Read the{' '}
            <Link to="/docs" className="text-blue-700 hover:underline">documentation</Link> for
            formats and limits, or the{' '}
            <Link to="/faq" className="text-blue-700 hover:underline">FAQ</Link> for straight answers
            about pricing and privacy.
          </span>
        </p>
      </div>
    </Shell>
  );
};

export const FaqPage: React.FC = () => {
  const meta = metaForPath('/faq');
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'FAQ', path: '/faq' }];
  return (
    <Shell>
      <Seo meta={meta} schema={graphSchema([webPageSchema(meta, 'Frequently Asked Questions'), breadcrumbSchema(crumbs), faqSchema(FAQS)])} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs} />
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Frequently Asked Questions</h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-10">
          Straight answers about DataInsight Pro — what it is, what it costs (nothing), what happens
          to your data (it stays in your browser), and which files it can open. For step-by-step
          help, see the <Link to="/docs" className="text-blue-700 hover:underline">documentation</Link> and{' '}
          <Link to="/guides" className="text-blue-700 hover:underline">guides</Link>.
        </p>
        <FaqSection faqs={FAQS} heading="Questions and answers" />
        <div className="mt-12 rounded-2xl bg-blue-600 p-8 text-center text-white">
          <h2 className="text-2xl font-bold mb-2">Still curious? Try it on your own file</h2>
          <p className="text-blue-100 mb-6 text-sm">
            Free, no signup, and your file never leaves your browser.
          </p>
          <Link
            to="/app"
            className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50 transition"
          >
            Analyze Your Data Free <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Shell>
  );
};

export const DocsPage: React.FC = () => {
  const meta = metaForPath('/docs');
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Documentation', path: '/docs' }];
  return (
    <Shell>
      <Seo meta={meta} schema={graphSchema([webPageSchema(meta, 'DataInsight Pro Documentation'), breadcrumbSchema(crumbs)])} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs} />
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">DataInsight Pro Documentation</h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-8">
          How the free online data analysis tool works: supported formats and limits, each workspace
          panel, exports, and the privacy model. For tutorials, see the{' '}
          <Link to="/guides" className="text-blue-700 hover:underline">guides</Link>; for quick
          answers, the <Link to="/faq" className="text-blue-700 hover:underline">FAQ</Link>.
        </p>
        <nav aria-label="Documentation contents" className="mb-10 rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="text-lg font-bold text-gray-900 mb-3">Contents</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            {DOCS.map((d) => (
              <li key={d.id}>
                <a href={`#${d.id}`} className="text-blue-700 hover:underline">{d.title}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="space-y-10">
          {DOCS.map((d) => (
            <section key={d.id} id={d.id} className="scroll-mt-24 rounded-2xl border border-gray-200 bg-white p-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-3">{d.title}</h2>
              {d.body?.map((p) => (
                <p key={p.slice(0, 40)} className="text-gray-700 leading-relaxed mb-3">{p}</p>
              ))}
              {d.bullets && (
                <ul className="space-y-2 text-gray-700 leading-relaxed">
                  {d.bullets.map((b) => (
                    <li key={b.slice(0, 40)} className="flex items-start gap-2">
                      <span aria-hidden="true" className="mt-1 text-blue-600">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <p className="mt-10 text-sm text-gray-600">
          Ready to start?{' '}
          <Link to="/app" className="text-blue-700 font-semibold hover:underline">
            Open the free workspace
          </Link>{' '}
          or browse the <Link to="/tools" className="text-blue-700 hover:underline">tools</Link>.
        </p>
      </div>
    </Shell>
  );
};
