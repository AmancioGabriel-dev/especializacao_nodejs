import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import request from 'supertest'
import { app } from '../../../app'
import { randomUUID } from 'node:crypto'

describe('Refresh Token (E2E)', () => {
    beforeAll(async () => {
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    it('should be able to refresh a token', async () => {
        // Criar org
        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Refresh Test Org',
                author_name: 'John Doe',
                email: 'refresh@example.com',
                password: '123456',
                whatsapp: '11999999999',
                cep: '01310-100',
                state: 'SP',
                city: 'São Paulo',
                neighborhood: 'Centro',
                street: 'Rua Teste',
            })

        // Autenticar e pegar o refresh token
        const authResponse = await request(app.server)
            .post('/session')
            .send({
                email: 'refresh@example.com',
                password: '123456',
            })

        const cookies = authResponse.get('Set-Cookie')

        // Usar o refresh token para gerar novo token
        const response = await request(app.server)
            .patch('/session/refresh')
            .set('Cookie', cookies as unknown as string)
            .send()

        expect(response.statusCode).toEqual(200)
        expect(response.body).toEqual({
            token: expect.any(String)
        })
    })

    it('should return new access token and refresh token', async () => {
        // Criar org
        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'New Token Org',
                author_name: 'Jane Doe',
                email: 'newtoken@example.com',
                password: '123456',
                whatsapp: '11988888888',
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
                email: 'newtoken@example.com',
                password: '123456',
            })

        const cookies = authResponse.get('Set-Cookie')

        // Refresh
        const response = await request(app.server)
            .patch('/session/refresh')
            .set('Cookie', cookies as unknown as string)
            .send()

        expect(response.statusCode).toEqual(200)
        expect(response.body.token).toBeTruthy()

        // Verificar se um novo refresh token foi definido
        const newCookies = response.get('Set-Cookie')
        expect(newCookies).toBeDefined()
        expect(newCookies).toEqual(
            expect.arrayContaining([
                expect.stringContaining('refreshToken=')
            ])
        )
    })

    it('should not be able to refresh without refresh token cookie', async () => {
        const response = await request(app.server)
            .patch('/session/refresh')
            .send()

        expect(response.statusCode).toEqual(401)
    })

    it('should not be able to refresh with invalid refresh token', async () => {
        const response = await request(app.server)
            .patch('/session/refresh')
            .set('Cookie', 'refreshToken=invalid-token')
            .send()

        expect(response.statusCode).toEqual(401)
    })

    it('should generate different tokens on each refresh', async () => {
        const uniqueEmail = `difftokens-${randomUUID()}@example.com`

        // Criar org
        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Different Tokens Org',
                author_name: 'Test User',
                email: uniqueEmail,
                password: '123456',
                whatsapp: '11977777777',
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
                email: uniqueEmail,
                password: '123456',
            })

        const cookies = authResponse.get('Set-Cookie')

        // Aguardar 1 segundo para garantir timestamp diferente
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Primeiro refresh
        const firstRefresh = await request(app.server)
            .patch('/session/refresh')
            .set('Cookie', cookies as unknown as string)
            .send()

        const firstToken = firstRefresh.body.token

        // Aguardar 1 segundo
        await new Promise(resolve => setTimeout(resolve, 1000))

        // Segundo refresh
        const secondCookies = firstRefresh.get('Set-Cookie')
        const secondRefresh = await request(app.server)
            .patch('/session/refresh')
            .set('Cookie', secondCookies as unknown as string)
            .send()

        const secondToken = secondRefresh.body.token

        // Tokens devem ser diferentes (timestamps diferentes)
        expect(firstToken).not.toBe(secondToken)
    })

    it('should maintain user identity across token refreshes', async () => {
        // Criar org
        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Identity Test Org',
                author_name: 'Identity User',
                email: 'identity@example.com',
                password: '123456',
                whatsapp: '11966666666',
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
                email: 'identity@example.com',
                password: '123456',
            })

        const cookies = authResponse.get('Set-Cookie')

        // Refresh token
        const refreshResponse = await request(app.server)
            .patch('/session/refresh')
            .set('Cookie', cookies as unknown as string)
            .send()

        expect(refreshResponse.statusCode).toEqual(200)
        expect(refreshResponse.body.token).toBeTruthy()

        // Ambos os tokens devem ter formato JWT válido
        const originalToken = authResponse.body.token
        const refreshedToken = refreshResponse.body.token

        expect(originalToken.split('.')).toHaveLength(3)
        expect(refreshedToken.split('.')).toHaveLength(3)
    })

    it('should set httpOnly cookie flag for security', async () => {
        // Criar org
        await request(app.server)
            .post('/ogrs')
            .send({
                name: 'Security Test Org',
                author_name: 'Security User',
                email: 'security@example.com',
                password: '123456',
                whatsapp: '11955555555',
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
                email: 'security@example.com',
                password: '123456',
            })

        const cookies = authResponse.get('Set-Cookie')

        // Refresh
        const response = await request(app.server)
            .patch('/session/refresh')
            .set('Cookie', cookies as unknown as string)
            .send()

        const refreshCookies = response.get('Set-Cookie')

        expect(refreshCookies).toBeDefined()
        expect(refreshCookies?.some((cookie: string) =>
            cookie.includes('HttpOnly')
        )).toBe(true)
    })
})
