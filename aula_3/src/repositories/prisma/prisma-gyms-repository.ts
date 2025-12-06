import type { Gym, Prisma } from "@prisma/client";
import type { FindManyNearBy, GymRepository } from "../gyms-repository.js";
import { prisma } from "@/lib/prisma.js";

export class PrismaGymsRepository implements GymRepository {
    async findById(id: string): Promise<Gym | null> {
        const gym = await prisma.gym.findUnique({
            where: {
                id
            }
        })
        return gym
    }

    async findManyNearBy({ latitude , longitude }: FindManyNearBy): Promise<Gym[]> {
        // Get all gyms and filter by distance in JavaScript
        const allGyms = await prisma.gym.findMany()

        const nearbyGyms = allGyms.filter(gym => {
            const gymLat = Number(gym.latitude)
            const gymLong = Number(gym.longitude)

            // Calculate distance using Haversine formula
            const distance = 6371 * Math.acos(
                Math.cos(latitude * Math.PI / 180) *
                Math.cos(gymLat * Math.PI / 180) *
                Math.cos((gymLong - longitude) * Math.PI / 180) +
                Math.sin(latitude * Math.PI / 180) *
                Math.sin(gymLat * Math.PI / 180)
            )

            return distance <= 10
        })

        return nearbyGyms
    }

    async searchManyByTitle(query: string, page: number): Promise<Gym[]> {
        const gyms = await prisma.gym.findMany({
            where: {
                title: {
                    contains: query
                },
            },
            take: 20,
            skip: (page - 1) * 20
        })       
        return gyms
    }

    async create(data: Prisma.GymCreateInput): Promise<Gym> {
        const gym = await prisma.gym.create({data})
        return gym
    }
}