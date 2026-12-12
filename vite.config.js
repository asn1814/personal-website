import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
  },
  build: {
    // Same output folder Create React App used, so `npm run deploy` still
    // publishes `build/` with gh-pages.
    outDir: 'build',
  },
});
