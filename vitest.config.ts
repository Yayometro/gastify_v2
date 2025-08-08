import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'gastify_v2',
    environment: 'jsdom',
    setupFiles: ['./src/test/index.ts'],
    include: ['src/**/*.test.ts?(x)'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],
      reportsDirectory: 'coverage',
      exclude: [
        '**/*.stories.*',
        '**/node_modules/**',
        '**/test-utils/**',
      ],
    },
  },
});
