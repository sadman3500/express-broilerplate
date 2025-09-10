// src/modules/entity/entity.repository.ts
import { PrismaClient, Prisma, Entity } from '@prisma/client'
import { EntityCreateSchema, EntityUpdateSchema, EntityWhereSchema} from '@/src/entity/entityModel'
import {generateQueryFilterSchema} from '@/core/utils/generateZodFilterSchema'
import {buildPrismaWhereFromZodFilters} from '@/core/utils/buildDbQueryFromZodFilter'



export class EntityRepository {
  constructor(
    protected readonly prisma: PrismaClient | Prisma.TransactionClient
  ) {}

  async create(data:any): Promise<Entity> {
    const validatedData = EntityCreateSchema.safeParse(data)
  
    if(!validatedData.success) throw new Error(validatedData.error.message)
    
      
    return this.prisma.entity.create({
      data:validatedData.data
    })
  }

  async findById(id: string): Promise<Entity | null> {
    return this.prisma.entity.findUnique({ where: { id } })
  }

  // async findAll(filters?: [], skip?: number, take?: number): Promise<Entity[]> {
  //   const validated = generateQueryFilterSchema(EntityCreateSchema).safeParse(filters);
  //   if(!validated.success) throw new Error(validated.error.message)
  //   const validatedData = buildPrismaWhereFromZodFilters(EntityCreateSchema, validated.data, ["q", "search"])
  //   return this.prisma.entity.findMany({
  //     where: validatedData,
  //     skip: skip,
  //     take:take
  // })
  // }
  async findAll(filters?: Prisma.EntityWhereInput): Promise<Entity[]> {
    const validated = EntityWhereSchema.safeParse(filters);
    if(!validated.success) throw new Error(validated.error.message)
    return this.prisma.entity.findMany({
      where: validated.data,
    })
      
  }
    


  async update(id: string, data: any): Promise<Entity> {
    const validated = EntityUpdateSchema.safeParse(data);
    if(!validated.success) throw new Error(validated.error.message)
    return this.prisma.entity.update({ where: { id }, data:validated.data })
  }

  async delete(id: string): Promise<Entity> {
    return this.prisma.entity.delete({ where: { id } })
  }

}