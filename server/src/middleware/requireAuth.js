import jwt from 'jsonwebtoken';
import { AppError } from './error.js';

export default function requireAuth(req, res, next) {
  const token = req.cookies?.access_token;
  if (!token) return next(new AppError(401, 'UNAUTHENTICATED', 'Please log in'));

  try {
    const payload = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
    req.user = req.user ?? {};
    req.user.id = payload.sub;
    req.user.role = payload.role;
    next();
  } catch {
    next(new AppError(401, 'UNAUTHENTICATED', 'Token invalid or expired'));
  }
}
