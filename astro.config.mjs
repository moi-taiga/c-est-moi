// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://c-est-moi.com',
  // Required for GitHub Pages deployment. PR preview builds override it with BASE_PATH
  // (see .github/workflows/pr-preview.yml).
  base: process.env.BASE_PATH ?? '/c-est-moi/',
  output: 'static',
  trailingSlash: 'always',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
