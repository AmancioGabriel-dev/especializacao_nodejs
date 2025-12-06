import { FetchUserCheckInsHistoryUseCase } from "../fetch-check-menbers-check-ins-history.js"
import { PrismaCheckInsRepository } from "@/repositories/prisma/prisma-check-ins-repository.js"

export function makeFetchCheckMembersCheckInsHistoryUseCase() {
    const prismaCheckInRepository = new PrismaCheckInsRepository()
    const fetchCheckMembersCheckInsHistoryUseCase = new FetchUserCheckInsHistoryUseCase(prismaCheckInRepository)
    return fetchCheckMembersCheckInsHistoryUseCase
}