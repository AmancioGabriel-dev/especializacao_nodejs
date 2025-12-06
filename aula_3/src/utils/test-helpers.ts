import type { FastifyInstance } from "fastify";
import { createApp } from "@/app.js";
import { afterAll, beforeAll } from "vitest";

let app: FastifyInstance

export function setupE2ETestApp() {
    beforeAll(async () => {
        app = createApp()
        await app.ready()
    })

    afterAll(async () => {
        await app.close()
    })

    return {
        getApp: () => app
    }
}
