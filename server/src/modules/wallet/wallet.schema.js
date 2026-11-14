import { z } from 'zod';

const amount = z
  .union([z.string(), z.number()])
  .transform((v) => String(v).trim())
  .pipe(
    z
      .string()
      .regex(/^\d{1,10}(\.\d{1,2})?$/, 'must be a positive number with at most 2 decimals')
      .refine((v) => Number(v) > 0, 'must be greater than 0')
      .refine((v) => Number(v) <= 10_000_000, 'is too large'),
  );

const stationId = z.coerce.number().int().positive();

export const topupSchema = z.object({ body: z.object({ amount }) });
export const allocateSchema = z.object({ body: z.object({ stationId, amount }) });
export const releaseSchema = z.object({ body: z.object({ stationId, amount }) });
export const paySchema = z.object({ body: z.object({ amount }) });

export const moveSchema = z.object({
  body: z
    .object({ fromStationId: stationId, toStationId: stationId, amount })
    .refine((v) => v.fromStationId !== v.toStationId, {
      message: 'source and destination stations must be different',
      path: ['toStationId'],
    }),
});

export const sendSchema = z.object({
  body: z.object({
    phone: z.string().trim().regex(/^\+?[0-9]{8,15}$/, 'invalid phone number'),
    amount,
  }),
});
