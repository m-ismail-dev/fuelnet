import { AppError } from './error.js';

export const validate = (schema) => (req, res, next) => {
  const hasBodySchema = schema?.shape && Object.prototype.hasOwnProperty.call(schema.shape, 'body');
  const contentType = req.headers?.['content-type'] ?? '';
  const isJsonContentType = typeof req.is === 'function' ? req.is('application/json') : contentType.includes('application/json');

  if (hasBodySchema && !isJsonContentType) {
    return next(new AppError(415, 'UNSUPPORTED_MEDIA_TYPE', 'Content-Type must be application/json'));
  }

  const payload = {
    body: req.body ?? req.valid?.body ?? {},
    query: req.query ?? req.valid?.query ?? {},
    params: req.params ?? req.valid?.params ?? {},
    cookies: req.cookies ?? req.valid?.cookies ?? {},
    headers: req.headers ?? req.valid?.headers ?? {},
  };

  const result = schema.safeParse(payload);
  if (!result.success) {
    const message = result.error.issues
      .map((i) => `${i.path.slice(1).join('.') || 'value'} ${i.message}`)
      .join('; ');
    return next(new AppError(400, 'VALIDATION_ERROR', message));
  }

  req.valid = { ...(req.valid ?? {}), ...result.data };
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
