import { Router } from 'express';
import requireAuth from '../../middleware/requireAuth.js';
import { validate, requireIdempotencyKey } from '../../middleware/validate.js';
import { makeLimiter } from '../../middleware/rateLimit.js';
import * as schemas from './wallet.schema.js';
import * as wallet from './wallet.service.js';

const router = Router();
router.use(requireAuth);

const money = (schema) => [
  makeLimiter({ windowMs: 60_000, max: 30, byUser: true }),
  requireIdempotencyKey,
  validate(schema),
];

const receipt = (fn) => async (req, res, next) => {
  try {
    const data = await fn(req.user.id, req.idemKey, req.valid.body);
    return res.status(201).json(data);
  } catch (err) {
    return next(err);
  }
};

router.get('/', async (req, res, next) => {
  try {
    return res.json(await wallet.getWallet(req.user.id));
  } catch (err) {
    return next(err);
  }
});

router.post('/topup', ...money(schemas.topupSchema), receipt(wallet.topup));
router.post('/allocate', ...money(schemas.allocateSchema), receipt(wallet.allocate));
router.post('/release', ...money(schemas.releaseSchema), receipt(wallet.release));
router.post('/move', ...money(schemas.moveSchema), receipt(wallet.move));
router.post('/send', ...money(schemas.sendSchema), receipt(wallet.send));

export default router;
