import type { FastifyReply, FastifyRequest } from "fastify";
import z, { ZodError } from "zod";
import { makeCreateOrgUseCase } from "../../use-cases/factories/make-create-org-use-case";
import { OrgAlreadyExistsError } from "../../use-cases/errors/org-already-exists-error";

export async function createOrg(req: FastifyRequest , res: FastifyReply) {
    const bodySchema = z.object({
        name: z.string(),
        author_name: z.string(),
        email: z.string().email(),
        password: z.string(),
        whatsapp: z.string(),
        cep: z.string(),
        state: z.string(),
        city: z.string(),
        neighborhood: z.string(),
        street: z.string()
    })

    try {
        const { name , author_name , email ,
        password , whatsapp , cep , state ,
        city , neighborhood , street } = bodySchema.parse(req.body)

        const createOrgUseCase = makeCreateOrgUseCase()

        await createOrgUseCase.create({
            name,
            author_name,
            email,
            password,
            whatsapp,
            cep,
            state,
            city,
            neighborhood,
            street
        })

        return res.status(201).send()

    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).send({ message: 'Validation error', errors: error.format() })
        }

        if (error instanceof OrgAlreadyExistsError) {
            return res.status(409).send({ message: error.message })
        }

        throw error
    }
}
