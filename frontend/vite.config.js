import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Permintaan ke /api/* diteruskan ke backend Express (default http://localhost:3000),
// sehingga browser tidak perlu melewati CORS selama pengembangan.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.BACKEND_URL || 'http://localhost:3000',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
});