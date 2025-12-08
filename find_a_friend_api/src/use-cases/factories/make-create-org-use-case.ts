import { PrismaOrgRepositroy } from "../../repositories/prisma/prisma-org-repository";
import { CreateOrgUseCase } from "../create-org";

export function makeCreateOrgUseCase() {
    const prismaOrgRepository = new PrismaOrgRepositroy()
    const createOrgUseCase = new CreateOrgUseCase(prismaOrgRepository)
    return createOrgUseCase
}