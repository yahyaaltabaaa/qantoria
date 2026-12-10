// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://qantoria.com',
  integrations: [
    sitemap({
      filter: (page) => page !== 'https://qantoria.com/',
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
