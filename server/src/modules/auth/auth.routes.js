import { Router } from 'express';
import { validate } from '../../middleware/validate.js';
import requireAuth from '../../middleware/requireAuth.js';
import { makeLimiter } from '../../middleware/rateLimit.js';
import { registerSchema, loginSchema } from './auth.schema.js';
import * as auth from './auth.service.js';

const router = Router();
const strictLimiter = makeLimiter({ windowMs: 15 * 60_000, max: 20 });

router.post('/register', strictLimiter, validate(registerSchema), auth.register);
router.post('/login', strictLimiter, validate(loginSchema), auth.login);
router.post('/refresh', auth.refresh);
router.post('/logout', auth.logout);
router.get('/me', requireAuth, auth.me);

export default router;
