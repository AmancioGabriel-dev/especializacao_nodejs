import type { Gym } from "@prisma/client"
import type { GymRepository } from "@/repositories/gyms-repository.js"

interface CreateGymUseCaseRequest {
    title: string
    description: string | null 
    phone: string | null
    latitude: number
    longitude: number
}

interface CreateGymUseCaseResponse {
    gym: Gym
}

/*
    SOLID - Princípios do Desenvolvimento de Software

    D - Dependency Inversion Principle
*/
export class CreateGymUseCase {
    constructor(private gymsRepository: GymRepository) {}

    async execute(
        {
        title,
        description, 
        phone,
        latitude,
        longitude
        }: CreateGymUseCaseRequest): Promise<CreateGymUseCaseResponse> {
        
        const gym = await this.gymsRepository.create({
            title,
            description,
            phone,
            latitude,
            longitude
        })
        return { gym }
    }
}
