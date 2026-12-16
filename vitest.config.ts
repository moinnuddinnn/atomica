import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'node',

    include: ['tests/**/*.test.ts'],

    coverage: {
      provider: 'v8',

      include: ['src/engine/**/*.ts'],

      reporter: ['text', 'html', 'json-summary'],

      thresholds: {
        statements: 90,
        branches: 90,
        functions: 90,
        lines: 90,
      },
    },
  },
})
