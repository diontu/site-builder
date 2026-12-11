import { defineConfig } from 'astro/config';

// Served from GitHub Pages at https://diontu.github.io/site-builder/.
export default defineConfig({
  site: 'https://diontu.github.io',
  base: '/site-builder',
  vite: { server: { fs: { allow: ['..'] } } },
});
