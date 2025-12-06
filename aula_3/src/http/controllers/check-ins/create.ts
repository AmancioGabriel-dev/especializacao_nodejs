import { makeCheckInUseCase } from "@/use-cases/factories/make-check-in-use-case.js";
import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";

export async function create(req: FastifyRequest , res: FastifyReply) {
    const paramsSchema = z.object({
        gymId: z.string().uuid()
    })
    const bodySchema = z.object({
        latitude: z.number().refine((value) => {
            return Math.abs(value) <= 90
        }),
        longitude: z.number().refine((value) => {
            return Math.abs(value) <= 180
        })
    })
    const { latitude , longitude } = bodySchema.parse(req.body)   
    const { gymId } = paramsSchema.parse(req.params)
    const checkInUseCase = makeCheckInUseCase()

    await checkInUseCase.execute({
        gymId,
        userId: req.user.sub ,
        userLatitude: latitude,
        userLongitude: longitude,
    })
    return res.status(201).send()
}