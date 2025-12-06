import 'dotenv/config'
import type { Environment } from 'vitest/environments'
import { execSync } from 'node:child_process'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'
import pg from 'pg'

const prismaEnvironment: Environment = {
    name: 'prisma',
    viteEnvironment: 'ssr',
    async setup() {
        if (!process.env.DATABASE_URL) {
            throw new Error('Please provide a DATABASE_URL env variable')
        }

        process.env.NODE_ENV = 'test'

        // Run migrations if needed
        execSync('npx prisma migrate deploy', {
            env: {
                ...process.env
            }
        })

        // Clean database before each test file
        const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL })
        const adapter = new PrismaPg(pool)
        const prisma = new PrismaClient({ adapter })

        await prisma.$executeRaw`TRUNCATE TABLE "check_ins" RESTART IDENTITY CASCADE`
        await prisma.$executeRaw`TRUNCATE TABLE "gyms" RESTART IDENTITY CASCADE`
        await prisma.$executeRaw`TRUNCATE TABLE "users" RESTART IDENTITY CASCADE`

        await prisma.$disconnect()
        await pool.end()

        return {
            async teardown() {
                // Cleanup is optional since we clean before each test
            }
        }
    }
}

export default prismaEnvironment