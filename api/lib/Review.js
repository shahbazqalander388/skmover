/**
 * api/lib/Review.js
 * Mongoose schema & model for customer reviews.
 */

import mongoose from 'mongoose';

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ReviewSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required.'],
      trim: true,
      maxlength: [80, 'Name must be 80 characters or fewer.'],
    },
    email: {
      type: String,
      required: [true, 'Email is required.'],
      unique: true,
      sparse: true,
      lowercase: true,
      trim: true,
      maxlength: [254, 'Email must be 254 characters or fewer.'],
      match: [EMAIL_REGEX, 'Please enter a valid email address.'],
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required.'],
      min: [1, 'Rating must be at least 1.'],
      max: [5, 'Rating must be at most 5.'],
    },
    comment: {
      type: String,
      required: [true, 'Comment is required.'],
      trim: true,
      maxlength: [1000, 'Comment must be 1000 characters or fewer.'],
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
    adminLiked: {
      type: Boolean,
      default: false,
    },
    adminReply: {
      type: String,
      default: '',
      trim: true,
      maxlength: [1000, 'Admin reply must be 1000 characters or fewer.'],
    },
    adminRepliedAt: {
      type: Date,
      default: null,
    },
  },
  {
    // Disable the default __v field
    versionKey: false,
  }
);

/**
 * Avoid "Cannot overwrite model once compiled" error in hot-reload
 * / serverless environments where the module may be re-evaluated.
 */
const Review = mongoose.models.Review || mongoose.model('Review', ReviewSchema);

export default Review;
