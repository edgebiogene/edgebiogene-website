import { SITE } from '@/lib/site';

export function buildMetadata(p) {
  const url = SITE + p.path;
  return {
    title: { absolute: p.title },
    description: p.description,
    keywords: p.keywords || [],
    applicationName: 'Edge Biogene',
    manifest: '/site.webmanifest',
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: 'any' },
        { url: '/images/favicon.png', type: 'image/png', sizes: '192x192' },
      ],
      shortcut: '/favicon.ico',
      apple: [{ url: '/images/favicon.png', type: 'image/png', sizes: '192x192' }],
    },
    alternates: { canonical: url },
    robots: { index: true, follow: true, 'max-image-preview': 'large' },
    openGraph: {
      type: 'website', locale: 'en_IN', siteName: 'Edge Biogene', title: p.title, description: p.description,
      url, images: [SITE + '/images/logo.png'],
    },
    twitter: { card: 'summary', title: p.title, description: p.description, images: [SITE + '/images/logo.png'] },
  };
}
