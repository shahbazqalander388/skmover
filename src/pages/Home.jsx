import { lazy, Suspense, useEffect } from 'react';
import AOS from 'aos';
import Layout from '../components/layout/Layout';
import Hero from '../components/sections/Hero';
import PageSeo from '../seo/PageSeo';
import JsonLd from '../seo/JsonLd';
import { getPageSeo } from '../seo/seoConfig';
import { homeSchemas } from '../seo/schemas';
import { useLanguage } from '../context/LanguageContext';
import useReviewSummary from '../hooks/useReviewSummary';

// Lazy load below-the-fold components
const About = lazy(() => import('../components/sections/About'));
const Services = lazy(() => import('../components/sections/Services'));
const Process = lazy(() => import('../components/sections/Process'));
const WhyChooseUs = lazy(() => import('../components/sections/WhyChooseUs'));
const ServiceAreas = lazy(() => import('../components/sections/ServiceAreas'));
const Statistics = lazy(() => import('../components/sections/Statistics'));
const Gallery = lazy(() => import('../components/sections/Gallery'));
const FAQ = lazy(() => import('../components/sections/FAQ'));
const RiyadhDistrictLinks = lazy(() => import('../components/sections/RiyadhDistrictLinks'));
const ReviewsSection = lazy(() => import('../components/sections/ReviewsSection'));
const Contact = lazy(() => import('../components/sections/Contact'));
const ContactCTA = lazy(() => import('../components/sections/ContactCTA'));

const Home = () => {
  const { language } = useLanguage();
  const ratingSummary = useReviewSummary();

  useEffect(() => {
    // Initialize AOS animations
    AOS.init({
      duration: 800,
      once: true,
      easing: 'ease-out-cubic',
      offset: 50,
    });
  }, []);

  const page = getPageSeo('home', language);

  return (
    <>
      <PageSeo
        title={page.title}
        description={page.description}
        path={page.path}
        keywords={page.keywords}
      />
      <JsonLd data={homeSchemas(ratingSummary, language)} />

      <Layout>
        <>
          <Hero />
          <Suspense fallback={<div style={{ minHeight: '100vh' }}></div>}>
            <About />
            <Services />
            <Process />
            <WhyChooseUs />
            <ServiceAreas />
            <Statistics />
            <Gallery />
            <FAQ />
            <RiyadhDistrictLinks />
            <ReviewsSection />
            <ContactCTA />
            <Contact />
          </Suspense>
        </>
      </Layout>
    </>
  );
};

export default Home;
