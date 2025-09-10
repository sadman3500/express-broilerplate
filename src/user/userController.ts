import { UserService } from "./userService";
import { CreateUserRequest, CreateUserResponse, UserCreateSchema, GetUserRequest, GetUserResponse, PatchUserRequest, PatchUserResponse, UserWhereSchema  } from "./userModel";
import { Request, Response } from "express";
import { ErrorResponseSchema } from "@/core/utils/response.schema";
import { RequestStatusSchema } from "@/core/generated/base/schemas";
import { generateQueryFilterSchema } from "@/core/utils/generateZodFilterSchema";

export class UserController {

    constructor(protected readonly service:UserService) {

    }

    async create(request:Request, response:Response) {
        const validated = CreateUserRequest.safeParse(request)
        const user = this.service.create(validated.data)
        const validResponse =  CreateUserResponse.safeParse(user)
        response.json(validResponse.data)
        
    }

    async findById(request:Request, response:Response) {
        const validated = GetUserRequest.safeParse(request)
        if(validated.data?.params.id) {
            const user = this.service.findById(validated.data.params.id)
            const validResponse = GetUserResponse.safeParse(user)
            response.json(validResponse)
        }
        
    }

    async update(request:Request, response:Response) {
        const validated = PatchUserRequest.safeParse(request)
        if(validated.data?.params.id) {
            const user = await this.service.update(validated.data.params.id, validated.data.body)
            const validResponse = PatchUserResponse.safeParse(user)
            response.json(validResponse)
        }
        else {
            //log error
        }
    }

    async filter(request:Request, response:Response) {
        const filters = generateQueryFilterSchema(UserWhereSchema)
        const validFilters = filters.safeParse(request.query)
        const users = await this.service.filterUsers(validFilters)
        response.json(users)

    }
}