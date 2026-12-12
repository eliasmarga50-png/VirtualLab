import { Router } from 'express';
import { VIRTUALLAB_VERSION } from '@virtuallab/shared';

export const healthRouter = Router();

healthRouter.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    service: 'virtuallab-backend',
    version: VIRTUALLAB_VERSION,
    timestamp: new Date().toISOString(),
  });
});
