// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  site: 'https://pnprotect.de',
  // Für die GitHub-Pages-Vorschau setzt der Workflow BASE_PATH=/pnprotect-website.
  // Lokal und auf pnprotect.de bleibt der Basis-Pfad leer.
  base: process.env.BASE_PATH || undefined,
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'de',
    locales: ['de', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
