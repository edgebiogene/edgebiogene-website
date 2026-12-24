'use client';
import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { track } from '@/lib/track';

// Adds behaviour to the server-rendered page content: scroll-reveal, products filter,
// image lightbox, client-side navigation for internal links and analytics events.
export default function Enhancer() {
  const path = usePathname();
  const router = useRouter();

  // runs after every page change
  useEffect(() => {
    const io = 'IntersectionObserver' in window
      ? new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }), { threshold: 0.12 })
      : null;
    document.querySelectorAll('.rv:not(.in)').forEach((el) => (io ? io.observe(el) : el.classList.add('in')));

    const g = document.getElementById('pg'), q = document.getElementById('q'), pt = document.getElementById('pt');
    if (g && q && pt) {
      let f = 'all';
      const run = () => {
        const s = q.value.toLowerCase();
        g.querySelectorAll('.pc').forEach((x) => x.classList.toggle('hide', (f !== 'all' && x.dataset.c !== f) || !x.dataset.t.includes(s)));
      };
      q.oninput = () => { run(); if (q.value.length > 2) track('search'); };
      pt.onclick = (e) => {
        const t = e.target.closest('.tab'); if (!t) return;
        f = t.dataset.f;
        pt.querySelectorAll('.tab').forEach((x) => x.classList.toggle('on', x === t));
        run();
      };
      const u = new URLSearchParams(location.search).get('q');
      if (u) { q.value = u; run(); }
    }
    const hs = document.querySelector('form.hsrch');
    if (hs) hs.addEventListener('submit', () => track('search'));
    return () => io && io.disconnect();
  }, [path]);

  // global click handling (once)
  useEffect(() => {
    const lb = document.getElementById('lb');
    const onClick = (e) => {
      const img = e.target.closest('.pc .im img');
      if (img && lb) { lb.querySelector('img').src = img.src; lb.classList.add('on'); track('view_product'); return; }
      if (lb && e.target.closest('#lb')) { lb.classList.remove('on'); return; }
      const a = e.target.closest('a[href]');
      if (!a) return;
      const h = a.getAttribute('href') || '';
      if (h.indexOf('tel:') === 0) track('click_call');
      else if (h.indexOf('whatsapp.com') > -1 || h.indexOf('wa.me') > -1) track('click_whatsapp');
      // client-side navigation for links inside the server-rendered HTML
      if (h.charAt(0) === '/' && h.indexOf('//') !== 0 && !a.target && !/\.[a-z0-9]+$/i.test(h.split('?')[0]) && !e.metaKey && !e.ctrlKey && !e.shiftKey && !a.closest('nav,footer')) {
        e.preventDefault();
        router.push(h);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [router]);

  return null;
}
