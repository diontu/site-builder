import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';

// Raw pages: every template component with placeholder content and the template's own tokens.
// The template's dials module (src/site.ts) is swapped for src/dials.ts so each page can set
// its own impact (a pinned scroll story needs "expressive"); everything else is the template as is.
export default defineConfig({
  base: '/site-builder/raw',
  vite: {
    resolve: {
      alias: [
        { find: /^(\.\.\/)+site$/, replacement: fileURLToPath(new URL('./src/dials.ts', import.meta.url)) },
        { find: /^@t\//, replacement: fileURLToPath(new URL('../../skills/site-builder/template/src/', import.meta.url)) },
      ],
    },
  },
});
