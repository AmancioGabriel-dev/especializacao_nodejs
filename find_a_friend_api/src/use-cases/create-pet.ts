import type { Age, Animal, EnergyLevel, Environment, IndenpendenceLevel, Pet, Size } from "../../generated/prisma/client"
import type { PetRepository } from "../repositories/pet-repository"

interface CreatePetUseCaseRequest {
    org_id: string
    name: string
    description: string | null
    age: Age
    size: Size
    energyLevel: EnergyLevel
    independenceLevel: IndenpendenceLevel
    environment:Environment
    type: Animal
    isAdopted: boolean 
}

interface CreatePetUseCaseReply {
    pet: Pet
}

export class CreatePetUseCase {
    constructor(private petRepository: PetRepository) {}

    async create({
        org_id,
        name,
        description,
        age,
        size,
        energyLevel,
        independenceLevel,
        environment,
        type,
        isAdopted
    }: CreatePetUseCaseRequest): Promise<CreatePetUseCaseReply> {
        const pet = await this.petRepository.create({
            org_id,
            name,
            description,
            age,
            size,
            energyLevel,
            independenceLevel,
            environment,
            type,
            isAdopted
        })

        return { pet }
    }
}
