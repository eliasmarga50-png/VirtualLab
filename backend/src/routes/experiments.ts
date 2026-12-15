import { saveExperimentSessionSchema } from '@virtuallab/shared';
import { Router } from 'express';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { ExperimentSessionModel } from '../models/ExperimentSession.js';

export const experimentsRouter = Router();

experimentsRouter.use(requireAuth);

experimentsRouter.get('/', async (req: AuthenticatedRequest, res, next) => {
  try {
    const sessions = await ExperimentSessionModel.find({ userId: req.user?.sub })
      .sort({ updatedAt: -1 })
      .limit(20)
      .exec();
    res.json({ sessions });
  } catch (err) {
    next(err);
  }
});

experimentsRouter.post('/', async (req: AuthenticatedRequest, res, next) => {
  try {
    const parsed = saveExperimentSessionSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: 'Validation Error', issues: parsed.error.issues });
      return;
    }

    const session = await ExperimentSessionModel.create({
      userId: req.user?.sub,
      ...parsed.data,
    });
    res.status(201).json({ session });
  } catch (err) {
    next(err);
  }
});

experimentsRouter.delete('/:id', async (req: AuthenticatedRequest, res, next) => {
  try {
    const deleted = await ExperimentSessionModel.findOneAndDelete({
      _id: req.params.id,
      userId: req.user?.sub,
    }).exec();

    if (!deleted) {
      res.status(404).json({ error: 'Not Found', message: 'Experiment session not found.' });
      return;
    }
    res.status(204).send();
  } catch (err) {
    next(err);
  }
});
