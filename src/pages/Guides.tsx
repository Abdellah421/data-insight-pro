import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Clock, BookOpen, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import NotFoundPage from './NotFoundPage';
import { Seo, Breadcrumbs, FaqSection } from '../seo/Seo';
import {
  GUIDES, guideBySlug, toolById, metaForPath, graphSchema, breadcrumbSchema,
  faqSchema, articleSchema, webPageSchema, SITE,
} from '../seo/meta';

function Cta({ toolId }: { toolId: string }) {
  const tool = toolById(toolId);
  return (
    <div className="mt-10 rounded-2xl bg-blue-600 p-8 text-center text-white">
      <h2 className="text-2xl font-bold mb-2">Try it on your own data — free</h2>
      <p className="text-blue-100 mb-6 text-sm">
        {tool
          ? `Open the ${tool.name}, drop in your file, and get instant results. No signup, and your file never leaves your browser.`
          : 'Upload a CSV or Excel file and get instant analysis. No signup required.'}
      </p>
      <Link
        to="/app"
        className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-blue-700 hover:bg-blue-50 transition"
      >
        Analyze Your Data Free <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </Link>
      {tool && (
        <p className="mt-4 text-sm">
          <Link to={tool.path} className="underline text-blue-100 hover:text-white">
            Learn more about the {tool.name}
          </Link>
        </p>
      )}
    </div>
  );
}

export function GuidesIndex() {
  const meta = metaForPath('/guides');
  const crumbs = [{ name: 'Home', path: '/' }, { name: 'Guides', path: '/guides' }];
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-gray-900">
      <Seo meta={meta} schema={graphSchema([webPageSchema(meta, 'Data Analysis Guides'), breadcrumbSchema(crumbs)])} />
      <Navbar />
      <main className="flex-1 py-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <div className="text-center mb-12">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 mb-3">
              <BookOpen className="w-4 h-4" aria-hidden="true" /> Guides &amp; tutorials
            </p>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Learn data analysis, step by step</h1>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Practical, jargon-free guides to analyzing CSV, Excel and JSON data with free online
              tools — written for students, analysts and business owners who need answers, not
              software setup. Each guide ends with a tool you can try on your own file, free and
              without signup.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {GUIDES.map((g) => (
              <Link
                key={g.slug}
                to={`/guides/${g.slug}`}
                className="rounded-2xl border border-gray-200 bg-white p-6 hover:border-blue-400 hover:shadow-lg transition flex flex-col"
              >
                <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" /> {g.readTime}
                </p>
                <h2 className="text-lg font-bold text-gray-900 mb-2">{g.title}</h2>
                <p className="text-sm text-gray-600 flex-1">{g.description}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-600">
                  Read guide <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export function GuideArticle() {
  const { slug } = useParams<{ slug: string }>();
  const guide = slug ? guideBySlug(slug) : undefined;
  if (!guide) return <NotFoundPage />;

  const meta = metaForPath(`/guides/${guide.slug}`);
  const crumbs = [
    { name: 'Home', path: '/' },
    { name: 'Guides', path: '/guides' },
    { name: guide.title, path: `/guides/${guide.slug}` },
  ];
  const idx = GUIDES.findIndex((g) => g.slug === guide.slug);
  const prev = GUIDES[idx - 1];
  const next = GUIDES[idx + 1];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-gray-900">
      <Seo
        meta={meta}
        schema={graphSchema([articleSchema(guide), breadcrumbSchema(crumbs), faqSchema(guide.faq)])}
      />
      <Navbar />
      <main className="flex-1 py-12">
        <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <Breadcrumbs items={crumbs} />
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-3">{guide.title}</h1>
          <p className="text-gray-500 text-sm mb-8 flex items-center gap-2">
            <Clock className="w-4 h-4" aria-hidden="true" /> {guide.readTime} · By {SITE.owner}, {SITE.name}
          </p>
          <div className="space-y-5 text-gray-700 leading-relaxed text-[15px]">
            <p className="text-base">{guide.intro}</p>
            {guide.sections.map((section) => (
              <section key={section.h2}>
                <h2 className="text-2xl font-bold text-gray-900 pt-4 mb-3">{section.h2}</h2>
                {section.paragraphs?.map((p) => (
                  <p key={p.slice(0, 40)} className="mb-4">{p}</p>
                ))}
                {section.bullets && (
                  <ul className="space-y-2">
                    {section.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}
                {section.steps && (
                  <ol className="space-y-4">
                    {section.steps.map((s, i) => (
                      <li key={s.t} className="flex gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-blue-600 text-white text-sm font-bold">
                          {i + 1}
                        </span>
                        <div>
                          <h3 className="font-semibold text-gray-900">{s.t}</h3>
                          <p className="text-sm">{s.d}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}
              </section>
            ))}
          </div>
          <div className="mt-12">
            <FaqSection faqs={guide.faq} />
          </div>
          <Cta toolId={guide.relatedTool} />
          <nav aria-label="More guides" className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prev ? (
              <Link to={`/guides/${prev.slug}`} className="rounded-xl border border-gray-200 bg-white p-4 hover:border-blue-400 transition">
                <span className="text-xs text-gray-500 uppercase">Previous guide</span>
                <p className="font-semibold text-sm mt-1">{prev.title}</p>
              </Link>
            ) : <span />}
            {next ? (
              <Link to={`/guides/${next.slug}`} className="rounded-xl border border-gray-200 bg-white p-4 text-right hover:border-blue-400 transition">
                <span className="text-xs text-gray-500 uppercase">Next guide</span>
                <p className="font-semibold text-sm mt-1">{next.title}</p>
              </Link>
            ) : <span />}
          </nav>
        </article>
      </main>
      <Footer />
    </div>
  );
}
