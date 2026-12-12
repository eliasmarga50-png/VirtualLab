import { z } from 'zod';

export const registerSchema = z.object({
  fullName: z.string().trim().min(2).max(80),
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(8).max(128),
  schoolName: z.string().trim().min(2).max(120).optional(),
  gradeLevel: z.enum(['9', '10', '11', '12']).default('10'),
  preferredLanguage: z.enum(['en', 'am', 'om']).default('en'),
});

export const loginSchema = z.object({
  email: z.string().trim().email().toLowerCase(),
  password: z.string().min(1),
});

export const userProfileSchema = z.object({
  id: z.string(),
  fullName: z.string(),
  email: z.string().email(),
  schoolName: z.string().optional(),
  gradeLevel: z.enum(['9', '10', '11', '12']),
  preferredLanguage: z.enum(['en', 'am', 'om']),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UserProfile = z.infer<typeof userProfileSchema>;
