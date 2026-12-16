import { z } from 'zod';

export const createProductSchema = z.strictObject({
  name: z.string().trim().min(1).max(150),
  description: z.string().trim().max(5000).nullable().optional(),
});

export const updateProductSchema = createProductSchema
  .partial()
  .refine((product) => Object.keys(product).length > 0, {
    message: 'At least one product field must be provided',
  });

export const productIdSchema = z.coerce.number().int().positive();

export type CreateProductInput = z.infer<typeof createProductSchema>;
export type UpdateProductInput = z.infer<typeof updateProductSchema>;