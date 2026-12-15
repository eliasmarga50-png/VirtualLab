import request from 'supertest';
import { describe, expect, it } from 'vitest';
import { createApp } from '../app.js';
import { signAuthToken, verifyAuthToken } from '../utils/jwt.js';
import { hashPassword, verifyPassword } from '../utils/password.js';

describe('backend security and input validation', () => {
  it('hashes and verifies passwords with scrypt safely', async () => {
    const hash = await hashPassword('EthiopianPhysics2026!');
    expect(hash).toContain(':');
    expect(await verifyPassword('EthiopianPhysics2026!', hash)).toBe(true);
    expect(await verifyPassword('wrong-password', hash)).toBe(false);
  });

  it('signs and verifies JWT payloads', () => {
    const token = signAuthToken({ sub: 'student-123', email: 'student@school.edu.et' });
    const decoded = verifyAuthToken(token);
    expect(decoded.sub).toBe('student-123');
    expect(decoded.email).toBe('student@school.edu.et');
  });

  it('rejects unauthenticated requests to protected endpoints with 401', async () => {
    const app = createApp();

    const meRes = await request(app).get('/api/auth/me');
    expect(meRes.status).toBe(401);

    const expRes = await request(app).get('/api/experiments');
    expect(expRes.status).toBe(401);
  });

  it('rejects invalid registration and experiment payloads with 400', async () => {
    const app = createApp();

    const badReg = await request(app).post('/api/auth/register').send({
      fullName: 'A',
      email: 'not-an-email',
      password: '123',
    });
    expect(badReg.status).toBe(400);
    expect(badReg.body.error).toBe('Validation Error');

    const token = signAuthToken({ sub: '507f1f77bcf86cd799439011', email: 'test@school.edu.et' });
    const badExp = await request(app)
      .post('/api/experiments')
      .set('Authorization', `Bearer ${token}`)
      .send({
        title: '',
        mode: 'invalid-mode',
        measurements: [],
      });
    expect(badExp.status).toBe(400);
    expect(badExp.body.error).toBe('Validation Error');
  });
});
