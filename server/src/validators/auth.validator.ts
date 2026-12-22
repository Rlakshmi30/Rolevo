import { z } from 'zod';
export const registerSchema = z.object({
    email: z.string().email().trim().toLowerCase(),
    password: z.string().min(8).max(72),
    role: z.enum(['student', 'recruiter'])
});

export const loginSchema = z.object({
    email: z.string().email().trim().toLowerCase(),
    password: z.string().min(1)
});