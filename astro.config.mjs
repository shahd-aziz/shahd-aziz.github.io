// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The public address of the site. GitHub Pages serves a "user site" repository named
// <username>.github.io at https://<username>.github.io/ — so no extra base path is needed.
// If you later buy a domain (for example shahd.tech), change `site` to that address.
export default defineConfig({
  site: 'https://shahd-aziz.github.io',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ar'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', ar: 'ar' } },
    }),
  ],
});
