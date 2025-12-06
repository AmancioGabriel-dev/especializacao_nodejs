import { describe , expect, it } from "vitest";
import  request  from 'supertest'
import { setupE2ETestApp } from "@/utils/test-helpers.js";

describe('Refresh Token (e2e)' , () => {
    const { getApp } = setupE2ETestApp()

    it('It should be able to authenticate user' , async () => {
        const app = getApp()
        await request(app.server).post('/users').send({
            name: 'John Doe',
            email: 'johndoe@email.com',
            password: '123456',
        })

        const authResponse = await request(app.server).post('/sessions').send({
            email: 'johndoe@email.com',
            password: '123456',
        })
        const cookies = authResponse.get('Set-Cookie')
        const response = await request(app.server).patch('/token/refresh').set('Cookie' , cookies).send()

        expect(response.statusCode).toEqual(200)
        expect(response.body).toEqual({
            token: expect.any(String)
        })
        expect(response.get('Set-Cookie')).toEqual([
            expect.stringContaining('refreshToken=')
        ])
    })
})