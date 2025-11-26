import type { FastifyInstance } from "fastify";
import { database } from "../database.js";
import z from "zod";
import { randomUUID } from "node:crypto";
import { checkSessionId } from "../middlewares/check-session-id.js";

// Cookies <--> Formas da gente manter contexto entre requisições

// Testes Unitários: testam uma unidade da nossa aplicação de forma totalmete isolada
// Testes Integração: comunicação entre duas ou mais unidades
// Testes E2E (end to ed): testes de ponta a ponta , simulam um usuário usando sua aplicação

// Pirâmide de testes: E2E (não dependem de nenhuma tecnologia , nem de arquitetura)



export async function transactionsRoutes(app: FastifyInstance) {

    app.get('/' ,{preHandler: [checkSessionId] } , async (req , res) => {
        const sessionId = req.cookies.sessionId
        const transactions = await database('transactions').where('session_id', sessionId).select()
        return { transactions }
    })

    app.get('/:id', {preHandler: [checkSessionId] } , async (req) => {
        const paramsSchema = z.object({
            id: z.string().uuid()
        })

        const { id } = paramsSchema.parse(req.params)
        const transaction = await database('transactions').where('id' , id).first()

        return { transaction }
    })

    app.post('/' , async (req , res) => {
        const bodySchema = z.object({
            title: z.string(),
            amount: z.coerce.number(),
            type: z.enum(['credit' , 'debit']),
        })

        const { title , amount , type} = bodySchema.parse(req.body)

        let sessionId = req.cookies.sessionId
        if(!sessionId) {
            sessionId = randomUUID()

            res.cookie('sessionId' , sessionId , {
                path: '/',
                maxAge: 60 * 60 * 24 * 7 // 7 dias
            })
        }

        await database("transactions").insert({
            id: randomUUID(),
            title,
            amount: type === 'credit' ? amount : amount * -1,
            session_id: sessionId,
        })

        return res.status(201).send()
    })
}