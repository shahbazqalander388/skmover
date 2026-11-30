/**
 * api/reviews.js
 * Vercel Serverless Function — handles GET and POST /api/reviews
 *
 * GET  /api/reviews  → Returns all reviews (newest first) + averageRating + totalReviews
 * POST /api/reviews  → Validates, sanitises, and saves a new review (status 201)
 */

import connectDB from './lib/db.js';
import Review, { EMAIL_REGEX } from './lib/Review.js';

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
      const reviews = await Review.find({}).select('-email').sort({ createdAt: -1 }).lean();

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
    let body = {};
    try {
      const rawBody = req.body;
      if (typeof rawBody === 'string') {
        body = rawBody ? JSON.parse(rawBody) : {};
      } else if (rawBody && typeof rawBody === 'object') {
        body = rawBody;
      }
    } catch {
      return res.status(400).json({ error: 'Invalid JSON request body.' });
    }

    const { name, email, rating, comment } = body;

    // --- Validate ---
    const errors = {};

    const cleanName = sanitise(name);
    const normalizedEmail = typeof email === 'string' ? email.toLowerCase().trim() : '';
    const cleanComment = sanitise(comment);
    const numRating = Number(rating);
    const parsedRating = Number.isInteger(numRating) ? numRating : NaN;

    if (!cleanName) errors.name = 'Name is required.';
    else if (cleanName.length > 80) errors.name = 'Name must be 80 characters or fewer.';

    if (!normalizedEmail) errors.email = 'Email is required.';
    else if (normalizedEmail.length > 254) errors.email = 'Email must be 254 characters or fewer.';
    else if (!EMAIL_REGEX.test(normalizedEmail)) {
      errors.email = 'Please enter a valid email address.';
    }

    if (isNaN(parsedRating) || parsedRating < 1 || parsedRating > 5) {
      errors.rating = 'Rating must be a number between 1 and 5.';
    }

    if (!cleanComment) errors.comment = 'Comment is required.';
    else if (cleanComment.length > 1000) errors.comment = 'Comment must be 1000 characters or fewer.';

    if (Object.keys(errors).length > 0) {
      return res.status(422).json({ errors });
    }

    // --- Enforce One Review Per Email & Save ---
    try {
      const existingReview = await Review.findOne({ email: normalizedEmail });
      if (existingReview) {
        return res.status(409).json({
          error: 'You have already submitted a review with this email.',
        });
      }

      const review = await Review.create({
        name: cleanName,
        email: normalizedEmail,
        rating: parsedRating,
        comment: cleanComment,
      });

      return res.status(201).json({
        review: {
          _id: review._id,
          name: review.name,
          rating: review.rating,
          comment: review.comment,
          createdAt: review.createdAt,
        },
      });
    } catch (error) {
      console.error('[reviews] POST error:', error);
      if (error.code === 11000 || error.cause?.code === 11000) {
        return res.status(409).json({
          error: 'You have already submitted a review with this email.',
        });
      }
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
