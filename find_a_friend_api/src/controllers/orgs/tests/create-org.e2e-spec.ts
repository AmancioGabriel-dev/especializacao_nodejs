import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import request from 'supertest'
import { app } from '../../../app'
import { randomUUID } from 'node:crypto'

describe('Create Org (E2E)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('should be able to create a new org', async () => {
        const response = await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Patinhas Felizes',
                author_name: 'Maria Silva',
                email: `contato-${randomUUID()}@patinhasfelizes.com.br`,
                password: '123456',
                whatsapp: '11999887766',
                cep: '01310-100',
                state: 'SP',
                city: 'São Paulo',
                neighborhood: 'Bela Vista',
                street: 'Avenida Paulista',
            })

        expect(response.statusCode).toEqual(201)
    })

    it('should not be able to create an org with same email twice', async () => {
        const uniqueEmail = `duplicate-${randomUUID()}@example.com`

        const orgData = {
            name: 'Amigos dos Pets',
            author_name: 'João Santos',
            email: uniqueEmail,
            password: '123456',
            whatsapp: '11988776655',
            cep: '01310-200',
            state: 'SP',
            city: 'São Paulo',
            neighborhood: 'Jardins',
            street: 'Rua Augusta',
        }

        // Primeira criação - deve funcionar
        await request(app.server)
            .post('/ogrs')
            .send(orgData)

        // Segunda criação com mesmo email - deve falhar
        const response = await request(app.server)
            .post('/ogrs')
            .send(orgData)

        expect(response.statusCode).toEqual(409)
        expect(response.body).toEqual({
            message: expect.any(String)
        })
    })

    it('should not be able to create an org with invalid email', async () => {
        const response = await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Test Org',
                author_name: 'Test Author',
                email: 'invalid-email',
                password: '123456',
                whatsapp: '11999999999',
                cep: '01310-100',
                state: 'SP',
                city: 'São Paulo',
                neighborhood: 'Centro',
                street: 'Rua Teste',
            })

        expect(response.statusCode).toEqual(400)
    })

    it('should not be able to create an org without required fields', async () => {
        const response = await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Test Org',
                email: 'test@example.com',
                // Faltando campos obrigatórios
            })

        expect(response.statusCode).toEqual(400)
    })

    it('should create org with all valid data', async () => {
        const response = await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Complete Org',
                author_name: 'Complete Author',
                email: `complete-${randomUUID()}@example.com`,
                password: 'securepassword123',
                whatsapp: '21987654321',
                cep: '22041-080',
                state: 'RJ',
                city: 'Rio de Janeiro',
                neighborhood: 'Copacabana',
                street: 'Rua Barata Ribeiro',
            })

        expect(response.statusCode).toEqual(201)
    })
})
