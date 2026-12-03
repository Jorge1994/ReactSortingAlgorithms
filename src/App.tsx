import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { LandingPage } from './components/LandingPage';
import { NotFoundPage } from './components/NotFoundPage';

const VisualizerPage = lazy(() => import('./components/VisualizerPage'));
const AlgorithmDetailsPage = lazy(() => import('./components/AlgorithmDetailsPage').then(module => ({ default: module.AlgorithmDetailsPage })));
const ComparisonPage = lazy(() => import('./components/ComparisonPage').then(module => ({ default: module.ComparisonPage })));
const GlossaryPage = lazy(() => import('./components/GlossaryPage').then(module => ({ default: module.GlossaryPage })));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<p role="status" className="p-6 text-slate-300">Loading page…</p>}>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/visualize/:algorithm" element={<VisualizerPage />} />
          <Route path="/algorithm/:algorithm" element={<AlgorithmDetailsPage />} />
          <Route path="/comparison" element={<ComparisonPage />} />
          <Route path="/glossary" element={<GlossaryPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </>
  );
}
