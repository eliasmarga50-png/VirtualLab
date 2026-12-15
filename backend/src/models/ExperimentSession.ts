import mongoose, { Schema, type Document, type Model, type Types } from 'mongoose';
import type { AssessmentResult, ExperimentMode, MeasurementRecord } from '@virtuallab/shared';

export interface ExperimentSessionDocument extends Document {
  userId: Types.ObjectId;
  title: string;
  mode: ExperimentMode;
  measurements: MeasurementRecord[];
  guidedStepIndex: number;
  completed: boolean;
  assessmentResult?: AssessmentResult;
  createdAt: Date;
  updatedAt: Date;
}

const measurementSubSchema = new Schema<MeasurementRecord>(
  {
    id: { type: String, required: true },
    voltageV: { type: Number, required: true, min: 0, max: 24 },
    currentA: { type: Number, required: true, min: 0 },
    resistanceOhm: { type: Number, required: true, min: 0, max: 1000 },
    recordedAt: { type: String, required: true },
    note: { type: String, maxlength: 200 },
  },
  { _id: false }
);

const assessmentResultSubSchema = new Schema<AssessmentResult>(
  {
    score: { type: Number, required: true, min: 0 },
    totalQuestions: { type: Number, required: true, min: 1 },
    completedAt: { type: String, required: true },
  },
  { _id: false }
);

const experimentSessionSchema = new Schema<ExperimentSessionDocument>(
  {
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true, maxlength: 120 },
    mode: {
      type: String,
      enum: ['free-exploration', 'constant-resistance', 'constant-voltage'],
      default: 'free-exploration',
    },
    measurements: { type: [measurementSubSchema], default: [] },
    guidedStepIndex: { type: Number, default: 0, min: 0 },
    completed: { type: Boolean, default: false },
    assessmentResult: { type: assessmentResultSubSchema, required: false },
  },
  { timestamps: true }
);

experimentSessionSchema.index({ userId: 1, updatedAt: -1 });

export const ExperimentSessionModel: Model<ExperimentSessionDocument> =
  (mongoose.models.ExperimentSession as Model<ExperimentSessionDocument> | undefined) ??
  mongoose.model<ExperimentSessionDocument>('ExperimentSession', experimentSessionSchema);
