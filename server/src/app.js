import 'dotenv/config';
import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { makeLimiter } from './middleware/rateLimit.js';
import { errorHandler, notFound } from './middleware/error.js';
import authRouter from './modules/auth/auth.routes.js';
import walletRouter from './modules/wallet/wallet.routes.js';
import stationRouter from './modules/stations/stations.routes.js';
import transactionRouter from './modules/transactions/transactions.routes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const clientDistPath = path.resolve(__dirname, '../../client/dist');

export const app = express();

app.use(helmet());
if (process.env.cLIEnT_URL) app.use(cors({ origin: process.env.CLIENT_URL, credentials: true }));
app.use(express.json({ limit: '100kb' }));
app.use(cookieParser());

app.get('/health', (req, res) => res.json({ ok: true }));

if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath, { index: false }));

  app.get(/^\/(?!api).*/, (req, res, next) => {
    if (req.path.startsWith('/api')) {
      return next();
    }

    return res.sendFile(path.join(clientDistPath, 'index.html'));
  });
}

app.use('/api', makeLimiter({ windowMs: 60_000, max: 300 }));
app.use('/api/auth', authRouter);
app.use('/api/wallet', walletRouter);
app.use('/api/stations', stationRouter);
app.use('/api/transactions', transactionRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
