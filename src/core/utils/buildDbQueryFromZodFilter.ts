import { z, ZodObject, ZodRawShape, ZodTypeAny } from "zod";

export function buildPrismaWhereFromZodFilters(
  schema: ZodTypeAny,
  filters: Record<string, any>,
  customSearchFields?: string[]
): Record<string, any> {
  if (!(schema instanceof z.ZodObject)) {
    throw new Error("Only ZodObject schemas are supported.");
  }

  const shape = (schema as ZodObject<ZodRawShape>).shape;

  const where: Record<string, any> = {};

  for (const [key, s] of Object.entries(shape)) {
    const typeName = (s as any)?._def?.typeName;

    switch (typeName) {
      case "ZodNumber":
        const min = filters[`${key}_min`];
        const max = filters[`${key}_max`];
        if (min !== undefined || max !== undefined) {
          where[key] = {};
          if (min !== undefined) where[key].gte = min;
          if (max !== undefined) where[key].lte = max;
        }
        if (filters[key] !== undefined) {
          where[key] = filters[key];
        }
        break;

      case "ZodDate":
        const from = filters[`${key}_from`];
        const to = filters[`${key}_to`];
        if (from !== undefined || to !== undefined) {
          where[key] = {};
          if (from !== undefined) where[key].gte = from;
          if (to !== undefined) where[key].lte = to;
        }
        if (filters[key] !== undefined) {
          where[key] = filters[key];
        }
        break;

      case "ZodString":
        if (filters[key] !== undefined) {
          where[key] = {
            contains: filters[key],
            mode: "insensitive",
          };
        }
        break;

      default:
        if (filters[key] !== undefined) {
          where[key] = filters[key];
        }
    }
  }

  // Global `q` or `search`
  const q = filters.q || filters.search;
  if (q) {
    const stringKeys =
      customSearchFields ??
      Object.entries(shape)
        .filter(([_, field]) => (field as any)?._def?.typeName === "ZodString")
        .map(([key]) => key);

    if (stringKeys.length > 0) {
      where.OR = stringKeys.map((field) => ({
        [field]: { contains: q, mode: "insensitive" },
      }));
    }
  }

  return where;
}