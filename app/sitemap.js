import { pages } from '@/lib/pages';
import { SITE } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  return pages.map((p) => ({ url: SITE + p.path, lastModified: '2026-10-13', priority: Number(p.prio) }));
}
