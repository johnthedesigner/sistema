import path from 'path'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: { '@': path.resolve(__dirname, 'src') },
  },
  test: {
    include: ['src/**/*.test.ts', 'tools/validate/**/*.test.ts'],
    environment: 'node',
    // The palette and specimen sweeps take 2 to 3 seconds locally and over 5 on
    // GitHub's runners, so the default limit failed CI. A hung test still fails.
    testTimeout: 30_000,
  },
})
