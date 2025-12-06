import { makeValidateCheckInUseCase } from "@/use-cases/factories/make-validate-check-ins-use-case.js";
import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";

export async function validate(req: FastifyRequest , res: FastifyReply) {
    const paramsSchema = z.object({
        checkInId: z.string().uuid()
    })

    const { checkInId } = paramsSchema.parse(req.params)

    const validateCheckInUseCase = makeValidateCheckInUseCase()

    await validateCheckInUseCase.execute({
        checkInId
    })
    return res.status(204).send()
}