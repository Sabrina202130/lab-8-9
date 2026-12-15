import { z } from 'zod';

export const categorySchema = z.object({
  categoryName: z.string().min(3, 'Название слишком короткое (минимум 3 символа)'),
  description: z.string().optional(),
});

export type CategoryFormData = z.infer<typeof categorySchema>;