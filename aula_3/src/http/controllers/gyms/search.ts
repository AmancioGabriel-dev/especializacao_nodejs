import { makeSearchGymUseCase } from "@/use-cases/factories/make-search-gyms-use-case.js";
import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";

export async function search(req: FastifyRequest , res: FastifyReply) {
    const querySchema = z.object({
        q: z.string(),
        page: z.coerce.number().min(1).default(1)
    })

    const { q , page } = querySchema.parse(req.query)
    const searchGymsUseCase = makeSearchGymUseCase()
    const { gyms } = await searchGymsUseCase.execute({
        query: q,
        page
    })

    return res.status(200).send({
        gyms
    })
}