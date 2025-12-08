import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import request from 'supertest'
import { app } from '../../../app'
import { randomUUID } from 'node:crypto'
import { prisma } from '../../../lib/prisma'

describe('Show Pet Details (E2E)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('should show pet details by id', async () => {
        const orgEmail = `org-${randomUUID()}@example.com`

        // Criar org
        const orgResponse = await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Pet Org',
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

        // Criar pet diretamente no banco para ter controle do ID
        const pet = await prisma.pet.create({
            data: {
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
            }
        })

        // Buscar detalhes do pet
        const response = await request(app.server)
            .get(`/pets/${pet.id}`)

        expect(response.statusCode).toEqual(200)
        expect(response.body.pet).toEqual(
            expect.objectContaining({
                id: pet.id,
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
        )
    })

    it('should return 404 when pet does not exist', async () => {
        const nonExistentId = randomUUID()

        const response = await request(app.server)
            .get(`/pets/${nonExistentId}`)

        expect(response.statusCode).toEqual(404)
        expect(response.body.message).toBe('Resource not found.')
    })

    it('should return 400 for invalid pet id format', async () => {
        const response = await request(app.server)
            .get('/pets/invalid-uuid')

        expect(response.statusCode).toEqual(400)
    })

    it('should show pet with null description', async () => {
        const orgEmail = `org-${randomUUID()}@example.com`

        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Pet Org',
                author_name: 'Jane Doe',
                email: orgEmail,
                password: '123456',
                whatsapp: '11988888888',
                cep: '01310-100',
                state: 'SP',
                city: 'São Paulo',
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

        const org = await prisma.org.findUnique({
            where: { email: orgEmail }
        })

        const pet = await prisma.pet.create({
            data: {
                org_id: org!.id,
                name: 'Bob',
                description: null,
                age: 'young',
                size: 'small',
                energyLevel: 'high',
                independenceLevel: 'low',
                environment: 'small',
                type: 'cat',
                isAdopted: false
            }
        })

        const response = await request(app.server)
            .get(`/pets/${pet.id}`)

        expect(response.statusCode).toEqual(200)
        expect(response.body.pet.description).toBeNull()
        expect(response.body.pet.name).toBe('Bob')
    })

    it('should show pet adoption status', async () => {
        const orgEmail = `org-${randomUUID()}@example.com`

        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Pet Org',
                author_name: 'Test User',
                email: orgEmail,
                password: '123456',
                whatsapp: '11977777777',
                cep: '01310-100',
                state: 'SP',
                city: 'São Paulo',
                neighborhood: 'Centro',
                street: 'Rua Teste',
            })

        const org = await prisma.org.findUnique({
            where: { email: orgEmail }
        })

        const pet = await prisma.pet.create({
            data: {
                org_id: org!.id,
                name: 'Lucky',
                description: 'Pet adotado',
                age: 'adult',
                size: 'medium',
                energyLevel: 'medium',
                independenceLevel: 'medium',
                environment: 'medium',
                type: 'dog',
                isAdopted: true
            }
        })

        const response = await request(app.server)
            .get(`/pets/${pet.id}`)

        expect(response.statusCode).toEqual(200)
        expect(response.body.pet.isAdopted).toBe(true)
        expect(response.body.pet.name).toBe('Lucky')
    })

    it('should show complete pet information including org_id', async () => {
        const orgEmail = `org-${randomUUID()}@example.com`

        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Pet Org',
                author_name: 'Complete User',
                email: orgEmail,
                password: '123456',
                whatsapp: '11966666666',
                cep: '01310-100',
                state: 'SP',
                city: 'São Paulo',
                neighborhood: 'Centro',
                street: 'Rua Teste',
            })

        const org = await prisma.org.findUnique({
            where: { email: orgEmail }
        })

        const pet = await prisma.pet.create({
            data: {
                org_id: org!.id,
                name: 'Complete Pet',
                description: 'Testing complete data',
                age: 'old',
                size: 'big',
                energyLevel: 'low',
                independenceLevel: 'high',
                environment: 'large',
                type: 'dog',
                isAdopted: false
            }
        })

        const response = await request(app.server)
            .get(`/pets/${pet.id}`)

        expect(response.statusCode).toEqual(200)
        expect(response.body.pet.org_id).toBe(org!.id)
        expect(response.body.pet.id).toBe(pet.id)
        expect(response.body.pet.createdAt).toBeDefined()
        expect(response.body.pet.updatedAt).toBeDefined()
    })
})
