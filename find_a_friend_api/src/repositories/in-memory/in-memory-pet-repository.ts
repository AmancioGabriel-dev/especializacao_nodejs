import { randomUUID } from "node:crypto";
import type { Pet, Prisma } from "../../../generated/prisma/client";
import type { FindManyByOrgsIdParams, PetRepository } from "../pet-repository";

export class InMemoryPetRepository implements PetRepository {
    public items: Pet[] = []

    async create(data: Prisma.PetUncheckedCreateInput): Promise<Pet> {
        const pet = {
            id: data.id ?? randomUUID(),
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
            createdAt: new Date(),
            updatedAt: new Date()
        }

        this.items.push(pet)
        return pet 
    }

    async findManyByOrgsId(params: FindManyByOrgsIdParams): Promise<Pet[] | null> {
        let pets = this.items.filter((item) => params.orgIds.includes(item.org_id))

        // Aplicar filtros opcionais
        if (params.age) {
            pets = pets.filter((pet) => pet.age === params.age)
        }

        if (params.size) {
            pets = pets.filter((pet) => pet.size === params.size)
        }

        if (params.energyLevel) {
            pets = pets.filter((pet) => pet.energyLevel === params.energyLevel)
        }

        if (params.independenceLevel) {
            pets = pets.filter((pet) => pet.independenceLevel === params.independenceLevel)
        }

        if (params.environment) {
            pets = pets.filter((pet) => pet.environment === params.environment)
        }

        if (params.type) {
            pets = pets.filter((pet) => pet.type === params.type)
        }

        if (pets.length === 0) {
            return null
        }

        return pets
    }

    async findPetById(petId: string): Promise<Pet | null> {
        const pet = this.items.find((item) => item.id === petId)
        if (!pet) {
            return null
        }
        return pet
    }
}