import {UserRepository} from '@/src/user/userRepository'
import { buildPrismaWhereFromZodFilters } from '@/src/core/utils/buildDbQueryFromZodFilter'
import { UserWhereSchema } from '@/src/user/userModel'

export class UserService {
    protected repo: UserRepository
    
    constructor(protected readonly repository: UserRepository) {
        this.repo = repository
    }

    async create(data: any): Promise<any> {
        return await this.repo.create(data)
    }

    async update(id: string, data: any): Promise<any> {
        return await this.repo.update(id, data)
    }

    async delete(id: string): Promise<any> {
        return await this.repo.delete(id)
    }

    async fiilterPaginated(filters?: []): Promise<any> {
        
        return await this.repo.findAll(filters)
    }


    async findAll(filters?: []): Promise<any> {
        
        return await this.repo.findAll(filters)
    }

    async filterUsers(filters: any): Promise<any> {
        const wheres = buildPrismaWhereFromZodFilters(UserWhereSchema, filters, ['q', 'search'])
        const validated = UserWhereSchema.safeParse(wheres)
        return await this.repo.findAll(validated)
    }

    async findById(id:string) {
        return await this.repo.findById(id)
    }
    
    
}