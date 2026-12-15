import { loginSchema, registerSchema } from '@virtuallab/shared';
import { Router } from 'express';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { UserModel } from '../models/User.js';
import { signAuthToken } from '../utils/jwt.js';
import { hashPassword, verifyPassword } from '../utils/password.js';

export const authRouter = Router();

authRouter.post('/register', async (req, res, next) => {
  try {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation Error', issues: parsed.error.issues });
      return;
    }

    const existing = await UserModel.findOne({ email: parsed.data.email }).exec();
    if (existing) {
      res.status(409).json({ error: 'Conflict', message: 'Email is already registered.' });
      return;
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const created = await UserModel.create({
      fullName: parsed.data.fullName,
      email: parsed.data.email,
      passwordHash,
      schoolName: parsed.data.schoolName,
      gradeLevel: parsed.data.gradeLevel,
      preferredLanguage: parsed.data.preferredLanguage,
    });

    const token = signAuthToken({ sub: String(created._id), email: created.email });
    res.status(201).json({
      token,
      user: {
        id: String(created._id),
        fullName: created.fullName,
        email: created.email,
        schoolName: created.schoolName,
        gradeLevel: created.gradeLevel,
        preferredLanguage: created.preferredLanguage,
      },
    });
  } catch (err) {
    next(err);
  }
});

authRouter.post('/login', async (req, res, next) => {
  try {
    const parsed = loginSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation Error', issues: parsed.error.issues });
      return;
    }

    const user = await UserModel.findOne({ email: parsed.data.email }).exec();
    if (!user) {
      res.status(401).json({ error: 'Unauthorized', message: 'Invalid email or password.' });
      return;
    }

    const valid = await verifyPassword(parsed.data.password, user.passwordHash);
    if (!valid) {
      res.status(401).json({ error: 'Unauthorized', message: 'Invalid email or password.' });
      return;
    }

    const token = signAuthToken({ sub: String(user._id), email: user.email });
    res.json({
      token,
      user: {
        id: String(user._id),
        fullName: user.fullName,
        email: user.email,
        schoolName: user.schoolName,
        gradeLevel: user.gradeLevel,
        preferredLanguage: user.preferredLanguage,
      },
    });
  } catch (err) {
    next(err);
  }
});

authRouter.get('/me', requireAuth, async (req: AuthenticatedRequest, res, next) => {
  try {
    const user = await UserModel.findById(req.user?.sub).select('-passwordHash').exec();
    if (!user) {
      res.status(404).json({ error: 'Not Found', message: 'Student profile not found.' });
      return;
    }
    res.json({
      user: {
        id: String(user._id),
        fullName: user.fullName,
        email: user.email,
        schoolName: user.schoolName,
        gradeLevel: user.gradeLevel,
        preferredLanguage: user.preferredLanguage,
      },
    });
  } catch (err) {
    next(err);
  }
});
