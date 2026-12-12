import { Router } from 'express';
import { VIRTUALLAB_VERSION } from '@virtuallab/shared';
import { getDatabaseStatus } from '../db/connection.js';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'virtuallab-backend',
    version: VIRTUALLAB_VERSION,
    database: getDatabaseStatus(),
    timestamp: new Date().toISOString(),
  });
});
