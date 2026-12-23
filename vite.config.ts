import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/luon-village/' : '/',
  build: { rollupOptions: { input: { main: 'index.html', rpg: 'rpg.html' } } },
  server: { host: '0.0.0.0' }
});
