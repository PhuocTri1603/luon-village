import { defineConfig } from 'vite';

export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/luon-village/' : '/',
  server: { host: '0.0.0.0' }
});
