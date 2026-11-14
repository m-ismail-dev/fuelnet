import rateLimit, { ipKeyGenerator } from 'express-rate-limit';

export function makeLimiter({ windowMs, max, byUser = false }) {
  const options = {
    windowMs,
    limit: max,
    standardHeaders: true,
    legacyHeaders: false,
    keyGenerator: ipKeyGenerator,
    handler: (req, res) =>
      res.status(429).json({ error: { code: 'RATE_LIMITED', message: 'Too many requests' } }),
  };

  if (byUser) {
    options.keyGenerator = (req) => (req.user?.id ? `user:${req.user.id}` : ipKeyGenerator(req));
  }

  return rateLimit(options);
}
