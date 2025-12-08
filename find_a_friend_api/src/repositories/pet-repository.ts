import type { Age, Animal, EnergyLevel, Environment, IndenpendenceLevel, Pet, Prisma, Size } from "../../generated/prisma/client";

export interface FindManyByOrgsIdParams {
    orgIds: string[]
    age?: Age | undefined
    size?: Size | undefined
    energyLevel?: EnergyLevel | undefined
    independenceLevel?: IndenpendenceLevel | undefined
    environment?: Environment | undefined
    type?: Animal | undefined
}

export interface PetRepository {
    create(data: Prisma.PetUncheckedCreateInput): Promise<Pet>
    findManyByOrgsId(params: FindManyByOrgsIdParams): Promise<Pet[] | null>
    findPetById(petId: string): Promise<Pet | null>
}