import { describe , it , expect } from "vitest"
import { setupE2ETestApp } from "@/utils/test-helpers.js"
import request from 'supertest'
import { createAndAuthenticateUse } from "@/utils/create-and-authenticate-user.js"
import { prisma } from "@/lib/prisma.js"

describe('Create CheckIn (e2e)' , () => {
    const { getApp } = setupE2ETestApp()

    it('It should be able to create a CheckIn' , async () => {
        const app = getApp()
        const { token } = await createAndAuthenticateUse(app)

        const gym = await prisma.gym.create({
            data: {
                title: `Gym ${Date.now()}`,
                latitude: -2.4898633,
                longitude: -44.2640347,
            }
        })

        const response = await request(app.server)
          .post(`/gyms/${gym.id}/check-ins`)
          .set('Authorization' , `Bearer ${token}`)
          .send({
            latitude: -2.4898633,
            longitude: -44.2640347,
          })
        
        expect(response.statusCode).toEqual(201)
    })
})