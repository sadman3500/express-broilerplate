import { ZodTypeAny, ZodFirstPartyTypeKind } from 'zod';

export function extractFieldTypesFromZod(schema: Record<string, ZodTypeAny>) {
  const fieldTypes: Record<string, 'string' | 'number' | 'date' | 'boolean' | 'enum' | 'unknown'> = {};

  for (const [key, zodSchema] of Object.entries(schema)) {
    const typeName = zodSchema._def.typeName;

    switch (typeName) {
      case ZodFirstPartyTypeKind.ZodString:
        fieldTypes[key] = 'string';
        break;
      case ZodFirstPartyTypeKind.ZodNumber:
        fieldTypes[key] = 'number';
        break;
      case ZodFirstPartyTypeKind.ZodBoolean:
        fieldTypes[key] = 'boolean';
        break;
      case ZodFirstPartyTypeKind.ZodDate:
        fieldTypes[key] = 'date';
        break;
      case ZodFirstPartyTypeKind.ZodEnum:
        fieldTypes[key] = 'enum';
        break;
      default:
        fieldTypes[key] = 'unknown';
        break;
    }
  }

  return fieldTypes;
}