import { describe , it , expect } from "vitest"
import { setupE2ETestApp } from "@/utils/test-helpers.js"
import request from 'supertest'
import { createAndAuthenticateUse } from "@/utils/create-and-authenticate-user.js"
import { prisma } from "@/lib/prisma.js"

describe('CheckIn Validate (e2e)' , () => {
    const { getApp } = setupE2ETestApp()

    it('It should be able to create a CheckIn' , async () => {
        const app = getApp()
        const { token, userId } = await createAndAuthenticateUse(app, true)
        const user = await prisma.user.findUniqueOrThrow({ where: { id: userId } })
        const gym = await prisma.gym.create({         
            data: {
                title: 'JavaScript Gym',
                latitude: -2.4898633,
                longitude: -44.2640347,
            }
        })

        let checkIn = await prisma.checkIn.create({
            data: {
                gym_id: gym.id,
                user_id: user.id
            }
        })

        const response = await request(app.server)
          .patch(`/check-ins/${checkIn.id}/validate`)
          .set('Authorization' , `Bearer ${token}`)
          .send({
            latitude: -2.4898633,
            longitude: -44.2640347,
          })
        
        expect(response.statusCode).toEqual(204)
        checkIn = await prisma.checkIn.findFirstOrThrow({
            where: {
                id:checkIn.id
            }
        })

        expect(checkIn.validated_at).toEqual(expect.any(Date))
    })
})