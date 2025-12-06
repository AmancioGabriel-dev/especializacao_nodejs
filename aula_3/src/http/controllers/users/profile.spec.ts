import { describe , expect, it } from "vitest";
import  request  from 'supertest'
import { setupE2ETestApp } from "@/utils/test-helpers.js";
import { createAndAuthenticateUse } from "@/utils/create-and-authenticate-user.js";

describe('Profile (e2e)' , () => {
    const { getApp } = setupE2ETestApp()

    it('It should be able to get user profile' , async () => {
        const app = getApp()

        const { token } = await createAndAuthenticateUse(app)

        const profileResponse = await request(app.server).get('/me').set('Authorization' , `Bearer ${token}`).send()

        expect(profileResponse.statusCode).toEqual(200)
        expect(profileResponse.body.user).toEqual(
            expect.objectContaining({
                email: expect.stringContaining('johndoe-')
            })
        )
    })
})