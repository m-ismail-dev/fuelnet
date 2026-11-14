import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';

import { makeLimiter } from './middleware/rateLimit.js';
import { errorHandler, notFound } from './middleware/error.js';
import authRouter from './modules/auth/auth.routes.js';
import walletRouter from './modules/wallet/wallet.routes.js';
import stationRouter from './modules/stations/stations.routes.js';
import transactionRouter from './modules/transactions/transactions.routes.js';

export const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());

app.get('/health', (req, res) => res.json({ ok: true }));

app.use('/api', makeLimiter({ windowMs: 60_000, max: 300 }));
app.use('/api/auth', authRouter);
app.use('/api/wallet', walletRouter);
app.use('/api/stations', stationRouter);
app.use('/api/transactions', transactionRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
