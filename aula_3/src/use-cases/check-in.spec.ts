import { expect , describe , it, beforeEach, vi, afterEach } from 'vitest'
import { InMemoryCheckInsRepository } from '@/repositories/in-memory/in-memory-check-ins-repository.js'
import { CheckInUseCase } from './check-in.js'
import { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository.js'
import { Decimal } from '@prisma/client/runtime/client.js'

let checkInsRepository: InMemoryCheckInsRepository
let gymsRepository: InMemoryGymsRepository
let checkInUseCase: CheckInUseCase

describe('Check In Use Case' , () => {
    beforeEach(async () => {
        checkInsRepository = new InMemoryCheckInsRepository()
        gymsRepository = new InMemoryGymsRepository()
        checkInUseCase = new CheckInUseCase(checkInsRepository , gymsRepository)
        vi.useFakeTimers()
        gymsRepository.items.push({
            id: 'gym01',
            title: 'JavaScript Gym',
            description: '',
            latitude: new Decimal(-2.4898633),
            longitude: new Decimal(-44.2640347),
            phone: ''
        })

        await gymsRepository.create({
            id: 'gym01',
            title: 'JavaScript Gym',
            description: '',
            latitude: -2.4898633,
            longitude: -44.2640347,
            phone: ''
        })

    })

    afterEach(() => {
        vi.useRealTimers()
    })

    it('should be able to check in', async () => {
        const { checkIn }  = await checkInUseCase.execute({
            gymId: 'gym01',
            userId: 'user01',
            userLatitude: -2.4898633,
            userLongitude: -44.2640347,
        })

        expect(checkIn.id).toEqual(expect.any(String))
    })
    it('should not be able to check twice in a day', async () => {
        await checkInUseCase.execute({
            gymId: 'gym01',
            userId: 'user01',
            userLatitude: -2.4898633,
            userLongitude: -44.2640347,
        })

        await expect(
            checkInUseCase.execute({
                gymId: 'gym01',
                userId: 'user01',
                userLatitude: -2.4898633,
                userLongitude: -44.2640347,
            })
        ).rejects.toBeInstanceOf(Error)
    })

    it('should be able to check in twice but in different days', async () => {
        vi.setSystemTime(new Date(2022 , 0 , 20 , 8 , 0 , 0))
        await checkInUseCase.execute({
            gymId: 'gym01',
            userId: 'user01',
            userLatitude: -2.4898633,
            userLongitude: -44.2640347,
        })

        vi.setSystemTime(new Date(2022 , 0 , 21 , 8 , 0 , 0))
        const { checkIn } = await checkInUseCase.execute({
            gymId: 'gym01',
            userId: 'user01',
            userLatitude: -2.4898633,
            userLongitude: -44.2640347,   
        })

        expect(checkIn.id).toEqual(expect.any(String))
    })    

    it('should not be able to check in on a distant gym', async () => {
        gymsRepository.items.push({
            id: 'smart fit barramar',
            title: 'JavaScript Gym',
            description: '',
            latitude: new Decimal(-2.4890219),
            longitude: new Decimal(44.2502589),
            phone: ''
        })

        await expect(
            checkInUseCase.execute({
                gymId: 'smart fit barramar',
                userId: 'user01',
                userLatitude: -2.4898633,
                userLongitude: -44.2640347,
            })
        ).rejects.toBeInstanceOf(Error)
    })    
})