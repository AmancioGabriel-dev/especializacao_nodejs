import { PrismaOrgRepositroy } from "../../repositories/prisma/prisma-org-repository";
import { AuthenticateUseCase } from "../authenticate";

export function makeAuthenticateUseCase() {
    const prismaOrgRepository = new PrismaOrgRepositroy()
    const authenticateUseCase = new AuthenticateUseCase(prismaOrgRepository)
    return authenticateUseCase
}