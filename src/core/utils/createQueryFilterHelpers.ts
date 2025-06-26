import { z, ZodObject, ZodTypeAny, ZodRawShape } from 'zod';

type FieldType = 'string' | 'number' | 'boolean' | 'date' | 'enum' | 'unknown';

type QueryFilterHelpers = {
  fieldTypes: Record<string, FieldType>;
  filterSchema: ZodObject<any>;
  buildWhere: (parsedFilters: Record<string, any>) => Record<string, any>;
};

export function createQueryFilterHelpers(zodObject: ZodObject<any>): QueryFilterHelpers {
  const shape = (zodObject._def.shape() as ZodRawShape); // ✅ FIXED

  const fieldTypes: Record<string, FieldType> = {};
  const filters: Record<string, ZodTypeAny> = {};

  const unwrap = (field: ZodTypeAny): ZodTypeAny => {
    while (field._def.innerType) field = field._def.innerType;
    return field;
  };

  for (const [key, rawField] of Object.entries(shape)) {
    const field = unwrap(rawField);
    const typeName = field._def?.typeName;

    let type: FieldType = 'unknown';

    switch (typeName) {
      case z.ZodFirstPartyTypeKind.ZodString:
        type = 'string';
        fieldTypes[key] = type;
        filters[key] = z.string().optional().describe(`Search by ${key}`);
        break;
      case z.ZodFirstPartyTypeKind.ZodNumber:
        type = 'number';
        fieldTypes[key] = type;
        filters[`${key}Min`] = z.coerce.number().optional().describe(`Minimum ${key}`);
        filters[`${key}Max`] = z.coerce.number().optional().describe(`Maximum ${key}`);
        break;
      case z.ZodFirstPartyTypeKind.ZodBoolean:
        type = 'boolean';
        fieldTypes[key] = type;
        filters[key] = z.coerce.boolean().optional().describe(`Filter by ${key}`);
        break;
      case z.ZodFirstPartyTypeKind.ZodDate:
        type = 'date';
        fieldTypes[key] = type;
        filters[`${key}From`] = z.coerce.date().optional().describe(`Start date of ${key}`);
        filters[`${key}To`] = z.coerce.date().optional().describe(`End date of ${key}`);
        break;
      default:
        fieldTypes[key] = type;
        break;
    }
  }

  filters.page = z.coerce.number().min(1).default(1);
  filters.pageSize = z.coerce.number().min(1).max(100).default(10);

  const filterSchema = z.object(filters);

  const buildWhere = (query: Record<string, any>) => {
    const where: Record<string, any> = {};

    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null) continue;

      if (key.endsWith('Min')) {
        const field = key.replace(/Min$/, '');
        where[field] = { ...(where[field] || {}), gte: value };
      } else if (key.endsWith('Max')) {
        const field = key.replace(/Max$/, '');
        where[field] = { ...(where[field] || {}), lte: value };
      } else if (key.endsWith('From')) {
        const field = key.replace(/From$/, '');
        where[field] = { ...(where[field] || {}), gte: value };
      } else if (key.endsWith('To')) {
        const field = key.replace(/To$/, '');
        where[field] = { ...(where[field] || {}), lte: value };
      } else if (fieldTypes[key] === 'string') {
        where[key] = { contains: value };
      } else if (fieldTypes[key] === 'boolean' || fieldTypes[key] === 'number') {
        where[key] = value;
      }
    }

    return where;
  };

  return { fieldTypes, filterSchema, buildWhere };
}
