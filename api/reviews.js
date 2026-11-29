/**
 * api/reviews.js
 * Vercel Serverless Function — handles GET and POST /api/reviews
 *
 * GET  /api/reviews  → Returns all reviews (newest first) + averageRating + totalReviews
 * POST /api/reviews  → Validates, sanitises, and saves a new review (status 201)
 */

import connectDB from './lib/db.js';
import Review from './lib/Review.js';

/** Strip HTML tags and trim whitespace for basic sanitisation. */
function sanitise(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/<[^>]*>/g, '').trim();
}

/** Set standard CORS headers so the frontend can reach the API from any origin. */
function setCorsHeaders(res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
}

export default async function handler(req, res) {
  setCorsHeaders(res);

  // Handle CORS preflight
  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  try {
    await connectDB();
  } catch (dbError) {
    console.error('[reviews] DB connection error:', dbError);
    return res.status(503).json({ error: 'Database connection failed. Please try again later.' });
  }

  /* ─────────────── GET ─────────────── */
  if (req.method === 'GET') {
    try {
      const reviews = await Review.find({}).sort({ createdAt: -1 }).lean();

      const totalReviews = reviews.length;
      const averageRating =
        totalReviews > 0
          ? Math.round((reviews.reduce((sum, r) => sum + r.rating, 0) / totalReviews) * 10) / 10
          : 0;

      return res.status(200).json({ reviews, averageRating, totalReviews });
    } catch (error) {
      console.error('[reviews] GET error:', error);
      return res.status(500).json({ error: 'Failed to fetch reviews.' });
    }
  }

  /* ─────────────── POST ─────────────── */
  if (req.method === 'POST') {
    const { name, rating, comment } = req.body || {};

    // --- Validate ---
    const errors = {};

    const cleanName = sanitise(name);
    const cleanComment = sanitise(comment);
    const parsedRating = parseInt(rating, 10);

    if (!cleanName) errors.name = 'Name is required.';
    else if (cleanName.length > 80) errors.name = 'Name must be 80 characters or fewer.';

    if (!parsedRating || isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5) {
      errors.rating = 'Rating must be a number between 1 and 5.';
    }

    if (!cleanComment) errors.comment = 'Comment is required.';
    else if (cleanComment.length > 1000) errors.comment = 'Comment must be 1000 characters or fewer.';

    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ errors });
    }

    // --- Save ---
    try {
      const review = await Review.create({
        name: cleanName,
        rating: parsedRating,
        comment: cleanComment,
      });

      return res.status(201).json({ review });
    } catch (error) {
      console.error('[reviews] POST error:', error);
      // Handle Mongoose validation errors (second layer of defence)
      if (error.name === 'ValidationError') {
        const mongoErrors = {};
        Object.keys(error.errors).forEach((field) => {
          mongoErrors[field] = error.errors[field].message;
        });
        return res.status(422).json({ errors: mongoErrors });
      }
      return res.status(500).json({ error: 'Failed to save review.' });
    }
  }

  /* ─────────────── Method Not Allowed ─────────────── */
  res.setHeader('Allow', 'GET, POST, OPTIONS');
  return res.status(405).json({ error: `Method ${req.method} not allowed.` });
}
