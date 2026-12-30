import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Shield, Mail, Sparkles, ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { Seo, Breadcrumbs, FaqSection } from '../seo/Seo';
import {
  FAQS, SITE, metaForPath, graphSchema, breadcrumbSchema, faqSchema, webPageSchema,
  organizationSchema,
} from '../seo/meta';

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-gray-900">
      <Navbar />
      <main className="flex-1 py-12">{children}</main>
      <Footer />
    </div>
  );
}

function crumbs(name: string, path: string) {
  return [{ name: 'Home', path: '/' }, { name, path }];
}

export const PricingPage: React.FC = () => {
  const meta = metaForPath('/pricing');
  const pricingFaqs = FAQS.filter((f) =>
    ['Is DataInsight Pro free?', 'Do I need programming skills?', 'What is the maximum file size?'].includes(f.q),
  );
  return (
    <Shell>
      <Seo
        meta={meta}
        schema={graphSchema([webPageSchema(meta, 'Pricing'), breadcrumbSchema(crumbs('Pricing', '/pricing')), faqSchema(pricingFaqs)])}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs('Pricing', '/pricing')} />
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Free. No signup, no paywall.</h1>
        <p className="text-lg text-gray-600 leading-relaxed mb-10">
          DataInsight Pro is free online data analysis software. Every tool — exploring, cleaning,
          transforming, visualizing, statistics, machine learning and exports — is available to
          everyone, without an account, a credit card or a trial clock. The site is supported by
          advertising, shown only if you accept cookies.
        </p>

        <div className="bg-white p-8 rounded-3xl border-2 border-blue-600 shadow-xl mb-12">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Everything included — $0</h2>
          <p className="text-sm text-gray-500 mb-6">Full access to all data tools, for personal, educational and commercial use</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 text-sm text-gray-700">
            {[
              'CSV, Excel (.xlsx, .xls) and JSON support, files up to 10 MB',
              'Data exploration and automatic column profiling',
              'Data cleaning and transformation with recorded workflow',
              'Interactive charts and correlation heatmap',
              'Descriptive statistics, statistical tests and pivot summaries',
              'Basic machine learning: regression, classification, PCA',
              'Export cleaned data as CSV, Excel or JSON',
              'PDF report export',
              'Generated Python (Pandas) code for your steps',
              '100% in-browser processing — files are never uploaded',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <Check className="w-5 h-5 text-green-600 shrink-0" aria-hidden="true" /> {item}
              </li>
            ))}
          </ul>
          <Link
            to="/app"
            className="inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-blue-600 text-white font-bold text-sm shadow-md hover:bg-blue-700 transition"
          >
            <Sparkles className="w-4 h-4 text-amber-300" aria-hidden="true" />
            Analyze Your Data Free
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <h2 className="text-2xl font-bold text-gray-900 mb-4">What are the limits?</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          The honest limits are technical, not paywalled: files up to 10 MB, Excel workbooks are read
          from the first sheet, JSON must be an array of objects, and analysis runs in your browser so
          performance depends on your device. There is no “pro tier” holding features back. See the{' '}
          <Link to="/docs" className="text-blue-700 hover:underline">documentation</Link> for the full
          list of formats and limits.
        </p>
        <div className="mt-10">
          <FaqSection faqs={pricingFaqs} heading="Pricing questions" />
        </div>
      </div>
    </Shell>
  );
};

export const AboutPage: React.FC = () => {
  const meta = metaForPath('/about');
  return (
    <Shell>
      <Seo
        meta={meta}
        schema={graphSchema([webPageSchema(meta, 'About DataInsight Pro'), breadcrumbSchema(crumbs('About', '/about')), organizationSchema()])}
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs('About', '/about')} />
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">About DataInsight Pro</h1>
        <div className="bg-white p-8 rounded-2xl border border-gray-200 space-y-6 text-gray-700 text-base leading-relaxed">
          <p>
            <strong>DataInsight Pro</strong> is free online data analysis software: online tools for
            analyzing, cleaning and visualizing data. Students, analysts, researchers, developers and
            business owners open a CSV, Excel or JSON file in the browser and get an instant profile,
            cleaning tools, charts, statistics and exports — without installing software, writing code
            or creating an account.
          </p>
          <h2 className="text-xl font-bold text-gray-900 pt-2">Why it runs in your browser</h2>
          <p>
            Traditional analysis tools either require installing a Python/R environment or uploading
            your file to someone else's cloud. DataInsight Pro takes a different approach: parsing,
            cleaning, statistics and chart rendering all run locally in your web browser. Dataset
            contents are never transmitted to a DataInsight Pro server, so the tool works for files
            you would not want to upload anywhere.
          </p>
          <h2 className="text-xl font-bold text-gray-900 pt-2">What it does — and what it does not</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>Does:</strong> profile columns (types, missing values, duplicates), clean and transform data, build charts and correlation heatmaps, run descriptive statistics, statistical tests, pivot summaries and basic machine learning, and export cleaned data, PDF reports and Python code.</li>
            <li><strong>Does not:</strong> connect to databases or live data sources, read beyond the first sheet of an Excel workbook, accept files over 10 MB, or store your datasets in the cloud. It is an exploratory analysis tool, not a replacement for a full BI platform or a statistics package for regulated work.</li>
          </ul>
          <h2 className="text-xl font-bold text-gray-900 pt-2">Who runs DataInsight Pro</h2>
          <p>
            DataInsight Pro is built and maintained by <strong>{SITE.owner}</strong>, based in{' '}
            {SITE.ownerLocation}. He built it to make everyday data analysis — cleaning, exploring and
            visualizing CSV and Excel files — accessible to anyone with a web browser, without
            expensive software or giving up ownership of their data. Questions and feedback are
            welcome at{' '}
            <a href={`mailto:${SITE.email}`} className="text-blue-700 hover:underline">{SITE.email}</a>{' '}
            or via the <Link to="/contact" className="text-blue-700 hover:underline">contact page</Link>.
          </p>
          <h2 className="text-xl font-bold text-gray-900 pt-2">Core principles</h2>
          <ul className="list-disc pl-5 space-y-2">
            <li><strong>No barrier access:</strong> no forced signups, mandatory emails or paywalls.</li>
            <li><strong>Your data stays yours:</strong> datasets are processed in browser memory and are not uploaded to external servers.</li>
            <li><strong>Reproducibility:</strong> cleaning steps are recorded and exportable as Python (Pandas) code.</li>
            <li><strong>Honest limits:</strong> format and size limits are documented up front, in the <Link to="/docs" className="text-blue-700 hover:underline">documentation</Link> and <Link to="/faq" className="text-blue-700 hover:underline">FAQ</Link>.</li>
          </ul>
        </div>
      </div>
    </Shell>
  );
};

