import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { isLive } from '../lib/published.mjs';

export async function GET(context: { site: URL }) {
  const posts = (await getCollection('blog', ({ data }) => isLive(data.date, data.brouillon)))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  return rss({
    title: 'PPC Alexia : Google Ads, Meta Ads et ChatGPT Ads pour e-commerçants',
    description: 'Guides pratiques sur Google Ads, Meta Ads, ChatGPT Ads et la rentabilité e-commerce.',
    site: context.site,
    items: posts.map((p) => ({ title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `/blog/${p.id}` })),
    customData: '<language>fr-FR</language>',
  });
}
