import { makeFetchCheckMembersCheckInsHistoryUseCase } from "@/use-cases/factories/make-fetch-check-members-check-ins-history-use-case.js";
import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";

export async function history(req: FastifyRequest , res: FastifyReply) {
    const querySchema = z.object({
        page: z.coerce.number().min(1).default(1)
    })

    const { page } = querySchema.parse(req.query)
    const fetchCheckMembersCheckInsHistoryUseCase = makeFetchCheckMembersCheckInsHistoryUseCase()
    const { checkIns } = await fetchCheckMembersCheckInsHistoryUseCase.execute({
        userId: req.user.sub,
        page
    })

    return res.status(200).send({
        checkIns
    })
}