import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

const site = process.env.ASTRO_SITE || 'https://moderathor12.github.io';
const base = process.env.ASTRO_BASE || '/Quizora-website';

export default defineConfig({
  site,
  base,
  output: 'static',
  integrations: [react(), sitemap()],
});
