import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from 'zod';
import { InvalidCredentials } from "@/use-cases/errors/invalid-credentials.js";
import { makeAuthenticateUseCase } from "@/use-cases/factories/make-authenticate-use-case.js";

export async function authenticate(req: FastifyRequest, res: FastifyReply) {
    const bodySchema = z.object({
        email: z.string().email(),
        password: z.string().min(6)
    })

    const { email, password } = bodySchema.parse(req.body)

    try {
        const authenticateUseCase = makeAuthenticateUseCase()

        const { user } = await authenticateUseCase.execute({  email , password })
        const token = await res.jwtSign(
            {
                role: user.role,
            },
        {
            sign: {
                sub: user.id,
            }
        })
        const refreshToken = await res.jwtSign(
            {
                role: user.role,
            },
        {
            sign: {
                sub: user.id,
                expiresIn: '7d'
            }
        })
        return res
          .setCookie('refreshToken' , refreshToken , {
            path: '/',
            secure: true,
            sameSite: true,
            httpOnly: true,
          })
          .status(200).send({ token })
    } catch (error) {
        if (error instanceof InvalidCredentials) {
            return res.status(409).send({ message: error.message })
        }
        throw error

    }
}