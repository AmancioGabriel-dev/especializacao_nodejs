import { describe , it , expect } from "vitest"
import { setupE2ETestApp } from "@/utils/test-helpers.js"
import request from 'supertest'
import { createAndAuthenticateUse } from "@/utils/create-and-authenticate-user.js"

describe('Create Gym (e2e)' , () => {
    const { getApp } = setupE2ETestApp()

    it('It should be able to create a gym' , async () => {
        const app = getApp()

        const { token } = await createAndAuthenticateUse(app, true)
        const response = await request(app.server)
          .post('/gyms')
          .set('Authorization' , `Bearer ${token}`)
          .send({
            title: `JavaScript Gym ${Date.now()}`,
            description: null,
            phone: null,
            latitude: -2.4898633,
            longitude: -44.2640347,
          })
        
        expect(response.statusCode).toEqual(201)
    })
})