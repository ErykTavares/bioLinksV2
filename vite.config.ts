import { defineConfig } from 'vite';

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/bioLinksV2/' : '/',
  server: {
    port: 5173,
    open: false
  }
}));
