import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from '@/pages/Home';

const CompanyDetail = lazy(() => import('@/pages/CompanyDetail'));

function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-wsj-bg">
      <nav className="border-b border-wsj-border bg-wsj-card">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <a href="/" className="font-serif text-lg font-bold text-wsj-accent">
            Finance Insight
          </a>
          <span className="font-sans text-xs text-wsj-muted hidden sm:block">
            DART Open API · 재무제표 시각화
          </span>
        </div>
      </nav>
      <main>{children}</main>
      <footer className="border-t border-wsj-border mt-16 py-8 text-center">
        <p className="font-sans text-xs text-wsj-muted">
          Data source: DART (금융감독원 전자공시시스템)
        </p>
      </footer>
    </div>
  );
}

function PageLoader() {
  return (
    <div className="flex items-center justify-center py-24">
      <p className="font-sans text-sm text-wsj-muted">로딩 중...</p>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/company/:corpCode" element={<CompanyDetail />} />
          </Routes>
        </Suspense>
      </Layout>
    </BrowserRouter>
  );
}
