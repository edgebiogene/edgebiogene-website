'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { NAV } from '@/lib/site';
import { useQuote } from '@/components/QuoteProvider';

const CAT_PATHS = ['/laboratory-equipment/', '/laboratory-analyzers/', '/hospital-equipment/', '/diagnostic-reagents/', '/diagnostic-test-kits/', '/laboratory-consumables/', '/hospital-consumables/', '/blood-collection-tubes/'];

export default function Header() {
  const path = usePathname() || '/';
  const [open, setOpen] = useState(false);
  const { total, setOpen: openCart } = useQuote();

  useEffect(() => { setOpen(false); }, [path]);
  useEffect(() => {
    const onClick = (e) => { if (!e.target.closest('nav')) setOpen(false); };
    const onResize = () => { if (innerWidth > 820) setOpen(false); };
    document.addEventListener('click', onClick); addEventListener('resize', onResize);
    return () => { document.removeEventListener('click', onClick); removeEventListener('resize', onResize); };
  }, []);

  return (
    <nav aria-label="Main" className={open ? 'open' : ''}>
      <Link className="logo" href="/" aria-label="Edge Biogene – Home">
        <img src="/images/logo.png" width="204" height="76" alt="Edge Biogene – Laboratory & Healthcare Supplies" />
      </Link>
      <ul>
        {NAV.map(([t, h]) => {
          const on = h === path || (h === '/products/' && CAT_PATHS.includes(path));
          return (
            <li key={h}>
              <Link href={h} className={on ? 'on' : undefined} aria-current={on ? 'page' : undefined}>{t}</Link>
            </li>
          );
        })}
      </ul>
      <div className="rt">
        <Link className="btn" style={{ padding: '9px 22px', fontSize: '.9rem' }} href="/contact/">Request a Quote</Link>
        <button className="cartb" id="cb" aria-label="Open quote list" onClick={() => openCart(true)}>📋<span id="cc">{total}</span></button>
        <button className="ham" id="hm" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
      </div>
    </nav>
  );
}
