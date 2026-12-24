import { notFound } from 'next/navigation';
import PageView from '@/components/PageView';
import { pages, getPage } from '@/lib/pages';
import { buildMetadata } from '@/lib/meta';

export const dynamicParams = false;

export function generateStaticParams() {
  return pages.filter((p) => p.slug).map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const p = getPage(params.slug);
  return p ? buildMetadata(p) : {};
}

export default function Page({ params }) {
  const p = getPage(params.slug);
  if (!p) notFound();
  return <PageView page={p} />;
}
