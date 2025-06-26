import { PrismaClient, EntityType } from "@prisma/client";
import { eventBus } from "./eventBus";
import { EntityCreateInputObjectSchema } from "@prisma/generated/schemas/objects/EntityCreateInput.schema"
import { EntiyCreateOneSchema } from "@/prisma/generated/schemas/objects/EntityCreateOne.schema"
import { EntityUpdateInputObjectSchema } from "@prisma/generated/schemas/objects/EntityUpdateInput.schema"

const prisma = new PrismaClient();


const deduceEntityType = (modelName: string): EntityType =>
  modelName.toUpperCase() as EntityType;

export const extendedPrisma = prisma.$extends({
  name: "withEntityAndEvents",
  model: {
    $allModels: {
      async create(args: any, tx?: PrismaClient):Promise<any>{
        EntityCreateInputObjectSchema.parse(args )
        const entityType = args.entityType
        switch(entityType) {
          
        }
        const entity = await prisma.entity.create({
          data: {
            type: args.entityType,
            metadata: args.data?.metadata ?? {},
          },
        });

        const createdModel = await (prisma as any)[modelName].create({
          data: {
            ...args.data,
            id: entity.id,
          },
        });

        // 🔥 Emit model-specific and generic events
        eventBus.emit(`${modelName}.created`, createdModel);
        eventBus.emit(`entity.created`, {
          entityType,
          id: entity.id,
          model: createdModel,
        });

        return createdModel;
      },

      async update(args:any, id:string):Promise<any> {
        EntityUpdateInputObjectSchema.parse(args )
        const Entity = prisma.entity.update({
          ...args.data,
          where {
            id:args.data.id
          }
     
        })
        const createdModel = await (prisma as any)[modelName].update({
          data: {
            ...args.data,
            id: entity.id,
          },
        });



      }
    },
  },
});