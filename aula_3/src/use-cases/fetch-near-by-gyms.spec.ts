import { expect , describe , it, beforeEach } from 'vitest'
import { InMemoryGymsRepository } from '@/repositories/in-memory/in-memory-gyms-repository.js'
import { FetchNearByGymsUseCase } from './fetch-near-by-gyms.js'

let gymsRepository: InMemoryGymsRepository
let fetchNearByGymsUseCase: FetchNearByGymsUseCase

describe('Fetch Near By Gyms Use Case' , () => {
    beforeEach(async () => {
        gymsRepository= new InMemoryGymsRepository()
        fetchNearByGymsUseCase = new FetchNearByGymsUseCase(gymsRepository)
    })

    it('should be able to fetch near by gyms', async () => {
        await gymsRepository.create({
            title: 'Near Gym',
            description: null,
            phone: null,
            latitude: -2.4890164,
            longitude: -44.2502591,
        })

        await gymsRepository.create({
            title: 'Far Gym',
            description: null,
            phone: null,
            latitude: -2.5485843,
            longitude: -44.3276462,
        })
        
        const { gyms } = await fetchNearByGymsUseCase.execute({
            userLatitude: -2.4960318 ,
            userLongitude: -44.244369, 
        })

        expect(gyms).toHaveLength(1)
        expect(gyms).toEqual([
            expect.objectContaining({ title: 'Near Gym' }),
        ])
    })  
})