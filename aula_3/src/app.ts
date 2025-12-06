import fastify from 'fastify'
import type { FastifyInstance } from 'fastify'
import { ZodError } from 'zod'
import { env } from './env/index.js'
import fastifyJwt from '@fastify/jwt'
import { userRoutes } from './http/controllers/users/routes.js'
import { gymRoutes } from './http/controllers/gyms/routes.js'
import { checkInsRoutes } from './http/controllers/check-ins/routes.js'
import fastifyCookie from '@fastify/cookie'

export function createApp(): FastifyInstance {
    const app = fastify()

    app.register(fastifyJwt , {
        secret: env.JWT_SECRET,
        cookie: {
            cookieName: 'refreshToken',
            signed: false,
        },
        sign: {
            expiresIn: '10m'
        }
    })

    app.register(fastifyCookie)
    app.register(gymRoutes)
    app.register(userRoutes)
    app.register(checkInsRoutes)

    app.setErrorHandler((error , _ , res) => {
        if (error instanceof ZodError) {
            return res.status(400).send({ message: 'Validation error' , issues: error.format() })
        }
        if (env.NODE_ENV !== 'production') {
            console.error(error)
        }

        return res.status(500).send({ message: 'Internal server error.'})
    })

    return app
}

// For backwards compatibility with server.ts
export const app = createApp()