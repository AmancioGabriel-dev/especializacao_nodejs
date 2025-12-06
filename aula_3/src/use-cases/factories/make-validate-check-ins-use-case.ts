import { PrismaCheckInsRepository } from "@/repositories/prisma/prisma-check-ins-repository.js"
import { ValidateCheckInUseCase } from "../validate-check-in.js"

export function makeValidateCheckInUseCase() {
    const prismaCheckInRepository = new PrismaCheckInsRepository()
    const validateCheckInUseCase = new ValidateCheckInUseCase(prismaCheckInRepository)
    return validateCheckInUseCase
}