import { defineConfig } from 'astro/config';

// Static output. Relative asset paths keep dist/ portable.
export default defineConfig({
  build: { format: 'file', assets: '_assets' },
});
