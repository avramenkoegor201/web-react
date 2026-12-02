import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/echo': {
        target: 'https://postman-echo.com',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/echo/, ''),
      },
    },
  },
});