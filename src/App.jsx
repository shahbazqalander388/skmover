import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { LanguageProvider } from './context/LanguageContext';

import { lazy, Suspense } from 'react';
import ScrollToTop from './components/ui/ScrollToTop';
import usePageTracking from './hooks/usePageTracking';

const RouteTracker = () => {
  usePageTracking();
  return null;
};

// Lazy loaded pages
const Home = lazy(() => import('./pages/Home'));
const About = lazy(() => import('./pages/About'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const Process = lazy(() => import('./pages/Process'));
const ServiceAreas = lazy(() => import('./pages/ServiceAreas'));
const Gallery = lazy(() => import('./pages/Gallery'));
const WhyChooseUs = lazy(() => import('./pages/WhyChooseUs'));
const Testimonials = lazy(() => import('./pages/Testimonials'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const RiyadhDistrictPage = lazy(() => import('./pages/RiyadhDistrictPage'));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminPanel = lazy(() => import('./pages/AdminPanel'));

const LANG_PREFIXES = ['', '/ar', '/ur'];

const PUBLIC_ROUTE_ENTRIES = [
  { path: '', element: <Home /> },
  { path: '/home', element: <Home /> },
  { path: '/about', element: <About /> },
  { path: '/services', element: <Services /> },
  { path: '/services/:serviceSlug', element: <ServiceDetailPage /> },
  { path: '/process', element: <Process /> },
  { path: '/service-areas', element: <ServiceAreas /> },
  { path: '/why-choose-us', element: <WhyChooseUs /> },
  { path: '/gallery', element: <Gallery /> },
  { path: '/testimonials', element: <Testimonials /> },
  { path: '/faq', element: <FAQ /> },
  { path: '/contact', element: <Contact /> },
  { path: '/reviews', element: <ReviewsPage /> },
  { path: '/riyadh/:slug', element: <RiyadhDistrictPage /> },
];

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <LanguageProvider>
          <ScrollToTop />
          <RouteTracker />
          <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <Routes>
              {LANG_PREFIXES.flatMap((prefix) =>
                PUBLIC_ROUTE_ENTRIES.map((route) => {
                  const fullPath = `${prefix}${route.path}` || '/';
                  return (
                    <Route
                      key={fullPath}
                      path={fullPath}
                      element={route.element}
                    />
                  );
                })
              )}

              {/* Isolated Admin Panel (English-only, no public navbar/footer link) */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminPanel />} />

              {/* 404 fallback */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </LanguageProvider>
      </BrowserRouter>
    </HelmetProvider>
  );
}

export default App;
