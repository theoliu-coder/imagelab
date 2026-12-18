import type { ViteUserConfig } from 'vitest/config'

export default {
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
} satisfies ViteUserConfig
