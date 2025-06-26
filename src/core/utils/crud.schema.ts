import { z } from 'zod';
import {
  createBodyRequest,
  createParamsRequest,
  createParamsAndBodyRequest,
  createAdvancedQueryRequest,
} from './request.schema';

import {
  createSingleResponse,
  createPaginatedResponse,
  ErrorResponseSchema,
} from './response.schema';

// Base Entity Schema
export const EntitySchema = z.object({
  id: z.string(),
  name: z.string(),
  description: z.string().optional(),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});

export const EntityCreateSchema = EntitySchema
 

export const EntityUpdateSchema = EntityCreateSchema.partial();

// GET /entities/:id
export const GetEntityRequest = createParamsRequest(z.object({ id: z.string() }));
export const GetEntityResponse = createSingleResponse(EntitySchema);

// GET /entities
export const ListEntitiesRequest = createAdvancedQueryRequest(z.object({
  search: z.string().optional()
}));
export const ListEntitiesResponse = createPaginatedResponse(EntitySchema);

// POST /entities
export const CreateEntityRequest = createBodyRequest(EntityCreateSchema);
export const CreateEntityResponse = createSingleResponse(EntitySchema);

// PATCH /entities/:id
export const PatchEntityRequest = createParamsAndBodyRequest(
  z.object({ id: z.string() }),
  EntityUpdateSchema
);
export const PatchEntityResponse = createSingleResponse(EntitySchema);

// PUT /entities/:id
export const PutEntityRequest = createParamsAndBodyRequest(
  z.object({ id: z.string() }),
  EntityCreateSchema
);
export const PutEntityResponse = createSingleResponse(EntitySchema);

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