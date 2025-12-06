import { describe , it , expect } from "vitest"
import { setupE2ETestApp } from "@/utils/test-helpers.js"
import request from 'supertest'
import { createAndAuthenticateUse } from "@/utils/create-and-authenticate-user.js"
import { prisma } from "@/lib/prisma.js"

describe('CheckIn History (e2e)' , () => {
    const { getApp } = setupE2ETestApp()

    it('It should be able to list the history of checkIns' , async () => {
        const app = getApp()
        const { token, userId } = await createAndAuthenticateUse(app)
        const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } })

        const gym = await prisma.gym.create({
            data: {
                title: `Gym ${Date.now()}`,
                latitude: -2.4898633,
                longitude: -44.2640347,
            }
        })

        // Create check-ins directly in the database with different dates
        await prisma.checkIn.createMany({
            data: [
                {
                    gym_id: gym.id,
                    user_id: user.id,
                    created_at: new Date('2024-01-01'),
                },
                {
                    gym_id: gym.id,
                    user_id: user.id,
                    created_at: new Date('2024-01-02'),
                }
            ]
        })

        const response = await request(app.server)
          .get(`/check-ins/history`)
          .set('Authorization' , `Bearer ${token}`)
          .send()

        expect(response.statusCode).toEqual(200)
        expect(response.body.checkIns).toHaveLength(2)
        expect(response.body.checkIns).toEqual([
            expect.objectContaining({
                gym_id: gym.id,
                user_id: user.id
            }),
            expect.objectContaining({
                gym_id: gym.id,
                user_id: user.id
            })
        ])
    })
})