import compression from 'compression';
import cors from 'cors';
import express, { type Express } from 'express';
import helmet from 'helmet';
import { errorHandler, notFoundHandler } from './middleware/errorHandler.js';
import { authRouter } from './routes/auth.js';
import { experimentsRouter } from './routes/experiments.js';
import { healthRouter } from './routes/health.js';

export function createApp(corsOrigin = 'http://localhost:5173'): Express {
  const app = express();

  app.use(helmet());
  app.use(
    cors({
      origin: corsOrigin,
      credentials: true,
    })
  );
  app.use(compression());
  app.use(express.json({ limit: '100kb' }));

  app.use('/api/health', healthRouter);
  app.use('/api/auth', authRouter);
  app.use('/api/experiments', experimentsRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
