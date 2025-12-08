import { beforeEach, describe, expect, it } from 'vitest'
import { InMemoryOrgRepository } from '../../repositories/in-memory/in-memory-org-repository'
import { AuthenticateUseCase } from '../authenticate'
import { CreateOrgUseCase } from '../create-org'

let orgRepository: InMemoryOrgRepository
let createOrgUseCase: CreateOrgUseCase
let authenticateUseCase: AuthenticateUseCase

describe('Authenticate Unit Test' , () => {
    beforeEach(() => {
        orgRepository = new InMemoryOrgRepository()
        createOrgUseCase = new CreateOrgUseCase(orgRepository)
        authenticateUseCase = new AuthenticateUseCase(orgRepository)
    })

    it('Should be able to authenticate a org' , async () => {
        await createOrgUseCase.create({
            email:'contato@patinhasfelizes.com.br',
            password: '123456',
            name:'Patinhas Felizes',
            author_name:'Maria Silva',
            whatsapp:'11999887766',
            cep:'01310-100',
            state:'SP',
            city:'São Paulo',
            neighborhood:'Bela Vista',
            street:'Avenida Paulista',
        })


        const { org } = await authenticateUseCase.execute({
            email: 'contato@patinhasfelizes.com.br',
            password: '123456',
        })

        expect(org.id).toEqual(expect.any(String))
    })
})

