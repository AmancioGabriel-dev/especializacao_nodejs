import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryPetRepository } from '../../repositories/in-memory/in-memory-pet-repository'
import { CreatePetUseCase } from '../create-pet'
import { ShowPetDetails } from '../show-pet-details'
import { ResourceNotFoundError } from '../errors/resource-not-found-error'

let petRepository: InMemoryPetRepository
let createPetUseCase: CreatePetUseCase
let showPetDetailsUseCase: ShowPetDetails

describe('Show Pet Details Unit Test', () => {
    beforeEach(() => {
        petRepository = new InMemoryPetRepository()
        createPetUseCase = new CreatePetUseCase(petRepository)
        showPetDetailsUseCase = new ShowPetDetails(petRepository)
    })

    it('should be able to show pet details by id', async () => {
        const { pet: createdPet } = await createPetUseCase.create({
            org_id: 'org-123',
            name: 'Rex',
            description: 'Cachorro muito amigável e brincalhão',
            age: 'adult',
            size: 'medium',
            energyLevel: 'high',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        const { pet } = await showPetDetailsUseCase.show({
            petId: createdPet.id,
        })

        expect(pet).toEqual(
            expect.objectContaining({
                id: createdPet.id,
                name: 'Rex',
                description: 'Cachorro muito amigável e brincalhão',
                age: 'adult',
                size: 'medium',
                energyLevel: 'high',
                independenceLevel: 'medium',
                environment: 'medium',
                type: 'dog',
                isAdopted: false,
            })
        )
    })

    it('should return complete pet information including org_id', async () => {
        const { pet: createdPet } = await createPetUseCase.create({
            org_id: 'org-456',
            name: 'Miau',
            description: 'Gato tranquilo',
            age: 'young',
            size: 'small',
            energyLevel: 'low',
            independenceLevel: 'high',
            environment: 'small',
            type: 'cat',
            isAdopted: false,
        })

        const { pet } = await showPetDetailsUseCase.show({
            petId: createdPet.id,
        })

        expect(pet.org_id).toBe('org-456')
        expect(pet.name).toBe('Miau')
        expect(pet.type).toBe('cat')
    })

    it('should show pet with null description', async () => {
        const { pet: createdPet } = await createPetUseCase.create({
            org_id: 'org-789',
            name: 'Bob',
            description: null,
            age: 'old',
            size: 'big',
            energyLevel: 'low',
            independenceLevel: 'high',
            environment: 'large',
            type: 'dog',
            isAdopted: false,
        })

        const { pet } = await showPetDetailsUseCase.show({
            petId: createdPet.id,
        })

        expect(pet.description).toBeNull()
        expect(pet.name).toBe('Bob')
    })

    it('should show adopted pet status correctly', async () => {
        const { pet: createdPet } = await createPetUseCase.create({
            org_id: 'org-999',
            name: 'Lucky',
            description: 'Pet já adotado',
            age: 'young',
            size: 'small',
            energyLevel: 'medium',
            independenceLevel: 'low',
            environment: 'small',
            type: 'cat',
            isAdopted: true,
        })

        const { pet } = await showPetDetailsUseCase.show({
            petId: createdPet.id,
        })

        expect(pet.isAdopted).toBe(true)
        expect(pet.name).toBe('Lucky')
    })

    it('should throw ResourceNotFoundError when pet does not exist', async () => {
        await expect(() =>
            showPetDetailsUseCase.show({
                petId: 'non-existent-id',
            })
        ).rejects.toBeInstanceOf(ResourceNotFoundError)
    })

    it('should throw ResourceNotFoundError with correct message', async () => {
        await expect(() =>
            showPetDetailsUseCase.show({
                petId: 'invalid-pet-id',
            })
        ).rejects.toThrow('Resource not found.')
    })

    it('should be able to show different pets independently', async () => {
        // Criar dois pets
        const { pet: pet1 } = await createPetUseCase.create({
            org_id: 'org-1',
            name: 'Pet 1',
            description: 'Primeiro pet',
            age: 'young',
            size: 'small',
            energyLevel: 'high',
            independenceLevel: 'low',
            environment: 'small',
            type: 'dog',
            isAdopted: false,
        })

        const { pet: pet2 } = await createPetUseCase.create({
            org_id: 'org-2',
            name: 'Pet 2',
            description: 'Segundo pet',
            age: 'adult',
            size: 'big',
            energyLevel: 'low',
            independenceLevel: 'high',
            environment: 'large',
            type: 'cat',
            isAdopted: true,
        })

        // Buscar primeiro pet
        const { pet: foundPet1 } = await showPetDetailsUseCase.show({
            petId: pet1.id,
        })

        expect(foundPet1.name).toBe('Pet 1')
        expect(foundPet1.org_id).toBe('org-1')
        expect(foundPet1.type).toBe('dog')

        // Buscar segundo pet
        const { pet: foundPet2 } = await showPetDetailsUseCase.show({
            petId: pet2.id,
        })

        expect(foundPet2.name).toBe('Pet 2')
        expect(foundPet2.org_id).toBe('org-2')
        expect(foundPet2.type).toBe('cat')
    })

    it('should include timestamps in pet details', async () => {
        const { pet: createdPet } = await createPetUseCase.create({
            org_id: 'org-timestamps',
            name: 'Timestamp Pet',
            description: 'Testing timestamps',
            age: 'adult',
            size: 'medium',
            energyLevel: 'medium',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        const { pet } = await showPetDetailsUseCase.show({
            petId: createdPet.id,
        })

        expect(pet.createdAt).toBeInstanceOf(Date)
        expect(pet.updatedAt).toBeInstanceOf(Date)
        expect(pet.createdAt).toEqual(expect.any(Date))
        expect(pet.updatedAt).toEqual(expect.any(Date))
    })
})
