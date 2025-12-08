import { PrismaPetRepository } from "../../repositories/prisma/prisma-pet-repository";
import { ShowPetDetails } from "../show-pet-details";

export function makeShowPetDetailsUseCase() {
    const prismaPetRepository = new PrismaPetRepository()
    const showPetDetailsUseCase = new ShowPetDetails(prismaPetRepository)
    return showPetDetailsUseCase
}