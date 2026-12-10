// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://qantoria.com',
  integrations: [
    sitemap({
      filter: (page) =>
        page !== 'https://qantoria.com/' &&
        !page.includes('/damascus-aleppo-classics/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
