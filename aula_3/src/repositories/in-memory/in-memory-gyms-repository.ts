import { Prisma , type Gym } from "@prisma/client";
import type { FindManyNearBy, GymRepository } from "../gyms-repository.js";
import { randomUUID } from "node:crypto";
import { getDistanceBetweenCordinates } from "@/utils/get-distance-between-cordinates.js";

export class InMemoryGymsRepository implements GymRepository {
    public items: Gym[] = []

    async findById(id: string): Promise<Gym | null> {
        const user = this.items.find((item) => item.id === id)
        if (!user) {
            return null
        }
        return user   
    }

    async create(data: Prisma.GymCreateInput): Promise<Gym> {
        const gym = {
            id:data.id ?? randomUUID(),
            title: data.title,
            description: data.description ?? null,
            phone: data.phone ?? null,
            latitude: new Prisma.Decimal(data.latitude.toString()),
            longitude: new Prisma.Decimal(data.longitude.toString()),
            created_at: new Date()
        }

        this.items.push(gym)
        return gym
    }

    async searchManyByTitle(query: string, page: number): Promise<Gym[]> {
        return this.items.filter((item) => item.title.includes(query)).slice((page - 1)*20 , page * 20)
    }

    async findManyNearBy(params: FindManyNearBy): Promise<Gym[]> {
        return this.items.filter((item) => {
            const distance = getDistanceBetweenCordinates(
                {latitude: params.latitude , longitude: params.longitude },
                { latitude: item.latitude.toNumber() , longitude: item.longitude.toNumber() }
            )  
            return distance < 10 
        })
    }
}