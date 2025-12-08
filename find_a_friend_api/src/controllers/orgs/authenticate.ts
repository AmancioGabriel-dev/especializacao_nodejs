import type { FastifyReply, FastifyRequest } from "fastify";
import z, { ZodError } from "zod";
import { makeAuthenticateUseCase } from "../../use-cases/factories/make-authenticate-use-case";
import { InvalidCredentialsError } from "../../use-cases/errors/invalid-credentials-error";

export async function authenticate(req: FastifyRequest , res: FastifyReply) {
    const bodySchema = z.object({
        email: z.string(),
        password: z.string().min(6)
    })

    try {
        const { email , password } = bodySchema.parse(req.body)

        const authenticateUseCase = makeAuthenticateUseCase()
        const { org } = await authenticateUseCase.execute({ email , password })
        const token = await res.jwtSign(
            {},
        {
            sign: {
                sub: org.id ,
            }
        })

        const refreshToken =  await res.jwtSign(
            {},
        {
            sign: {
                sub: org.id,
                expiresIn: '7d'
            }
        })

        return res.setCookie('refreshToken' , refreshToken , {
            path: '/',
            secure: true,
            sameSite: true,
            httpOnly: true
        }).status(200).send({ token })

    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).send({ message: 'Validation error', errors: error.format() })
        }

        if (error instanceof InvalidCredentialsError) {
            return res.status(401).send({ message: error.message })
        }
        throw error
    }
}