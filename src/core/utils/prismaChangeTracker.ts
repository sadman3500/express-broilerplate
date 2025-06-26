// 📁 prisma-change-tracker.ts
// Prisma middleware generator using modern `extends` syntax to track changes into EntityVersion

import { Prisma, PrismaClient } from '@prisma/client';
import { computeDiff } from './computeDiff'; // Custom diff logic

const prismaClient = new PrismaClient();
/*******  b7b83496-237b-4e9c-9566-0476b93784e8  *******/
export function extendPrismaWithChangeTracker(prisma: PrismaClient) {
  

  prisma.$extends({
    query: {
      $allModels: {
        async $allOperations({ model, operation, args, query }) {
          const trackedModel = model.toLowerCase()
          
          const isUpdate = operation === 'update';
          if (!isUpdate) {
            return query(args);
          }
          const result = await query(args);
          if(result && typeof result === 'object' && 'id' in result) {
            const previous = await (prisma as any)[trackedModel].findUnique({
              where: args.where,
            });

            const result = await query(args);
            if(result === null) return result

            const changes = computeDiff(previous, result);
            const versionCount = await prisma.entityVersion.count({
              where: { entityId: result.id },
            });

            await prisma.entityVersion.create({
              data: {
                entityId: result.id,
                version: versionCount + 1,
                updatedById?: args.data?.updatedById ?? null,
                changes,
              }
            });
          }
          return result;
        }
      }
    }
  });

  return prisma;
}
