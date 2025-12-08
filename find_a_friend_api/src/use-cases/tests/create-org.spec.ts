import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryOrgRepository } from '../../repositories/in-memory/in-memory-org-repository'
import { CreateOrgUseCase } from '../create-org'
import { OrgAlreadyExistsError } from '../errors/org-already-exists-error'
import { compare } from 'bcryptjs'

let orgRepository: InMemoryOrgRepository
let createOrgUseCase: CreateOrgUseCase

describe('Create Org Unit Test' , () => {
    beforeEach(() => {
        orgRepository = new InMemoryOrgRepository()
        createOrgUseCase = new CreateOrgUseCase(orgRepository)
    })

    it('Should be able to create a org' , async () => {
        const { org } = await createOrgUseCase.create({
            email:'contato@patinhasfelizes.com.br',
            password:'123456',
            name:'Patinhas Felizes',
            author_name:'Maria Silva',
            whatsapp:'11999887766',
            cep:'01310-100',
            state:'SP',
            city:'São Paulo',
            neighborhood:'Bela Vista',
            street:'Avenida Paulista',
        })

        expect(org.id).toEqual(expect.any(String))
    })

    it('Should not be able to create a org with same email twice' , async () => {
        await createOrgUseCase.create({
            email:'contato@patinhasfelizes.com.br',
            password:'123456',
            name:'Patinhas Felizes',
            author_name:'Maria Silva',
            whatsapp:'11999887766',
            cep:'01310-100',
            state:'SP',
            city:'São Paulo',
            neighborhood:'Bela Vista',
            street:'Avenida Paulista',
        })

        await expect(() => 
            createOrgUseCase.create({
                email:'contato@patinhasfelizes.com.br',
                password:'123456',
                name:'Amigos de Quatro Patas',
                author_name:'João Santos',
                whatsapp: '21988776655',
                cep: '22041-080',
                state: 'RJ',
                city: 'Rio de Janeiro',
                neighborhood: 'Copacabana',
                street: 'Rua Barata Ribeiro'
            })
        ).rejects.toBeInstanceOf(OrgAlreadyExistsError)
    })

    it('Should hash org password upon creation' ,async () => {
        const { org } = await createOrgUseCase.create({
            email:'contato@patinhasfelizes.com.br',
            password:'123456',
            name:'Patinhas Felizes',
            author_name:'Maria Silva',
            whatsapp:'11999887766',
            cep:'01310-100',
            state:'SP',
            city:'São Paulo',
            neighborhood:'Bela Vista',
            street:'Avenida Paulista',
        })
        const passwordIsCorrectlyHashed = await compare('123456' , org.hash_password)
        expect(passwordIsCorrectlyHashed).toBe(true)
    })
})

