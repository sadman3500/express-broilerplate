import { z, ZodObject, ZodRawShape, ZodTypeAny } from 'zod';
import { Prisma } from '@prisma/client';
// turns Prisma-compatible where object
export function buildPrismaWhereFromZodFilters(
  schema: ZodTypeAny,
  filters: Record<string, any>,
  customSearchFields?: string[]
): any {
  if (!(schema instanceof z.ZodObject)) {
    throw new Error("Only ZodObject schemas are supported.");
  }

  const shape = (schema as ZodObject<ZodRawShape>).shape;
  const where: Record<string, any> = {};

  // Handle logical operators
  if (filters.AND) where.AND = filters.AND;
  if (filters.OR) where.OR = filters.OR;
  if (filters.NOT) where.NOT = filters.NOT;

  for (const [key, s] of Object.entries(shape)) {
    const typeName =
      (s as any)?._def?.typeName ??
      (s as any)?._def?.innerType?._def?.typeName;

    switch (typeName) {
      case 'ZodNumber': {
        const min = filters[`${key}_min`];
        const max = filters[`${key}_max`];
        if (min !== undefined || max !== undefined) {
          where[key] = {};
          if (min !== undefined) where[key].gte = Number(min);
          if (max !== undefined) where[key].lte = Number(max);
        } else if (filters[key] !== undefined) {
          where[key] = Number(filters[key]);
        }
        break;
      }

      case 'ZodDate': {
        const from = filters[`${key}_from`];
        const to = filters[`${key}_to`];
        if (from !== undefined || to !== undefined) {
          where[key] = {};
          if (from !== undefined) where[key].gte = new Date(from);
          if (to !== undefined) where[key].lte = new Date(to);
        } else if (filters[key] !== undefined) {
          where[key] = new Date(filters[key]);
        }
        break;
      }

      case 'ZodString': {
        if (filters[key] !== undefined) {
          where[key] = {
            contains: filters[key],
            mode: 'insensitive',
          };
        }
        break;
      }

      default: {
        if (filters[key] !== undefined) {
          where[key] = filters[key];
        }
      }
    }
  }

  // Global search using `q` or `search`
  const q = filters.q || filters.search;
  if (q) {
    const stringKeys =
      customSearchFields ??
      Object.entries(shape)
        .filter(([_, field]) => {
          const t =
            (field as any)?._def?.typeName ??
            (field as any)?._def?.innerType?._def?.typeName;
          return t === 'ZodString';
        })
        .map(([key]) => key);

    if (stringKeys.length > 0) {
      where.OR = (where.OR ?? []).concat(
        stringKeys.map((field) => ({
          [field]: { contains: q, mode: 'insensitive' },
        }))
      );
    }
  }

  return where;
}