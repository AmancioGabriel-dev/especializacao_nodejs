import { hash } from "bcryptjs"
import { UserAlreadyExistsError } from "./errors/user-already-exists-error.js"
import type { User } from "@prisma/client"
import type { UsersRepository } from "@/repositories/users-repository.js"

interface RegisterUseCaseRequest {
    name: string
    email: string
    password: string
}

interface RegisterUseCaseResponse {
    user: User
}

/*
    SOLID - Princípios do Desenvolvimento de Software

    D - Dependency Inversion Principle
*/
export class RegisterUseCase {
    constructor(private usersRepository: UsersRepository) {}

    async execute({name , email , password}: RegisterUseCaseRequest): Promise<RegisterUseCaseResponse> {
        const userWithSameEmail = await this.usersRepository.findByEmail(email)

        if (userWithSameEmail) {
            throw new UserAlreadyExistsError()
        }

        const password_hash = await hash(password , 6)

        // const prismaUsersRepository = new PrismaUsersRepository()
        const user = await this.usersRepository.create({ name , email , password_hash })
        return { user } 
    }
}
