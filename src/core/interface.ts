import { ZodType, ZodAny, ZodTypeDef } from "zod"

export interface CRUD<TInput, TResult> {
  create(data: TInput): Promise<TResult>;
  findById(id: string): Promise<TResult | null>;
  update(id: string, data: Partial<TInput>): Promise<TResult>;
  delete(id: string): Promise<void>;
}

export interface Authenticable {
    getUserAuthByEmail(email:string):ZodAny
    createUserAuth(data:ZodType):ZodAny
    updateUserAuth(data:ZodType):ZodAny
    updateUserAuthByEmail(data:ZodType):ZodAny
    login(data:ZodType):ZodAny
    register(data:ZodType):ZodAny
}