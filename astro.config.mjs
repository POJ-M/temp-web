import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Change SITE_URL (env var / GitHub repo variable) to the production domain at go-live.
// While the hostname starts with "test." the site is automatically set to noindex.
const site = process.env.SITE_URL || 'https://test.presenceofjesus.org';

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [sitemap({ filter: (page) => !page.includes('/404') })],
});
