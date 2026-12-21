import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// @ts-expect-error plain ESM module without types
import { createApiHandler } from './server/api.mjs';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'learner-data-api',
      configureServer(server) {
        const handle = createApiHandler();
        server.middlewares.use((req, res, next) => {
          if (req.url?.startsWith('/api/')) return handle(req, res);
          next();
        });
      },
    },
  ],
  server: { port: 5173 },
});
