// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { analyticsToken } from './src/data/analytics.mjs';

export default defineConfig({
  site: 'https://tikawa-studio.fr',
  trailingSlash: 'always',
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'fr', locales: { fr: 'fr-FR', en: 'en-US' } },
      // The proposal comparison page is internal, the short links only redirect.
      filter: (page) => !page.includes('/design-system/') && !page.includes('/go/'),
    }),
  ],
  build: { inlineStylesheets: 'never' },
  // Keep every font and image as a file: the CSP allows no data: fonts.
  vite: { build: { assetsInlineLimit: 0 } },
  security: {
    // Meta CSP with hashes of the inline scripts and styles Astro emits.
    csp: {
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "base-uri 'self'",
        "form-action 'none'",
        "object-src 'none'",
        analyticsToken ? "connect-src 'self' https://cloudflareinsights.com" : "connect-src 'self'",
      ],
      ...(analyticsToken && { scriptDirective: { resources: ["'self'", 'https://static.cloudflareinsights.com'] } }),
    },
  },
});
