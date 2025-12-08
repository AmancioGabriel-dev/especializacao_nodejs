import type { FastifyReply, FastifyRequest } from "fastify";
import z, { ZodError } from "zod";
import { makeLisPetByCityUseCase } from "../../use-cases/factories/make-list-pet-by-city-use-case";

export async function listPets(req: FastifyRequest , res: FastifyReply) {
    const querySchema = z.object({
        city: z.string(),
        age: z.enum(['young' , 'adult' , 'old']).nullish(),
        size: z.enum(['small' , 'medium' , 'big']).nullish(),
        energyLevel: z.enum(['low' , 'medium' , 'high']).nullish(),
        independenceLevel: z.enum(['low' , 'medium' , 'high']).nullish(),
        environment: z.enum(['small' , 'medium' , 'large']).nullish(),
        type: z.enum(['dog' , 'cat']).nullish(),
    })

    try {
        const { city, age, size, energyLevel, independenceLevel, environment, type } = querySchema.parse(req.query)

        const listPetByCityUseCase = makeLisPetByCityUseCase()
        const { pets } = await listPetByCityUseCase.list({
            city,
            age,
            size,
            energyLevel,
            independenceLevel,
            environment,
            type
        })

        return res.status(200).send({ pets })

    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).send({ message: 'Validation error', errors: error.format() })
        }
        throw error
    }
}
