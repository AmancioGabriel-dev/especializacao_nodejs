import 'dotenv/config'
import z from 'zod'

const envSchema = z.object({
    DATABASE_URL: z.string(),
    PORT: z.coerce.number(),
    NODE_ENV: z.enum(['dev' , 'test' , 'production']),
    JWT_SECRET: z.string()
})

const _env = envSchema.safeParse(process.env)
if (_env.success === false) {
    throw new Error('❌ Invalid enviroment variables ')
}

export const env = _env.data