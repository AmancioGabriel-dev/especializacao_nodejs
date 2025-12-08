import type { Pet } from "../../../generated/prisma/client";
import type { PetUncheckedCreateInput } from "../../../generated/prisma/models";
import { prisma } from "../../lib/prisma";
import type { FindManyByOrgsIdParams, PetRepository } from "../pet-repository";

export class PrismaPetRepository implements PetRepository {
    async create(data: PetUncheckedCreateInput): Promise<Pet> {
        const pet = await prisma.pet.create({
            data: {
                org_id: data.org_id,
                name: data.name,
                description: data.description ?? null,
                age: data.age,
                size: data.size,
                energyLevel: data.energyLevel,
                independenceLevel: data.independenceLevel,
                environment: data.environment,
                type: data.type,
                isAdopted: data.isAdopted ?? false,
            }
        })
        return pet
    }

    async findManyByOrgsId(params: FindManyByOrgsIdParams): Promise<Pet[] | null> {
        const pets = await prisma.pet.findMany({
            where: {
                org_id: { in: params.orgIds },
                ...(params.age && { age: params.age }),
                ...(params.size && { size: params.size }),
                ...(params.energyLevel && { energyLevel: params.energyLevel }),
                ...(params.independenceLevel && { independenceLevel: params.independenceLevel }),
                ...(params.environment && { environment: params.environment }),
                ...(params.type && { type: params.type }),
            }
        })

        if (pets.length === 0) {
            return null
        }

        return pets
    }

    async findPetById(petId: string): Promise<Pet | null> {
        const pet = await prisma.pet.findUnique({
            where: {
                id: petId
            }
        })
        if (!pet) {
            return null
        }
        return pet
    }
}