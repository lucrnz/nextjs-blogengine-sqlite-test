import z from 'zod';

export const bookItemSchema = z.object({
  id: z.number().min(0),
  title: z.string().min(1),
  author: z.string().min(1),
  publicationYear: z.number().min(0),
  genre: z.string().min(1),
  description: z.string().min(1),
});

export type BookItem = z.infer<typeof bookItemSchema>;
