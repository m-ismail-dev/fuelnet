import { Router } from 'express';
import { z } from 'zod';
import requireAuth from '../../middleware/requireAuth.js';
import { validate } from '../../middleware/validate.js';
import * as transactions from './transactions.service.js';

const router = Router();
router.use(requireAuth);

const listQuery = z.object({
  query: z.object({
    limit: z.coerce.number().int().min(1).max(50).default(20),
    cursor: z.coerce.number().int().positive().optional(),
  }),
});

router.get('/', validate(listQuery), async (req, res, next) => {
  try {
    return res.json(await transactions.list(req.user.id, req.valid.query));
  } catch (err) {
    return next(err);
  }
});

const idParams = z.object({ params: z.object({ id: z.coerce.number().int().positive() }) });

router.get('/:id', validate(idParams), async (req, res, next) => {
  try {
    return res.json(await transactions.getById(req.user.id, req.valid.params.id));
  } catch (err) {
    return next(err);
  }
});

export default router;
