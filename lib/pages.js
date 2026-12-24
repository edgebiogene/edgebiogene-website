import fs from 'fs';
import path from 'path';

const root = process.cwd();
export const pages = JSON.parse(fs.readFileSync(path.join(root, 'content/pages.json'), 'utf8'));

export function getPage(slug) {
  const p = pages.find((x) => x.slug === slug);
  if (!p) return null;
  const html = fs.readFileSync(path.join(root, 'content/html', (slug || 'home') + '.html'), 'utf8');
  return { ...p, html };
}
