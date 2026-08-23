import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: '/',
  server: {
    port: 5173,
    open: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        detay: resolve(__dirname, 'blog-detail.html'), // Örn: yazi-detay.html veya blog.html
      },
    },
  },
});