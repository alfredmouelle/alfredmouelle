import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

const SITE = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : 'http://localhost:4321';

export default defineConfig({
  site: SITE,
  output: 'static',
  trailingSlash: 'always',
  adapter: vercel(),
  integrations: [
    react(),
    mdx(),
    sitemap({
      i18n: {
        defaultLocale: 'fr',
        locales: { fr: 'fr', en: 'en' },
      },
    }),
  ],
  redirects: {
    '/': '/fr/',
    ...Object.fromEntries(
      ['fr', 'en'].flatMap((locale) =>
        ['aurasoft', 'koree', 'jangolo', 'pinto'].map((slug) => [
          `/${locale}/jobs/${slug}`,
          `/${locale}/jobs/#${slug}`,
        ])
      )
    ),
  },
  i18n: {
    defaultLocale: 'fr',
    locales: ['fr', 'en'],
    routing: {
      prefixDefaultLocale: true,
      redirectToDefaultLocale: true,
    },
  },
  vite: {
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
    plugins: [tailwindcss()],
  },
});
