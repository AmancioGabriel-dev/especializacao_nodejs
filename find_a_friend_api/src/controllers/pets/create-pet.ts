import type { FastifyReply, FastifyRequest } from "fastify";
import z, { ZodError } from "zod";
import { makeCreatePetUseCase } from "../../use-cases/factories/make-create-pet-use-case";

export async function createPet(req: FastifyRequest , res: FastifyReply) {
    const bodySchema = z.object({
        org_id: z.string(),
        name: z.string(),
        description: z.string().nullable(),
        age: z.enum(['young' , 'adult' , 'old']),
        size: z.enum(['small' , 'medium' , 'big']),
        energyLevel: z.enum(['low' , 'medium' , 'high']),
        independenceLevel: z.enum(['low' , 'medium' , 'high']),
        environment: z.enum(['small' , 'medium' , 'large']),
        type: z.enum(['dog' , 'cat']),
        isAdopted: z.boolean().optional()
    })

    try {
        const { org_id , name , description , age , size , energyLevel , independenceLevel , environment , type , isAdopted} = bodySchema.parse(req.body)

        const createPetUseCase = makeCreatePetUseCase()
        await createPetUseCase.create({
            org_id,
            name,
            description,
            age,
            size,
            energyLevel,
            independenceLevel,
            environment,
            type,
            isAdopted: isAdopted ?? false
        })

        return res.status(201).send()

    } catch (error) {
        if (error instanceof ZodError) {
            return res.status(400).send({ message: 'Validation error', errors: error.format() })
        }
        throw error
    }
}
