import React, { Suspense, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import CookieConsent from './components/CookieConsent';
import { ProjectProvider } from './context/ProjectContext';
import { ToastProvider } from './context/ToastContext';

// Secondary routes are code-split so the landing bundle stays lean.
// NOTE: AuthProvider (Firebase Auth) is intentionally not mounted here — no public
// page uses it, and importing it pulled the Firebase SDK into every page load.
// Auth components remain in src/components/AuthModal.tsx + src/context/AuthContext.tsx
// if an optional account feature is ever wired into the workspace.
const DataInsightWorkspace = React.lazy(() => import('./pages/Workspace'));
const ToolPage = React.lazy(() => import('./pages/ToolPage'));
const NotFoundPage = React.lazy(() => import('./pages/NotFoundPage'));
const GuidesIndex = React.lazy(() => import('./pages/Guides').then((m) => ({ default: m.GuidesIndex })));
const GuideArticle = React.lazy(() => import('./pages/Guides').then((m) => ({ default: m.GuideArticle })));
const PricingPage = React.lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.PricingPage })));
const AboutPage = React.lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.AboutPage })));
const ContactPage = React.lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.ContactPage })));
const PrivacyPage = React.lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.PrivacyPage })));
const TermsPage = React.lazy(() => import('./pages/StaticPages').then((m) => ({ default: m.TermsPage })));
const ToolsIndexPage = React.lazy(() => import('./pages/InfoPages').then((m) => ({ default: m.ToolsIndexPage })));
const FaqPage = React.lazy(() => import('./pages/InfoPages').then((m) => ({ default: m.FaqPage })));
const DocsPage = React.lazy(() => import('./pages/InfoPages').then((m) => ({ default: m.DocsPage })));

function Spinner({ label, full }: { label: string; full?: boolean }) {
  return (
    <div
      className={`flex w-full items-center justify-center bg-slate-50 ${full ? 'h-[100dvh]' : 'min-h-[60vh]'}`}
      role="status"
      aria-label={label}
    >
      <svg className="animate-spin h-8 w-8 text-blue-500" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
      </svg>
    </div>
  );
}

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

const page = (el: React.ReactNode) => <Suspense fallback={<Spinner label="Loading page" />}>{el}</Suspense>;

function App() {
  return (
    <ToastProvider>
      <ProjectProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/app" element={<Suspense fallback={<Spinner label="Loading workspace" full />}><DataInsightWorkspace /></Suspense>} />
            <Route path="/tools" element={page(<ToolsIndexPage />)} />
            <Route path="/tools/:toolId" element={page(<ToolPage />)} />
            <Route path="/pricing" element={page(<PricingPage />)} />
            <Route path="/guides" element={page(<GuidesIndex />)} />
            <Route path="/guides/:slug" element={page(<GuideArticle />)} />
            <Route path="/faq" element={page(<FaqPage />)} />
            <Route path="/docs" element={page(<DocsPage />)} />
            <Route path="/about" element={page(<AboutPage />)} />
            <Route path="/contact" element={page(<ContactPage />)} />
            <Route path="/privacy" element={page(<PrivacyPage />)} />
            <Route path="/terms" element={page(<TermsPage />)} />
            <Route path="*" element={page(<NotFoundPage />)} />
          </Routes>
          <CookieConsent />
        </BrowserRouter>
      </ProjectProvider>
    </ToastProvider>
  );
}

export default App;
