// src/utils/request.schema.ts
import { z, ZodTypeAny, ZodObject } from 'zod';
/**
 * ✅ For POST/PUT/PATCH — body only
 * Example: POST /users
 */
export const createBodyRequest = <B extends ZodTypeAny>(body: B) =>
  z.object({ body });

/**
 * ✅ For GET/DELETE — params only (like /:id)
 * Example: GET /users/:id
 */
export const createParamsRequest = <P extends ZodTypeAny>(params: P) =>
  z.object({ params });

/**
 * ✅ For GET — query filters, pagination, search
 * Example: GET /users?page=1&pageSize=10
 */
export const createQueryRequest = <Q extends ZodTypeAny>(query: Q) =>
  z.object({ query });

/**
 * ✅ For PATCH/PUT — with both :id and body
 * Example: PATCH /users/:id
 */
export const createParamsAndBodyRequest = <
  P extends ZodTypeAny,
  B extends ZodTypeAny
>(
  params: P,
  body: B
) =>
  z.object({
    params,
    body,
  });

/**
 * ✅ For GET with both query and route params
 * Example: GET /users/:userId/bookings?status=CONFIRMED
 */
export const createQueryAndParamsRequest = <
  Q extends ZodTypeAny,
  P extends ZodTypeAny
>(
  query: Q,
  params: P
) =>
  z.object({
    query,
    params,
  });

/**
 * ✅ For full validation (used rarely)
 * Example: PUT /users/:id with query, params and body
 */
export const createValidatedRequest = <
  Q extends ZodTypeAny,
  P extends ZodTypeAny,
  B extends ZodTypeAny
>(
  query: Q,
  params: P,
  body: B
) =>
  z.object({
    query,
    params,
    body,
  });

  export const createAdvancedQueryRequest = <
  Q extends ZodObject<any>,
  O extends ZodTypeAny = ZodTypeAny,
  D extends ZodTypeAny = ZodTypeAny
>(
  query: Q,
  orderBy?: O,
  distinct?: D
) => {
  return z.object({
    query: query.extend({
      page: z.coerce.number().min(1).default(1).describe('Page number'),
      pageSize: z.coerce.number().min(1).max(100).default(10).describe('Items per page'),
      orderBy: orderBy ?? z.any().optional().describe('Sorting'),
      distinct: distinct ?? z.any().optional().describe('Unique fields'),
    }),
  });
};

// import { z } from "zod"

// // ID Schemas
// export const IdParamSchema = z.object({
//   id: z.string()
// })

// export const BulkIdsSchema = z.object({
//   ids: z.array(z.string()).min(1)
// })

// // Pagination + Sorting
// export const PaginationSchema = z.object({
//   page: z.number().int().min(1).default(1),
//   limit: z.number().int().min(1).max(100).default(10)
// })

// export const SortSchema = z.object({
//   sortBy: z.string().optional(),
//   order: z.enum(["asc", "desc"]).optional()
// })

// // Generic List Query
// export const ListQuerySchema = PaginationSchema.merge(SortSchema)

// // Base Entity Fields (example)
// export const BaseEntitySchema = z.object({
//   id: z.string(),
//   name: z.string(),
//   description: z.string().optional(),
//   createdAt: z.string().datetime(),
//   updatedAt: z.string().datetime(),
// })

// export const BaseCreateSchema = BaseEntitySchema.omit({
//   id: true,
//   createdAt: true,
//   updatedAt: true,
// })

// export const BaseUpdateSchema = BaseCreateSchema.partial()

// // CRUD Operation Requests
// export const GetEntityRequest = IdParamSchema
// export const GetEntitiesRequest = ListQuerySchema

// export const CreateEntityRequest = BaseCreateSchema
// export const CreateEntitiesRequest = z.array(BaseCreateSchema)

// export const PatchEntityRequest = BaseUpdateSchema
// export const PatchEntitiesRequest = z.array(z.object({ id: z.string() }).merge(BaseUpdateSchema))

// export const PutEntityRequest = BaseCreateSchema

// export const DeleteEntityRequest = IdParamSchema
// export const DeleteEntitiesRequest = BulkIdsSchema