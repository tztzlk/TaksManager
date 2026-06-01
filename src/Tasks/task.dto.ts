import { z } from 'zod';

export const CreateTaskSchema = z.object({
  title: z.string().min(1, 'Title is required'),
  description: z.string().optional(),
  status: z.enum(['pending', 'in_progress', 'done']).default('pending'),
  category_id: z.number().int().positive().optional(),
  due_date: z.string().datetime().optional(),
});
