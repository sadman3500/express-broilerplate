import { z, ZodTypeAny, ZodObject } from 'zod';

export const MetaSchema = z.object({
  page: z.number().describe('Current page number'),
  pageSize: z.number().describe('Number of items per page').max(50).min(1),
  total: z.number().describe('Total number of items'),
  hasMore: z.boolean().describe('If more items are available'),
});

export const createSingleResponse = <T extends ZodTypeAny>(schema: T) => {
  return z.object({
    success: z.literal(true),
    data: schema,
  });
};

export const createMultipleResponse = <T extends ZodTypeAny>(schema: T) => {
  return z.object({
    success: z.literal(true),
    data: z.array(schema),
  });
};

export const createPaginatedResponse = <T extends ZodTypeAny>(schema: T): ZodObject<any> => {
  return z.object({
    success: z.literal(true),
    data: z.array(schema),
    meta: MetaSchema,
  });
};

export const ErrorResponseSchema = z.object({
  success: z.literal(false),
  error: z.object({
    message: z.string().describe('Error message'),
    code: z.string().optional().describe('Optional error code'),
  }),
});

