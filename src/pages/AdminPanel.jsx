import { useState, useEffect, useCallback } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  ShieldCheck,
  LogOut,
  RefreshCw,
  Star,
  Heart,
  MessageSquare,
  Trash2,
  Check,
  X,
  Loader2,
  AlertCircle,
  Calendar,
  Mail,
} from 'lucide-react';
import {
  API_BASE,
  getAdminToken,
  clearAdminToken,
  parseJsonSafely,
} from '../utils/adminApi';

function formatDate(dateString) {
  if (!dateString) return '—';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return '—';
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function RatingStars({ rating }) {
  const numericRating = Number(rating) || 0;
  return (
    <div className="inline-flex items-center gap-1" aria-label={`Rated ${numericRating} out of 5`}>
      <div className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              numericRating >= star
                ? 'text-amber-400 fill-amber-400'
                : 'text-slate-200 fill-slate-200'
            }`}
          />
        ))}
      </div>
      <span className="text-xs font-bold text-slate-600 ms-1">{numericRating}/5</span>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Review Moderation Card
───────────────────────────────────────────── */
function AdminReviewCard({ review, onToggleLike, onSaveReply, onDeleteReview }) {
  const [isReplying, setIsReplying] = useState(false);
  const [replyDraft, setReplyDraft] = useState(review.adminReply || '');
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [busyAction, setBusyAction] = useState(null); // 'like' | 'reply' | 'delete' | null
  const [cardError, setCardError] = useState('');

  useEffect(() => {
    if (!isReplying) {
      setReplyDraft(review.adminReply || '');
    }
  }, [review.adminReply, isReplying]);

  const handleLikeClick = async () => {
    setBusyAction('like');
    setCardError('');
    const result = await onToggleLike(review._id);
    if (result?.error) setCardError(result.error);
    setBusyAction(null);
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    setBusyAction('reply');
    setCardError('');
    const result = await onSaveReply(review._id, replyDraft);
    if (result?.error) {
      setCardError(result.error);
    } else {
      setIsReplying(false);
    }
    setBusyAction(null);
  };

  const handleClearReply = async () => {
    setBusyAction('reply');
    setCardError('');
    const result = await onSaveReply(review._id, '');
    if (result?.error) {
      setCardError(result.error);
    } else {
      setReplyDraft('');
      setIsReplying(false);
    }
    setBusyAction(null);
  };

  const handleDeleteConfirm = async () => {
    setBusyAction('delete');
    setCardError('');
    const result = await onDeleteReview(review._id);
    if (result?.error) {
      setCardError(result.error);
      setBusyAction(null);
    }
  };

  const hasReply = Boolean(review.adminReply && review.adminReply.trim());
  const isBusy = busyAction !== null;

  return (
    <article className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 sm:p-6 transition-shadow hover:shadow-md">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-3">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-base font-bold text-slate-900 truncate">{review.name}</h2>
            {review.adminLiked && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                <Heart className="w-3 h-3 fill-rose-600 text-rose-600" />
                Liked
              </span>
            )}
            {hasReply && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                <MessageSquare className="w-3 h-3" />
                Replied
              </span>
            )}
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              {formatDate(review.createdAt)}
            </span>
            {review.email && (
              <span className="inline-flex items-center gap-1 truncate max-w-full">
                <Mail className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span className="truncate">{review.email}</span>
              </span>
            )}
          </div>
        </div>

        <RatingStars rating={review.rating} />
      </div>

      {/* Customer comment */}
      <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 rounded-xl p-3.5 border border-slate-100">
        "{review.comment}"
      </p>

      {/* Saved Owner Reply preview */}
      {hasReply && !isReplying && (
        <div className="mt-3 ml-3 pl-3.5 py-2.5 pr-3 rounded-xl bg-amber-50/70 border-l-2 border-amber-500">
          <div className="flex items-center justify-between gap-2 mb-1">
            <span className="text-xs font-bold text-amber-900">Owner Reply</span>
            {review.adminRepliedAt && (
              <span className="text-[11px] font-medium text-amber-700/80">
                {formatDate(review.adminRepliedAt)}
              </span>
            )}
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{review.adminReply}</p>
        </div>
      )}

      {/* Inline Reply Editor */}
      {isReplying && (
        <form onSubmit={handleReplySubmit} className="mt-3 space-y-2.5 bg-slate-50 p-3.5 rounded-xl border border-slate-200">
          <div className="flex items-center justify-between">
            <label htmlFor={`reply-${review._id}`} className="text-xs font-bold text-slate-700">
              {hasReply ? 'Edit Owner Reply' : 'Write Owner Reply'}
            </label>
            <span className="text-xs text-slate-400">{replyDraft.length}/1000</span>
          </div>
          <textarea
            id={`reply-${review._id}`}
            rows={3}
            maxLength={1000}
            value={replyDraft}
            onChange={(e) => setReplyDraft(e.target.value)}
            placeholder="Thank the customer or respond to their feedback…"
            className="w-full rounded-xl bg-white border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-amber-500 resize-y"
          />
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="submit"
              disabled={isBusy}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 disabled:opacity-60 cursor-pointer transition-colors"
            >
              {busyAction === 'reply' ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Check className="w-3.5 h-3.5" />
              )}
              Save Reply
            </button>
            <button
              type="button"
              disabled={isBusy}
              onClick={() => {
                setIsReplying(false);
                setReplyDraft(review.adminReply || '');
                setCardError('');
              }}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-100 disabled:opacity-60 cursor-pointer transition-colors"
            >
              <X className="w-3.5 h-3.5" />
              Cancel
            </button>
            {hasReply && (
              <button
                type="button"
                disabled={isBusy}
                onClick={handleClearReply}
                className="ml-auto text-xs font-semibold text-red-600 hover:text-red-700 px-2 py-1 cursor-pointer"
              >
                Remove Reply
              </button>
            )}
          </div>
        </form>
      )}

      {/* Card error feedback */}
      {cardError && (
        <div
          role="alert"
          className="mt-3 flex items-center gap-2 rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-800"
        >
          <AlertCircle className="w-3.5 h-3.5 text-red-600 flex-shrink-0" />
          <span>{cardError}</span>
        </div>
      )}

      {/* Action bar */}
      <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isBusy}
            onClick={handleLikeClick}
            aria-pressed={Boolean(review.adminLiked)}
            className={[
              'inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold border transition-colors cursor-pointer disabled:opacity-60',
              review.adminLiked
                ? 'bg-rose-50 text-rose-700 border-rose-300 hover:bg-rose-100'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50',
            ].join(' ')}
          >
            {busyAction === 'like' ? (
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Heart
                className={`w-3.5 h-3.5 ${
                  review.adminLiked ? 'fill-rose-600 text-rose-600' : 'text-slate-500'
                }`}
              />
            )}
            <span>{review.adminLiked ? 'Liked' : 'Like'}</span>
          </button>

          <button
            type="button"
            disabled={isBusy}
            onClick={() => {
              setIsReplying((prev) => !prev);
              setConfirmingDelete(false);
              setCardError('');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-300 hover:bg-slate-50 transition-colors cursor-pointer disabled:opacity-60"
          >
            <MessageSquare className="w-3.5 h-3.5 text-amber-600" />
            <span>{hasReply ? 'Edit Reply' : 'Reply'}</span>
          </button>
        </div>

        {/* Delete with confirmation prompt */}
        {confirmingDelete ? (
          <div className="flex flex-wrap items-center gap-2 bg-red-50 border border-red-200 rounded-lg px-2.5 py-1.5">
            <span className="text-xs font-bold text-red-800">Delete permanently?</span>
            <button
              type="button"
              disabled={isBusy}
              onClick={handleDeleteConfirm}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold text-white bg-red-600 hover:bg-red-700 disabled:opacity-60 cursor-pointer"
            >
              {busyAction === 'delete' && <Loader2 className="w-3 h-3 animate-spin" />}
              Confirm
            </button>
            <button
              type="button"
              disabled={isBusy}
              onClick={() => setConfirmingDelete(false)}
              className="px-2 py-1 rounded-md text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
            >
              Cancel
            </button>
          </div>
        ) : (
          <button
            type="button"
            disabled={isBusy}
            onClick={() => {
              setConfirmingDelete(true);
              setCardError('');
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-red-700 bg-white border border-red-200 hover:bg-red-50 transition-colors cursor-pointer disabled:opacity-60"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete</span>
          </button>
        )}
      </div>
    </article>
  );
}

/* ─────────────────────────────────────────────
   Dashboard View
───────────────────────────────────────────── */
function AdminDashboard({ token, onUnauthorized, onLogout }) {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState('');

  const authorizedFetch = useCallback(
    async (url, options = {}) => {
      const res = await fetch(url, {
        ...options,
        headers: {
          ...(options.headers || {}),
          Authorization: `Bearer ${token}`,
        },
      });
      if (res.status === 401) {
        onUnauthorized();
        return { unauthorized: true, res, data: null };
      }
      const data = await parseJsonSafely(res);
      return { unauthorized: false, res, data };
    },
    [token, onUnauthorized]
  );

  const loadReviews = useCallback(async () => {
    setLoading(true);
    setFetchError('');
    try {
      const { unauthorized, res, data } = await authorizedFetch(`${API_BASE}/api/admin/reviews`);
      if (unauthorized) return;

      if (!res.ok) {
        setFetchError(data?.error || `Failed to load reviews (${res.status}).`);
        return;
      }

      setReviews(Array.isArray(data?.reviews) ? data.reviews : []);
    } catch {
      setFetchError('Network error while loading reviews.');
    } finally {
      setLoading(false);
    }
  }, [authorizedFetch]);

  useEffect(() => {
    loadReviews();
  }, [loadReviews]);

  const handleToggleLike = useCallback(
    async (id) => {
      try {
        const { unauthorized, res, data } = await authorizedFetch(`${API_BASE}/api/admin/reviews`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, action: 'toggleLike' }),
        });
        if (unauthorized) return { error: 'Session expired.' };
        if (!res.ok || !data?.review) {
          return { error: data?.error || 'Could not update like status.' };
        }
        setReviews((prev) => prev.map((r) => (r._id === id ? data.review : r)));
        return { ok: true };
      } catch {
        return { error: 'Network error while updating like status.' };
      }
    },
    [authorizedFetch]
  );

  const handleSaveReply = useCallback(
    async (id, replyText) => {
      try {
        const { unauthorized, res, data } = await authorizedFetch(`${API_BASE}/api/admin/reviews`, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ id, action: 'reply', replyText }),
        });
        if (unauthorized) return { error: 'Session expired.' };
        if (!res.ok || !data?.review) {
          return { error: data?.error || 'Could not save reply.' };
        }
        setReviews((prev) => prev.map((r) => (r._id === id ? data.review : r)));
        return { ok: true };
      } catch {
        return { error: 'Network error while saving reply.' };
      }
    },
    [authorizedFetch]
  );

  const handleDeleteReview = useCallback(
    async (id) => {
      try {
        const { unauthorized, res, data } = await authorizedFetch(
          `${API_BASE}/api/admin/reviews?id=${encodeURIComponent(id)}`,
          { method: 'DELETE' }
        );
        if (unauthorized) return { error: 'Session expired.' };
        if (!res.ok) {
          return { error: data?.error || 'Could not delete review.' };
        }
        setReviews((prev) => prev.filter((r) => r._id !== id));
        return { ok: true };
      } catch {
        return { error: 'Network error while deleting review.' };
      }
    },
    [authorizedFetch]
  );

  const totalCount = reviews.length;
  const likedCount = reviews.filter((r) => Boolean(r.adminLiked)).length;
  const repliedCount = reviews.filter((r) => Boolean(r.adminReply && r.adminReply.trim())).length;
  const avgRating =
    totalCount > 0
      ? (reviews.reduce((sum, r) => sum + (Number(r.rating) || 0), 0) / totalCount).toFixed(1)
      : '—';

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-white border-b border-slate-200 shadow-xs">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-5 h-5 text-amber-700" />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-black text-slate-900 truncate">
                Reviews Admin Panel
              </h1>
              <p className="text-xs text-slate-500 hidden sm:block">
                Like, reply to, or remove customer reviews
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            <button
              type="button"
              onClick={loadReviews}
              disabled={loading}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer disabled:opacity-60"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-slate-900 hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <div className="text-xs font-semibold text-slate-500">Total Reviews</div>
            <div className="text-2xl font-black text-slate-900 mt-1">{totalCount}</div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <div className="text-xs font-semibold text-slate-500">Average Rating</div>
            <div className="text-2xl font-black text-amber-600 mt-1">{avgRating}</div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <div className="text-xs font-semibold text-slate-500">Owner Liked</div>
            <div className="text-2xl font-black text-rose-600 mt-1">{likedCount}</div>
          </div>
          <div className="rounded-xl bg-white border border-slate-200 p-4">
            <div className="text-xs font-semibold text-slate-500">Replied</div>
            <div className="text-2xl font-black text-emerald-600 mt-1">{repliedCount}</div>
          </div>
        </div>

        {/* Content states */}
        {loading ? (
          <div className="space-y-4" aria-busy="true" aria-label="Loading reviews">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="rounded-2xl bg-white border border-slate-200 p-6 animate-pulse space-y-3"
              >
                <div className="flex justify-between">
                  <div className="h-4 w-36 bg-slate-200 rounded" />
                  <div className="h-4 w-24 bg-slate-200 rounded" />
                </div>
                <div className="h-14 bg-slate-100 rounded-xl" />
                <div className="flex gap-2 pt-2">
                  <div className="h-7 w-16 bg-slate-200 rounded-lg" />
                  <div className="h-7 w-16 bg-slate-200 rounded-lg" />
                </div>
              </div>
            ))}
          </div>
        ) : fetchError ? (
          <div
            role="alert"
            className="rounded-2xl bg-red-50 border border-red-200 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-red-800"
          >
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
              <span className="text-sm font-bold">{fetchError}</span>
            </div>
            <button
              type="button"
              onClick={loadReviews}
              className="px-4 py-2 rounded-xl text-xs font-bold bg-red-100 hover:bg-red-200 text-red-900 cursor-pointer self-start sm:self-auto"
            >
              Retry
            </button>
          </div>
        ) : reviews.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center">
            <MessageSquare className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-base font-bold text-slate-800">No customer reviews yet</p>
            <p className="text-sm text-slate-500 mt-1">
              Reviews submitted on the public site will appear here for moderation.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {reviews.map((review) => (
              <AdminReviewCard
                key={review._id}
                review={review}
                onToggleLike={handleToggleLike}
                onSaveReply={handleSaveReply}
                onDeleteReview={handleDeleteReview}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

/* ─────────────────────────────────────────────
   Root Admin Panel Page
───────────────────────────────────────────── */
const AdminPanel = () => {
  const navigate = useNavigate();
  const token = getAdminToken();

  const handleLogout = useCallback(() => {
    clearAdminToken();
    navigate('/admin/login', { replace: true });
  }, [navigate]);

  const handleUnauthorized = useCallback(() => {
    clearAdminToken();
    navigate('/admin/login', {
      replace: true,
      state: { notice: 'Your session expired or is invalid. Please sign in again.' },
    });
  }, [navigate]);

  if (!token) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div dir="ltr" className="font-sans text-slate-900 antialiased">
      <Helmet>
        <title>Admin Panel | SK Movers</title>
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <AdminDashboard
        token={token}
        onUnauthorized={handleUnauthorized}
        onLogout={handleLogout}
      />
    </div>
  );
};

export default AdminPanel;
