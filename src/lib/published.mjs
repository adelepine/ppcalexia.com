import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Articles publiés = pas brouillon ET date <= aujourd'hui (publication programmée par date).
const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../content/blog');

export function readAll() {
  return fs.readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => {
    const t = fs.readFileSync(path.join(dir, f), 'utf8');
    const fm = (t.match(/^---\n([\s\S]*?)\n---/) || [, ''])[1];
    const get = (k) => (fm.match(new RegExp('^' + k + ':\\s*"?([^"\\n]*)"?\\s*$', 'm')) || [])[1];
    return { slug: f.replace(/\.md$/, ''), date: get('date'), updated: get('updated'), draft: get('brouillon') === 'true' };
  });
}

export function isLive(date, draft, now = process.env.BUILD_NOW ? new Date(process.env.BUILD_NOW) : new Date()) {
  return !draft && new Date(date).getTime() <= now.getTime();
}

export function publishedSlugs() {
  return new Set(readAll().filter((a) => isLive(a.date, a.draft)).map((a) => a.slug));
}
