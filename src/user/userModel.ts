
import { z } from 'zod';
// import { buildDynamicPrismaWhere } from '@/core/utils/queryHelper/buildPrismaWhere';
import { UserCreateInputObjectSchema } from '@/core/generated/zod/schemas/objects/UserCreateInput.schema';
import { createBodyRequest, createParamsRequest, createParamsAndBodyRequest, createQueryRequest, createQueryAndParamsRequest, createAdvancedQueryRequest } from '@/core/utils/request.schema';
import { UserWhereInputObjectSchema } from '@/core/generated/zod/schemas/objects/UserWhereInput.schema';
import { createSingleResponse, createMultipleResponse, createPaginatedResponse, ErrorResponseSchema } from '../core/utils/response.schema';

import { UserUpdateInputObjectSchema } from '@/core/generated/zod/schemas/objects/UserUpdateInput.schema';
import {generateQueryFilterSchema} from '@/core/utils/generateZodFilterSchema';

export const UserCreateSchema = UserCreateInputObjectSchema

export const UserUpdateSchema = UserUpdateInputObjectSchema

export const UserWhereSchema = UserWhereInputObjectSchema
// GET /entities/:id
export const GetUserRequest = createParamsRequest(z.object({ id: z.string() }));
export const GetUserResponse = createSingleResponse(UserCreateSchema);

// GET /entities
export const ListEntitiesRequest = createAdvancedQueryRequest(
  generateQueryFilterSchema(UserCreateSchema)
);

export const ListEntitiesAdvancedRequest = createAdvancedQueryRequest(
  generateQueryFilterSchema(UserCreateSchema),
);
export const ListEntitiesResponse = createPaginatedResponse(
    UserCreateSchema
);

// POST /entities
export const CreateUserRequest = createBodyRequest(UserCreateSchema);
export const CreateUserResponse = createSingleResponse(UserCreateSchema);

// PATCH /entities/:id
export const PatchUserRequest = createParamsAndBodyRequest(
  z.object({ id: z.string() }),
  UserUpdateSchema
);
export const PatchUserResponse = createSingleResponse(UserUpdateSchema);

// PUT /entities/:id
export const PutUserRequest = createParamsAndBodyRequest(
  z.object({ id: z.string() }),
  UserCreateSchema
);
export const PutUserResponse = createSingleResponse(UserCreateSchema);

// DELETE /entities/:id
export const DeleteUserRequest = createParamsRequest(z.object({ id: z.string() }));
export const DeleteUserResponse = createSingleResponse(z.object({
  id: z.string(),
  deleted: z.boolean(),
}));

// Optional unified response example for OpenAPI generator
export const GetUserApiResponse = z.union([
  GetUserResponse,
  ErrorResponseSchema,
]);