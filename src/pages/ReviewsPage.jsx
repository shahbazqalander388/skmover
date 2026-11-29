/**
 * src/pages/ReviewsPage.jsx
 * Dedicated Reviews page — displays all reviews + write-a-review form.
 * Reuses the same ReviewsSection component but wrapped in a full page layout
 * with proper PageHeader, breadcrumbs, and SEO metadata.
 */

import { useEffect } from 'react';
import AOS from 'aos';
import { Star } from 'lucide-react';
import Layout from '../components/layout/Layout';
import PageHeader from '../components/ui/PageHeader';
import ReviewsSection from '../components/sections/ReviewsSection';
import PageSeo from '../seo/PageSeo';
import { PAGES } from '../seo/seoConfig';

const ReviewsPage = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic', offset: 50 });
    window.scrollTo(0, 0);
  }, []);

  const page = PAGES.reviews;

  return (
    <Layout>
      <PageSeo
        title={page.title}
        description={page.description}
        path={page.path}
        keywords={page.keywords}
      />

      <PageHeader
        badge="Customer Reviews"
        badgeIcon={Star}
        title="What Our Customers"
        titleHighlight="Say About Us"
        subtitle="Real experiences from real customers across Riyadh and Saudi Arabia — unfiltered, honest, and straight from the people we've helped move."
        breadcrumbs={[{ label: 'Reviews', path: '/reviews' }]}
      />

      <ReviewsSection />
    </Layout>
  );
};

export default ReviewsPage;
