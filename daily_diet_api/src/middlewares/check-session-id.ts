import type { FastifyReply, FastifyRequest } from "fastify";
import { database } from "../database.js";

export async function checkSessionId(req: FastifyRequest , res: FastifyReply) {
    const sessionId = req.cookies.sessionId
    if (!sessionId) {
        return res.status(401).send({ error : 'Unauthorized'})
    }

    const user = await database('users').select().where('sessionId' , sessionId).first()

    if (!user) {
        return res.status(401).send({ error: 'Invalid session'})
    }

    req.user = { id: user.id }
}