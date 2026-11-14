import { AppError } from './error.js';

export const validate = (schema) => (req, res, next) => {
  const payload = {
    body: req.body ?? {},
    query: req.query ?? {},
    params: req.params ?? {},
    cookies: req.cookies ?? {},
    headers: req.headers ?? {},
  };

  const result = schema.safeParse(payload);
  if (!result.success) {
    const message = result.error.issues
      .map((i) => `${i.path.join('.') || 'value'}: ${i.message}`)
      .join('; ');
    return next(new AppError(400, 'VALIDATION_ERROR', message));
  }

  req.valid = result.data;
  next();
};

export const requireIdempotencyKey = (req, res, next) => {
  const key = req.headers['idempotency-key'];

  if (!key || typeof key !== 'string' || !key.trim()) {
    return next(new AppError(400, 'VALIDATION_ERROR', 'Idempotency-Key header is required'));
  }

  req.idemKey = key.trim();
  next();
};
