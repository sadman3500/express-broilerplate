
import { z } from 'zod';
// import { buildDynamicPrismaWhere } from '@/core/utils/queryHelper/buildPrismaWhere';
import { EntityCreateInputObjectSchema } from '@/core/generated/zod/schemas/objects/EntityCreateInput.schema';
import { createBodyRequest, createParamsRequest, createParamsAndBodyRequest, createQueryRequest, createQueryAndParamsRequest, createAdvancedQueryRequest } from '@/core/utils/request.schema';
import { EntityWhereInputObjectSchema } from '@/core/generated/zod/schemas/objects/EntityWhereInput.schema';
import { createSingleResponse, createMultipleResponse, createPaginatedResponse, ErrorResponseSchema } from '../core/utils/response.schema';

import { EntityUpdateInputObjectSchema } from '@/core/generated/zod/schemas/objects/EntityUpdateInput.schema';
import {generateQueryFilterSchema} from '@/core/utils/generateZodFilterSchema';

export const EntitySchema = EntityCreateInputObjectSchema

export const EntityCreateSchema = EntityCreateInputObjectSchema

export const EntityUpdateSchema = EntityUpdateInputObjectSchema

export const EntityWhereSchema = EntityWhereInputObjectSchema
// GET /entities/:id
export const GetEntityRequest = createParamsRequest(z.object({ id: z.string() }));
export const GetEntityResponse = createSingleResponse(EntityCreateSchema);

// GET /entities
export const ListEntitiesRequest = createAdvancedQueryRequest(
  generateQueryFilterSchema(EntityWhereSchema)
)

export const ListEntitiesAdvancedRequest = createAdvancedQueryRequest(
  generateQueryFilterSchema(EntityWhereSchema),
);
export const ListEntitiesResponse = createMultipleResponse(EntityCreateSchema);

export const ListEntitiesAdvancedResponse = createPaginatedResponse(
  EntityCreateSchema
);

// POST /entities
export const CreateEntityRequest = createBodyRequest(EntityCreateSchema);
export const CreateEntityResponse = createSingleResponse(EntityCreateSchema);

// PATCH /entities/:id
export const PatchEntityRequest = createParamsAndBodyRequest(
  z.object({ id: z.string() }),
  EntityUpdateSchema
);
export const PatchEntityResponse = createSingleResponse(EntityUpdateSchema);

// PUT /entities/:id
export const PutEntityRequest = createParamsAndBodyRequest(
  z.object({ id: z.string() }),
  EntityCreateSchema
);
export const PutEntityResponse = createSingleResponse(EntityCreateSchema);

// DELETE /entities/:id
export const DeleteEntityRequest = createParamsRequest(z.object({ id: z.string() }));
export const DeleteEntityResponse = createSingleResponse(z.object({
  id: z.string(),
  deleted: z.boolean(),
}));

// Optional unified response example for OpenAPI generator
export const GetEntityApiResponse = z.union([
  GetEntityResponse,
  ErrorResponseSchema,
]);