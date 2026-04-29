import crypto from 'crypto';

// Use a secret from env, or generate a random one per server instance.
// Per-instance is fine — it just means tokens invalidate on redeploy,
// which is actually a nice side-effect for security.
const SECRET = process.env.FORM_TOKEN_SECRET || crypto.randomBytes(32).toString('hex');

const TOKEN_EXPIRY_MS = 10 * 60 * 1000; // 10 minutes
const TOKEN_MIN_AGE_MS = 2 * 1000;       // 2 seconds — no human fills a form in <2s

/**
 * Generate a signed, timestamped token.
 * The frontend fetches this before showing the form.
 */
export function generateToken() {
  const timestamp = Date.now().toString();
  const signature = crypto
    .createHmac('sha256', SECRET)
    .update(timestamp)
    .digest('hex');

  return `${timestamp}.${signature}`;
}

/**
 * Verify a token is valid, not expired, and not suspiciously fast.
 * Returns { valid: boolean, reason?: string }
 */
export function verifyToken(token) {
  if (!token || typeof token !== 'string') {
    return { valid: false, reason: 'missing_token' };
  }

  const parts = token.split('.');
  if (parts.length !== 2) {
    return { valid: false, reason: 'malformed_token' };
  }

  const [timestamp, signature] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SECRET)
    .update(timestamp)
    .digest('hex');

  // Constant-time comparison to prevent timing attacks
  if (!crypto.timingSafeEqual(Buffer.from(signature, 'hex'), Buffer.from(expectedSig, 'hex'))) {
    return { valid: false, reason: 'invalid_signature' };
  }

  const tokenAge = Date.now() - parseInt(timestamp, 10);

  if (tokenAge > TOKEN_EXPIRY_MS) {
    return { valid: false, reason: 'expired' };
  }

  if (tokenAge < TOKEN_MIN_AGE_MS) {
    return { valid: false, reason: 'too_fast' };
  }

  return { valid: true };
}