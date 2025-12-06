import { makeFetchNearByGymsUseCase } from "@/use-cases/factories/make-fetch-near-by-gyms-use-case.js";
import type { FastifyReply, FastifyRequest } from "fastify";
import z from "zod";

export async function nearby(req: FastifyRequest , res: FastifyReply) {
    const querySchema = z.object({
        latitude: z.coerce.number().refine((value) => {
            return Math.abs(value) <= 90
        }),
        longitude: z.coerce.number().refine((value) => {
            return Math.abs(value) <= 180
        })
    })

    const { latitude , longitude } = querySchema.parse(req.query)
    const nearbyGymUseCase = makeFetchNearByGymsUseCase()
    const { gyms } = await nearbyGymUseCase.execute({
        userLatitude: latitude,
        userLongitude: longitude
    })

    return res.status(200).send({
        gyms
    })
}