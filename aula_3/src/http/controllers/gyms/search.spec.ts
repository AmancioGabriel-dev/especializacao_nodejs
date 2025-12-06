import { describe , it , expect } from "vitest"
import { setupE2ETestApp } from "@/utils/test-helpers.js"
import request from 'supertest'
import { createAndAuthenticateUse } from "@/utils/create-and-authenticate-user.js"

describe('Search Gyms (e2e)' , () => {
    const { getApp } = setupE2ETestApp()

    it('It should be able to search a gym' , async () => {
        const app = getApp()
        const { token } = await createAndAuthenticateUse(app, true)

        const uniqueId = Date.now()

        await request(app.server)
          .post('/gyms')
          .set('Authorization' , `Bearer ${token}`)
          .send({
            title: `JavaScript Gym ${uniqueId}`,
            description: null,
            phone: null,
            latitude: -2.4898633,
            longitude: -44.2640347,
        })
        await request(app.server)
          .post('/gyms')
          .set('Authorization' , `Bearer ${token}`)
          .send({
            title: `TypeScript Gym ${uniqueId}`,
            description: null,
            phone: null,
            latitude: -2.4898633,
            longitude: -44.2640347,
        })
        const response = await request(app.server)
         .get('/gyms/search')
         .query({
            q: `JavaScript Gym ${uniqueId}`
         })
         .set('Authorization' , `Bearer ${token}`)
         .send()

        expect(response.statusCode).toEqual(200)
        expect(response.body.gyms).toHaveLength(1)
        expect(response.body.gyms).toEqual([
            expect.objectContaining({
                title: `JavaScript Gym ${uniqueId}`
            })
        ])

    })
})