import { useState, useEffect } from 'react';
import { DEFAULT_AGGREGATE_RATING } from '../seo/seoConfig';

const API_BASE = import.meta.env.VITE_API_URL ?? '';

let cachedSummary = null;
let inflightPromise = null;

async function fetchReviewsSummary() {
  if (cachedSummary) return cachedSummary;
  if (!inflightPromise) {
    inflightPromise = (async () => {
      try {
        const res = await fetch(`${API_BASE}/api/reviews`);
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.includes('application/json')) {
          return null;
        }
        const data = await res.json();
        if (!data || !Array.isArray(data.reviews) || data.reviews.length === 0) {
          return null;
        }
        const total = Number(data.totalReviews) || data.reviews.length;
        const avg = Number(data.averageRating);
        const summary = {
          ratingValue: Number.isFinite(avg) && avg > 0 ? avg.toFixed(1) : DEFAULT_AGGREGATE_RATING.ratingValue,
          reviewCount: String(total),
          reviews: data.reviews,
        };
        cachedSummary = summary;
        return summary;
      } catch {
        return null;
      } finally {
        inflightPromise = null;
      }
    })();
  }
  return inflightPromise;
}

export default function useReviewSummary() {
  const [summary, setSummary] = useState(
    () =>
      cachedSummary || {
        ratingValue: DEFAULT_AGGREGATE_RATING.ratingValue,
        reviewCount: DEFAULT_AGGREGATE_RATING.reviewCount,
        reviews: [],
      }
  );

  useEffect(() => {
    let active = true;
    fetchReviewsSummary().then((live) => {
      if (active && live) {
        setSummary(live);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return summary;
}
