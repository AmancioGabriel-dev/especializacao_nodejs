import type { Gym, Prisma } from "@prisma/client";

export interface FindManyNearBy {
    latitude: number
    longitude: number
}

export interface GymRepository {
    findById(id: string): Promise<Gym | null>
    create(data: Prisma.GymCreateInput): Promise<Gym>
    searchManyByTitle(query: string , page: number): Promise<Gym[]>
    findManyNearBy(params: FindManyNearBy): Promise<Gym[]>
}