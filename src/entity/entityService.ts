import { EntityRepository } from '@/src/entity/entityRepository'
import { EntitySchema, EntityCreateSchema, EntityUpdateSchema, EntityWhereSchema } from '@/src/entity/entityModel'
import { generateQueryFilterSchema } from '@/src/core/utils/generateZodFilterSchema'
import { buildPrismaWhereFromZodFilters } from '@/src/core/utils/buildDbQueryFromZodFilter'

export class EntityService {

    constructor(protected readonly repo: EntityRepository) {

    }

    async create(data: any): Promise<any> {
        this.repo.create(data)

        return this.repo.create(data)
    }

    async update(id: string, data: any): Promise<any> {
        this.repo.update(id, data)
        return this.repo.update(id, data)
    }       

    async delete(id: string): Promise<any> {
        this.repo.delete(id)
        return this.repo.delete(id)
    }

    async findAll(wheres?: any): Promise<any> {

        // const filters = buildPrismaWhereFromZodFilters(EntityWhereSchema, wheres, ["q", "search"]);
    
        const validated = EntityWhereSchema.safeParse(wheres)
        if(!validated.success) throw new Error(validated.error.message)
        return await this.repo.findAll(validated.data)
    }

    async findPaginated(wheres?: any): Promise<any> {
        const filters = buildPrismaWhereFromZodFilters(EntityWhereSchema, wheres, ["q", "search"]);
        const validated = EntityWhereSchema.safeParse(filters)
        if(!validated.success) throw new Error(validated.error.message)
        return await this.repo.findAll(validated.data)
    }

}