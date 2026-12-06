import { getCollection } from 'astro:content';
import { isLive } from '../lib/published.mjs';

export async function GET() {
  const posts = (await getCollection('blog', ({ data }) => isLive(data.date, data.brouillon)))
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
  const cats = [...new Set(posts.map((p) => p.data.categorie ?? 'Autres'))];
  let out = `# PPC Alexia

> Blog et site d'Alexia Delépine, consultante Google Ads et Meta Ads spécialisée e-commerce (Lille et remote). Guides pratiques en français sur Google Ads, Performance Max, Merchant Center, Meta Ads, ChatGPT Ads, tracking et rentabilité.

Site : https://ppcalexia.com
Blog : https://ppcalexia.com/blog
Flux RSS : https://ppcalexia.com/rss.xml

`;
  for (const c of cats) {
    out += `## ${c}\n`;
    for (const p of posts.filter((x) => (x.data.categorie ?? 'Autres') === c)) {
      out += `- [${p.data.title}](https://ppcalexia.com/blog/${p.id}): ${p.data.description}\n`;
    }
    out += '\n';
  }
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
