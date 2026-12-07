/**
 * ReviewsSection.jsx
 * Live Customer Reviews & Ratings section for SK Movers.
 *
 * Features:
 *  - Fetches reviews from /api/reviews on mount
 *  - Summary bar: average rating + star row + total count
 *  - Responsive review cards grid (1 → 2 → 3 cols)
 *  - Friendly empty state
 *  - Interactive star selector form with hover preview
 *  - Optimistic UI: new review is prepended instantly after submit
 *  - Full loading / error / success states
 */

import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Star,
  MessageSquare,
  Send,
  User,
  Mail,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Home as HomeIcon,
  ChevronRight,
  ArrowDown,
  Heart,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

/* ─────────────────────────────────────────────
   Helpers
───────────────────────────────────────────── */

const API_BASE = import.meta.env.VITE_API_URL ?? '';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

async function parseJsonSafely(res) {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) return null;
  try {
    return await res.json();
  } catch {
    return null;
  }
}

function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

/** Renders a row of filled / half / empty stars given a numeric rating (supports .5 precision). */
function StarRow({ rating, size = 'sm', interactive = false, onRate, hoverRating }) {
  const sizeClass = size === 'lg' ? 'w-7 h-7' : size === 'md' ? 'w-5 h-5' : 'w-4 h-4';

  return (
    <div className="flex gap-0.5" role={interactive ? 'radiogroup' : undefined} aria-label="Star rating">
      {[1, 2, 3, 4, 5].map((star) => {
        const active = interactive ? (hoverRating || rating) >= star : rating >= star;
        const isHalf = !interactive && rating >= star - 0.5 && rating < star;

        return (
          <button
            key={star}
            type={interactive ? 'button' : undefined}
            role={interactive ? 'radio' : undefined}
            aria-checked={interactive ? rating === star : undefined}
            aria-label={interactive ? `${star} star${star !== 1 ? 's' : ''}` : undefined}
            onClick={interactive ? () => onRate(star) : undefined}
            onMouseEnter={interactive ? () => onRate(star, true) : undefined}
            onMouseLeave={interactive ? () => onRate(0, true) : undefined}
            disabled={!interactive}
            className={[
              'transition-transform duration-100',
              interactive
                ? 'cursor-pointer hover:scale-125 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded'
                : 'cursor-default pointer-events-none',
            ].join(' ')}
            style={!interactive ? { background: 'none', border: 'none', padding: 0 } : undefined}
          >
            {isHalf ? (
              /* Half-star for display-only use */
              <span className="relative inline-block">
                <Star className={`${sizeClass} text-slate-200`} />
                <span className="absolute inset-0 overflow-hidden w-1/2">
                  <Star className={`${sizeClass} text-amber-400 fill-amber-400`} />
                </span>
              </span>
            ) : (
              <Star
                className={[
                  sizeClass,
                  active ? 'text-amber-400 fill-amber-400' : 'text-slate-200 fill-slate-200',
                  interactive && (hoverRating || rating) >= star ? 'drop-shadow-sm' : '',
                ].join(' ')}
              />
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Avatar circle with first-letter initial, colour derived from name. */
function Avatar({ name, size = 'md' }) {
  const safeName = typeof name === 'string' && name.trim() ? name.trim() : '?';
  const colours = [
    'from-amber-400 to-amber-600',
    'from-blue-400 to-blue-600',
    'from-emerald-400 to-emerald-600',
    'from-violet-400 to-violet-600',
    'from-rose-400 to-rose-600',
    'from-cyan-400 to-cyan-600',
  ];
  const idx = safeName.charCodeAt(0) % colours.length;
  const sizeClass = size === 'lg' ? 'w-14 h-14 text-xl' : 'w-10 h-10 text-sm';

  return (
    <div
      className={`${sizeClass} rounded-full bg-gradient-to-br ${colours[idx]} flex items-center justify-center text-white font-black flex-shrink-0 shadow-sm`}
    >
      {safeName.charAt(0).toUpperCase()}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Review Card
───────────────────────────────────────────── */
function ReviewCard({ review, isNew }) {
  const hasAdminReply = Boolean(review.adminReply && review.adminReply.trim());

  return (
    <article
      className={[
        'relative flex flex-col gap-3 p-6 rounded-2xl bg-white border transition-all duration-300',
        'hover:-translate-y-1 hover:shadow-lg hover:border-amber-300 shadow-sm',
        isNew ? 'border-amber-400 shadow-amber-100 ring-1 ring-amber-200' : 'border-slate-200',
      ].join(' ')}
    >
      {/* Quote decoration */}
      <span
        className="absolute top-4 right-5 text-5xl leading-none text-amber-100 font-serif select-none"
        aria-hidden="true"
      >
        "
      </span>

      {/* Stars */}
      <StarRow rating={review.rating} />

      {/* Comment */}
      <p className="text-slate-700 text-sm leading-relaxed flex-1 italic font-medium">
        "{review.comment}"
      </p>

      {/* Owner Reply box */}
      {hasAdminReply && (
        <div className="ms-2 ps-3 py-2 pe-3 rounded-lg bg-amber-50/70 border-s-2 border-amber-400 text-xs">
          <div className="font-bold text-amber-900 mb-0.5">Owner Reply</div>
          <p className="text-slate-700 leading-relaxed">{review.adminReply}</p>
        </div>
      )}

      {/* Author row */}
      <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
        <Avatar name={review.name} />
        <div className="min-w-0">
          <div className="text-slate-900 font-bold text-sm truncate">{review.name}</div>
          <div className="text-slate-400 text-xs font-medium">{formatDate(review.createdAt)}</div>
        </div>
        {(review.adminLiked || isNew) && (
          <div className="ms-auto flex flex-wrap items-center justify-end gap-1.5">
            {review.adminLiked && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200 whitespace-nowrap">
                <Heart className="w-3 h-3 fill-rose-500 text-rose-500" />
                Liked by Owner
              </span>
            )}
            {isNew && (
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-50 text-amber-700 border border-amber-200 whitespace-nowrap">
                Just now ✓
              </span>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────
   Empty State
───────────────────────────────────────────── */
function EmptyState() {
  return (
    <div className="col-span-full flex flex-col items-center justify-center py-16 gap-4 text-center">
      <div className="w-20 h-20 rounded-full bg-amber-50 border-2 border-amber-200 flex items-center justify-center">
        <Star className="w-9 h-9 text-amber-400" />
      </div>
      <div>
        <p className="text-slate-800 font-bold text-lg">No reviews yet</p>
        <p className="text-slate-500 text-sm mt-1 max-w-xs">
          Be the first to share your experience with SK Movers!
        </p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Summary Bar
───────────────────────────────────────────── */
function SummaryBar({ averageRating, totalReviews }) {
  return (
    <div
      className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 p-6 rounded-2xl bg-white border border-slate-200 shadow-sm mb-10"
      data-aos="fade-up"
      data-aos-delay="50"
    >
      {/* Big rating number */}
      <div className="flex items-end gap-2">
        <span
          className="text-6xl font-black text-slate-950 leading-none"
          aria-label={`Average rating ${averageRating} out of 5`}
        >
          {averageRating > 0 ? averageRating.toFixed(1) : '—'}
        </span>
        <span className="text-slate-400 font-bold text-lg mb-1">/ 5</span>
      </div>

      {/* Divider */}
      <div className="hidden sm:block w-px h-14 bg-slate-200" aria-hidden="true" />

      {/* Stars + count */}
      <div className="flex flex-col items-center sm:items-start gap-1.5">
        <StarRow rating={averageRating} size="md" />
        <p className="text-slate-500 text-sm font-semibold">
          Based on{' '}
          <span className="text-slate-800 font-bold">
            {totalReviews} customer {totalReviews === 1 ? 'review' : 'reviews'}
          </span>
        </p>
      </div>

      {/* Divider */}
      <div className="hidden sm:block w-px h-14 bg-slate-200" aria-hidden="true" />

      {/* Satisfaction badge */}
      <div className="flex flex-col items-center gap-1">
        <div className="text-2xl font-black text-emerald-600">
          {totalReviews > 0 ? `${Math.round((averageRating / 5) * 100)}%` : '—'}
        </div>
        <div className="text-slate-500 text-xs font-semibold uppercase tracking-wider">
          Satisfaction
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Write a Review Form
───────────────────────────────────────────── */
function ReviewForm({ onSubmitSuccess, compact = false }) {
  const [form, setForm] = useState({ name: '', email: '', rating: 0, comment: '' });
  const [hover, setHover] = useState(0);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverError, setServerError] = useState('');

  const handleStarInteraction = useCallback((star, isHover = false) => {
    if (isHover) {
      setHover(star);
    } else {
      setForm((prev) => ({ ...prev, rating: star }));
      setErrors((prev) => ({ ...prev, rating: '' }));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (serverError) {
      setServerError('');
      if (status === 'error') setStatus('idle');
    }
  };

  const validate = () => {
    const newErrors = {};
    const normalizedEmail = form.email.trim().toLowerCase();
    if (!form.name.trim()) newErrors.name = 'Please enter your name.';
    if (!normalizedEmail) newErrors.email = 'Please enter your email address.';
    else if (normalizedEmail.length > 254)
      newErrors.email = 'Email must be 254 characters or fewer.';
    else if (!EMAIL_REGEX.test(normalizedEmail))
      newErrors.email = 'Please enter a valid email address.';
    if (form.rating === 0) newErrors.rating = 'Please select a star rating.';
    if (!form.comment.trim()) newErrors.comment = 'Please write a comment.';
    else if (form.comment.trim().length < 10)
      newErrors.comment = 'Comment must be at least 10 characters.';
    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setStatus('loading');
    setServerError('');

    let res;
    try {
      res = await fetch(`${API_BASE}/api/reviews`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim().toLowerCase(),
          rating: form.rating,
          comment: form.comment.trim(),
        }),
      });
    } catch {
      setServerError('Network error. Please check your connection and try again.');
      setStatus('error');
      return;
    }

    const data = await parseJsonSafely(res);

    if (!res.ok) {
      if (data?.errors) {
        setErrors(data.errors);
        setStatus('idle');
      } else {
        setServerError(
          data?.error || 'Unable to submit review right now. Please try again later.'
        );
        setStatus('error');
      }
      return;
    }

    if (!data?.review) {
      setServerError('Unexpected server response. Please try again later.');
      setStatus('error');
      return;
    }

    // Success — notify parent and reset form
    onSubmitSuccess(data.review);
    setForm({ name: '', email: '', rating: 0, comment: '' });
    setHover(0);
    setStatus('success');

    // Reset success banner after 5 s
    setTimeout(() => setStatus('idle'), 5000);
  };

  const inputClass = (field) =>
    [
      'w-full px-3.5 rounded-xl text-sm text-slate-900 placeholder-slate-400',
      compact ? 'py-2' : 'py-2.5',
      'bg-slate-50 border transition-all focus:outline-none focus:bg-white',
      errors[field]
        ? 'border-red-400 focus:border-red-500'
        : 'border-slate-300 focus:border-amber-500',
    ].join(' ');

  const FormHeadingTag = compact ? 'h1' : 'h3';

  return (
    <div
      className={
        compact
          ? 'p-4 sm:p-5 rounded-2xl sm:rounded-3xl bg-white border border-slate-200 shadow-xl'
          : 'p-5 sm:p-7 rounded-3xl bg-white border border-slate-200 shadow-xl'
      }
    >
      <FormHeadingTag
        id={compact ? 'reviews-heading' : undefined}
        className={`text-slate-950 font-black flex items-center gap-2 ${
          compact ? 'text-lg sm:text-xl mb-0.5' : 'text-xl mb-1'
        }`}
      >
        <Send className="w-5 h-5 text-amber-600" />
        Write a Review
      </FormHeadingTag>
      <p className={`text-slate-500 font-medium ${compact ? 'text-xs sm:text-sm mb-2.5' : 'text-sm mb-4 sm:mb-5'}`}>
        Share your experience with SK Movers — your feedback helps others!
      </p>

      {/* Success banner */}
      {status === 'success' && (
        <div
          role="alert"
          className={`flex items-center gap-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 ${
            compact ? 'p-2.5 sm:p-3 mb-2.5' : 'p-3.5 mb-4'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 flex-shrink-0" />
          <p className="font-bold text-xs sm:text-sm">Thank you! Your review has been published.</p>
        </div>
      )}

      {/* Server error banner */}
      {status === 'error' && serverError && (
        <div
          role="alert"
          className={`flex items-center gap-3 rounded-xl bg-red-50 border border-red-300 text-red-800 ${
            compact ? 'p-2.5 sm:p-3 mb-2.5' : 'p-3.5 mb-4'
          }`}
        >
          <AlertCircle className="w-4 h-4 sm:w-5 sm:h-5 text-red-600 flex-shrink-0" />
          <p className="font-bold text-xs sm:text-sm">{serverError}</p>
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        noValidate
        aria-label="Write a review form"
        className={compact ? 'space-y-3' : 'space-y-4'}
      >
        {/* Star selector */}
        <div className={compact ? 'flex flex-wrap items-center gap-3' : undefined}>
          <label
            className={`block text-slate-800 text-xs font-bold ${
              compact ? 'mb-0' : 'mb-2'
            }`}
          >
            Your Rating <span className="text-red-500">*</span>
          </label>
          <div className="flex items-center gap-3">
            <StarRow
              rating={form.rating}
              size={compact ? 'md' : 'lg'}
              interactive
              hoverRating={hover}
              onRate={handleStarInteraction}
            />
            <span className="text-slate-500 text-xs sm:text-sm font-semibold min-w-[60px]">
              {hover > 0
                ? ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][hover]
                : form.rating > 0
                ? ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][form.rating]
                : 'Select'}
            </span>
          </div>
          {errors.rating && (
            <p role="alert" className="w-full mt-1 flex items-center gap-1 text-xs text-red-600 font-bold">
              <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.rating}
            </p>
          )}
        </div>

        {/* Name & Email (side-by-side on sm+ in compact mode so whole form fits above the fold) */}
        <div className={compact ? 'grid grid-cols-1 sm:grid-cols-2 gap-3' : 'space-y-4'}>
          {/* Name */}
          <div>
            <label className="block text-slate-800 text-xs font-bold mb-1" htmlFor="review-name">
              Your Name <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                id="review-name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Ahmed Al-Rashidi"
                maxLength={80}
                autoComplete="name"
                className={`${inputClass('name')} pl-9`}
              />
            </div>
            {errors.name && (
              <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600 font-bold">
                <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.name}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block text-slate-800 text-xs font-bold mb-1" htmlFor="review-email">
              Your Email <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
              <input
                id="review-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="e.g. ahmed@example.com"
                maxLength={254}
                autoComplete="email"
                required
                className={`${inputClass('email')} pl-9`}
              />
            </div>
            <p className={`mt-0.5 text-slate-400 font-medium ${compact ? 'text-[11px]' : 'text-xs mt-1'}`}>
              Your email will not be published.
            </p>
            {errors.email && (
              <p role="alert" className="mt-1 flex items-center gap-1 text-xs text-red-600 font-bold">
                <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.email}
              </p>
            )}
          </div>
        </div>

        {/* Comment */}
        <div>
          <label className="block text-slate-800 text-xs font-bold mb-1" htmlFor="review-comment">
            Your Comment <span className="text-red-500">*</span>
          </label>
          <textarea
            id="review-comment"
            name="comment"
            rows={compact ? 2 : 3}
            value={form.comment}
            onChange={handleChange}
            placeholder="Tell us about your moving experience with SK Movers…"
            maxLength={1000}
            className={`${inputClass('comment')} resize-none`}
          />
          <div className="flex items-start justify-between mt-1">
            {errors.comment ? (
              <p role="alert" className="flex items-center gap-1 text-xs text-red-600 font-bold">
                <AlertCircle className="w-3 h-3 flex-shrink-0" /> {errors.comment}
              </p>
            ) : (
              <span />
            )}
            <span className="text-slate-400 text-xs font-medium flex-shrink-0">
              {form.comment.length}/1000
            </span>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          id="review-submit-btn"
          disabled={status === 'loading'}
          className={`w-full flex items-center justify-center gap-2.5 rounded-xl font-bold text-sm text-white transition-all shadow-md active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer ${
            compact ? 'py-2.5 sm:py-3' : 'py-3.5'
          }`}
          style={{
            background: status === 'loading'
              ? 'linear-gradient(135deg, #92400e, #b45309)'
              : 'linear-gradient(135deg, #b45309 0%, #d97706 50%, #ca8a04 100%)',
            boxShadow: '0 4px 15px rgba(180,83,9,0.3)',
          }}
        >
          {status === 'loading' ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting…</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Submit Review</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Reviews Page Helpers
───────────────────────────────────────────── */
function ReviewsBreadcrumb({ dir, homePath = '/', className = '' }) {
  return (
    <nav
      className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 bg-white border border-slate-200 shadow-xs ${className}`}
      aria-label="Breadcrumb"
    >
      <Link to={homePath} className="flex items-center gap-1 hover:text-amber-800 transition-colors">
        <HomeIcon className="w-3.5 h-3.5 text-slate-600" />
        <span>Home</span>
      </Link>
      <ChevronRight className={`w-3 h-3 text-slate-400 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
      <span className="text-amber-700 font-bold">Reviews</span>
    </nav>
  );
}

function ReviewsHeading({ showBadge = true, headingId }) {
  return (
    <div className="text-center mb-8 sm:mb-10" data-aos={showBadge ? 'fade-up' : undefined}>
      {showBadge && (
        <div className="section-badge mx-auto mb-3.5 bg-amber-100 text-amber-900 border-amber-300 font-bold">
          <MessageSquare className="w-3.5 h-3.5 text-amber-700" />
          <span>Customer Reviews</span>
        </div>
      )}
      <h2
        id={headingId}
        className="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-950 tracking-tight mb-3 sm:mb-4"
      >
        What Our Customers{' '}
        <span
          style={{
            background: 'linear-gradient(135deg, #b45309 0%, #d97706 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Say About Us
        </span>
      </h2>
      <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-medium">
        Real experiences from real customers across Riyadh and Saudi Arabia — unfiltered and honest.
      </p>
    </div>
  );
}

function ReviewsFeed({ loading, fetchError, reviews, newReviewId, onRetry }) {
  if (loading) {
    return (
      <div
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10"
        aria-busy="true"
        aria-label="Loading reviews"
      >
        {[...Array(3)].map((_, i) => (
          <div key={i} className="rounded-2xl bg-slate-100 border border-slate-200 p-6 animate-pulse space-y-3">
            <div className="flex gap-1">
              {[...Array(5)].map((__, j) => (
                <div key={j} className="w-4 h-4 rounded bg-slate-200" />
              ))}
            </div>
            <div className="h-3 bg-slate-200 rounded w-full" />
            <div className="h-3 bg-slate-200 rounded w-4/5" />
            <div className="h-3 bg-slate-200 rounded w-3/5" />
            <div className="pt-3 border-t border-slate-200 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-slate-200" />
              <div className="space-y-1.5 flex-1">
                <div className="h-3 bg-slate-200 rounded w-24" />
                <div className="h-2.5 bg-slate-200 rounded w-16" />
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (fetchError) {
    return (
      <div
        role="alert"
        className="flex items-center justify-between gap-3 p-4 mb-10 rounded-xl bg-red-50 border border-red-300 text-red-800 max-w-xl mx-auto"
      >
        <div className="flex items-center gap-3">
          <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
          <p className="font-bold text-sm">{fetchError}</p>
        </div>
        <button
          type="button"
          onClick={onRetry}
          className="text-xs font-bold px-3 py-1.5 rounded-lg bg-red-100 hover:bg-red-200 text-red-900 transition-colors cursor-pointer flex-shrink-0"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
      {reviews.length === 0 ? (
        <EmptyState />
      ) : (
        reviews.map((review) => (
          <ReviewCard
            key={review._id}
            review={review}
            isNew={review._id === newReviewId}
          />
        ))
      )}
    </div>
  );
}

/* ─────────────────────────────────────────────
   Main Section
───────────────────────────────────────────── */
const ReviewsSection = ({ variant = 'section' }) => {
  const { dir, localizePath } = useLanguage();
  const isPage = variant === 'page';

  const [reviews, setReviews] = useState([]);
  const [averageRating, setAverageRating] = useState(0);
  const [totalReviews, setTotalReviews] = useState(0);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');
  const [newReviewId, setNewReviewId] = useState(null);

  const fetchReviews = useCallback(async () => {
    setLoading(true);
    setFetchError('');
    try {
      const res = await fetch(`${API_BASE}/api/reviews`);
      const data = await parseJsonSafely(res);
      if (!res.ok) {
        throw new Error(data?.error || `Server error ${res.status}`);
      }
      if (!data || !Array.isArray(data.reviews)) {
        throw new Error('Invalid reviews response');
      }
      setReviews(data.reviews);
      setAverageRating(data.averageRating ?? 0);
      setTotalReviews(data.totalReviews ?? data.reviews.length);
    } catch {
      setFetchError('Could not load reviews right now. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchReviews();
  }, [fetchReviews]);

  /** Called by ReviewForm on success — prepend new review optimistically. */
  const handleNewReview = useCallback(
    (review) => {
      setFetchError('');
      setReviews((prev) => [review, ...prev]);
      const newTotal = totalReviews + 1;
      const newAvg =
        Math.round(((averageRating * totalReviews + review.rating) / newTotal) * 10) / 10;
      setTotalReviews(newTotal);
      setAverageRating(newAvg);
      setNewReviewId(review._id);
      // Clear "new" highlight after 10 s
      setTimeout(() => setNewReviewId(null), 10000);
    },
    [averageRating, totalReviews]
  );

  const scrollToAllReviews = () => {
    const listEl = document.getElementById('customer-reviews-list');
    if (listEl) {
      listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className={
        isPage
          ? 'relative pt-2 pb-14 sm:pt-3 lg:pt-4 lg:pb-20 overflow-hidden bg-gradient-to-b from-amber-50/35 via-white to-white border-t border-slate-100'
          : 'relative py-14 lg:py-20 overflow-hidden bg-white border-t border-slate-100'
      }
    >
      {/* Subtle background decoration */}
      <div
        className="absolute inset-0 pointer-events-none select-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(251,191,36,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {isPage ? (
          <>
            {/* Centered form-first layout: fits completely above the fold on desktop & mobile */}
            <div className="max-w-3xl mx-auto mb-10">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <ReviewsBreadcrumb dir={dir} homePath={localizePath('/')} />
                {!loading && !fetchError && totalReviews > 0 && (
                  <button
                    type="button"
                    onClick={scrollToAllReviews}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 transition-colors cursor-pointer"
                  >
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    <span>
                      {averageRating.toFixed(1)} / 5 ({totalReviews}{' '}
                      {totalReviews === 1 ? 'review' : 'reviews'})
                    </span>
                    <ArrowDown className="w-3 h-3" />
                  </button>
                )}
              </div>

              <div id="review-form" className="scroll-mt-28 lg:scroll-mt-32">
                <ReviewForm onSubmitSuccess={handleNewReview} compact />
              </div>
            </div>

            {/* Customer Reviews Summary & List below */}
            <div id="customer-reviews-list" className="scroll-mt-28 lg:scroll-mt-32 pt-8 border-t border-slate-200">
              <ReviewsHeading showBadge={false} />

              {!loading && !fetchError && (
                <SummaryBar averageRating={averageRating} totalReviews={totalReviews} />
              )}

              <ReviewsFeed
                loading={loading}
                fetchError={fetchError}
                reviews={reviews}
                newReviewId={newReviewId}
                onRetry={fetchReviews}
              />
            </div>
          </>
        ) : (
          <>
            {/* ── Section Header ── */}
            <ReviewsHeading showBadge headingId="reviews-heading" />

            {/* ── Summary Bar ── */}
            {!loading && !fetchError && (
              <SummaryBar averageRating={averageRating} totalReviews={totalReviews} />
            )}

            {/* ── Reviews Feed ── */}
            <ReviewsFeed
              loading={loading}
              fetchError={fetchError}
              reviews={reviews}
              newReviewId={newReviewId}
              onRetry={fetchReviews}
            />

            {/* ── Write a Review Form ── */}
            <div id="review-form" className="max-w-2xl mx-auto scroll-mt-24 lg:scroll-mt-28">
              <ReviewForm onSubmitSuccess={handleNewReview} />
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export default ReviewsSection;
