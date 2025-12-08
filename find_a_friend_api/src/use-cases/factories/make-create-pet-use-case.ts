import { PrismaPetRepository } from "../../repositories/prisma/prisma-pet-repository";
import { CreatePetUseCase } from "../create-pet";

export function makeCreatePetUseCase() {
    const prismaPetRepository = new PrismaPetRepository()
    const createPetUseCase = new CreatePetUseCase(prismaPetRepository)
    return createPetUseCase
}