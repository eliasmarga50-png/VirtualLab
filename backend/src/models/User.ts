import mongoose, { Schema, type Document, type Model } from 'mongoose';

export interface UserDocument extends Document {
  fullName: string;
  email: string;
  passwordHash: string;
  schoolName?: string;
  gradeLevel: '9' | '10' | '11' | '12';
  preferredLanguage: 'en' | 'am' | 'om';
  createdAt: Date;
  updatedAt: Date;
}

const userSchema = new Schema<UserDocument>(
  {
    fullName: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    schoolName: { type: String, trim: true, maxlength: 120 },
    gradeLevel: { type: String, enum: ['9', '10', '11', '12'], default: '10' },
    preferredLanguage: { type: String, enum: ['en', 'am', 'om'], default: 'en' },
  },
  { timestamps: true }
);

export const UserModel: Model<UserDocument> =
  (mongoose.models.User as Model<UserDocument> | undefined) ??
  mongoose.model<UserDocument>('User', userSchema);
