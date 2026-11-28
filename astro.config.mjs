import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Replace `site` with the real origin before publishing.
// RSS, the sitemap, and canonical URLs all use it.
export default defineConfig({
  site: 'https://example.com',
  output: 'static',
  compressHTML: true,
  trailingSlash: 'always',
  integrations: [sitemap()],
});
