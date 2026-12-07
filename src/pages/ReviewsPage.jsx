/**
 * src/pages/ReviewsPage.jsx
 * Dedicated Reviews page — displays the Write a Review form immediately
 * at the top so users land directly on the form without scrolling,
 * alongside the rating summary and all customer reviews below.
 */

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import AOS from 'aos';
import Layout from '../components/layout/Layout';
import ReviewsSection from '../components/sections/ReviewsSection';
import PageSeo from '../seo/PageSeo';
import JsonLd from '../seo/JsonLd';
import { getPageSeo } from '../seo/seoConfig';
import { reviewsSchemas } from '../seo/schemas';
import { useLanguage } from '../context/LanguageContext';
import useReviewSummary from '../hooks/useReviewSummary';

const ReviewsPage = () => {
  const { hash } = useLocation();
  const { language } = useLanguage();
  const ratingSummary = useReviewSummary();

  useEffect(() => {
    AOS.init({ duration: 800, once: true, easing: 'ease-out-cubic', offset: 50 });

    if (hash === '#review-form') {
      const formEl = document.getElementById('review-form');
      if (formEl) {
        formEl.scrollIntoView({ behavior: 'instant', block: 'start' });
      }
    }
  }, [hash]);

  const page = getPageSeo('reviews', language);

  return (
    <Layout>
      <PageSeo
        title={page.title}
        description={page.description}
        path={page.path}
        keywords={page.keywords}
      />
      <JsonLd data={reviewsSchemas(ratingSummary, language)} />

      <ReviewsSection variant="page" />
    </Layout>
  );
};

export default ReviewsPage;
