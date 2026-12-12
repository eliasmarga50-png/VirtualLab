import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../app.js';
import { loadEnv } from '../config/env.js';

describe('backend health and config', () => {
  it('returns ok status from GET /api/health', async () => {
    const app = createApp();
    const res = await request(app).get('/api/health');

    expect(res.status).toBe(200);
    expect(res.body.status).toBe('ok');
    expect(res.body.service).toBe('virtuallab-backend');
    expect(res.body.database).toBe('disconnected');
  });

  it('returns 404 JSON for unknown routes', async () => {
    const app = createApp();
    const res = await request(app).get('/api/unknown');

    expect(res.status).toBe(404);
    expect(res.body.error).toBe('Not Found');
  });

  it('rejects default JWT secret in production', () => {
    expect(() =>
      loadEnv({
        NODE_ENV: 'production',
        PORT: '4000',
      })
    ).toThrow(/JWT_SECRET/);
  });
});
