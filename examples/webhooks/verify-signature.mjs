// Verify a Freelvy webhook (Standard Webhooks scheme), Node 18+, no dependency.
// Headers: webhook-id, webhook-timestamp, webhook-signature ("v1,<base64>"). Secret: whsec_<base64>, shown once at creation.
import crypto from 'node:crypto';

export function verifyFreelvyWebhook({ secret, id, timestamp, signature, body, toleranceSeconds = 300 }) {
  if (Math.abs(Date.now() / 1000 - Number(timestamp)) > toleranceSeconds) return false;
  const key = Buffer.from(secret.replace(/^whsec_/, ''), 'base64');
  const expected = crypto.createHmac('sha256', key).update(`${id}.${timestamp}.${body}`).digest('base64');
  return signature.split(' ').some((part) => {
    const [version, value] = part.split(',');
    return version === 'v1' && value && value.length === expected.length && crypto.timingSafeEqual(Buffer.from(value), Buffer.from(expected));
  });
}

// Example with any HTTP server: read the RAW body (not re-serialised JSON), then
// verifyFreelvyWebhook({ secret: process.env.FREELVY_WEBHOOK_SECRET, id: req.headers['webhook-id'], timestamp: req.headers['webhook-timestamp'], signature: req.headers['webhook-signature'], body: rawBody })
// The same webhook-id can arrive twice (retries, replays): process it once.
