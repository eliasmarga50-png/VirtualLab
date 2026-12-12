import { z } from 'zod';

export const experimentModeSchema = z.enum([
  'free-exploration',
  'constant-resistance',
  'constant-voltage',
]);

export const measurementRecordSchema = z.object({
  id: z.string().min(1),
  voltageV: z.number().finite().min(0).max(24),
  currentA: z.number().finite().min(0),
  resistanceOhm: z.number().finite().min(0).max(1000),
  recordedAt: z.string().datetime(),
  note: z.string().max(200).optional(),
});

export const assessmentResultSchema = z.object({
  score: z.number().int().min(0),
  totalQuestions: z.number().int().min(1),
  completedAt: z.string().datetime(),
});

export const saveExperimentSessionSchema = z.object({
  title: z.string().trim().min(1).max(120),
  mode: experimentModeSchema,
  measurements: z.array(measurementRecordSchema).max(200),
  guidedStepIndex: z.number().int().min(0).default(0),
  completed: z.boolean().default(false),
  assessmentResult: assessmentResultSchema.optional(),
});

export type ExperimentMode = z.infer<typeof experimentModeSchema>;
export type MeasurementRecord = z.infer<typeof measurementRecordSchema>;
export type AssessmentResult = z.infer<typeof assessmentResultSchema>;
export type SaveExperimentSessionInput = z.infer<typeof saveExperimentSessionSchema>;
