import { verifyJWT } from "@/middlewares/verify-jwt.js";
import type { FastifyInstance } from "fastify";
import { search } from "./search.js";
import { nearby } from "./nearby.js";
import { create } from "./create.js";
import { verifyUserRole } from "@/middlewares/verify-user-role.js";

export async function gymRoutes(app: FastifyInstance) {
    app.addHook( 'onRequest' , verifyJWT)
    app.get('/gyms/search' , search)
    app.get('/gyms/nearby' , nearby)
    app.post('/gyms' , { onRequest: [verifyUserRole('ADMIN')] } , create)
}