import { expect , describe , it, beforeEach } from 'vitest'
import { CreateGymUseCase } from './create-gym.js'
import { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository.js'

let gymsRepository: InMemoryGymsRepository
let createGymUseCase: CreateGymUseCase

describe('Create Gym Use Case' , () => {
    beforeEach(() => {
        gymsRepository = new  InMemoryGymsRepository()
        createGymUseCase = new CreateGymUseCase(gymsRepository)
    })

    it('should be able to register', async () => {
        const { gym }  = await createGymUseCase.execute({
            title: 'JavaScript Gym',
            description: null,
            phone: null,
            latitude: -2.4898633,
            longitude: -44.2640347,
        })

        expect(gym.id).toEqual(expect.any(String))
    })
   
})