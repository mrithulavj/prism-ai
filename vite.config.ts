import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig, loadEnv, type Plugin} from 'vite';

// Serves api/audit.ts during `npm run dev`, the way Vercel does in production.
function localApi(env: Record<string, string>): Plugin {
  return {
    name: 'local-api',
    configureServer(server) {
      for (const key of ['GEMINI_API_KEY', 'OPENROUTER_API_KEY']) {
        if (env[key]) process.env[key] = env[key];
      }
      server.middlewares.use('/api/audit', async (req, res) => {
        const {default: handler} = await server.ssrLoadModule('/api/audit.ts');
        await handler(req, res);
      });
    },
  };
}

export default defineConfig(({mode}) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss(), localApi(env)],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
    },
  };
});
