import './globals.css';
import { SITE } from '@/lib/site';
import { SVG_DEFS } from '@/lib/svgdefs';
import Background from '@/components/Background';
import QuoteProvider from '@/components/QuoteProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Enhancer from '@/components/Enhancer';
import { WA, TEL } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(SITE),
  applicationName: 'Edge Biogene',
  title: { default: 'Edge Biogene | Laboratory & Medical Supplies', template: '%s' },
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/images/favicon.png', type: 'image/png', sizes: '192x192' },
    ],
    shortcut: '/favicon.ico',
    apple: [{ url: '/images/favicon.png', type: 'image/png', sizes: '192x192' }],
  },
};
export const viewport = { width: 'device-width', initialScale: 1, viewportFit: 'cover', themeColor: '#2563eb' };

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <Background />
        <QuoteProvider>
          <Header />
          <div dangerouslySetInnerHTML={{ __html: SVG_DEFS }} />
          {children}
          <div id="lb"><img alt="" /></div>
          <Footer />
          <a className="wa" href={WA} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">💬</a>
          <a className="wa" style={{ bottom: 'calc(92px + env(safe-area-inset-bottom,0px))', background: 'linear-gradient(135deg,#22d3ee,#a855f7)', animation: 'none' }} href={'tel:' + TEL} aria-label="Call">📞</a>
          <Enhancer />
        </QuoteProvider>
      </body>
    </html>
  );
}
