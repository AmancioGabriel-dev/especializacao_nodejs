import { describe , it , expect } from "vitest"
import request from 'supertest'
import { createAndAuthenticateUse } from "@/utils/create-and-authenticate-user.js"
import { setupE2ETestApp } from "@/utils/test-helpers.js"

describe('Search Nearby Gyms (e2e)' , () => {
    const { getApp } = setupE2ETestApp()

    it('It should be able to list nearby gym' , async () => {
        const app = getApp()
        const { token } = await createAndAuthenticateUse(app, true)

        await request(app.server)
          .post('/gyms')
          .set('Authorization' , `Bearer ${token}`)
          .send({
            title: `Near Gym ${Date.now()}`,
            description: null,
            phone: null,
            latitude: -2.4890164,
            longitude: -44.2502591,
        })
        await request(app.server)
          .post('/gyms')
          .set('Authorization' , `Bearer ${token}`)
          .send({
            title: `Far Gym ${Date.now() + 1}`,
            description: null,
            phone: null,
            latitude: -2.5485843,
            longitude: -44.3276462,
        })
        const response = await request(app.server)
         .get('/gyms/nearby')
         .query({
            latitude: -2.4890164,
            longitude: -44.2502591
         })
         .set('Authorization' , `Bearer ${token}`)
         .send()
        
        expect(response.statusCode).toEqual(200)
        expect(response.body.gyms).toHaveLength(1)
        expect(response.body.gyms).toEqual([
            expect.objectContaining({
                title: expect.stringContaining('Near Gym')
            })
        ])

    })
})