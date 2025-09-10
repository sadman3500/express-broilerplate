import { z, ZodTypeAny, ZodObject, ZodRawShape } from 'zod';

export function generateQueryFilterSchema<T extends ZodTypeAny>(schema: T) {
  if (!(schema instanceof z.ZodObject)) {
    throw new Error('Only ZodObject schemas are supported.');
  }

  const dynamicFilters: Record<string, ZodTypeAny> = {};
  const shape = (schema as ZodObject<ZodRawShape>).shape;

  for (const [key, fieldSchema] of Object.entries(shape)) {
    const def = (fieldSchema as any)?._def;
    const baseType =
      def?.typeName ?? def?.innerType?._def?.typeName ?? def?.innerType?._def?.innerType?._def?.typeName;

    switch (baseType) {
      case 'ZodNumber':
        dynamicFilters[`${key}_min`] = z.coerce.number().optional();
        dynamicFilters[`${key}_max`] = z.coerce.number().optional();
        dynamicFilters[key] = z.coerce.number().optional();
        break;

      case 'ZodDate':
        dynamicFilters[`${key}_from`] = z.coerce.date().optional();
        dynamicFilters[`${key}_to`] = z.coerce.date().optional();
        dynamicFilters[key] = z.coerce.date().optional();
        break;

      case 'ZodString':
        dynamicFilters[key] = z.string().optional();
        break;

      case 'ZodBoolean':
        dynamicFilters[key] = z.coerce.boolean().optional();
        break;

      default:
        dynamicFilters[key] = z.any().optional(); // fallback
        break;
    }
  }

  // Add global search keys
  dynamicFilters.q = z.string().min(1).optional();
  dynamicFilters.search = z.string().min(1).optional();

  // Optional: Support Prisma logical operators for nested advanced filters
  dynamicFilters.AND = z.array(z.any()).optional(); // you can use recursive ref here if needed
  dynamicFilters.OR = z.array(z.any()).optional();
  dynamicFilters.NOT = z.array(z.any()).optional();

  return z.object(dynamicFilters);
}
