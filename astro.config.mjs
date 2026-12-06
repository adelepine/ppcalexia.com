import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import rehypeTypoFr from './src/rehype-typo-fr.mjs';
import rehypeUnpublishedLinks from './src/rehype-unpublished-links.mjs';
import { readAll, isLive } from './src/lib/published.mjs';

const arts = readAll();
const live = new Map(arts.filter((a) => isLive(a.date, a.draft)).map((a) => [`https://ppcalexia.com/blog/${a.slug}`, a.updated || a.date]));

export default defineConfig({
  site: 'https://ppcalexia.com',
  trailingSlash: 'never',
  build: { inlineStylesheets: 'always' },
  integrations: [
    sitemap({
      filter: (page) => {
        const m = page.replace(/\/$/, '').match(/^https:\/\/ppcalexia\.com\/blog\/([^/]+)$/);
        return !m || live.has(page.replace(/\/$/, ''));
      },
      serialize(item) {
        const d = live.get(item.url.replace(/\/$/, ''));
        if (d) item.lastmod = new Date(d).toISOString();
        return item;
      },
    }),
  ],
  markdown: { rehypePlugins: [rehypeTypoFr, rehypeUnpublishedLinks] },
});
