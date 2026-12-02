import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://h4md1.fr',
  output: 'static',
  trailingSlash: 'ignore',
  build: { format: 'directory' },
  // English stays at the root (existing links unchanged); French lives under /fr/.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'fr'],
    routing: { prefixDefaultLocale: false },
  },
});
