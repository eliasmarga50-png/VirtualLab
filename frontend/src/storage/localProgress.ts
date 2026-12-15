import {
  assessmentResultSchema,
  measurementRecordSchema,
  type AssessmentResult,
  type MeasurementRecord,
} from '@virtuallab/shared';
import { z } from 'zod';

const STORAGE_KEY = 'virtuallab.ohmslaw.progress.v1';

const persistedProgressSchema = z.object({
  measurements: z.array(measurementRecordSchema),
  completedStepIds: z.array(z.string()),
  assessmentResult: assessmentResultSchema.optional(),
});

export interface PersistedLabProgress {
  measurements: MeasurementRecord[];
  completedStepIds: string[];
  assessmentResult?: AssessmentResult;
}

export function loadLocalProgress(): PersistedLabProgress {
  if (typeof window === 'undefined' || !window.localStorage) {
    return { measurements: [], completedStepIds: [] };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { measurements: [], completedStepIds: [] };
    }
    const parsed = persistedProgressSchema.safeParse(JSON.parse(raw));
    if (!parsed.success) {
      return { measurements: [], completedStepIds: [] };
    }
    return parsed.data;
  } catch {
    return { measurements: [], completedStepIds: [] };
  }
}

export function saveLocalProgress(progress: PersistedLabProgress): void {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted environments
  }
}
