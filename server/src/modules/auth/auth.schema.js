import { z } from 'zod';

const phone = z.string().trim().regex(/^\+?[0-9]{8,15}$/, 'invalid phone number');

export const registerSchema = z.object({
  body: z.object({
    name: z.string().trim().min(2).max(80),
    phone,
    password: z.string().min(8).max(72),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    phone,
    password: z.string().min(1).max(72),
    rememberMe: z.boolean().optional(),
  }),
});
