import { pages } from '@/lib/pages';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

const LEGAL_PAGES = new Set(['privacy-policy', 'terms-and-conditions', 'delivery-returns']);

function changeFrequency(page) {
  if (LEGAL_PAGES.has(page.slug)) return 'yearly';
  if (Number(page.prio) >= 0.8) return 'weekly';
  return 'monthly';
}

export default function sitemap() {
  const lastModified = new Date();
  // Every page from content/pages.json, most important first.
  return [...pages]
    .sort((a, b) => Number(b.prio) - Number(a.prio) || a.path.localeCompare(b.path))
    .map((p) => ({
      url: SITE + p.path,
      lastModified,
      changeFrequency: changeFrequency(p),
      priority: Number(p.prio),
    }));
}
