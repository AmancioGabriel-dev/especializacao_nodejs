import type { FastifyInstance } from "fastify";
import z from "zod";
import { database } from "../database.js";
import { randomUUID } from "node:crypto";
import { checkSessionId } from "../middlewares/check-session-id.js";

export async function mealsRoutes(app: FastifyInstance) {
    app.post('/' , { preHandler: [checkSessionId] } , async (req , res) => {
        const bodySchema = z.object({
            name: z.string(),
            description: z.string(),
            in_diet: z.boolean()
        })
        const user_id = req.user.id
        const { name , description , in_diet } = bodySchema.parse(req.body)

        await database('meals').insert({
            id: randomUUID(),
            user_id,
            name,
            description,
            in_diet
        })

        return res.status(201).send()
    })

    app.get('/' , { preHandler: [checkSessionId] } , async (req , res) => {

        const user_id  = req.user.id

        const userMeals = await database('meals').select().where('user_id' , user_id)
        return res.status(200).send({ userMeals })
    })

    app.get('/:id' , { preHandler: [checkSessionId] } , async (req , res) => {
        const paramsSchema = z.object({
            id: z.uuid()
        })
        const { id } = paramsSchema.parse(req.params)
        const user_id = req.user.id

        const meal = await database('meals').select().where({
            "id": id,
            "user_id": user_id
        })

        if(!meal) {
            return res.status(401).send({ message: 'Meal do not exists'})
        }
        return res.status(200).send({ meal })
    })

    app.put('/:id' , { preHandler: [checkSessionId] } , async (req , res) => {
        const bodySchema = z.object({
            name: z.string(),
            description: z.string(),
            in_diet: z.boolean()
        })

        const paramsSchema = z.object({
            id: z.uuid()
        })

        const { id } = paramsSchema.parse(req.params)
        const user_id = req.user.id
        const { name , description , in_diet } = bodySchema.parse(req.body)

        const meal = await database('meals').select().where({
            "id": id,
            "user_id": user_id
        })

        if(!meal) {
            return res.status(401).send({ message: 'Meal do not exists'})
        }
        
        await database('meals').where({
            "id": id,
            "user_id": user_id
        }).update({
            name,
            description,
            in_diet
        })
        return res.status(200).send()
    })

    app.delete('/:id' , { preHandler: [checkSessionId] } , async (req , res) => {
        const paramsSchema = z.object({
            id: z.uuid()
        })

        const { id } = paramsSchema.parse(req.params)
        const user_id  = req.user.id

        await database('meals').where({
            "id": id,
            "user_id": user_id
        }).del()

        return res.status(200).send()
    })
}