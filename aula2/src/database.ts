import 'dotenv/config'
import knex from "knex"
import type { Knex } from "knex"

if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL not found.')
}

export const config: Knex.Config = {
    client: 'sqlite3',
    connection: {
        filename: process.env.DATABASE_URL,
    },
    useNullAsDefault: true,
    migrations: {
        extension: '.ts',
        directory: './db/migrations',
        stub: './db/migration.stub'
    }
}

export const database = knex(config)