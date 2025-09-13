import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      define: {
        'process.env.API_KEY': JSON.stringify(env.GEMINI_API_KEY),
        'process.env.GEMINI_API_KEY': JSON.stringify(env.GEMINI_API_KEY)
      },
      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      },
      server: {
      port: 80,      // Change port number as needed
      host: '0.0.0.0', // Listen on all interfaces (LAN/public)
      open: true,      // Open browser at start
      allowedHosts:["pitaparadise.store"]
    }
    };
});
