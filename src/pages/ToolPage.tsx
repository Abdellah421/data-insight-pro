import React from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FileText, FileSpreadsheet, Filter, BarChart2, CheckCircle2, ArrowRight, Sparkles,
  ShieldCheck, Zap, LogIn, LogOut, AlertTriangle, BookOpen,
} from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import AdSlot from '../components/AdSlot';
import NotFoundPage from './NotFoundPage';
import { Seo, Breadcrumbs, FaqSection } from '../seo/Seo';
import {
  TOOLS, toolById, guideBySlug, metaForPath, graphSchema, breadcrumbSchema,
  faqSchema, webPageSchema,
} from '../seo/meta';

const ICONS: Record<string, React.ReactNode> = {
  'csv-analyzer': <FileText className="w-8 h-8 text-green-600" aria-hidden="true" />,
  'excel-analyzer': <FileSpreadsheet className="w-8 h-8 text-emerald-600" aria-hidden="true" />,
  'data-cleaner': <Filter className="w-8 h-8 text-blue-600" aria-hidden="true" />,
  'data-visualizer': <BarChart2 className="w-8 h-8 text-purple-600" aria-hidden="true" />,
};

export const ToolPage: React.FC = () => {
  const { toolId } = useParams<{ toolId: string }>();
  const config = toolId ? toolById(toolId) : undefined;
  if (!config) return <NotFoundPage />;

  const meta = metaForPath(config.path);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: config.name, path: config.path },
  ];
  const schema = graphSchema([
    webPageSchema(meta, config.h1),
    breadcrumbSchema(crumbs),
    faqSchema(config.faq),
  ]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-gray-900">
      <Seo meta={meta} schema={schema} />
      <Navbar />
      <main className="flex-1">
        <section className="pt-10 pb-14 bg-gradient-to-b from-blue-50/70 to-slate-50 border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <Breadcrumbs items={crumbs} />
            <div className="text-center">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-md border border-gray-200 flex items-center justify-center mx-auto mb-6">
                {ICONS[config.id]}
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
                {config.h1}
              </h1>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed mb-8">
                {config.summary}
              </p>
              <Link
                to="/app"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-blue-600 text-white font-bold text-base shadow-lg shadow-blue-600/30 hover:bg-blue-700 transition"
              >
                <Sparkles className="w-5 h-5 text-amber-300" aria-hidden="true" />
                <span>Analyze Your Data Free</span>
                <ArrowRight className="w-5 h-5" aria-hidden="true" />
              </Link>
              <p className="mt-6 flex items-center justify-center gap-2 text-xs font-semibold text-gray-500">
                <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Free · No account needed · Your file stays in your browser</span>
              </p>
            </div>
          </div>
        </section>

        <AdSlot slotId={`tool-${config.id}-top`} className="max-w-4xl mx-auto" />

        <section className="py-14 bg-white border-b border-gray-100">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">What is the {config.name}?</h2>
              <p className="text-gray-700 leading-relaxed">{config.definition}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <Zap className="w-6 h-6 text-blue-600" aria-hidden="true" /> How it works
                </h2>
                <ol className="space-y-4">
                  {config.howItWorks.map((step, idx) => (
                    <li key={step.t} className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-gray-200">
                      <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-sm text-gray-700 leading-relaxed">
                        <strong className="text-gray-900">{step.t}.</strong> {step.d}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" aria-hidden="true" /> Key capabilities
                </h2>
                <ul className="space-y-3">
                  {config.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-3 bg-slate-50 p-4 rounded-xl border border-gray-200 text-sm font-medium text-gray-800">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-2xl border border-gray-200 bg-slate-50 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <LogIn className="w-5 h-5 text-blue-600" aria-hidden="true" /> Inputs
                </h2>
                <ul className="space-y-2 text-sm text-gray-700">
                  {config.inputs.map((i) => <li key={i}>• {i}</li>)}
                </ul>
              </div>
              <div className="rounded-2xl border border-gray-200 bg-slate-50 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <LogOut className="w-5 h-5 text-emerald-600" aria-hidden="true" /> Outputs
                </h2>
                <ul className="space-y-2 text-sm text-gray-700">
                  {config.outputs.map((o) => <li key={o}>• {o}</li>)}
                </ul>
              </div>
              <div className="rounded-2xl border border-amber-200 bg-amber-50 p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" aria-hidden="true" /> Limits
                </h2>
                <ul className="space-y-2 text-sm text-gray-700">
                  {config.limits.map((l) => <li key={l}>• {l}</li>)}
                </ul>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{config.example.title}</h2>
              <p className="text-gray-700 leading-relaxed">{config.example.body}</p>
            </div>

            <div className="overflow-x-auto">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{config.comparison.caption}</h2>
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <thead>
                  <tr>
                    {config.comparison.headers.map((h, i) => (
                      <th key={i} scope="col" className="border border-gray-200 bg-slate-100 px-4 py-3 text-left font-bold text-gray-900">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {config.comparison.rows.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, i) =>
                        i === 0 ? (
                          <th key={i} scope="row" className="border border-gray-200 bg-slate-50 px-4 py-3 text-left font-semibold text-gray-900">{cell}</th>
                        ) : (
                          <td key={i} className="border border-gray-200 px-4 py-3 text-gray-700">{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="py-14 bg-slate-50 border-b border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <FaqSection faqs={config.faq} />
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <BookOpen className="w-6 h-6 text-blue-600" aria-hidden="true" /> Related guides
              </h2>
              <ul className="space-y-2">
                {config.relatedGuides.map((slug) => {
                  const g = guideBySlug(slug);
                  if (!g) return null;
                  return (
                    <li key={slug}>
                      <Link to={`/guides/${slug}`} className="text-blue-700 font-medium hover:underline">
                        {g.title}
                      </Link>
                    </li>
                  );
                })}
              </ul>
              <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Other free tools</h2>
              <ul className="space-y-2">
                {config.relatedTools.map((id) => {
                  const t = TOOLS.find((x) => x.id === id);
                  if (!t) return null;
                  return (
                    <li key={id}>
                      <Link to={t.path} className="text-blue-700 font-medium hover:underline">
                        {t.title}
                      </Link>
                      <span className="text-gray-600"> — {t.summary.split('.')[0]}.</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        <section className="py-16 bg-blue-600 text-white text-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-extrabold mb-4">Start analyzing now</h2>
            <p className="text-blue-100 mb-8">
              No installation or login required. Your file is analyzed in your browser and never uploaded.
            </p>
            <Link
              to="/app"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-white text-blue-700 font-bold text-base shadow-lg hover:bg-blue-50 transition"
            >
              <span>Analyze Your Data Free</span>
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default ToolPage;
