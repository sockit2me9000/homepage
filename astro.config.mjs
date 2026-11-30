import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Project site: https://sockit2me9000.github.io/homepage/
// `site` is the origin. `base` is the repository path.
export default defineConfig({
  site: 'https://sockit2me9000.github.io',
  base: '/homepage',
  output: 'static',
  compressHTML: true,
  trailingSlash: 'always',
  integrations: [sitemap()],
});
