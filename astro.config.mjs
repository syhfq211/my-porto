import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://porto.sureispace.my.id',
  integrations: [sitemap()],
});
