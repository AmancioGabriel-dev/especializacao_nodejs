import { GetUserMetricsUseCase } from "../get-user-metrics.js"
import { PrismaCheckInsRepository } from "@/repositories/prisma/prisma-check-ins-repository.js"

export function makeGetUserMetricsUseCase() {
    const prismaCheckInsRepository = new PrismaCheckInsRepository()
    const getUserMetricsUseCase = new GetUserMetricsUseCase(prismaCheckInsRepository)
    return getUserMetricsUseCase
}