// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import seoAi from './integrations/seo-ai.mjs';

export default defineConfig({
  // The site's one address. Change it here and everything follows
  // (except the host in .github/workflows/publish.yml).
  site: 'https://www.aikkya.in',
  trailingSlash: 'ignore',
  compressHTML: true,
  // Styles go inside each page, so there's no extra file to wait for before anything shows.
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      // Coming-soon pages (they also carry noindex). Remove a line when the page gets real content.
      filter: (page) => !['/places-around/', '/store/'].some((p) => page.endsWith(p)),
      // Journal posts tell search engines when they were written.
      serialize(item) {
        const date = item.url.match(/\/journal\/(\d{4}-\d{2}-\d{2})-/)?.[1];
        if (date) item.lastmod = new Date(date).toISOString();
        return item;
      },
    }),
    // Checks every page and writes the plain-text copies for AI tools.
    seoAi(),
  ],
  // Photos inside journal posts get smaller copies for phones.
  image: { layout: 'constrained' },
});
