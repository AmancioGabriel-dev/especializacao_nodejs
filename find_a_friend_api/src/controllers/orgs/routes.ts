import type { FastifyInstance } from "fastify";
import { createOrg } from "./create-org";
import { authenticate } from "./authenticate";
import { verifyJWT } from "../../middlewares/verify-jwt";
import { refresh } from "./refresh";

export function orgsRoutes(app: FastifyInstance) {
    app.post('/ogrs' , createOrg)
    app.post('/session' , authenticate)
    app.patch('/session/refresh' , refresh)
}