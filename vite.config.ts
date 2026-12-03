import { resolve } from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        dalvi: resolve(import.meta.dirname, 'dalvi/index.html'),
      },
    },
  },
  server: {
    port: 3000,
    open: false,
  },
});
