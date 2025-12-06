import { makeGetUserMetricsUseCase } from "@/use-cases/factories/make-get-user-metrics-use-case.js";
import type { FastifyReply, FastifyRequest } from "fastify";

export async function metrics(req: FastifyRequest , res: FastifyReply) {


    const getUserMetricsUseCase = makeGetUserMetricsUseCase()
    const { checkInsCount } = await getUserMetricsUseCase.execute({
        user_id: req.user.sub,
    })

    return res.status(200).send({
        checkInsCount
    })
}