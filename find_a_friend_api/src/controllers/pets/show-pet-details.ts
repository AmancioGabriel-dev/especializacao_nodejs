import type { FastifyReply, FastifyRequest } from "fastify";
import z, { ZodError } from "zod";
import { makeShowPetDetailsUseCase } from "../../use-cases/factories/make-show-pet-details-use-case";
import { ResourceNotFoundError } from "../../use-cases/errors/resource-not-found-error";

export async function showPetDetails(req: FastifyRequest , res: FastifyReply) {
    const paramsSchema = z.object({
        petId: z.string().uuid()
    })

    try {
        const { petId } = paramsSchema.parse(req.params)

        const showPetDetailsUseCase = makeShowPetDetailsUseCase()
        const { pet } = await showPetDetailsUseCase.show({ petId })

        return res.status(200).send({ pet })

    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).send({ message: 'Validation error', errors: error.format() })
        }

        if (error instanceof ResourceNotFoundError) {
            return res.status(404).send({ message: error.message })
        }

        throw error
    }
}