export const ContactPage: React.FC = () => {
  const meta = metaForPath('/contact');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const mailto = `mailto:${SITE.email}?subject=${encodeURIComponent(
    `DataInsight Pro feedback${name ? ` from ${name}` : ''}`,
  )}&body=${encodeURIComponent(`${message}${email ? `\n\nReply to: ${email}` : ''}`)}`;

  return (
    <Shell>
      <Seo meta={meta} schema={graphSchema([webPageSchema(meta, 'Contact'), breadcrumbSchema(crumbs('Contact', '/contact'))])} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs('Contact', '/contact')} />
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Contact</h1>
        <p className="text-gray-600 mb-4 leading-relaxed">
          Feedback, bug reports and feature ideas for DataInsight Pro are welcome. The fastest way to
          reach the maintainer, {SITE.owner}, is email:
        </p>
        <p className="mb-10">
          <a
            href={`mailto:${SITE.email}`}
            className="inline-flex items-center gap-2 text-blue-700 font-semibold hover:underline"
          >
            <Mail className="w-5 h-5" aria-hidden="true" /> {SITE.email}
          </a>
        </p>
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-6">
          <p className="text-sm text-gray-600">
            Prefer a form? Fill this in and it will open your email app with the message ready to
            send — nothing is submitted to a server from this page.
          </p>
          <div>
            <label htmlFor="contact-name" className="block text-sm font-semibold text-gray-700 mb-1">Your name</label>
            <input
              id="contact-name" type="text" autoComplete="name" value={name}
              onChange={(e) => setName(e.target.value)} placeholder="Jane Doe"
              className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-semibold text-gray-700 mb-1">Your email</label>
            <input
              id="contact-email" type="email" autoComplete="email" value={email}
              onChange={(e) => setEmail(e.target.value)} placeholder="jane@example.com"
              className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <div>
            <label htmlFor="contact-message" className="block text-sm font-semibold text-gray-700 mb-1">Message</label>
            <textarea
              id="contact-message" rows={5} value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="What happened? Which file type and browser were you using?"
              className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
            />
          </div>
          <a
            href={mailto}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 bg-blue-600 text-white font-bold text-sm rounded-xl hover:bg-blue-700 transition"
          >
            <Mail className="w-4 h-4" aria-hidden="true" /> Open in my email app
          </a>
        </div>
      </div>
    </Shell>
  );
};

