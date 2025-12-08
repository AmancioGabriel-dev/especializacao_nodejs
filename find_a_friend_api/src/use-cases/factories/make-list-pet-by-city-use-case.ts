import { PrismaOrgRepositroy } from "../../repositories/prisma/prisma-org-repository";
import { PrismaPetRepository } from "../../repositories/prisma/prisma-pet-repository";
import { LisPetByCityUseCase } from "../list-pet-by-city";

export function makeLisPetByCityUseCase() {
    const prismaPetRepository = new PrismaPetRepository()
    const prismaOrgRepository = new PrismaOrgRepositroy()
    const listPetByCityUseCase = new LisPetByCityUseCase(prismaPetRepository , prismaOrgRepository)
    return listPetByCityUseCase
}