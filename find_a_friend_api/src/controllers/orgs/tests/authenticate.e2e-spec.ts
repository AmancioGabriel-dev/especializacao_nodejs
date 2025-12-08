import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import request from 'supertest'
import { app } from '../../../app'

describe('Authenticate (E2E)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('should be able to authenticate', async () => {
        // Primeiro, criar uma org
        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Test Org',
                author_name: 'John Doe',
                email: 'auth-test@example.com',
                password: '123456',
                whatsapp: '11999999999',
                cep: '01310-100',
                state: 'SP',
                city: 'São Paulo',
                neighborhood: 'Centro',
                street: 'Rua Teste',
            })

        // Depois, autenticar
        const response = await request(app.server)
            .post('/session')
            .send({
                email: 'auth-test@example.com',
                password: '123456',
            })

        expect(response.statusCode).toEqual(200)
        expect(response.body).toEqual({
            token: expect.any(String)
        })
    })

    it('should return JWT token and refresh token cookie', async () => {
        // Criar org
        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Token Test Org',
                author_name: 'Jane Doe',
                email: 'token-test@example.com',
                password: '123456',
                whatsapp: '11988888888',
                cep: '01310-100',
                state: 'SP',
                city: 'São Paulo',
                neighborhood: 'Centro',
                street: 'Rua Teste',
            })

        const response = await request(app.server)
            .post('/session')
            .send({
                email: 'token-test@example.com',
                password: '123456',
            })

        expect(response.statusCode).toEqual(200)
        expect(response.body.token).toEqual(expect.any(String))

        // Verificar se o cookie refreshToken foi definido
        const cookies = response.get('Set-Cookie')
        expect(cookies).toBeDefined()
        expect(cookies).toEqual(
            expect.arrayContaining([
                expect.stringContaining('refreshToken=')
            ])
        )
    })

    it('should not be able to authenticate with wrong email', async () => {
        const response = await request(app.server)
            .post('/session')
            .send({
                email: 'wrong@example.com',
                password: '123456',
            })

        expect(response.statusCode).toEqual(401)
    })

    it('should not be able to authenticate with wrong password', async () => {
        // Criar org
        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Wrong Password Org',
                author_name: 'Test User',
                email: 'wrongpass@example.com',
                password: '123456',
                whatsapp: '11977777777',
                cep: '01310-100',
                state: 'SP',
                city: 'São Paulo',
                neighborhood: 'Centro',
                street: 'Rua Teste',
            })

        const response = await request(app.server)
            .post('/session')
            .send({
                email: 'wrongpass@example.com',
                password: 'wrong-password',
            })

        expect(response.statusCode).toEqual(401)
    })

    it('should not authenticate with password less than 6 characters', async () => {
        const response = await request(app.server)
            .post('/session')
            .send({
                email: 'test@example.com',
                password: '12345', // Menos de 6 caracteres
            })

        expect(response.statusCode).toEqual(400)
    })

    it('should not authenticate without required fields', async () => {
        const response = await request(app.server)
            .post('/session')
            .send({
                email: 'test@example.com',
                // Faltando password
            })

        expect(response.statusCode).toEqual(400)
    })

    it('should authenticate with correct credentials and return valid token', async () => {
        // Criar org
        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Valid Token Org',
                author_name: 'Valid User',
                email: 'validtoken@example.com',
                password: 'securepass123',
                whatsapp: '11966666666',
                cep: '01310-100',
                state: 'SP',
                city: 'São Paulo',
                neighborhood: 'Centro',
                street: 'Rua Teste',
            })

        const response = await request(app.server)
            .post('/session')
            .send({
                email: 'validtoken@example.com',
                password: 'securepass123',
            })

        expect(response.statusCode).toEqual(200)
        expect(response.body.token).toBeTruthy()
        expect(typeof response.body.token).toBe('string')
        expect(response.body.token.split('.')).toHaveLength(3) // JWT format: header.payload.signature
    })
})
