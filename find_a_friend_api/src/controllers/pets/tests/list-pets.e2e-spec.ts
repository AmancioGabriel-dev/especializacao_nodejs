import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import request from 'supertest'
import { app } from '../../../app'
import { randomUUID } from 'node:crypto'
import { prisma } from '../../../lib/prisma'

describe('List Pets (E2E)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('should list all pets from a city', async () => {
        const orgEmail = `org-${randomUUID()}@example.com`

        // Criar org
        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Pet Org SP',
                author_name: 'John Doe',
                email: orgEmail,
                password: '123456',
                whatsapp: '11999999999',
                cep: '01310-100',
                state: 'SP',
                city: 'São Paulo',
                neighborhood: 'Centro',
                street: 'Rua Teste',
            })

        // Autenticar
        const authResponse = await request(app.server)
            .post('/session')
            .send({
                email: orgEmail,
                password: '123456',
            })

        const { token } = authResponse.body

        // Buscar a org criada para pegar o ID real
        const org = await prisma.org.findUnique({
            where: { email: orgEmail }
        })

        // Criar pets
        await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                org_id: org!.id,
                name: 'Rex',
                description: 'Cachorro amigável',
                age: 'adult',
                size: 'medium',
                energyLevel: 'high',
                independenceLevel: 'medium',
                environment: 'medium',
                type: 'dog',
                isAdopted: false
            })

        await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                org_id: org!.id,
                name: 'Miau',
                description: 'Gato tranquilo',
                age: 'young',
                size: 'small',
                energyLevel: 'low',
                independenceLevel: 'high',
                environment: 'small',
                type: 'cat',
                isAdopted: false
            })

        // Listar pets
        const response = await request(app.server)
            .get('/pets')
            .query({ city: 'São Paulo' })

        expect(response.statusCode).toEqual(200)
        expect(response.body.pets).toBeInstanceOf(Array)
        expect(response.body.pets.length).toBeGreaterThanOrEqual(2)
    })

    it('should filter pets by age', async () => {
        const orgEmail = `org-${randomUUID()}@example.com`

        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Pet Org',
                author_name: 'Jane Doe',
                email: orgEmail,
                password: '123456',
                whatsapp: '11988888888',
                cep: '22041-080',
                state: 'RJ',
                city: 'Rio de Janeiro',
                neighborhood: 'Copacabana',
                street: 'Rua Teste',
            })

        const authResponse = await request(app.server)
            .post('/session')
            .send({
                email: orgEmail,
                password: '123456',
            })

        const { token } = authResponse.body

        // Buscar a org criada para pegar o ID real
        const org = await prisma.org.findUnique({
            where: { email: orgEmail }
        })

        // Criar pet jovem
        await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                org_id: org!.id,
                name: 'Young Dog',
                description: null,
                age: 'young',
                size: 'small',
                energyLevel: 'high',
                independenceLevel: 'low',
                environment: 'small',
                type: 'dog',
            })

        // Criar pet adulto
        await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                org_id: org!.id,
                name: 'Adult Dog',
                description: null,
                age: 'adult',
                size: 'medium',
                energyLevel: 'medium',
                independenceLevel: 'medium',
                environment: 'medium',
                type: 'dog',
            })

        // Filtrar por jovens
        const response = await request(app.server)
            .get('/pets')
            .query({ city: 'Rio de Janeiro', age: 'young' })

        expect(response.statusCode).toEqual(200)
        expect(response.body.pets).toBeInstanceOf(Array)
        if (response.body.pets) {
            expect(response.body.pets.every((pet: any) => pet.age === 'young')).toBe(true)
        }
    })

    it('should filter pets by type', async () => {
        const orgEmail = `org-${randomUUID()}@example.com`

        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Pet Org',
                author_name: 'Test User',
                email: orgEmail,
                password: '123456',
                whatsapp: '11977777777',
                cep: '30130-100',
                state: 'MG',
                city: 'Belo Horizonte',
                neighborhood: 'Centro',
                street: 'Rua Teste',
            })

        const authResponse = await request(app.server)
            .post('/session')
            .send({
                email: orgEmail,
                password: '123456',
            })

        const { token } = authResponse.body

        // Buscar a org criada para pegar o ID real
        const org = await prisma.org.findUnique({
            where: { email: orgEmail }
        })

        // Criar cachorro
        await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                org_id: org!.id,
                name: 'Dog 1',
                description: null,
                age: 'adult',
                size: 'medium',
                energyLevel: 'medium',
                independenceLevel: 'medium',
                environment: 'medium',
                type: 'dog',
            })

        // Criar gato
        await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                org_id: org!.id,
                name: 'Cat 1',
                description: null,
                age: 'adult',
                size: 'small',
                energyLevel: 'low',
                independenceLevel: 'high',
                environment: 'small',
                type: 'cat',
            })

        // Filtrar por gatos
        const response = await request(app.server)
            .get('/pets')
            .query({ city: 'Belo Horizonte', type: 'cat' })

        expect(response.statusCode).toEqual(200)
        expect(response.body.pets).toBeInstanceOf(Array)
        if (response.body.pets) {
            expect(response.body.pets.every((pet: any) => pet.type === 'cat')).toBe(true)
        }
    })

    it('should filter pets by multiple criteria', async () => {
        const orgEmail = `org-${randomUUID()}@example.com`

        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Pet Org',
                author_name: 'Test User',
                email: orgEmail,
                password: '123456',
                whatsapp: '11966666666',
                cep: '80010-000',
                state: 'PR',
                city: 'Curitiba',
                neighborhood: 'Centro',
                street: 'Rua Teste',
            })

        const authResponse = await request(app.server)
            .post('/session')
            .send({
                email: orgEmail,
                password: '123456',
            })

        const { token } = authResponse.body

        // Buscar a org criada para pegar o ID real
        const org = await prisma.org.findUnique({
            where: { email: orgEmail }
        })

        // Criar pet que corresponde aos critérios
        await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                org_id: org!.id,
                name: 'Perfect Match',
                description: null,
                age: 'young',
                size: 'small',
                energyLevel: 'high',
                independenceLevel: 'low',
                environment: 'small',
                type: 'dog',
            })

        // Criar pet que não corresponde
        await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                org_id: org!.id,
                name: 'Wrong Match',
                description: null,
                age: 'adult',
                size: 'big',
                energyLevel: 'low',
                independenceLevel: 'high',
                environment: 'large',
                type: 'cat',
            })

        // Filtrar com múltiplos critérios
        const response = await request(app.server)
            .get('/pets')
            .query({
                city: 'Curitiba',
                age: 'young',
                size: 'small',
                type: 'dog',
                energyLevel: 'high'
            })

        expect(response.statusCode).toEqual(200)
        expect(response.body.pets).toBeInstanceOf(Array)
        if (response.body.pets) {
            expect(response.body.pets.every((pet: any) =>
                pet.age === 'young' &&
                pet.size === 'small' &&
                pet.type === 'dog' &&
                pet.energyLevel === 'high'
            )).toBe(true)
        }
    })

    it('should return null when city has no orgs', async () => {
        const response = await request(app.server)
            .get('/pets')
            .query({ city: 'Cidade Inexistente' })

        expect(response.statusCode).toEqual(200)
        expect(response.body.pets).toBeNull()
    })

    it('should return error with invalid query parameters', async () => {
        const response = await request(app.server)
            .get('/pets')
            .query({ city: 'São Paulo', age: 'invalid-age' })

        expect(response.statusCode).toEqual(400)
    })
})
