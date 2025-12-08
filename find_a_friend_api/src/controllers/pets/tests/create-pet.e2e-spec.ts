import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import request from 'supertest'
import { app } from '../../../app'
import { randomUUID } from 'node:crypto'
import { prisma } from '../../../lib/prisma'

describe('Create Pet (E2E)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('should be able to create a new pet', async () => {
        // Primeiro criar uma org
        const orgEmail = `org-${randomUUID()}@example.com`
        await request(app.server)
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

        // Buscar org criada
        const org = await prisma.org.findUnique({
            where: { email: orgEmail }
        })

        // Autenticar
        const authResponse = await request(app.server)
            .post('/session')
            .send({
                email: orgEmail,
                password: '123456',
            })

        const { token } = authResponse.body

        // Criar pet
        const response = await request(app.server)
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

        expect(response.statusCode).toEqual(201)
    })

    it('should not be able to create a pet without authentication', async () => {
        const response = await request(app.server)
            .post('/pets')
            .send({
                org_id: randomUUID(),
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

        expect(response.statusCode).toEqual(401)
    })

    it('should not create pet with invalid data', async () => {
        const orgEmail = `org-${randomUUID()}@example.com`
        await request(app.server)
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

        const authResponse = await request(app.server)
            .post('/session')
            .send({
                email: orgEmail,
                password: '123456',
            })

        const { token } = authResponse.body

        const response = await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                org_id: randomUUID(),
                name: 'Rex',
                // Faltando campos obrigatórios
            })

        expect(response.statusCode).toEqual(400)
    })

    it('should create pet with null description', async () => {
        const orgEmail = `org-${randomUUID()}@example.com`
        await request(app.server)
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

        const org = await prisma.org.findUnique({
            where: { email: orgEmail }
        })

        const authResponse = await request(app.server)
            .post('/session')
            .send({
                email: orgEmail,
                password: '123456',
            })

        const { token } = authResponse.body

        const response = await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                org_id: org!.id,
                name: 'Bob',
                description: null,
                age: 'young',
                size: 'small',
                energyLevel: 'high',
                independenceLevel: 'low',
                environment: 'small',
                type: 'cat',
            })

        expect(response.statusCode).toEqual(201)
    })

    it('should create pet with isAdopted default to false', async () => {
        const orgEmail = `org-${randomUUID()}@example.com`
        await request(app.server)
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

        const org = await prisma.org.findUnique({
            where: { email: orgEmail }
        })

        const authResponse = await request(app.server)
            .post('/session')
            .send({
                email: orgEmail,
                password: '123456',
            })

        const { token } = authResponse.body

        const response = await request(app.server)
            .post('/pets')
            .set('Authorization', `Bearer ${token}`)
            .send({
                org_id: org!.id,
                name: 'Lucky',
                description: 'Gato sortudo',
                age: 'young',
                size: 'small',
                energyLevel: 'medium',
                independenceLevel: 'high',
                environment: 'small',
                type: 'cat',
                // isAdopted não enviado
            })

        expect(response.statusCode).toEqual(201)
    })
})
