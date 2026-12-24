import { SITE } from '@/lib/site';

export function buildMetadata(p) {
  const url = SITE + p.path;
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: {
      type: 'website', siteName: 'Edge Biogene', title: p.title, description: p.description,
      url, images: [SITE + '/images/logo.png'],
    },
    twitter: { card: 'summary', title: p.title, description: p.description },
  };
}
