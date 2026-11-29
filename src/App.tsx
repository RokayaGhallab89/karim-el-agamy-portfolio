import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { DoorTransitionProvider, useDoorTransition } from './context/DoorTransitionContext';
import { CustomCursor } from './components/CustomCursor';
import { HomePage } from './pages/HomePage';

const WorkPage = lazy(() =>
  import('./pages/WorkPage').then((m) => ({ default: m.WorkPage }))
);
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage }))
);
const CommercialPage = lazy(() =>
  import('./pages/CommercialPage').then((m) => ({ default: m.CommercialPage }))
);
const InfoPage = lazy(() =>
  import('./pages/InfoPage').then((m) => ({ default: m.InfoPage }))
);
const BtsPage = lazy(() =>
  import('./pages/BtsPage').then((m) => ({ default: m.BtsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);

function RouteFallback() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-[#08090B] text-xs uppercase tracking-[0.22em] text-[#B4AAA0]">
      Loading Chapter
    </div>
  );
}

function NotFoundPage() {
  const { navigateWithFade } = useDoorTransition();
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-[#08090B] px-6 text-center text-[#F4F0E9]">
      <span className="font-mono text-xs tracking-[0.24em] text-[#D89B4E]">404</span>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        Page Not Found
      </h1>
      <button
        type="button"
        onClick={() => navigateWithFade('/')}
        className="mt-8 border border-[#D89B4E]/50 bg-[#111215] px-6 py-3 text-xs font-medium uppercase tracking-[0.18em] text-[#F0BD75] transition-colors hover:border-[#F0BD75]"
      >
        Return to Six Doors
      </button>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <DoorTransitionProvider>
        <CustomCursor />
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/work" element={<WorkPage />} />
            <Route path="/work/:slug" element={<ProjectDetailPage />} />
            <Route path="/commercial" element={<CommercialPage />} />
            <Route path="/bts" element={<BtsPage />} />
            <Route path="/info" element={<InfoPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/education" element={<Navigate to="/commercial" replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </DoorTransitionProvider>
    </BrowserRouter>
  );
}
