import fastify from "fastify";
import { userRoutes } from "./routes/userRoutes.js";
import cookie from '@fastify/cookie'
import { mealsRoutes } from "./routes/mealsRoutes.js";

export const app = fastify()

app.register(cookie)

app.register(userRoutes , {
    prefix: '/users'
})
app.register(mealsRoutes , {
    prefix: '/meals'
})
