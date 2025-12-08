import { defineConfig } from 'vitest/config'
import tsconfigPaths from 'vite-tsconfig-paths'

export default defineConfig({
    plugins: [tsconfigPaths()],
    test: {
        include: ['**/*.e2e-spec.ts'],
        globals: true,
        root: './',
        poolOptions: {
            threads: {
                singleThread: true,
            },
        },
    },
})
