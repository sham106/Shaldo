import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { MotionConfig } from 'framer-motion';
import { ErrorBoundary } from '@/src/components/ui/ErrorBoundary';
import { LoadingScreen } from '@/src/components/ui/LoadingScreen';
import { SiteLayout } from '@/src/components/layout/SiteLayout';

const HomePage = lazy(() => import('@/src/pages/HomePage'));
const HealthcarePage = lazy(() => import('@/src/pages/HealthcarePage'));
const HealthcareProductsPage = lazy(
  () => import('@/src/pages/HealthcareProductsPage')
);
const HealthcareQualityPage = lazy(
  () => import('@/src/pages/HealthcareQualityPage')
);
const HealthcareTendersPage = lazy(
  () => import('@/src/pages/HealthcareTendersPage')
);
const CorporatePage = lazy(() => import('@/src/pages/CorporatePage'));
const ImmigrationPage = lazy(() => import('@/src/pages/ImmigrationPage'));
const AboutPage = lazy(() => import('@/src/pages/AboutPage'));
const InsightsPage = lazy(() => import('@/src/pages/InsightsPage'));
const ContactPage = lazy(() => import('@/src/pages/ContactPage'));
const NotFoundPage = lazy(() => import('@/src/pages/NotFoundPage'));

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <HelmetProvider>
      <MotionConfig reducedMotion="user">
        <BrowserRouter>
          <ScrollToTop />
          <ErrorBoundary>
            <SiteLayout>
              <Suspense fallback={<LoadingScreen />}>
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/healthcare" element={<HealthcarePage />} />
                  <Route
                    path="/healthcare/products"
                    element={<HealthcareProductsPage />}
                  />
                  <Route
                    path="/healthcare/quality"
                    element={<HealthcareQualityPage />}
                  />
                  <Route
                    path="/healthcare/tenders"
                    element={<HealthcareTendersPage />}
                  />
                  <Route path="/corporate" element={<CorporatePage />} />
                  <Route path="/immigration" element={<ImmigrationPage />} />
                  <Route path="/about" element={<AboutPage />} />
                  <Route path="/insights" element={<InsightsPage />} />
                  <Route path="/contact" element={<ContactPage />} />
                  <Route path="*" element={<NotFoundPage />} />
                </Routes>
              </Suspense>
            </SiteLayout>
          </ErrorBoundary>
        </BrowserRouter>
      </MotionConfig>
    </HelmetProvider>
  );
}
