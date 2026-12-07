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
const Process = lazy(() => import('./pages/Process'));
const ServiceAreas = lazy(() => import('./pages/ServiceAreas'));
const Gallery = lazy(() => import('./pages/Gallery'));
const WhyChooseUs = lazy(() => import('./pages/WhyChooseUs'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));
const RiyadhDistrictPage = lazy(() => import('./pages/RiyadhDistrictPage'));
const ReviewsPage = lazy(() => import('./pages/ReviewsPage'));
const AdminLogin = lazy(() => import('./pages/AdminLogin'));
const AdminPanel = lazy(() => import('./pages/AdminPanel'));

function App() {
  return (
    <HelmetProvider>
      <LanguageProvider>
        <BrowserRouter>
          <ScrollToTop />
          <RouteTracker />
          <Suspense fallback={<div className="min-h-screen bg-white" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/home" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/services" element={<Services />} />
              <Route path="/process" element={<Process />} />
              <Route path="/service-areas" element={<ServiceAreas />} />
              <Route path="/why-choose-us" element={<WhyChooseUs />} />
              <Route path="/gallery" element={<Gallery />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/reviews" element={<ReviewsPage />} />
              {/* Isolated Admin Panel (no public navbar/footer link) */}
              <Route path="/admin/login" element={<AdminLogin />} />
              <Route path="/admin" element={<AdminPanel />} />
              {/* Dynamic Riyadh District Route */}
              <Route path="/riyadh/:slug" element={<RiyadhDistrictPage />} />
              {/* 404 fallback */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </LanguageProvider>
    </HelmetProvider>
  );
}

export default App;
