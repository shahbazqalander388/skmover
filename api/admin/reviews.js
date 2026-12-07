/**
 * api/admin/reviews.js
 * Vercel Serverless Function — protected admin review moderation API.
 *
 * Requires Authorization: Bearer <token> on all methods.
 *
 * GET    /api/admin/reviews       → All reviews sorted newest first
 * PATCH  /api/admin/reviews       → { id, action: 'toggleLike' | 'reply', replyText? }
 * DELETE /api/admin/reviews?id=.. → Delete review by id (query param or JSON body)
 */

import mongoose from 'mongoose';
import connectDB from '../lib/db.js';
import Review from '../lib/Review.js';
import {
  parseJsonBody,
  sanitise,
  setAdminCorsHeaders,
  verifyAdminRequest,
} from '../lib/adminAuth.js';

function serializeReview(doc) {
  return {
    _id: doc._id,
    name: doc.name,
    email: doc.email,
    rating: doc.rating,
    comment: doc.comment,
    createdAt: doc.createdAt,
    adminLiked: Boolean(doc.adminLiked),
    adminReply: typeof doc.adminReply === 'string' ? doc.adminReply : '',
    adminRepliedAt: doc.adminRepliedAt || null,
  };
}

function extractDeleteId(req) {
  if (req.query?.id) {
    return { ok: true, id: req.query.id };
  }
  if (req.url) {
    try {
      const url = new URL(req.url, 'http://localhost');
      const queryId = url.searchParams.get('id');
      if (queryId) {
        return { ok: true, id: queryId };
      }
    } catch {
      // Fall through to body parsing
    }
  }
  const parsed = parseJsonBody(req);
  if (!parsed.ok) {
    return { ok: false, error: parsed.error };
  }
  return { ok: true, id: parsed.body?.id };
}

export default async function handler(req, res) {
  setAdminCorsHeaders(res, 'GET, PATCH, DELETE, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  const auth = verifyAdminRequest(req);
  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.error });
  }

  if (!['GET', 'PATCH', 'DELETE'].includes(req.method)) {
    res.setHeader('Allow', 'GET, PATCH, DELETE, OPTIONS');
    return res.status(405).json({ error: `Method ${req.method} not allowed.` });
  }

  try {
    await connectDB();
  } catch (dbError) {
    console.error('[admin/reviews] DB connection error:', dbError);
    return res.status(503).json({ error: 'Database connection failed. Please try again later.' });
  }

  /* ─────────────── GET ─────────────── */
  if (req.method === 'GET') {
    try {
      const reviews = await Review.find({}).sort({ createdAt: -1 }).lean();
      return res.status(200).json({ reviews: reviews.map(serializeReview) });
    } catch (error) {
      console.error('[admin/reviews] GET error:', error);
      return res.status(500).json({ error: 'Failed to fetch reviews.' });
    }
  }

  /* ─────────────── PATCH ─────────────── */
  if (req.method === 'PATCH') {
    const parsed = parseJsonBody(req);
    if (!parsed.ok) {
      return res.status(400).json({ error: parsed.error });
    }

    const { id, action, replyText } = parsed.body;
    if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'A valid review id is required.' });
    }

    if (action !== 'toggleLike' && action !== 'reply') {
      return res.status(400).json({
        error: 'Invalid action. Expected "toggleLike" or "reply".',
      });
    }

    try {
      const review = await Review.findById(id);
      if (!review) {
        return res.status(404).json({ error: 'Review not found.' });
      }

      if (action === 'toggleLike') {
        review.adminLiked = !review.adminLiked;
      } else {
        if (typeof replyText !== 'string') {
          return res.status(400).json({ error: 'replyText must be a string.' });
        }
        const cleanReply = sanitise(replyText);
        if (cleanReply.length > 1000) {
          return res.status(422).json({ error: 'Admin reply must be 1000 characters or fewer.' });
        }

        if (cleanReply.length === 0) {
          review.adminReply = '';
          review.adminRepliedAt = null;
        } else {
          review.adminReply = cleanReply;
          review.adminRepliedAt = new Date();
        }
      }

      await review.save();
      return res.status(200).json({ review: serializeReview(review.toObject()) });
    } catch (error) {
      console.error('[admin/reviews] PATCH error:', error);
      return res.status(500).json({ error: 'Failed to update review.' });
    }
  }

  /* ─────────────── DELETE ─────────────── */
  const idResult = extractDeleteId(req);
  if (!idResult.ok) {
    return res.status(400).json({ error: idResult.error });
  }

  const { id } = idResult;
  if (typeof id !== 'string' || !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'A valid review id is required.' });
  }

  try {
    const deleted = await Review.findByIdAndDelete(id).lean();
    if (!deleted) {
      return res.status(404).json({ error: 'Review not found.' });
    }
    return res.status(200).json({ deletedId: String(deleted._id) });
  } catch (error) {
    console.error('[admin/reviews] DELETE error:', error);
    return res.status(500).json({ error: 'Failed to delete review.' });
  }
}
