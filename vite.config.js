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
        // Projendeki diğer html dosyalarını buraya ekle (örnek):
        // yazi: resolve(__dirname, 'yazi-detay.html'),
      },
    },
  },
});