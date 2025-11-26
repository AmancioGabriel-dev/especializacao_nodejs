import { app } from './app.js'
import { env } from './env/index.js'
import request from 'supertest'

app.listen({
    port: env.PORT
}).then(() => {
    console.log("HTTP Server Running")
})
