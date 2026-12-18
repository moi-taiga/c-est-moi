// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import { defaultLang, langs } from './src/i18n/config.ts';

// https://astro.build/config
export default defineConfig({
  site: 'https://c-est-moi.com',
  // Required for GitHub Pages deployment. PR preview builds override it with BASE_PATH
  // (see .github/workflows/pr-preview.yml).
  base: process.env.BASE_PATH ?? '/c-est-moi/',
  output: 'static',
  trailingSlash: 'always',
  // Languages come from src/i18n/config.ts. English keeps the unprefixed URLs; other
  // languages live under /<code>/ (see .agents/instructions/i18n.md).
  i18n: {
    defaultLocale: defaultLang,
    locales: langs,
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    // hreflang alternates in the sitemap, using plain language codes to match the pages
    sitemap({
      i18n: {
        defaultLocale: defaultLang,
        locales: Object.fromEntries(langs.map((lang) => [lang, lang])),
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
