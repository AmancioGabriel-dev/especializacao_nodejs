import { app } from './app.js'

app.listen({
    port: 33333,
    host: '0.0.0.0'
}).then(() => {
    console.log(`🚀 HTTP Server is running on port 3333`)
})