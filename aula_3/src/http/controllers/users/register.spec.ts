import { describe , expect, it } from "vitest";
import  request  from 'supertest'
import { setupE2ETestApp } from "@/utils/test-helpers.js";

describe('Register (e2e)' , () => {
    const { getApp } = setupE2ETestApp()

    it('It should be able to register' , async () => {
        const app = getApp()
        const response = await request(app.server).post('/users').send({
            name: 'John Doe',
            email: `johndoe-${Date.now()}@email.com`,
            password: '123456',
        })
        expect(response.statusCode).toEqual(201)
    })
})