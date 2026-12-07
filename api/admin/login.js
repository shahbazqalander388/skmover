/**
 * api/admin/login.js
 * Vercel Serverless Function — handles POST /api/admin/login
 *
 * Authenticates admin credentials against environment variables and issues
 * an HMAC-SHA256 signed bearer token.
 */

import {
  parseJsonBody,
  safeCompareStrings,
  setAdminCorsHeaders,
  signAdminToken,
} from '../lib/adminAuth.js';

export default async function handler(req, res) {
  setAdminCorsHeaders(res, 'POST, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS');
    return res.status(405).json({ error: `Method ${req.method} not allowed.` });
  }

  const expectedUsername = process.env.ADMIN_USERNAME;
  const expectedPassword = process.env.ADMIN_PASSWORD;
  const secret = process.env.ADMIN_SECRET;

  if (!expectedUsername || !expectedPassword || !secret) {
    console.error('[admin/login] Missing ADMIN_USERNAME, ADMIN_PASSWORD, or ADMIN_SECRET.');
    return res.status(500).json({ error: 'Admin authentication is not configured on the server.' });
  }

  const parsed = parseJsonBody(req);
  if (!parsed.ok) {
    return res.status(400).json({ error: parsed.error });
  }

  const { username, password } = parsed.body;
  if (
    typeof username !== 'string' ||
    typeof password !== 'string' ||
    !username.trim() ||
    !password
  ) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  const usernameMatches = safeCompareStrings(username.trim(), expectedUsername.trim());
  const passwordMatches = safeCompareStrings(password, expectedPassword);

  if (!usernameMatches || !passwordMatches) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }

  const { token, expiresIn } = signAdminToken(expectedUsername.trim(), secret);
  return res.status(200).json({ token, expiresIn });
}
