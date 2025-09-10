import {PrismaClient, Prisma, User} from '@prisma/client'
import { EntityRepository } from '../entity/entityRepository'
import { UserCreateSchema, UserUpdateSchema, UserWhereSchema } from '@/src/user/userModel'
import { generateQueryFilterSchema } from '@/src/core/utils/generateZodFilterSchema'
import { buildPrismaWhereFromZodFilters } from '@/src/core/utils/buildDbQueryFromZodFilter'
export class UserRepository extends EntityRepository{
    constructor(
        protected readonly prisma: PrismaClient | Prisma.TransactionClient
    ) {
        super(prisma)
    }

 

    async findAll(filters:any): Promise<User[]> {
      const validated = generateQueryFilterSchema(UserCreateSchema).safeParse(filters);
          if(!validated.success) throw new Error(validated.error.message)
          const validatedData = buildPrismaWhereFromZodFilters(UserCreateSchema, validated.data, ["q", "search"])
          return this.prisma.entity.findMany({
            where: validatedData
        })
        return this.prisma.user.findMany(filters)
      }

      async findById(id: string): Promise<User | null> {
        return this.prisma.user.findUnique({ where: { id } })
      }

      async create(data: any): Promise<User> {
        let entity = await super.create(data);
        const validated = UserCreateSchema.safeParse(data);
        if(validated)  {
          data = validated.data
          data.id = entity.id
        }
        return this.prisma.user.create({include: {Entity: true}, data:data})
      }
    async update(id: string, data: any): Promise<User> {
      const entity = await super.update(id, data);
      const validated = UserUpdateSchema.safeParse(data);
      if(!validated.success) throw new Error(validated.error.message)
      return this.prisma.user.update({include: {Entity: true}, where: { id }, data:validated.data })
    }

    async delete(id: string): Promise<User> {
      super.delete(id)
      return this.prisma.user.delete({ where: { id } })
    }
}