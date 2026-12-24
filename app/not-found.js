import Link from 'next/link';

export const metadata = { title: { absolute: 'Page not found | Edge Biogene' }, robots: { index: false, follow: false } };

export default function NotFound() {
  return (
    <main id="main">
      <section className="phd">
        <h1>Page <span className="grad">not found</span></h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <p style={{ marginTop: 18 }}>
          <Link className="btn" href="/">Go to Home</Link> <Link className="btn o" href="/products/">View Products</Link>
        </p>
      </section>
    </main>
  );
}
