// src/features/students/schemas.ts
import { z } from 'zod';

export const StudentCreateSchema = z.object({
  firstName: z.string().min(1, 'Імʼя обовʼязкове').max(50),
  lastName: z.string().min(1, 'Прізвище обовʼязкове').max(50),
  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Очікується формат YYYY-MM-DD'),
  phone: z.string().min(5).max(20),
  parentId: z.number().int().positive('Оберіть батька'),
});

export const StudentUpdateSchema = StudentCreateSchema.partial();
export type StudentCreateForm = z.infer<typeof StudentCreateSchema>;
