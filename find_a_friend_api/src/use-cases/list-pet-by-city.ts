import type { Age, Animal, EnergyLevel, Environment, IndenpendenceLevel, Pet, Size } from "../../generated/prisma/client";
import type { OrgRepository } from "../repositories/org-repository";
import type { PetRepository } from "../repositories/pet-repository";

interface LisPetByCityUseCaseRequest {
    city: string
    age?: Age
    size?: Size
    energyLevel?: EnergyLevel
    independenceLevel?: IndenpendenceLevel
    environment?: Environment
    type?: Animal
}

interface LisPetByCityUseCaseReply {
    pets: Pet[] | null
}

export class LisPetByCityUseCase {
    constructor(
        private petRepository: PetRepository,
        private orgRepository: OrgRepository
    ) {}

    async list({
        city,
        age,
        size,
        energyLevel,
        independenceLevel,
        environment,
        type
    }: LisPetByCityUseCaseRequest): Promise<LisPetByCityUseCaseReply> {
        const orgs = await this.orgRepository.findManyByCity(city)
        if (orgs === null) {
            return { pets: null }
        }
        const orgIds = orgs.map((org) => org.id)
        const pets = await this.petRepository.findManyByOrgsId({
            orgIds,
            age,
            size,
            energyLevel,
            independenceLevel,
            environment,
            type
        })
        return { pets }
    }
}