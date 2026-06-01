import { z } from 'zod';

export const createCategorykDto = z.object({
  text: z.string().min(1).max(250),
});
