import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryOrgRepository } from '../../repositories/in-memory/in-memory-org-repository'
import { InMemoryPetRepository } from '../../repositories/in-memory/in-memory-pet-repository'
import { CreateOrgUseCase } from '../create-org'
import { CreatePetUseCase } from '../create-pet'
import { LisPetByCityUseCase } from '../list-pet-by-city'

let orgRepository: InMemoryOrgRepository
let petRepository: InMemoryPetRepository

let createOrgUseCase: CreateOrgUseCase
let createPetUseCase: CreatePetUseCase
let listPetByCityUseCase: LisPetByCityUseCase

describe('List Pets By City Unit Test', () => {
    beforeEach(() => {
        orgRepository = new InMemoryOrgRepository()
        petRepository = new InMemoryPetRepository()

        createOrgUseCase = new CreateOrgUseCase(orgRepository)
        createPetUseCase = new CreatePetUseCase(petRepository)
        listPetByCityUseCase = new LisPetByCityUseCase(petRepository, orgRepository)
    })

    it('should be able to list all pets from a specific city', async () => {
        // Criar primeira org em São Paulo
        const { org: org1 } = await createOrgUseCase.create({
            email: 'contato@patinhasfelizes.com.br',
            password: '123456',
            name: 'Patinhas Felizes',
            author_name: 'Maria Silva',
            whatsapp: '11999887766',
            cep: '01310-100',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Bela Vista',
            street: 'Avenida Paulista',
        })

        // Criar segunda org em São Paulo
        const { org: org2 } = await createOrgUseCase.create({
            email: 'contato@amigosdospets.com.br',
            password: '123456',
            name: 'Amigos dos Pets',
            author_name: 'João Santos',
            whatsapp: '11988776655',
            cep: '01310-200',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Jardins',
            street: 'Rua Augusta',
        })

        // Criar pets da primeira org
        await createPetUseCase.create({
            org_id: org1.id,
            name: 'Rex',
            description: 'Cachorro amigável',
            age: 'adult',
            size: 'medium',
            energyLevel: 'high',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        await createPetUseCase.create({
            org_id: org1.id,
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

        // Criar pet da segunda org
        await createPetUseCase.create({
            org_id: org2.id,
            name: 'Bob',
            description: 'Cachorro brincalhão',
            age: 'young',
            size: 'big',
            energyLevel: 'high',
            independenceLevel: 'low',
            environment: 'large',
            type: 'dog',
            isAdopted: false,
        })

        // Listar pets de São Paulo
        const { pets } = await listPetByCityUseCase.list({
            city: 'São Paulo',
        })

        expect(pets).toHaveLength(3)
        expect(pets).toEqual([
            expect.objectContaining({ name: 'Rex' }),
            expect.objectContaining({ name: 'Miau' }),
            expect.objectContaining({ name: 'Bob' }),
        ])
    })

    it('should return only pets from the specified city', async () => {
        // Criar org em São Paulo
        const { org: orgSP } = await createOrgUseCase.create({
            email: 'contato@sp.com.br',
            password: '123456',
            name: 'Org SP',
            author_name: 'Maria Silva',
            whatsapp: '11999887766',
            cep: '01310-100',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Bela Vista',
            street: 'Avenida Paulista',
        })

        // Criar org no Rio de Janeiro
        const { org: orgRJ } = await createOrgUseCase.create({
            email: 'contato@rj.com.br',
            password: '123456',
            name: 'Org RJ',
            author_name: 'João Santos',
            whatsapp: '21988776655',
            cep: '22041-080',
            state: 'RJ',
            city: 'Rio de Janeiro',
            neighborhood: 'Copacabana',
            street: 'Rua Barata Ribeiro',
        })

        // Criar pet em São Paulo
        await createPetUseCase.create({
            org_id: orgSP.id,
            name: 'Rex SP',
            description: 'Pet de São Paulo',
            age: 'adult',
            size: 'medium',
            energyLevel: 'high',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        // Criar pet no Rio de Janeiro
        await createPetUseCase.create({
            org_id: orgRJ.id,
            name: 'Rex RJ',
            description: 'Pet do Rio de Janeiro',
            age: 'adult',
            size: 'medium',
            energyLevel: 'high',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        // Listar pets de São Paulo
        const { pets } = await listPetByCityUseCase.list({
            city: 'São Paulo',
        })

        expect(pets).toHaveLength(1)
        expect(pets).toEqual([
            expect.objectContaining({ name: 'Rex SP', org_id: orgSP.id }),
        ])
    })

    it('should return null when there are no orgs in the specified city', async () => {
        // Criar org em São Paulo
        await createOrgUseCase.create({
            email: 'contato@sp.com.br',
            password: '123456',
            name: 'Org SP',
            author_name: 'Maria Silva',
            whatsapp: '11999887766',
            cep: '01310-100',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Bela Vista',
            street: 'Avenida Paulista',
        })

        // Buscar pets em cidade que não existe
        const result = await listPetByCityUseCase.list({
            city: 'Curitiba',
        })

        expect(result.pets).toBeNull()
    })

    it('should list pets from multiple orgs in the same city', async () => {
        // Criar três orgs em São Paulo
        const { org: org1 } = await createOrgUseCase.create({
            email: 'org1@sp.com.br',
            password: '123456',
            name: 'Org 1',
            author_name: 'Maria',
            whatsapp: '11111111111',
            cep: '01310-100',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Centro',
            street: 'Rua A',
        })

        const { org: org2 } = await createOrgUseCase.create({
            email: 'org2@sp.com.br',
            password: '123456',
            name: 'Org 2',
            author_name: 'João',
            whatsapp: '22222222222',
            cep: '01310-200',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Jardins',
            street: 'Rua B',
        })

        const { org: org3 } = await createOrgUseCase.create({
            email: 'org3@sp.com.br',
            password: '123456',
            name: 'Org 3',
            author_name: 'Pedro',
            whatsapp: '33333333333',
            cep: '01310-300',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Vila Mariana',
            street: 'Rua C',
        })

        // Criar 1 pet para cada org
        await createPetUseCase.create({
            org_id: org1.id,
            name: 'Pet 1',
            description: null,
            age: 'adult',
            size: 'medium',
            energyLevel: 'medium',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        await createPetUseCase.create({
            org_id: org2.id,
            name: 'Pet 2',
            description: null,
            age: 'young',
            size: 'small',
            energyLevel: 'high',
            independenceLevel: 'low',
            environment: 'small',
            type: 'cat',
            isAdopted: false,
        })

        await createPetUseCase.create({
            org_id: org3.id,
            name: 'Pet 3',
            description: null,
            age: 'old',
            size: 'big',
            energyLevel: 'low',
            independenceLevel: 'high',
            environment: 'large',
            type: 'dog',
            isAdopted: false,
        })

        const { pets } = await listPetByCityUseCase.list({
            city: 'São Paulo',
        })

        expect(pets).toHaveLength(3)
        expect(pets?.map(pet => pet.org_id)).toEqual(
            expect.arrayContaining([org1.id, org2.id, org3.id])
        )
    })

    it('should filter pets by age', async () => {
        const { org } = await createOrgUseCase.create({
            email: 'org@sp.com.br',
            password: '123456',
            name: 'Org SP',
            author_name: 'Maria',
            whatsapp: '11111111111',
            cep: '01310-100',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Centro',
            street: 'Rua A',
        })

        // Criar pets com diferentes idades
        await createPetUseCase.create({
            org_id: org.id,
            name: 'Pet Young',
            description: null,
            age: 'young',
            size: 'medium',
            energyLevel: 'medium',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        await createPetUseCase.create({
            org_id: org.id,
            name: 'Pet Adult',
            description: null,
            age: 'adult',
            size: 'medium',
            energyLevel: 'medium',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        await createPetUseCase.create({
            org_id: org.id,
            name: 'Pet Old',
            description: null,
            age: 'old',
            size: 'medium',
            energyLevel: 'medium',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        const { pets } = await listPetByCityUseCase.list({
            city: 'São Paulo',
            age: 'young',
        })

        expect(pets).toHaveLength(1)
        expect(pets).toEqual([
            expect.objectContaining({ name: 'Pet Young', age: 'young' }),
        ])
    })

    it('should filter pets by size', async () => {
        const { org } = await createOrgUseCase.create({
            email: 'org@sp.com.br',
            password: '123456',
            name: 'Org SP',
            author_name: 'Maria',
            whatsapp: '11111111111',
            cep: '01310-100',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Centro',
            street: 'Rua A',
        })

        // Criar pets com diferentes tamanhos
        await createPetUseCase.create({
            org_id: org.id,
            name: 'Small Pet',
            description: null,
            age: 'adult',
            size: 'small',
            energyLevel: 'medium',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'cat',
            isAdopted: false,
        })

        await createPetUseCase.create({
            org_id: org.id,
            name: 'Big Pet',
            description: null,
            age: 'adult',
            size: 'big',
            energyLevel: 'medium',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        const { pets } = await listPetByCityUseCase.list({
            city: 'São Paulo',
            size: 'big',
        })

        expect(pets).toHaveLength(1)
        expect(pets).toEqual([
            expect.objectContaining({ name: 'Big Pet', size: 'big' }),
        ])
    })

    it('should filter pets by type', async () => {
        const { org } = await createOrgUseCase.create({
            email: 'org@sp.com.br',
            password: '123456',
            name: 'Org SP',
            author_name: 'Maria',
            whatsapp: '11111111111',
            cep: '01310-100',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Centro',
            street: 'Rua A',
        })

        // Criar dogs e cats
        await createPetUseCase.create({
            org_id: org.id,
            name: 'Dog 1',
            description: null,
            age: 'adult',
            size: 'medium',
            energyLevel: 'medium',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        await createPetUseCase.create({
            org_id: org.id,
            name: 'Cat 1',
            description: null,
            age: 'adult',
            size: 'small',
            energyLevel: 'medium',
            independenceLevel: 'high',
            environment: 'small',
            type: 'cat',
            isAdopted: false,
        })

        await createPetUseCase.create({
            org_id: org.id,
            name: 'Dog 2',
            description: null,
            age: 'young',
            size: 'big',
            energyLevel: 'high',
            independenceLevel: 'low',
            environment: 'large',
            type: 'dog',
            isAdopted: false,
        })

        const { pets } = await listPetByCityUseCase.list({
            city: 'São Paulo',
            type: 'cat',
        })

        expect(pets).toHaveLength(1)
        expect(pets).toEqual([
            expect.objectContaining({ name: 'Cat 1', type: 'cat' }),
        ])
    })

    it('should filter pets by multiple criteria', async () => {
        const { org } = await createOrgUseCase.create({
            email: 'org@sp.com.br',
            password: '123456',
            name: 'Org SP',
            author_name: 'Maria',
            whatsapp: '11111111111',
            cep: '01310-100',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Centro',
            street: 'Rua A',
        })

        // Criar vários pets
        await createPetUseCase.create({
            org_id: org.id,
            name: 'Perfect Match',
            description: null,
            age: 'young',
            size: 'medium',
            energyLevel: 'high',
            independenceLevel: 'low',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        await createPetUseCase.create({
            org_id: org.id,
            name: 'Wrong Age',
            description: null,
            age: 'adult', // diferente
            size: 'medium',
            energyLevel: 'high',
            independenceLevel: 'low',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        await createPetUseCase.create({
            org_id: org.id,
            name: 'Wrong Type',
            description: null,
            age: 'young',
            size: 'medium',
            energyLevel: 'high',
            independenceLevel: 'low',
            environment: 'medium',
            type: 'cat', // diferente
            isAdopted: false,
        })

        await createPetUseCase.create({
            org_id: org.id,
            name: 'Wrong Size',
            description: null,
            age: 'young',
            size: 'big', // diferente
            energyLevel: 'high',
            independenceLevel: 'low',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        const { pets } = await listPetByCityUseCase.list({
            city: 'São Paulo',
            age: 'young',
            size: 'medium',
            type: 'dog',
            energyLevel: 'high',
        })

        expect(pets).toHaveLength(1)
        expect(pets).toEqual([
            expect.objectContaining({
                name: 'Perfect Match',
                age: 'young',
                size: 'medium',
                type: 'dog',
                energyLevel: 'high',
            }),
        ])
    })

    it('should return null when no pets match the filters', async () => {
        const { org } = await createOrgUseCase.create({
            email: 'org@sp.com.br',
            password: '123456',
            name: 'Org SP',
            author_name: 'Maria',
            whatsapp: '11111111111',
            cep: '01310-100',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Centro',
            street: 'Rua A',
        })

        await createPetUseCase.create({
            org_id: org.id,
            name: 'Only Dog',
            description: null,
            age: 'adult',
            size: 'medium',
            energyLevel: 'medium',
            independenceLevel: 'medium',
            environment: 'medium',
            type: 'dog',
            isAdopted: false,
        })

        // Buscar por gatos quando só tem cachorro
        const result = await listPetByCityUseCase.list({
            city: 'São Paulo',
            type: 'cat',
        })

        expect(result.pets).toBeNull()
    })
})
