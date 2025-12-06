import { PrismaUsersRepository } from "@/repositories/prisma/prisma-users-repository.js"
import { GetUserProfileCaseUseCase } from "../get-user-profile.js"

export function makeGetUserProfileUseCase() {
    const prismaUsersRepository = new PrismaUsersRepository()
    const getUserProfileUseCase = new GetUserProfileCaseUseCase(prismaUsersRepository)
    return getUserProfileUseCase
}