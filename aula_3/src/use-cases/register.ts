import { prisma } from "@/lib/prisma.js"
import { hash } from "bcryptjs"
import { UserAlreadyExistsError } from "./errors/user-already-exists-error.js"

interface User {
    name: string
    email: string
    password: string
}

/*
    SOLID - Princípios do Desenvolvimento de Software

    D - Dependency Inversion Principle
*/
export class RegisterUseCase {
    constructor(private usersRepository: any) {}

    async execute({name , email , password}: User) {
        const userWithSameEmail = await this.usersRepository.findByEmail(email)

        if (userWithSameEmail) {
            throw new UserAlreadyExistsError()
        }

        const password_hash = await hash(password , 6)

        // const prismaUsersRepository = new PrismaUsersRepository()
        await this.usersRepository.create({ name , email , password_hash })

    }
}
