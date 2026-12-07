/**
 * api/lib/adminAuth.js
 * Shared HMAC-SHA256 token signing/verification and HTTP helpers for Admin API routes.
 */

import crypto from 'node:crypto';

export const ADMIN_TOKEN_TTL_SECONDS = 60 * 60 * 24; // 24 hours

/** Strip HTML tags and trim whitespace for basic sanitisation. */
export function sanitise(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/<[^>]*>/g, '').trim();
}

/** Set CORS and no-store cache headers for admin API responses. */
export function setAdminCorsHeaders(res, allowedMethods) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', allowedMethods);
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Cache-Control', 'no-store');
}

/** Safely parse req.body whether already parsed (Vercel) or raw JSON string (local middleware). */
export function parseJsonBody(req) {
  const rawBody = req.body;
  if (rawBody === undefined || rawBody === null || rawBody === '') {
    return { ok: true, body: {} };
  }
  if (typeof rawBody === 'string') {
    try {
      const parsed = JSON.parse(rawBody);
      return { ok: true, body: parsed && typeof parsed === 'object' ? parsed : {} };
    } catch {
      return { ok: false, error: 'Invalid JSON request body.' };
    }
  }
  if (typeof rawBody === 'object') {
    return { ok: true, body: rawBody };
  }
  return { ok: false, error: 'Invalid JSON request body.' };
}

/** Constant-time string comparison using SHA-256 digests so lengths never leak. */
export function safeCompareStrings(provided, expected) {
  if (typeof provided !== 'string' || typeof expected !== 'string') {
    return false;
  }
  const providedDigest = crypto.createHash('sha256').update(provided, 'utf8').digest();
  const expectedDigest = crypto.createHash('sha256').update(expected, 'utf8').digest();
  return crypto.timingSafeEqual(providedDigest, expectedDigest);
}

/** Create an HS256-formatted signed token with iat and exp claims. */
export function signAdminToken(username, secret) {
  const nowSec = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' }), 'utf8').toString('base64url');
  const payload = Buffer.from(
    JSON.stringify({
      sub: username,
      role: 'admin',
      iat: nowSec,
      exp: nowSec + ADMIN_TOKEN_TTL_SECONDS,
    }),
    'utf8'
  ).toString('base64url');

  const signingInput = `${header}.${payload}`;
  const signature = crypto.createHmac('sha256', secret).update(signingInput).digest('base64url');

  return {
    token: `${signingInput}.${signature}`,
    expiresIn: ADMIN_TOKEN_TTL_SECONDS,
  };
}

/** Verify signature, format, role, and expiration of a signed admin token. */
export function verifyAdminToken(token, secret) {
  if (typeof token !== 'string' || !secret) {
    return { valid: false };
  }

  const parts = token.split('.');
  if (parts.length !== 3 || parts.some((p) => !p)) {
    return { valid: false };
  }

  const [encodedHeader, encodedPayload, encodedSig] = parts;
  const signingInput = `${encodedHeader}.${encodedPayload}`;

  const expectedSig = crypto.createHmac('sha256', secret).update(signingInput).digest();
  let actualSig;
  try {
    actualSig = Buffer.from(encodedSig, 'base64url');
  } catch {
    return { valid: false };
  }

  if (actualSig.length !== expectedSig.length || !crypto.timingSafeEqual(expectedSig, actualSig)) {
    return { valid: false };
  }

  try {
    const header = JSON.parse(Buffer.from(encodedHeader, 'base64url').toString('utf8'));
    const payload = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8'));

    if (header?.alg !== 'HS256' || payload?.role !== 'admin') {
      return { valid: false };
    }
    if (typeof payload.exp !== 'number' || payload.exp <= Math.floor(Date.now() / 1000)) {
      return { valid: false };
    }

    return { valid: true, payload };
  } catch {
    return { valid: false };
  }
}

/** Validate the Authorization: Bearer <token> header on an incoming admin request. */
export function verifyAdminRequest(req) {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) {
    return {
      ok: false,
      status: 500,
      error: 'Admin authentication is not configured on the server.',
    };
  }

  const authHeader = req.headers?.authorization || req.headers?.Authorization;
  if (typeof authHeader !== 'string') {
    return { ok: false, status: 401, error: 'Unauthorized' };
  }

  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return { ok: false, status: 401, error: 'Unauthorized' };
  }

  const verified = verifyAdminToken(match[1].trim(), secret);
  if (!verified.valid) {
    return { ok: false, status: 401, error: 'Unauthorized' };
  }

  return { ok: true, admin: verified.payload };
}
