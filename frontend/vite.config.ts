import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

// Runs once when the config loads, before the test workers start, so every worker inherits it.
// A fixed non-UTC zone (+02:00 in winter, +03:00 in summer) makes the date tests the same on every machine
// and catches bugs that only show when the viewer is not on UTC.
process.env.TZ = 'Europe/Kyiv';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
});
