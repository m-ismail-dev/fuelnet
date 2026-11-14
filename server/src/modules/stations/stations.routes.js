import { Router } from 'express';
import { z } from 'zod';
import requireAuth from '../../middleware/requireAuth.js';
import { validate, requireIdempotencyKey } from '../../middleware/validate.js';
import { makeLimiter } from '../../middleware/rateLimit.js';
import { paySchema } from '../wallet/wallet.schema.js';
import * as wallet from '../wallet/wallet.service.js';
import * as stations from './stations.service.js';

const router = Router();
router.use(requireAuth);

const idParams = z.object({ params: z.object({ id: z.coerce.number().int().positive() }) });
const moneyLimiter = makeLimiter({ windowMs: 60_000, max: 30, byUser: true });

router.get('/', async (req, res, next) => {
  try {
    return res.json(await stations.list(req.user.id));
  } catch (err) {
    return next(err);
  }
});

router.get('/:id', validate(idParams), async (req, res, next) => {
  try {
    return res.json(await stations.get(req.user.id, req.valid.params.id));
  } catch (err) {
    return next(err);
  }
});

router.post('/:id/pay', moneyLimiter, requireIdempotencyKey, validate(idParams), validate(paySchema), async (req, res, next) => {
  try {
    const receipt = await wallet.pay(req.user.id, req.idemKey, req.valid.params.id, req.valid.body);
    return res.status(201).json(receipt);
  } catch (err) {
    return next(err);
  }
});

export default router;
