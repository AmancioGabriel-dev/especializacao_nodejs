import type { FastifyInstance } from "fastify";
import  request from "supertest";
import { prisma } from "@/lib/prisma.js";
import { hash } from "bcryptjs";

export async function createAndAuthenticateUse(app: FastifyInstance, isAdmin = false) {
    const email = `johndoe-${Date.now()}@email.com`

    await request(app.server).post('/users').send({
        name: 'John Doe',
        email,
        password: '123456',
    })

    // Update user role to ADMIN if requested
    if (isAdmin) {
        await prisma.user.update({
            where: { email },
            data: { role: 'ADMIN' }
        })
    }

    const authResponse = await request(app.server).post('/sessions').send({
        email,
        password: '123456',
    })

    const { token } = authResponse.body

    // Decode JWT to get user ID from the 'sub' claim
    const [, payload] = token.split('.')
    // JWT uses base64url encoding, which may need padding
    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
    const paddedBase64 = base64.padEnd(base64.length + (4 - base64.length % 4) % 4, '=')
    const decodedPayload = JSON.parse(Buffer.from(paddedBase64, 'base64').toString())
    const userId = decodedPayload.sub

    return { token, userId }
}