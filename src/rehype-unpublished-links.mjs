import { publishedSlugs } from './lib/published.mjs';

// Retire le lien (garde le texte) vers /blog/<slug> si l'article n'est pas encore publié.
// Il se réactive tout seul au build suivant la mise en ligne de l'article.
export default function rehypeUnpublishedLinks() {
  const live = publishedSlugs();
  const walk = (node) => {
    if (!node.children) return;
    const out = [];
    for (const c of node.children) {
      walk(c);
      const href = c.type === 'element' && c.tagName === 'a' ? c.properties?.href : null;
      const m = typeof href === 'string' && href.match(/^\/blog\/([a-z0-9-]+)\/?(#.*)?$/);
      if (m && !live.has(m[1])) out.push(...c.children);
      else out.push(c);
    }
    node.children = out;
  };
  return (tree) => walk(tree);
}
