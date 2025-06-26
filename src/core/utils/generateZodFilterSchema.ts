import { z, ZodTypeAny, ZodObject, ZodRawShape } from "zod";

export function generateQueryFilterSchema<T extends ZodTypeAny>(
  schema: T
) {
  if (!(schema instanceof ZodObject)) {
    throw new Error("Only ZodObject schemas are supported.");
  }

  const dynamicFilters: Record<string, ZodTypeAny> = {};

  const shape = (schema as ZodObject<ZodRawShape>).shape;

  for (const [key, fieldSchema] of Object.entries(shape)) {
    const typeName = fieldSchema._def?.typeName;

    switch (typeName) {
      case "ZodNumber":
        dynamicFilters[`${key}_min`] = z.coerce.number().optional();
        dynamicFilters[`${key}_max`] = z.coerce.number().optional();
        break;

      case "ZodDate":
        dynamicFilters[`${key}_from`] = z.coerce.date().optional();
        dynamicFilters[`${key}_to`] = z.coerce.date().optional();
        break;

      case "ZodString":
        // allow global `q` and `search` instead of per-field text filters
        break;

      default:
        break;
    }

    dynamicFilters[key] = z.any().optional(); // Allow direct matching
  }

  // Global text search keys
  dynamicFilters.q = z.string().min(1).optional();
  dynamicFilters.search = z.string().min(1).optional();

  return z.object(dynamicFilters);
}