export const PrivacyPage: React.FC = () => {
  const meta = metaForPath('/privacy');
  return (
    <Shell>
      <Seo meta={meta} schema={graphSchema([webPageSchema(meta, 'Privacy Policy'), breadcrumbSchema(crumbs('Privacy Policy', '/privacy'))])} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs('Privacy Policy', '/privacy')} />
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Privacy Policy</h1>
        <div className="bg-white p-8 rounded-2xl border border-gray-200 space-y-6 text-gray-700 text-sm leading-relaxed">
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-900 font-medium flex items-start gap-3">
            <Shield className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong>Your files are processed in your browser</strong>
              <p className="text-xs text-emerald-800 mt-1">
                DataInsight Pro parses, cleans, analyzes and charts your datasets locally in your web
                browser. Dataset files and their contents are not uploaded to a DataInsight Pro
                server or stored in a cloud database.
              </p>
            </div>
          </div>

          <h2 className="text-lg font-bold text-gray-900">1. Who operates this site</h2>
          <p>
            DataInsight Pro is operated by {SITE.owner} ({SITE.ownerLocation}). Privacy questions can
            be sent to <a href={`mailto:${SITE.email}`} className="text-blue-700 hover:underline">{SITE.email}</a>.
          </p>

          <h2 className="text-lg font-bold text-gray-900">2. Dataset files</h2>
          <p>
            Files you open (CSV, Excel, JSON) are read by your browser and held in browser memory.
            They are not transmitted to us, and we cannot see their contents, column names or values.
            Exports (cleaned data, PDF reports, Python code, project files) are generated in your
            browser and downloaded to your device.
          </p>

          <h2 className="text-lg font-bold text-gray-900">3. Local storage on your device</h2>
          <p>
            To let you resume work, the workspace autosaves your project in your browser's local
            storage on your own device. Your cookie-consent choice is also stored locally. This data
            stays on your device, is not synced to us, and is removed when you clear your browser's
            site data.
          </p>

          <h2 className="text-lg font-bold text-gray-900">4. Accounts</h2>
          <p>
            No account is required to use DataInsight Pro, and the public tools do not ask for your
            name, email or payment details.
          </p>

          <h2 className="text-lg font-bold text-gray-900">5. Analytics</h2>
          <p>
            DataInsight Pro does not currently run third-party analytics or tracking scripts. If
            privacy-respecting analytics are added in the future, this policy will be updated first,
            and dataset contents will never be included in analytics data.
          </p>

          <h2 className="text-lg font-bold text-gray-900">6. Advertising and cookies</h2>
          <p>
            This site displays, or plans to display, ads served by Google AdSense. Advertising
            scripts load only after you accept cookies in the consent banner; if you decline, no
            advertising script is loaded. Google uses cookies to serve ads based on your prior visits
            to this and other websites. Google's use of advertising cookies enables it and its
            partners to serve ads based on your visit to our site and other sites on the Internet.
            You may opt out of personalized advertising by visiting Google's Ads Settings (
            <a href="https://www.google.com/settings/ads" className="text-blue-700 hover:underline" target="_blank" rel="noopener noreferrer">https://www.google.com/settings/ads</a>
            ). Alternatively, you can opt out of some third-party vendors' uses of cookies for
            personalized advertising by visiting{' '}
            <a href="https://www.aboutads.info/choices/" className="text-blue-700 hover:underline" target="_blank" rel="noopener noreferrer">https://www.aboutads.info/choices/</a>.
          </p>
          <p>
            Your dataset files are never used for advertising purposes: all data processing happens
            locally in your browser and is never transmitted to us or to any advertising partner.
          </p>

          <h2 className="text-lg font-bold text-gray-900">7. Changes to this policy</h2>
          <p>
            If how the site handles data changes — for example if analytics or accounts are
            introduced — this page will be updated to describe the change before it takes effect.
          </p>
        </div>
      </div>
    </Shell>
  );
};

export const TermsPage: React.FC = () => {
  const meta = metaForPath('/terms');
  return (
    <Shell>
      <Seo meta={meta} schema={graphSchema([webPageSchema(meta, 'Terms of Service'), breadcrumbSchema(crumbs('Terms of Service', '/terms'))])} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Breadcrumbs items={crumbs('Terms of Service', '/terms')} />
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">Terms of Service</h1>
        <div className="bg-white p-8 rounded-2xl border border-gray-200 space-y-6 text-gray-700 text-sm leading-relaxed">
          <h2 className="text-lg font-bold text-gray-900">1. The service</h2>
          <p>
            DataInsight Pro is a free online data analysis tool operated by {SITE.owner}. It lets you
            explore, clean, transform, visualize and analyze CSV, Excel and JSON files in your web
            browser, and export the results. No account or payment is required.
          </p>
          <h2 className="text-lg font-bold text-gray-900">2. Usage rights</h2>
          <p>
            You may use DataInsight Pro for personal, educational, academic, commercial and
            professional data exploration. You retain all rights to your datasets and to the outputs
            you generate from them.
          </p>
          <h2 className="text-lg font-bold text-gray-900">3. Your responsibilities</h2>
          <p>
            Only open files you have the right to use. Because analysis runs in your browser and
            workspaces are stored locally on your device, you are responsible for exporting or saving
            anything you need to keep.
          </p>
          <h2 className="text-lg font-bold text-gray-900">4. Disclaimer of warranties</h2>
          <p>
            The service is provided “as is” without warranty of any kind. Statistical and machine
            learning outputs are exploratory aids; verify analytical results before using them for
            critical, financial, medical or legal decisions.
          </p>
          <h2 className="text-lg font-bold text-gray-900">5. Limitation of liability</h2>
          <p>
            To the extent permitted by law, DataInsight Pro and its operator shall not be liable for
            indirect or consequential damages resulting from use of, or inability to use, this
            platform.
          </p>
          <h2 className="text-lg font-bold text-gray-900">6. Changes</h2>
          <p>
            Features, limits and these terms may change as the tool evolves. Material changes to how
            data is handled will be reflected in the{' '}
            <Link to="/privacy" className="text-blue-700 hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </Shell>
  );
};
