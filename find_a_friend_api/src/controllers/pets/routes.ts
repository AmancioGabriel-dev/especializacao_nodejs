import type { FastifyInstance } from "fastify";
import { verifyJWT } from "../../middlewares/verify-jwt";
import { createPet } from "./create-pet";
import { listPets } from "./list-pets";
import { showPetDetails } from "./show-pet-details";

export function petRoutes(app: FastifyInstance) {
    // Rotas públicas (não precisam de autenticação)
    app.get('/pets', listPets)
    app.get('/pets/:petId', showPetDetails)

    // Rotas protegidas (precisam de autenticação)
    app.post('/pets', { onRequest: [verifyJWT] }, createPet)
}
