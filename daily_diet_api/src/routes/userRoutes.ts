import type { FastifyInstance } from "fastify";
import { z } from 'zod'
import { database } from "../database.js";
import { randomUUID } from "node:crypto";
import { checkSessionId } from "../middlewares/check-session-id.js";

export async function userRoutes(app: FastifyInstance) {
    app.post('/' , async (req , res) => {
        const bodySchema = z.object({
            name: z.string(),
            email: z.string()
        })

        const { name , email } = bodySchema.parse(req.body)

        let sessionId = req.cookies.sessionId
        if (!sessionId) {
            sessionId = randomUUID()
            res.cookie('sessionId' , sessionId , {
                path: '/',
                maxAge: 60 * 60 * 24 * 7
            })
        }
  
        await database('users').insert({
            id:randomUUID(),
            sessionId,
            name,
            email
        })

        return res.status(201).send({ message: 'User has been created' })
    })

    app.get('/metrics' , { preHandler: [checkSessionId] } , async (req , res) => {
        const user_id = req.user.id

        const meals = await database('meals')
            .select()
            .where('user_id', user_id)
            .orderBy('meal_time', 'asc')

        const totalMeals = meals.length
        const totalInDiet = meals.filter(meal => meal.in_diet).length
        const totalOutOfDiet = meals.filter(meal => !meal.in_diet).length

        let bestSequence = 0
        let currentSequence = 0

        for (const meal of meals) {
            if (meal.in_diet) {
                currentSequence++
                if (currentSequence > bestSequence) {
                    bestSequence = currentSequence
                }
            } else {
                currentSequence = 0
            }
        }

        return res.status(200).send({
            metrics: {
                totalMeals,
                totalInDiet,
                totalOutOfDiet,
                bestSequence
            }
        })
    })

    app.get('/:id' , async (req , res) => {
        const users = await database('users').select()

        return res.status(200).send({ users })
    })
}