import type { Pet } from "../../generated/prisma/client"
import type { PetRepository } from "../repositories/pet-repository"
import { ResourceNotFoundError } from "./errors/resource-not-found-error"

interface ShowPetDetailsRequest {
    petId: string
}

interface ShowPetDetailsReply {
    pet: Pet 
}


export class ShowPetDetails {
    constructor (private petRepository: PetRepository) {}

    async show({ petId }: ShowPetDetailsRequest): Promise<ShowPetDetailsReply> {
        const pet = await this.petRepository.findPetById(petId)
        if (!pet) {
            throw new ResourceNotFoundError()
        }
        return { pet }
    }
}