import { ZodObject, ZodRawShape, ZodTypeAny, z } from "zod";

export function buildDynamicPrismaWhere<T extends ZodRawShape>(
  zodSchema: ZodObject<T>,
  input: Record<string, any>
) {
  const shape = zodSchema.shape;
  const where: Record<string, any> = {};
  const OR: any[] = [];

  for (const key in shape) {
    const fieldType = shape[key];
    const baseType = fieldType._def?.typeName;

    // Build numeric filters
    const minKey = `${key}_min`;
    const maxKey = `${key}_max`;

    if (minKey in input || maxKey in input) {
      where[key] = {
        ...(minKey in input ? { gte: coerce(input[minKey], baseType) } : {}),
        ...(maxKey in input ? { lte: coerce(input[maxKey], baseType) } : {}),
      };
      continue;
    }

    // Build date filters
    if ((key === 'createdAt' || /At$/.test(key)) && (input.date_from || input.date_to)) {
      where[key] = {
        ...(input.date_from ? { gte: new Date(input.date_from) } : {}),
        ...(input.date_to ? { lte: new Date(input.date_to) } : {}),
      };
      continue;
    }

    // Build string search
    if ((key === 'name' || key === 'title' || key === 'description') && (input.q || input.search)) {
      OR.push({
        [key]: {
          contains: input.q || input.search,
          mode: 'insensitive',
        },
      });
      continue;
    }

    // Default equality
    if (input[key] != null) {
      where[key] = coerce(input[key], baseType);
    }
  }

  if (OR.length > 0) where.OR = OR;

  return where;
}

function coerce(value: any, type: string) {
  if (value == null) return undefined;
  if (type === 'ZodNumber') return Number(value);
  if (type === 'ZodDate') return new Date(value);
  return value;
}
